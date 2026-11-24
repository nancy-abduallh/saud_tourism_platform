import { NextRequest, NextResponse } from 'next/server';
import { createBookingRecord, getMoyasarServerConfig, getPackages } from '@/lib/db';
import { DEFAULT_PACKAGES } from '@/lib/default-data';
import { VIP_ADDON_PRICE } from '@/lib/format';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      packageId,
      fullName,
      email,
      phone,
      startDate,
      guests = 1,
      vipAddon = false,
      notes,
      totalSar,
      paymentOption = 'online',
    } = body;

    if (!fullName || !phone || !email) {
      return NextResponse.json(
        { message: 'يرجى تعبئة الاسم الكامل والبريد الإلكتروني ورقم الجوال' },
        { status: 400 },
      );
    }

    const reference = 'SA-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const safeGuests = Math.max(1, Math.min(30, Number(guests) || 1));

    const isMedicalInquiry =
      Number(totalSar) === 0 && typeof notes === 'string' && notes.includes('سياحة علاجية');

    let computedTotal = 0;
    let packageTitle = 'باقة سياحية فاخرة';
    let packageSlug = '';

    if (!isMedicalInquiry) {
      const allPackages = await getPackages().catch(() => DEFAULT_PACKAGES);
      const pkg =
        allPackages.find((p) => p.id === Number(packageId)) ||
        DEFAULT_PACKAGES.find((p) => p.id === Number(packageId));

      if (pkg) {
        computedTotal = pkg.priceSar * safeGuests + (vipAddon ? VIP_ADDON_PRICE * safeGuests : 0);
        packageTitle = pkg.title;
        packageSlug = pkg.slug;
      } else if (Number(totalSar) > 0) {
        computedTotal = Number(totalSar);
      }
    }

    const paymentConfig = await getMoyasarServerConfig();
    const isOnlinePayment =
      !isMedicalInquiry && paymentOption === 'online' && paymentConfig.paymentEnabled && computedTotal > 0;

    const record = await createBookingRecord({
      reference,
      packageId: Number(packageId) || 1,
      packageTitle,
      packageSlug,
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      startDate: startDate || new Date().toISOString().split('T')[0],
      guests: safeGuests,
      vipAddon: Boolean(vipAddon),
      notes: notes ? String(notes).trim() : null,
      totalSar: computedTotal,
      paymentGateway: isOnlinePayment ? 'moyasar' : 'concierge',
      paymentStatus: isOnlinePayment ? 'PENDING' : 'UNPAID',
    });

    return NextResponse.json({
      ok: true,
      reference: record.reference,
      total: record.totalSar,
      amountHalalas: record.totalSar * 100,
      packageTitle,
      paymentConfig: {
        enabled: paymentConfig.paymentEnabled,
        mode: paymentConfig.paymentMode,
        publishableKey: paymentConfig.publishableKey,
        configured: Boolean(paymentConfig.publishableKey && paymentConfig.secretKey),
        allowPayLater: paymentConfig.allowPayLater,
      },
      message: isOnlinePayment
        ? 'تم تسجيل الحجز المبدئي، يرجى إتمام عملية الدفع لتأكيد الحجز فورياً.'
        : 'تم استلام طلب الحجز بنجاح، سيتواصل معك فريق الكونسيرج قريباً.',
    });
  } catch (err: any) {
    return NextResponse.json(
      { message: err?.message || 'حدث خطأ أثناء معالجة الحجز' },
      { status: 400 },
    );
  }
}
