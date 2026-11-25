import { NextRequest, NextResponse } from 'next/server';
import {
  createBookingRecord,
  getBnplServerConfig,
  getMoyasarServerConfig,
  getPackages,
} from '@/lib/db';
import { DEFAULT_PACKAGES } from '@/lib/default-data';
import { VIP_ADDON_PRICE } from '@/lib/format';
import { BNPL_PARTNERS, type BnplProviderId } from '@/lib/payment-partners';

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

    const [paymentConfig, bnplConfig] = await Promise.all([
      getMoyasarServerConfig(),
      getBnplServerConfig(),
    ]);

    const isBnplOption =
      !isMedicalInquiry &&
      computedTotal > 0 &&
      (paymentOption === 'tamara' || paymentOption === 'tabby' || paymentOption === 'mispay');

    const bnplProvider = isBnplOption ? (paymentOption as BnplProviderId) : null;
    const isBnplEnabled =
      bnplProvider === 'tamara'
        ? bnplConfig.tamaraEnabled
        : bnplProvider === 'tabby'
          ? bnplConfig.tabbyEnabled
          : bnplProvider === 'mispay'
            ? bnplConfig.mispayEnabled
            : false;

    const isOnlinePayment =
      !isMedicalInquiry &&
      paymentOption === 'online' &&
      paymentConfig.paymentEnabled &&
      computedTotal > 0;

    const effectiveGateway =
      bnplProvider && isBnplEnabled
        ? bnplProvider
        : isOnlinePayment
          ? 'moyasar'
          : 'concierge';

    const effectivePaymentStatus =
      effectiveGateway === 'concierge' ? 'UNPAID' : 'PENDING';

    const effectiveMethod =
      bnplProvider && isBnplEnabled
        ? `${BNPL_PARTNERS[bnplProvider].nameAr} (4 دفعات)`
        : null;

    if (bnplProvider && isBnplEnabled) {
      const bnplTag = `[خيار التقسيط: ${BNPL_PARTNERS[bnplProvider].nameAr} (${BNPL_PARTNERS[bnplProvider].nameEn}) - 4 دفعات]`;
      finalNotes = finalNotes ? `${bnplTag} | ${finalNotes}` : bnplTag;
    }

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
      paymentGateway: effectiveGateway,
      paymentMethod: effectiveMethod,
      paymentStatus: effectivePaymentStatus,
    });

    return NextResponse.json({
      ok: true,
      reference: record.reference,
      total: record.totalSar,
      amountHalalas: record.totalSar * 100,
      packageTitle,
      paymentGateway: effectiveGateway,
      paymentConfig: {
        enabled: paymentConfig.paymentEnabled,
        mode: paymentConfig.paymentMode,
        publishableKey: paymentConfig.publishableKey,
        configured: Boolean(paymentConfig.publishableKey && paymentConfig.secretKey),
        allowPayLater: paymentConfig.allowPayLater,
        bnpl: {
          tamara: { enabled: bnplConfig.tamaraEnabled, configured: Boolean(bnplConfig.tamaraApiToken) },
          tabby: { enabled: bnplConfig.tabbyEnabled, configured: Boolean(bnplConfig.tabbyPublicKey && bnplConfig.tabbySecretKey) },
          mispay: { enabled: bnplConfig.mispayEnabled, configured: Boolean(bnplConfig.mispayAppId && bnplConfig.mispayAppSecret) },
        },
      },
      message:
        bnplProvider && isBnplEnabled
          ? `تم تسجيل الطلب المبدئي، يرجى استكمال تأكيد التقسيط عبر ${BNPL_PARTNERS[bnplProvider].nameAr}.`
          : isOnlinePayment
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
