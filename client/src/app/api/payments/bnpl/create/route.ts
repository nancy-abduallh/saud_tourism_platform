import { NextRequest, NextResponse } from 'next/server';
import {
  getBnplServerConfig,
  getBookingByReference,
  updateBookingPaymentSelection,
} from '@/lib/db';
import { BNPL_PARTNERS, type BnplProviderId } from '@/lib/payment-partners';

function isValidBnplProvider(val: unknown): val is BnplProviderId {
  return val === 'tamara' || val === 'tabby' || val === 'mispay';
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { reference, provider } = body;

    if (!reference || !isValidBnplProvider(provider)) {
      return NextResponse.json(
        { message: 'رقم المرجع وبوابة الدفع المختارة مطلوبة' },
        { status: 400 },
      );
    }

    const booking = await getBookingByReference(String(reference));
    if (!booking) {
      return NextResponse.json({ message: 'لم يتم العثور على الحجز' }, { status: 404 });
    }

    if (booking.paymentStatus === 'PAID') {
      return NextResponse.json({
        ok: true,
        alreadyPaid: true,
        booking,
      });
    }

    const cfg = await getBnplServerConfig();
    const meta = BNPL_PARTNERS[provider];
    const origin =
      req.headers.get('origin') || 'https://saudtourism.ksaplatforms.com';
    const callbackUrl = `${origin}/booking/callback?ref=${encodeURIComponent(
      booking.reference,
    )}&gateway=${provider}`;

    // Persist chosen installment provider on the booking record
    const updatedBooking = await updateBookingPaymentSelection(booking.reference, {
      paymentGateway: provider,
      paymentMethod: `${meta.nameAr} (4 دفعات)`,
      paymentStatus: 'PENDING',
    });

    // 1. Live Tabby Checkout API
    if (provider === 'tabby' && cfg.tabbySecretKey && cfg.tabbyPublicKey) {
      const tabbyRes = await fetch('https://api.tabby.ai/api/v2/checkout', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cfg.tabbySecretKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          payment: {
            amount: Number(booking.totalSar).toFixed(2),
            currency: 'SAR',
            description: booking.packageTitle || 'SA Tourism Booking',
            buyer: {
              phone: booking.phone,
              email: booking.email,
              name: booking.fullName,
            },
            order: {
              reference_id: booking.reference,
              items: [
                {
                  title: booking.packageTitle || 'باقة SA للسياحة',
                  quantity: booking.guests || 1,
                  unit_price: (Number(booking.totalSar) / Math.max(1, booking.guests || 1)).toFixed(2),
                  category: 'Travel & Tourism',
                },
              ],
            },
          },
          lang: 'ar',
          merchant_code: cfg.tabbyMerchantCode || 'SA_TOURISM',
          merchant_urls: {
            success: callbackUrl,
            cancel: `${origin}/packages`,
            failure: `${callbackUrl}&status=failed`,
          },
        }),
        cache: 'no-store',
      });

      const tabbyJson = await tabbyRes.json().catch(() => null);
      const webUrl =
        tabbyJson?.configuration?.available_products?.installments?.[0]?.web_url;

      if (!tabbyRes.ok || !webUrl) {
        return NextResponse.json(
          {
            message:
              tabbyJson?.error ||
              tabbyJson?.message ||
              'تعذر إنشاء جلسة الدفع لدى Tabby حالياً، يرجى التحقق من مفاتيح التاجر أو البيانات.',
          },
          { status: 400 },
        );
      }

      return NextResponse.json({
        ok: true,
        mode: 'redirect',
        provider,
        checkoutUrl: webUrl,
        booking: updatedBooking,
      });
    }

    // 2. Live Tamara Checkout API
    if (provider === 'tamara' && cfg.tamaraApiToken) {
      const tamaraEndpoint =
        cfg.mode === 'live'
          ? 'https://api.tamara.co/checkout'
          : 'https://api-sandbox.tamara.co/checkout';

      const [firstName, ...restName] = booking.fullName.trim().split(/\s+/);
      const lastName = restName.join(' ') || firstName;

      const tamaraRes = await fetch(tamaraEndpoint, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cfg.tamaraApiToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          order_reference_id: booking.reference,
          order_number: booking.reference,
          total_amount: {
            amount: Number(booking.totalSar),
            currency: 'SAR',
          },
          description: booking.packageTitle || 'حجز من منصة SA للسياحة',
          country_code: 'SA',
          payment_type: 'PAY_BY_INSTALMENTS',
          instalments: 4,
          locale: 'ar_SA',
          items: [
            {
              reference_id: String(booking.packageId),
              type: 'Digital',
              name: booking.packageTitle || 'باقة SA للسياحة',
              sku: `SA-${booking.packageId}`,
              quantity: 1,
              total_amount: { amount: Number(booking.totalSar), currency: 'SAR' },
            },
          ],
          consumer: {
            first_name: firstName,
            last_name: lastName,
            phone_number: booking.phone,
            email: booking.email,
          },
          merchant_url: {
            success: callbackUrl,
            failure: `${callbackUrl}&status=failed`,
            cancel: `${origin}/packages`,
            notification: `${origin}/api/payments/webhook`,
          },
        }),
        cache: 'no-store',
      });

      const tamaraJson = await tamaraRes.json().catch(() => null);
      if (!tamaraRes.ok || !tamaraJson?.checkout_url) {
        return NextResponse.json(
          {
            message:
              tamaraJson?.message ||
              'تعذر إنشاء جلسة الدفع لدى تمارا حالياً، يرجى التحقق من بيانات التاجر.',
          },
          { status: 400 },
        );
      }

      return NextResponse.json({
        ok: true,
        mode: 'redirect',
        provider,
        checkoutUrl: tamaraJson.checkout_url,
        booking: updatedBooking,
      });
    }

    // 3. Live MISpay Checkout API
    if (provider === 'mispay' && cfg.mispayAppId && cfg.mispayAppSecret) {
      const mispayBase =
        cfg.mode === 'live'
          ? 'https://api.mispay.co/v1/api'
          : 'https://api-sandbox.mispay.co/v1/api';

      const tokenRes = await fetch(`${mispayBase}/token`, {
        method: 'GET',
        headers: {
          'x-app-id': cfg.mispayAppId,
          'x-app-secret': cfg.mispayAppSecret,
        },
        cache: 'no-store',
      });
      const tokenJson = await tokenRes.json().catch(() => null);
      const accessToken = tokenJson?.result?.token || tokenJson?.token;

      if (!tokenRes.ok || !accessToken) {
        return NextResponse.json(
          {
            message:
              tokenJson?.message ||
              'تعذر المصادقة مع بوابة MISpay حالياً، يرجى التحقق من App ID و App Secret.',
          },
          { status: 400 },
        );
      }

      const startRes = await fetch(`${mispayBase}/start-checkout`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'x-app-id': cfg.mispayAppId,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId: booking.reference,
          totalPrice: Number(booking.totalSar),
          currency: 'SAR',
          callbackUri: callbackUrl,
          lang: 'ar',
        }),
        cache: 'no-store',
      });
      const startJson = await startRes.json().catch(() => null);
      const mispayUrl = startJson?.result?.url || startJson?.url;

      if (!startRes.ok || !mispayUrl) {
        return NextResponse.json(
          {
            message:
              startJson?.message ||
              'تعذر إنشاء رابط الدفع لدى MISpay حالياً.',
          },
          { status: 400 },
        );
      }

      return NextResponse.json({
        ok: true,
        mode: 'redirect',
        provider,
        checkoutUrl: mispayUrl,
        booking: updatedBooking,
      });
    }

    // Fallback when merchant credentials are not configured yet:
    // Save reservation cleanly with selected installment partner so concierge sends the payment link
    return NextResponse.json({
      ok: true,
      mode: 'pending_setup',
      provider,
      booking: updatedBooking,
      message: `تم تسجيل طلب الحجز مع خطة تقسيط ${meta.nameAr} (4 دفعات)، وبانتظار إرسال رابط التفعيل الرسمي أو ربط مفاتيح التاجر.`,
    });
  } catch (err: any) {
    return NextResponse.json(
      { message: err?.message || 'حدث خطأ أثناء تجهيز بوابة التقسيط' },
      { status: 500 },
    );
  }
}
