export type BnplProviderId = 'tamara' | 'tabby' | 'mispay';

export type PaymentOption = 'online' | BnplProviderId | 'concierge';

export interface BnplProviderMeta {
  id: BnplProviderId;
  nameAr: string;
  nameEn: string;
  logo: string;
  logoBgClass: string;
  tagline: string;
  shortBadge: string;
  installmentsCount: number;
  description: string;
  features: string[];
  accentBorder: string;
  accentPill: string;
}

export interface PaymentConfigResponse {
  enabled: boolean;
  mode: 'test' | 'live';
  publishableKey: string;
  configured: boolean;
  allowPayLater: boolean;
  bnpl?: {
    tamara: { enabled: boolean; configured: boolean };
    tabby: { enabled: boolean; configured: boolean };
    mispay: { enabled: boolean; configured: boolean };
  };
}

export const BNPL_PARTNERS: Record<BnplProviderId, BnplProviderMeta> = {
  tamara: {
    id: 'tamara',
    nameAr: 'تمارا',
    nameEn: 'Tamara',
    logo: '/images/partners/tamara.jpg',
    logoBgClass: 'bg-white',
    tagline: 'قسّمها على 4 دفعات شهرية بدون فوائد',
    shortBadge: '4 دفعات • 0% فوائد',
    installmentsCount: 4,
    description:
      'ادفع ربع المبلغ اليوم والباقي على 3 أشهر متتالية بدون أي فوائد أو رسوم تأخير خفية، متوافق تماماً مع الضوابط الشرعية.',
    features: ['بدون فوائد أو رسوم 0%', 'متوافق مع الشريعة الإسلامية', 'موافقة فورية برقم الجوال'],
    accentBorder: 'border-amber-300/70 hover:border-amber-400',
    accentPill: 'bg-amber-50 text-amber-900 border-amber-200',
  },
  tabby: {
    id: 'tabby',
    nameAr: 'تابي',
    nameEn: 'Tabby',
    logo: '/images/partners/tabby.jpg',
    logoBgClass: 'bg-white',
    tagline: 'اشترِ الآن وادفع لاحقاً على 4 دفعات ميسّرة',
    shortBadge: '4 دفعات • بدون رسوم',
    installmentsCount: 4,
    description:
      'احجز رحلتك أو باقتك العلاجية فوراً وقسّط التكلفة على 4 دفعات شهرية متساوية باستخدام بطاقة مدى أو البطاقة الائتمانية.',
    features: ['تقسيط على 4 دفعات شهرية', 'بدون فوائد إضافية', 'مرونة سداد عبر تطبيق تابي'],
    accentBorder: 'border-emerald-300/70 hover:border-emerald-400',
    accentPill: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  },
  mispay: {
    id: 'mispay',
    nameAr: 'MISpay',
    nameEn: 'MISpay',
    logo: '/images/partners/mispay.png',
    logoBgClass: 'bg-[#6222D0]',
    tagline: 'تقسيط وطني مرن بدون فوائد عبر إم آي إس باي',
    shortBadge: 'تقسيط مرن • SAMA',
    installmentsCount: 4,
    description:
      'حلول تقسيط سعودية مرخصة تتيح لك تقسيم قيمة الباقات والعضوية على دفعات شهرية مريحة بموافقة رقمية سريعة وآمنة.',
    features: ['حل تمويلي سعودي مرخص', 'موافقة رقمية خلال ثوانٍ', 'دفعات شهرية ميسّرة 0%'],
    accentBorder: 'border-violet-300/70 hover:border-violet-400',
    accentPill: 'bg-violet-50 text-violet-900 border-violet-200',
  },
};

export const BNPL_PARTNERS_LIST: BnplProviderMeta[] = [
  BNPL_PARTNERS.tamara,
  BNPL_PARTNERS.tabby,
  BNPL_PARTNERS.mispay,
];

export interface InstantPaymentMethodLogo {
  id: 'mada' | 'apple-pay' | 'visa' | 'mastercard';
  name: string;
  nameAr: string;
  subtitle: string;
  logo: string;
}

export const INSTANT_PAYMENT_LOGOS: InstantPaymentMethodLogo[] = [
  {
    id: 'mada',
    name: 'mada',
    nameAr: 'مدى mada',
    subtitle: 'بطاقات البنوك السعودية',
    logo: '/images/partners/mada.svg',
  },
  {
    id: 'apple-pay',
    name: 'Apple Pay',
    nameAr: 'Apple Pay',
    subtitle: 'دفع سريع بلمسة واحدة',
    logo: '/images/partners/apple-pay.svg',
  },
  {
    id: 'visa',
    name: 'VISA',
    nameAr: 'VISA',
    subtitle: 'ائتمانية وخصم مباشر',
    logo: '/images/partners/visa.svg',
  },
  {
    id: 'mastercard',
    name: 'Mastercard',
    nameAr: 'Mastercard',
    subtitle: 'قبول عالمي فوري',
    logo: '/images/partners/mastercard.svg',
  },
];

export const PAYMENT_GATEWAY_LABEL: Record<string, string> = {
  moyasar: 'ميسر (مدى / Apple Pay / بطاقة)',
  moyasar_test: 'ميسر التجريبي',
  moyasar_sandbox_demo: 'محاكاة ميسر',
  tamara: 'تمارا (Tamara • 4 دفعات)',
  tabby: 'تابي (Tabby • 4 دفعات)',
  mispay: 'MISpay (تقسيط مرن)',
  concierge: 'عبر الكونسيرج',
};

export interface InstallmentStep {
  number: number;
  label: string;
  dueText: string;
  amountSar: number;
}

export function splitIntoInstallments(totalSar: number, count = 4): InstallmentStep[] {
  const safeTotal = Math.max(0, Number(totalSar) || 0);
  const perPart = Math.round((safeTotal / count) * 100) / 100;
  const labels = ['الدفعة الأولى', 'الدفعة الثانية', 'الدفعة الثالثة', 'الدفعة الرابعة'];
  const dueTexts = ['اليوم عند التأكيد', 'بعد 30 يوماً', 'بعد 60 يوماً', 'بعد 90 يوماً'];

  const steps: InstallmentStep[] = [];
  let accumulated = 0;

  for (let i = 0; i < count; i++) {
    const isLast = i === count - 1;
    const amount = isLast
      ? Math.max(0, Math.round((safeTotal - accumulated) * 100) / 100)
      : perPart;
    accumulated += amount;
    steps.push({
      number: i + 1,
      label: labels[i] || `الدفعة ${i + 1}`,
      dueText: dueTexts[i] || `بعد ${i * 30} يوماً`,
      amountSar: amount,
    });
  }

  return steps;
}
