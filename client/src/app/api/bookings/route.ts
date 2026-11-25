import { NextRequest, NextResponse } from 'next/server';
import { createBookingRecord, getMoyasarServerConfig, getPackages } from '@/lib/db';
import { DEFAULT_PACKAGES } from '@/lib/default-data';
import { VIP_ADDON_PRICE } from '@/lib/format';

const CLUB_MEMBERSHIP_PRICE_SAR = 100;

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
      bookingType,
    } = body;

    if (!fullName || !phone || !email) {
      return NextResponse.json(
        { message: 'يرجى تعبئة الاسم الكامل والبريد الإلكتروني ورقم الجوال' },
        { status: 400 },
      );
    }

    const isClubMembership = bookingType === 'club_membership';
    const reference =
      (isClubMembership ? 'SAC-' : 'SA-') +
      Math.random().toString(36).substring(2, 8).toUpperCase();
    const safeGuests = Math.max(1, Math.min(30, Number(guests) || 1));

    const isMedicalInquiry =
      !isClubMembership &&
      Number(totalSar) === 0 &&
      typeof notes === 'string' &&
      notes.includes('سياحة علاجية');

    let computedTotal = 0;
    let packageTitle = 'باقة سياحية فاخرة';
    let packageSlug = '';
    let finalNotes = notes ? String(notes).trim() : null;

    if (isClubMembership) {
      computedTotal = CLUB_MEMBERSHIP_PRICE_SAR * safeGuests;
      packageTitle = 'عضوية نادي SA السياحي (خصومات 40% - 50%)';
      packageSlug = 'club';
      const clubTag = `[اشتراك عضوية نادي SA السياحي] عدد الأفراد: ${safeGuests} × ${CLUB_MEMBERSHIP_PRICE_SAR} ر.س`;
      finalNotes = finalNotes ? `${clubTag} | ${finalNotes}` : clubTag;
    } else if (!isMedicalInquiry) {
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
      notes: finalNotes,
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
