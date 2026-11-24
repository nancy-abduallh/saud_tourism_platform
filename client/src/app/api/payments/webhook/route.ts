import { NextRequest, NextResponse } from 'next/server';
import {
  getBookingByReference,
  getMoyasarServerConfig,
  markBookingPaid,
  markBookingPaymentFailed,
} from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json().catch(() => null);
    const paymentId = payload?.data?.id || payload?.id;
    const reference =
      payload?.data?.metadata?.booking_reference || payload?.metadata?.booking_reference;

    if (!paymentId) {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    const cfg = await getMoyasarServerConfig();
    if (!cfg.secretKey) {
      return NextResponse.json({ received: true, skipped: 'no_secret_key' }, { status: 200 });
    }

    // Authoritatively re-fetch payment from Moyasar API to avoid trusting unverified webhooks
    const authHeader = 'Basic ' + Buffer.from(`${cfg.secretKey}:`).toString('base64');
    const moyasarRes = await fetch(
      `https://api.moyasar.com/v1/payments/${encodeURIComponent(String(paymentId))}`,
      { headers: { Authorization: authHeader }, cache: 'no-store' },
    );
    const payment = await moyasarRes.json().catch(() => null);
    if (!moyasarRes.ok || !payment) {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    const ref = reference || payment?.metadata?.booking_reference;
    if (!ref) {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    const booking = await getBookingByReference(String(ref));
    if (!booking) {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    if (payment.status === 'paid' && Number(payment.amount) === Number(booking.totalSar) * 100) {
      await markBookingPaid(booking.reference, {
        paymentId: payment.id,
        paymentGateway: cfg.paymentMode === 'live' ? 'moyasar' : 'moyasar_test',
        paymentMethod: payment?.source?.company || payment?.source?.type || 'card',
        cardLast4:
          typeof payment?.source?.number === 'string' ? payment.source.number.slice(-4) : null,
      });
    } else if (payment.status === 'failed') {
      await markBookingPaymentFailed(booking.reference, payment.id);
    }

    return NextResponse.json({ received: true, ok: true });
  } catch (err) {
    console.error('Moyasar webhook error:', err);
    return NextResponse.json({ received: true }, { status: 200 });
  }
}
