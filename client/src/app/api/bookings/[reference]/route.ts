import { NextRequest, NextResponse } from 'next/server';
import { getBookingByReference } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ reference: string }> },
) {
  try {
    const { reference } = await context.params;
    const booking = await getBookingByReference(reference);
    if (!booking) {
      return NextResponse.json({ message: 'لم يتم العثور على الحجز' }, { status: 404 });
    }
    return NextResponse.json({
      reference: booking.reference,
      packageTitle: booking.packageTitle,
      packageSlug: booking.packageSlug,
      fullName: booking.fullName,
      startDate: booking.startDate,
      guests: booking.guests,
      vipAddon: booking.vipAddon,
      totalSar: booking.totalSar,
      status: booking.status,
      paymentStatus: booking.paymentStatus,
      paymentGateway: booking.paymentGateway,
      paymentId: booking.paymentId,
      paymentMethod: booking.paymentMethod,
      cardLast4: booking.cardLast4,
      paidAt: booking.paidAt,
      createdAt: booking.createdAt,
    });
  } catch (err: any) {
    return NextResponse.json(
      { message: err?.message || 'تعذر استرجاع بيانات الحجز' },
      { status: 500 },
    );
  }
}
