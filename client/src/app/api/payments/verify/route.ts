import { NextRequest, NextResponse } from 'next/server';
import {
  getBnplServerConfig,
  getBookingByReference,
  getMoyasarServerConfig,
  markBookingPaid,
  markBookingPaymentFailed,
} from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { paymentId, reference, sandboxConfirm, paymentMethod, cardLast4, gateway } = body;

    if (!reference) {
      return NextResponse.json({ message: 'رقم مرجع الحجز مطلوب' }, { status: 400 });
    }

    const booking = await getBookingByReference(String(reference));
    if (!booking) {
      return NextResponse.json({ message: 'الحجز غير موجود' }, { status: 404 });
    }

    // Already paid idempotency
    if (booking.paymentStatus === 'PAID') {
      return NextResponse.json({
        ok: true,
        alreadyPaid: true,
        booking,
        message: 'تم تأكيد الدفع مسبقاً لهذا الحجز.',
      });
    }

    const activeGateway = gateway || booking.paymentGateway || 'moyasar';

    // Handle BNPL provider return verification (Tabby / Tamara / MISpay) when configured
    if (activeGateway === 'tabby' || activeGateway === 'tamara' || activeGateway === 'mispay') {
      const bnplCfg = await getBnplServerConfig();

      if (activeGateway === 'tabby' && bnplCfg.tabbySecretKey && paymentId) {
        const res = await fetch(`https://api.tabby.ai/api/v2/payments/${encodeURIComponent(String(paymentId))}`, {
          headers: { Authorization: `Bearer ${bnplCfg.tabbySecretKey}` },
          cache: 'no-store',
        });
        const tabbyPay = await res.json().catch(() => null);
        if (res.ok && (tabbyPay?.status === 'AUTHORIZED' || tabbyPay?.status === 'CLOSED')) {
          const updated = await markBookingPaid(booking.reference, {
            paymentId: tabbyPay.id || String(paymentId),
            paymentGateway: 'tabby',
            paymentMethod: 'تابي (4 دفعات)',
          });
          return NextResponse.json({ ok: true, booking: updated, message: 'تم تأكيد الدفع عبر تابي بنجاح.' });
        }
        return NextResponse.json({ message: 'تعذر التحقق من اكتمال دفعة تابي.' }, { status: 402 });
      }

      if (activeGateway === 'tamara' && bnplCfg.tamaraApiToken && paymentId) {
        const tamaraBase = bnplCfg.mode === 'live' ? 'https://api.tamara.co' : 'https://api-sandbox.tamara.co';
        const res = await fetch(`${tamaraBase}/orders/${encodeURIComponent(String(paymentId))}/authorise`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${bnplCfg.tamaraApiToken}`, 'Content-Type': 'application/json' },
          cache: 'no-store',
        });
        const tamaraData = await res.json().catch(() => null);
        if (res.ok && tamaraData?.status) {
          const updated = await markBookingPaid(booking.reference, {
            paymentId: tamaraData.order_id || String(paymentId),
            paymentGateway: 'tamara',
            paymentMethod: 'تمارا (4 دفعات)',
          });
          return NextResponse.json({ ok: true, booking: updated, message: 'تم تأكيد التقسيط عبر تمارا بنجاح.' });
        }
        return NextResponse.json({ message: 'تعذر اعتماد طلب تمارا.' }, { status: 402 });
      }

      return NextResponse.json(
        { message: 'لم تكتمل بيانات التحقق لدى بوابة التقسيط أو مفاتيح التاجر غير مفعلة.' },
        { status: 400 },
      );
    }

    const cfg = await getMoyasarServerConfig();
    const hasRealKeys = Boolean(cfg.publishableKey && cfg.secretKey);

    // 1. Real Moyasar Server-Side Verification
    if (hasRealKeys && !sandboxConfirm) {
      if (!paymentId) {
        return NextResponse.json({ message: 'معرف عملية الدفع (paymentId) مطلوب' }, { status: 400 });
      }

      const authHeader = 'Basic ' + Buffer.from(`${cfg.secretKey}:`).toString('base64');
      const moyasarRes = await fetch(
        `https://api.moyasar.com/v1/payments/${encodeURIComponent(String(paymentId))}`,
        {
          headers: { Authorization: authHeader },
          cache: 'no-store',
        },
      );

      const payment = await moyasarRes.json().catch(() => null);
      if (!moyasarRes.ok || !payment) {
        return NextResponse.json(
          { message: payment?.message || 'تعذر التحقق من عملية الدفع لدى ميسر' },
          { status: 400 },
        );
      }

      if (payment.status !== 'paid') {
        await markBookingPaymentFailed(booking.reference, payment.id);
        return NextResponse.json(
          {
            ok: false,
            status: payment.status,
            message:
              payment?.source?.message ||
              'لم تكتمل عملية الدفع بنجاح. يرجى التحقق من بيانات البطاقة أو المحاولة مجدداً.',
          },
          { status: 402 },
        );
      }

      const expectedHalalas = Number(booking.totalSar) * 100;
      if (payment.currency !== 'SAR' || Number(payment.amount) !== expectedHalalas) {
        return NextResponse.json(
          { message: 'عدم تطابق قيمة المبلغ المدفوع مع قيمة الحجز' },
          { status: 400 },
        );
      }

      const detectedMethod =
        payment?.source?.company || payment?.source?.type || paymentMethod || 'card';
      const detectedLast4 =
        typeof payment?.source?.number === 'string' ? payment.source.number.slice(-4) : cardLast4 || null;

      const updated = await markBookingPaid(booking.reference, {
        paymentId: payment.id,
        paymentGateway: cfg.paymentMode === 'live' ? 'moyasar' : 'moyasar_test',
        paymentMethod: String(detectedMethod),
        cardLast4: detectedLast4,
      });

      return NextResponse.json({
        ok: true,
        booking: updated,
        message: 'تم الدفع وتأكيد الحجز بنجاح عبر بوابة ميسر.',
      });
    }

    // 2. Sandbox Simulator Confirmation (only allowed when live/test keys are not configured yet)
    if (!hasRealKeys && sandboxConfirm) {
      const updated = await markBookingPaid(booking.reference, {
        paymentId: String(paymentId || `sim_pay_${Date.now()}`),
        paymentGateway: 'moyasar_sandbox_demo',
        paymentMethod: String(paymentMethod || 'mada'),
        cardLast4: String(cardLast4 || '0000'),
      });
      return NextResponse.json({
        ok: true,
        sandbox: true,
        booking: updated,
        message: 'تمت محاكاة الدفع وتأكيد الحجز بنجاح (وضع التجربة).',
      });
    }

    return NextResponse.json(
      { message: 'لم تكتمل بيانات التحقق من الدفع' },
      { status: 400 },
    );
  } catch (err: any) {
    return NextResponse.json(
      { message: err?.message || 'حدث خطأ أثناء التحقق من عملية الدفع' },
      { status: 500 },
    );
  }
}
