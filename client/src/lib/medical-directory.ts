export type FacilityType = 'government' | 'private' | 'center';

export interface MedicalProcedure {
  name: string;
  specialty: string;
  priceSar: number;
  priceNote?: string;
}

export interface MedicalFacility {
  id: string;
  name: string;
  type: FacilityType;
  regionId:
    | 'riyadh'
    | 'red-sea'
    | 'abha'
    | 'ahsa'
    | 'taif'
    | 'alula'
    | 'rub-al-khali'
    | 'other-regions';
  city: string;
  district: string;
  accreditation: string;
  rating: number;
  summary: string;
  procedures: MedicalProcedure[];
}

export const FACILITY_TYPE_LABEL: Record<FacilityType, string> = {
  government: 'مستشفى حكومي ومرجعي',
  private: 'مستشفى خاص',
  center: 'مركز طبي متخصص',
};

export const QUICK_PROCEDURE_FILTERS = [
  'الكل',
  'زراعة الشعر',
  'جراحات التجميل',
  'طب الأسنان',
  'العيون والليزك',
  'العظام والمفاصل',
  'الفحص الشامل',
  'الجلدية والليزر',
  'العلاج الطبيعي والسبا',
  'السمنة والمناظير',
  'القلب والأوعية',
];

export const MEDICAL_FACILITIES: MedicalFacility[] = [
  /* ============================================================================
     1. الرياض — أفضل 20 مستشفى حكومي وخاص (10 حكومي/مرجعي + 10 خاص)
     ============================================================================ */
  {
    id: 'ryd-hosp-1',
    name: 'مستشفى الملك فيصل التخصصي ومركز الأبحاث',
    type: 'government',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي المعذر',
    accreditation: 'JCI • CBAHI • Magnet',
    rating: 5.0,
    summary: 'المرجع الطبي الأول في الشرق الأوسط لزراعة الأعضاء والأورام وجراحات القلب الدقيقة (يستقبل الحالات الدولية عبر مركز الأعمال).',
    procedures: [
      { name: 'الفحص الطبي التشخيصي المتقدم (دولي)', specialty: 'الفحص الشامل', priceSar: 8500, priceNote: 'ابتداءً من' },
      { name: 'استشارة وجراحات القلب والأوعية', specialty: 'القلب والأوعية', priceSar: 25000, priceNote: 'ابتداءً من' },
      { name: 'استشارة أورام وجراحات دقيقة', specialty: 'الجراحات الدقيقة', priceSar: 15000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-2',
    name: 'مدينة الملك فهد الطبية',
    type: 'government',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي السليمانية',
    accreditation: 'CBAHI • JCI',
    rating: 4.9,
    summary: 'من أكبر المدن الطبية في المنطقة العربية وتضم مراكز متخصصة في العلوم العصبية والقلب والأورام وإعادة التأهيل.',
    procedures: [
      { name: 'برنامج إعادة التأهيل العصبي والحركي', specialty: 'العلاج الطبيعي والسبا', priceSar: 9000, priceNote: 'برنامج علاجي' },
      { name: 'قسطرة وعناية القلب التخصصية', specialty: 'القلب والأوعية', priceSar: 18000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-3',
    name: 'مدينة الملك عبدالعزيز الطبية (الحرس الوطني)',
    type: 'government',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'خشم العان',
    accreditation: 'JCI • CBAHI',
    rating: 4.9,
    summary: 'صرح طبي عالمي متميز في جراحات العظام والمفاصل الكبرى وجراحات القلب والتخصصات الحرجة.',
    procedures: [
      { name: 'استبدال مفصل الركبة أو الورك التخصصي', specialty: 'العظام والمفاصل', priceSar: 32000, priceNote: 'تقديري عبر مركز الأعمال' },
      { name: 'الفحص التنفيذي المتكامل', specialty: 'الفحص الشامل', priceSar: 5500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-4',
    name: 'مدينة الأمير سلطان الطبية العسكرية',
    type: 'government',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الضباط',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'منظومة طبية متطورة تضم مراكز رائدة في جراحات العمود الفقري وزراعة القوقعة وطب القلب.',
    procedures: [
      { name: 'تقييم وعلاج إصابات العمود الفقري', specialty: 'العظام والمفاصل', priceSar: 14000, priceNote: 'ابتداءً من' },
      { name: 'برنامج القلب الوقائي', specialty: 'القلب والأوعية', priceSar: 6500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-5',
    name: 'مستشفى الملك خالد الجامعي (جامعة الملك سعود)',
    type: 'government',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الجامعة',
    accreditation: 'CBAHI • Accreditation Canada',
    rating: 4.8,
    summary: 'مستشفى تعليمي وبحثي عريق يضم نخبة استشاريي المملكة في كافة التخصصات الباطنية والجراحية.',
    procedures: [
      { name: 'عيادة السمنة والمناظير المتقدمة', specialty: 'السمنة والمناظير', priceSar: 16000, priceNote: 'تقديري' },
      { name: 'تأهيل المفاصل والطب الرياضي', specialty: 'العظام والمفاصل', priceSar: 6000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-6',
    name: 'مدينة الملك سعود الطبية',
    type: 'government',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي عليشة',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'أعرق المدن الطبية في العاصمة وتشتهر بوحدات الإصابات والحوادث وجراحات التجميل الترميمية وطب الأسنان.',
    procedures: [
      { name: 'الجراحة التجميلية والترميمية', specialty: 'جراحات التجميل', priceSar: 18000, priceNote: 'تقديري' },
      { name: 'مركز تأهيل الإصابات والعظام', specialty: 'العظام والمفاصل', priceSar: 7500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-7',
    name: 'مستشفى الملك خالد التخصصي للعيون',
    type: 'government',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'أم الحمام',
    accreditation: 'JCI • CBAHI',
    rating: 5.0,
    summary: 'أكبر صرح متخصص في طب وجراحة العيون والشبكية وزراعة القرنية وتصحيح الإبصار في المنطقة.',
    procedures: [
      { name: 'عمليات الليزك وتصحيح الإبصار المتقدم', specialty: 'العيون والليزك', priceSar: 7500, priceNote: 'عبر مركز الأعمال' },
      { name: 'جراحة الشبكية وزراعة القرنية', specialty: 'العيون والليزك', priceSar: 22000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-8',
    name: 'مستشفى قوى الأمن بالرياض',
    type: 'government',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الضباط',
    accreditation: 'JCI • CBAHI',
    rating: 4.8,
    summary: 'مستشفى مرجعي معتمد دولياً يتميز بأقسام الجراحة العامة والباطنة وطب العيون والأسنان.',
    procedures: [
      { name: 'فحص شامل ومختبرات متقدمة', specialty: 'الفحص الشامل', priceSar: 4500, priceNote: 'ابتداءً من' },
      { name: 'علاج وجراحة الأسنان والفكين', specialty: 'طب الأسنان', priceSar: 7000, priceNote: 'تقديري' },
    ],
  },
  {
    id: 'ryd-hosp-9',
    name: 'مستشفى الأمير محمد بن عبدالعزيز',
    type: 'government',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الروابي',
    accreditation: 'CBAHI',
    rating: 4.7,
    summary: 'مستشفى مرجعي حديث شرق الرياض يغطي جراحات المناظير والعظام والطوارئ التخصصية.',
    procedures: [
      { name: 'جراحات المناظير والباطنة', specialty: 'السمنة والمناظير', priceSar: 12000, priceNote: 'تقديري' },
      { name: 'برنامج العلاج الطبيعي المكثف', specialty: 'العلاج الطبيعي والسبا', priceSar: 4000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-10',
    name: 'مستشفى الملك سلمان بن عبدالعزيز',
    type: 'government',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'العريجاء',
    accreditation: 'CBAHI',
    rating: 4.7,
    summary: 'مستشفى حكومي متكامل غرب الرياض يقدم خدمات العناية المركزة وجراحات اليوم الواحد والعيون.',
    procedures: [
      { name: 'فحص طبي وقائي متكامل', specialty: 'الفحص الشامل', priceSar: 3200, priceNote: 'تقديري' },
      { name: 'رعاية وعلاج المياه البيضاء للعيون', specialty: 'العيون والليزك', priceSar: 6500, priceNote: 'تقديري' },
    ],
  },
  {
    id: 'ryd-hosp-11',
    name: 'مستشفى الدكتور سليمان الحبيب - التخصصي',
    type: 'private',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الرحمانية - التخصصي',
    accreditation: 'JCI • CAP • HIMSS 7',
    rating: 5.0,
    summary: 'مستشفى رقمي متكامل بمستوى ضيافة فاخرة، يضم مراكز لجراحة التجميل وزراعة الشعر والقلب والعظام.',
    procedures: [
      { name: 'جراحات التجميل ونحت القوام', specialty: 'جراحات التجميل', priceSar: 20000, priceNote: 'ابتداءً من' },
      { name: 'زراعة الشعر بالروبوت والاقتطاف', specialty: 'زراعة الشعر', priceSar: 12000, priceNote: 'ابتداءً من' },
      { name: 'باقة الفحص الطبي الشامل VIP', specialty: 'الفحص الشامل', priceSar: 4500, priceNote: 'فوري' },
    ],
  },
  {
    id: 'ryd-hosp-12',
    name: 'مستشفى الدكتور سليمان الحبيب - الريان',
    type: 'private',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الريان',
    accreditation: 'JCI • CBAHI',
    rating: 4.9,
    summary: 'صرح طبي خاص رائد في جراحات السمنة والمفاصل الصناعية وطب العيون والولادة.',
    procedures: [
      { name: 'عملية تكميم المعدة بالمنظار', specialty: 'السمنة والمناظير', priceSar: 22000, priceNote: 'شامل الإقامة' },
      { name: 'تبديل مفصل الركبة بالروبوت', specialty: 'العظام والمفاصل', priceSar: 38000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-13',
    name: 'مستشفى المملكة والعيادات الاستشارية',
    type: 'private',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الربيع',
    accreditation: 'JCI • CBAHI',
    rating: 4.9,
    summary: 'أحد أفخم المستشفيات الخاصة بشمال الرياض، مشهور بأجنحة كبار الشخصيات والتجميل والعظام.',
    procedures: [
      { name: 'شد الوجه والعمليات التجميلية الدقيقة', specialty: 'جراحات التجميل', priceSar: 22000, priceNote: 'ابتداءً من' },
      { name: 'باقة الفحص الدوري لكبار الشخصيات', specialty: 'الفحص الشامل', priceSar: 5200, priceNote: 'مع جناح خاص' },
    ],
  },
  {
    id: 'ryd-hosp-14',
    name: 'مستشفى دلة - النخيل',
    type: 'private',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي النخيل',
    accreditation: 'JCI • CBAHI',
    rating: 4.9,
    summary: 'اسم طبي عريق في الرياض يقدم خدمات القلب والأطفال والعيون والتجميل بأحدث التجهيزات.',
    procedures: [
      { name: 'تجميل الأنف ونحت الوجه', specialty: 'جراحات التجميل', priceSar: 19500, priceNote: 'ابتداءً من' },
      { name: 'علاج وجراحات القلب والقسطرة', specialty: 'القلب والأوعية', priceSar: 24000, priceNote: 'ابتداءً من' },
      { name: 'تصحيح النظر بالفيمتو ليزك', specialty: 'العيون والليزك', priceSar: 6800, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-15',
    name: 'مستشفى المركز التخصصي الطبي (SMC)',
    type: 'private',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'طريق الملك فهد - العليا',
    accreditation: 'JCI • CBAHI • ACI',
    rating: 4.9,
    summary: 'أكبر مستشفى خاص وسط الرياض، يتميز بمركز متكامل للتجميل وجراحة السمنة والمفاصل والقلب.',
    procedures: [
      { name: 'شفط الدهون ونحت القوام بالفيزر', specialty: 'جراحات التجميل', priceSar: 20000, priceNote: 'ابتداءً من' },
      { name: 'زراعة الشعر للرجال والنساء', specialty: 'زراعة الشعر', priceSar: 10500, priceNote: 'ابتداءً من' },
      { name: 'الفحص الطبي التنفيذي الشامل', specialty: 'الفحص الشامل', priceSar: 3900, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-16',
    name: 'المستشفى السعودي الألماني - الرياض',
    type: 'private',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الصحافة',
    accreditation: 'JCI • CBAHI',
    rating: 4.8,
    summary: 'مجمع طبي ضخم بشمال الرياض يضم استشاريين في جراحة العظام والأعصاب والتجميل والسمنة.',
    procedures: [
      { name: 'جراحة السمنة وتكميم المعدة', specialty: 'السمنة والمناظير', priceSar: 19000, priceNote: 'ابتداءً من' },
      { name: 'جراحات التجميل والترميم', specialty: 'جراحات التجميل', priceSar: 18500, priceNote: 'ابتداءً من' },
      { name: 'جراحات العمود الفقري والمفاصل', specialty: 'العظام والمفاصل', priceSar: 26000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-17',
    name: 'مستشفى الحمادي - النزهة',
    type: 'private',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي النزهة',
    accreditation: 'CBAHI • ACI',
    rating: 4.8,
    summary: 'سلسلة مستشفيات عريقة بالرياض تقدم رعاية متميزة في الباطنة والعظام والأسنان والجلدية.',
    procedures: [
      { name: 'فحص طبي شامل وتحاليل شاملة', specialty: 'الفحص الشامل', priceSar: 3000, priceNote: 'ابتداءً من' },
      { name: 'علاج وجراحة المفاصل والكسور', specialty: 'العظام والمفاصل', priceSar: 15000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-18',
    name: 'مستشفى المواساة - الرياض',
    type: 'private',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي قرطبة',
    accreditation: 'JCI • CBAHI',
    rating: 4.9,
    summary: 'مستشفى حديث جداً شرق الرياض يتميز بتقنيات القسطرة، الجراحة الروبوتية، وطب العيون والأسنان.',
    procedures: [
      { name: 'ابتسامة هوليود وزراعة الأسنان', specialty: 'طب الأسنان', priceSar: 11000, priceNote: 'ابتداءً من' },
      { name: 'الفحص الطبي الوقائي الشامل', specialty: 'الفحص الشامل', priceSar: 3600, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-19',
    name: 'مستشفى رعاية الرياض (Care National)',
    type: 'private',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الروابي',
    accreditation: 'JCI • CBAHI',
    rating: 4.8,
    summary: 'مستشفى متخصص بجراحات اليوم الواحد والعناية الحرجة وتأهيل العظام وطب العيون.',
    procedures: [
      { name: 'تأهيل الإصابات الرياضية والعلاج الطبيعي', specialty: 'العلاج الطبيعي والسبا', priceSar: 4500, priceNote: 'باقة 10 جلسات' },
      { name: 'جراحات المياه البيضاء وتصحيح النظر', specialty: 'العيون والليزك', priceSar: 7200, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-hosp-20',
    name: 'مستشفى آستر سند (Aster Sanad)',
    type: 'private',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الحمراء',
    accreditation: 'JCI • CBAHI',
    rating: 4.8,
    summary: 'مستشفى دولي متكامل يقدم خدمات الجراحة التجميلية، السمنة، الباطنة، وعيادات الأسنان.',
    procedures: [
      { name: 'نحت القوام والتجميل الجراحي', specialty: 'جراحات التجميل', priceSar: 18000, priceNote: 'ابتداءً من' },
      { name: 'الفحص الصحي السنوي الشامل', specialty: 'الفحص الشامل', priceSar: 2800, priceNote: 'ابتداءً من' },
    ],
  },

  /* ============================================================================
     2. الرياض — أفضل 20 مركز طبي متخصص (زراعة شعر، تجميل، أسنان، عيون، عافية)
     ============================================================================ */
  {
    id: 'ryd-ctr-1',
    name: 'عيادات بادرا لزراعة الشعر بالرياض',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي العليا',
    accreditation: 'ترخيص وزارة الصحة • CBAHI',
    rating: 4.9,
    summary: 'المركز الرائد إقليمياً في زراعة الشعر بتقنيتي الاقتطاف FUE وأقلام تشوي DHI للرأس واللحية والحواجب.',
    procedures: [
      { name: 'زراعة الشعر بتقنية FUE / DHI', specialty: 'زراعة الشعر', priceSar: 10000, priceNote: 'شامل التحاليل والمتابعة' },
      { name: 'زراعة شعر اللحية والشارب', specialty: 'زراعة الشعر', priceSar: 9500, priceNote: 'ابتداءً من' },
      { name: 'جلسات البلازما والخلايا الجذعية للشعر', specialty: 'زراعة الشعر', priceSar: 1800, priceNote: 'للجلسة' },
    ],
  },
  {
    id: 'ryd-ctr-2',
    name: 'عيادات ميد آرت (MedArt) للتجميل وزراعة الشعر',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'طريق الملك فهد',
    accreditation: 'CBAHI • ترخيص وزارة الصحة',
    rating: 4.9,
    summary: 'مركز تجميلي فاخر يجمع نخبة جراحي التجميل وأخصائيي زراعة الشعر والليزر العلاجي.',
    procedures: [
      { name: 'زراعة الشعر الطبيعي للرجال والنساء', specialty: 'زراعة الشعر', priceSar: 10000, priceNote: 'ابتداءً من' },
      { name: 'جراحات التجميل وشد ونحت القوام', specialty: 'جراحات التجميل', priceSar: 20000, priceNote: 'ابتداءً من' },
      { name: 'تجميل الوجه بالفيلر والليزر الكربوني', specialty: 'الجلدية والليزر', priceSar: 3200, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-3',
    name: 'عيادات أدمة للجلدية وزراعة الشعر والتجميل',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'طريق التحلية / التخصصي',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'من أعرق المراكز الطبية التخصصية في الرياض لجراحات التجميل والجلدية وزراعة الشعر بإشراف استشاريين.',
    procedures: [
      { name: 'زراعة الشعر الجراحية الدقيقة', specialty: 'زراعة الشعر', priceSar: 11500, priceNote: 'ابتداءً من' },
      { name: 'تجميل الأنف وشد الجفون والوجه', specialty: 'جراحات التجميل', priceSar: 22000, priceNote: 'ابتداءً من' },
      { name: 'علاج البشرة والندبات بالليزر', specialty: 'الجلدية والليزر', priceSar: 2500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-4',
    name: 'عيادات غلامور (Glamour) لزراعة الشعر والتجميل',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الورود',
    accreditation: 'ترخيص وزارة الصحة',
    rating: 4.8,
    summary: 'مركز متخصص في استعادة كثافة الشعر بتقنية السفير وعلاج الصلع الوراثي وتجميل الوجه.',
    procedures: [
      { name: 'زراعة الشعر بتقنية السفير (Sapphire)', specialty: 'زراعة الشعر', priceSar: 10000, priceNote: 'باقة متكاملة' },
      { name: 'شد البشرة بالهايفو وتقنيات النضارة', specialty: 'الجلدية والليزر', priceSar: 3800, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-5',
    name: 'عيادات رويال التخصصية لزراعة الشعر والتجميل',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي حطين',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'مركز راقٍ بشمال الرياض يقدم زراعة الشعر بتقنية DHI وعمليات التجميل ونحت الجسم.',
    procedures: [
      { name: 'زراعة الشعر بتقنية أقلام تشوي DHI', specialty: 'زراعة الشعر', priceSar: 10500, priceNote: 'ابتداءً من' },
      { name: 'عمليات التجميل وشفط الدهون', specialty: 'جراحات التجميل', priceSar: 20000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-6',
    name: 'مجمع ديزاينرز كلينك (Designers Clinic)',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي العليا',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'مجمع تجميلي متكامل يشتهر بجراحات التجميل وتصميم الابتسامة وزراعة الشعر.',
    procedures: [
      { name: 'عمليات التجميل المتقدمة للوجه والجسم', specialty: 'جراحات التجميل', priceSar: 20000, priceNote: 'ابتداءً من' },
      { name: 'زراعة الشعر بدون حلاقة للنساء والرجال', specialty: 'زراعة الشعر', priceSar: 10000, priceNote: 'ابتداءً من' },
      { name: 'ابتسامة هوليود بتقنية التصميم الرقمي', specialty: 'طب الأسنان', priceSar: 12000, priceNote: 'فك كامل' },
    ],
  },
  {
    id: 'ryd-ctr-7',
    name: 'عيادات أوباجي ميدي سبا بالرياض',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي العليا',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'وجهة النخبة للعناية بالبشرة والجراحة التجميلية والعلاجات التجميلية غير الجراحية.',
    procedures: [
      { name: 'جراحات شد الوجه والرقبة التجميلية', specialty: 'جراحات التجميل', priceSar: 24000, priceNote: 'ابتداءً من' },
      { name: 'تجديد البشرة بالليزر والبلازما الذهبية', specialty: 'الجلدية والليزر', priceSar: 4200, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-8',
    name: 'مركز مغربي للعيون والأسنان بالرياض',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'طريق الملك عبدالعزيز',
    accreditation: 'JCI • CBAHI',
    rating: 5.0,
    summary: 'أشهر سلسلة مراكز متخصصة في جراحات العيون والليزك وزراعة وتجميل الأسنان في المملكة.',
    procedures: [
      { name: 'تصحيح النظر بالفيمتو ليزك', specialty: 'العيون والليزك', priceSar: 6500, priceNote: 'للعينين' },
      { name: 'زراعة العدسات وتقنية الفيمتو سمايل', specialty: 'العيون والليزك', priceSar: 11500, priceNote: 'ابتداءً من' },
      { name: 'زراعة الأسنان الألمانية السويسرية', specialty: 'طب الأسنان', priceSar: 5500, priceNote: 'للسن الواحد' },
    ],
  },
  {
    id: 'ryd-ctr-9',
    name: 'عيادات سيجال لطب وتجميل الأسنان',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'طريق التخصصي',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'مركز متخصص رائد في تجميل الأسنان، الفينير الفائق الدقة، وتقويم الأسنان الشفاف.',
    procedures: [
      { name: 'عدسات الأسنان التجميلية (ابتسامة هوليود)', specialty: 'طب الأسنان', priceSar: 14000, priceNote: 'ابتداءً من' },
      { name: 'تقويم الأسنان الشفاف (Invisalign)', specialty: 'طب الأسنان', priceSar: 11000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-10',
    name: 'عيادات رام الطبية - الرياض',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'عدة فروع (العليا والروضة)',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'مجمع طبي شامل في الجلدية والليزر وزراعة الشعر وتجميل الأسنان بأسعار تنافسية.',
    procedures: [
      { name: 'زراعة الشعر بالاقتطاف الحديث', specialty: 'زراعة الشعر', priceSar: 10000, priceNote: 'شامل البلازما' },
      { name: 'تجميل الأسنان والفينير', specialty: 'طب الأسنان', priceSar: 9500, priceNote: 'ابتداءً من' },
      { name: 'إزالة التصبغات وتجميل البشرة', specialty: 'الجلدية والليزر', priceSar: 1800, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-11',
    name: 'مراكز إيليت لطب وزراعة الأسنان (Elite Dental)',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي العليا',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'مجمع أسنان نخبوي يقدم زراعة الأسنان الفورية وتجميل الابتسامة بأعلى دقة رقمية.',
    procedures: [
      { name: 'زراعة الأسنان الفورية الرقمية', specialty: 'طب الأسنان', priceSar: 6000, priceNote: 'للسن' },
      { name: 'ابتسامة هوليود الخزفية VIP', specialty: 'طب الأسنان', priceSar: 13500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-12',
    name: 'مراكز كايا سكين كلينك بالرياض (Kaya Clinic)',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي السليمانية',
    accreditation: 'ترخيص وزارة الصحة',
    rating: 4.8,
    summary: 'سلسلة مراكز متخصصة في طب الجلدية التجميلي، شد البشرة، وعلاج تساقط الشعر.',
    procedures: [
      { name: 'نحت الجسم والتبريد العلاجي للدهون', specialty: 'الجلدية والليزر', priceSar: 4500, priceNote: 'للبرنامج' },
      { name: 'جلسات تحفيز نمو الشعر المتقدمة', specialty: 'زراعة الشعر', priceSar: 2500, priceNote: 'باقة جلسات' },
    ],
  },
  {
    id: 'ryd-ctr-13',
    name: 'عيادات ديرما (Derma Clinic) للجلدية والتجميل',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي السليمانية - التحلية',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'تُعد من الرواد في الجراحات التجميلية للوجه والبشرة وعلاج الأمراض الجلدية بالليزر.',
    procedures: [
      { name: 'عمليات التجميل الجراحية للوجه والأنف', specialty: 'جراحات التجميل', priceSar: 20000, priceNote: 'ابتداءً من' },
      { name: 'علاج الندبات وآثار الحبوب بالليزر', specialty: 'الجلدية والليزر', priceSar: 3200, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-14',
    name: 'مجمعات أندلسية لطب وتجميل الأسنان',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي العقيق',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'مجمع متخصص في زراعة الأسنان، علاج الجذور بالميكروسكوب، وتجميل الابتسامة للعائلات.',
    procedures: [
      { name: 'تجميل الأسنان والعدسات الكاملة', specialty: 'طب الأسنان', priceSar: 11500, priceNote: 'ابتداءً من' },
      { name: 'زراعة الأسنان الموجهة بالحاسوب', specialty: 'طب الأسنان', priceSar: 5800, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-15',
    name: 'عيادات هورايزن لطب وتجميل الأسنان',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي المروج',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'عيادات حديثة بشمال الرياض متخصصة في التقويم الشفاف والفينير وزراعة الأسنان.',
    procedures: [
      { name: 'تقويم الأسنان الشفاف', specialty: 'طب الأسنان', priceSar: 10500, priceNote: 'ابتداءً من' },
      { name: 'الفينير الرقمي وتبييض الليزر', specialty: 'طب الأسنان', priceSar: 12000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-16',
    name: 'مركز إمج (Image Dental) للأسنان والزراعة',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي المحمدية',
    accreditation: 'ترخيص وزارة الصحة',
    rating: 4.8,
    summary: 'مركز تجميل أسنان متخصص يعتمد التصوير ثلاثي الأبعاد لتصميم الابتسامة وزراعة الأسنان.',
    procedures: [
      { name: 'زراعة الأسنان ثلاثية الأبعاد', specialty: 'طب الأسنان', priceSar: 5500, priceNote: 'ابتداءً من' },
      { name: 'تبييض وتوريد اللثة بالليزر', specialty: 'طب الأسنان', priceSar: 1900, priceNote: 'للجلسة' },
    ],
  },
  {
    id: 'ryd-ctr-17',
    name: 'مركز الحكماء التخصصي للعيون وتصحيح الإبصار',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي السليمانية',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'مركز استشاري متكامل لعمليات تصحيح الإبصار بالليزر وعلاج القرنية المخروطية.',
    procedures: [
      { name: 'الليزك التفصيلي وتصحيح الإبصار', specialty: 'العيون والليزك', priceSar: 5500, priceNote: 'للعينين' },
      { name: 'تثبيت وزراعة حلقات القرنية', specialty: 'العيون والليزك', priceSar: 9000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ryd-ctr-18',
    name: 'مركز فيزيوكير (PhysioCare) للتأهيل والعلاج الطبيعي',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي الملقا',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'مركز رائد للعلاج الطبيعي، تأهيل ما بعد جراحات العظام، وعلاج إصابات الملاعب والظهر.',
    procedures: [
      { name: 'برنامج تأهيل المفاصل وإصابات الملاعب', specialty: 'العلاج الطبيعي والسبا', priceSar: 4200, priceNote: '10 جلسات' },
      { name: 'علاج آلام العمود الفقري بدون جراحة', specialty: 'العظام والمفاصل', priceSar: 3500, priceNote: 'للبرنامج' },
    ],
  },
  {
    id: 'ryd-ctr-19',
    name: 'مركز الحي الدبلوماسي للعافية والفحص التنفيذي',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'الحي الدبلوماسي',
    accreditation: 'CBAHI • ترخيص وزارة الصحة',
    rating: 5.0,
    summary: 'ملاذ صحي راقٍ يقدم الفحص الوقائي التنفيذي وبرامج التعافي والاستشفاء في قلب السفارات.',
    procedures: [
      { name: 'الفحص الطبي التنفيذي الشامل VIP', specialty: 'الفحص الشامل', priceSar: 4500, priceNote: 'نتائج في نفس اليوم' },
      { name: 'برنامج الاستشفاء والتعافي والسبا الطبي', specialty: 'العلاج الطبيعي والسبا', priceSar: 6200, priceNote: '3 أيام' },
    ],
  },
  {
    id: 'ryd-ctr-20',
    name: 'مركز تداوي وذرية الطبي التخصصي',
    type: 'center',
    regionId: 'riyadh',
    city: 'الرياض',
    district: 'حي العليا - التخصصي',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'مركز متخصص في طب الخصوبة والفحوصات الجينية المتقدمة وجراحات اليوم الواحد.',
    procedures: [
      { name: 'برامج الخصوبة والحقن المجهري المتقدمة', specialty: 'التخصصات الدقيقة', priceSar: 16500, priceNote: 'ابتداءً من' },
      { name: 'الفحص الوراثي والجيني الوقائي', specialty: 'الفحص الشامل', priceSar: 4800, priceNote: 'ابتداءً من' },
    ],
  },

  /* ============================================================================
     3. ساحل البحر الأحمر وجدة (مستشفيات ومراكز طبية متخصصة)
     ============================================================================ */
  {
    id: 'jed-1',
    name: 'مستشفى الدكتور سليمان فقيه (جدة)',
    type: 'private',
    regionId: 'red-sea',
    city: 'جدة',
    district: 'حي الحمراء - طريق فلسطين',
    accreditation: 'JCI • CBAHI • Magnet',
    rating: 5.0,
    summary: 'أحد أعرق المستشفيات الخاصة بالمملكة والرائد في التجميل والقلب والأورام والطب البحري.',
    procedures: [
      { name: 'جراحات التجميل ونحت القوام', specialty: 'جراحات التجميل', priceSar: 20000, priceNote: 'ابتداءً من' },
      { name: 'الفحص الطبي الشامل للمسافرين VIP', specialty: 'الفحص الشامل', priceSar: 4200, priceNote: 'ابتداءً من' },
      { name: 'جراحة المناظير وتكميم المعدة', specialty: 'السمنة والمناظير', priceSar: 21000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'jed-2',
    name: 'المركز الطبي الدولي (IMC) بجدة',
    type: 'private',
    regionId: 'red-sea',
    city: 'جدة',
    district: 'حي الرويس',
    accreditation: 'JCI • Planetree • CBAHI',
    rating: 5.0,
    summary: 'نموذج عالمي للرعاية الشمولية الشافية والضيافة العلاجية الفاخرة المعتمدة من Planetree.',
    procedures: [
      { name: 'برنامج الاستشفاء الشمولي والفحص الكامل', specialty: 'الفحص الشامل', priceSar: 5500, priceNote: 'شامل التقييم' },
      { name: 'تأهيل العظام والمفاصل والعلاج المائي', specialty: 'العظام والمفاصل', priceSar: 8500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'jed-3',
    name: 'مستشفى الملك فيصل التخصصي ومركز الأبحاث (جدة)',
    type: 'government',
    regionId: 'red-sea',
    city: 'جدة',
    district: 'حي الروضة',
    accreditation: 'JCI • CBAHI',
    rating: 5.0,
    summary: 'المرجع الحكومي الرئيسي بالمنطقة الغربية لعلاج الحالات المعقدة وزراعة الأعضاء والأورام.',
    procedures: [
      { name: 'استشارة الجراحات الدقيقة والأورام', specialty: 'القلب والأوعية', priceSar: 20000, priceNote: 'مركز الأعمال' },
    ],
  },
  {
    id: 'jed-4',
    name: 'المستشفى السعودي الألماني (جدة)',
    type: 'private',
    regionId: 'red-sea',
    city: 'جدة',
    district: 'حي الزهراء',
    accreditation: 'JCI • CBAHI',
    rating: 4.8,
    summary: 'مستشفى كبير بشمال جدة يتميز بأقسام التجميل والعظام والسمنة والطوارئ 24/7.',
    procedures: [
      { name: 'جراحات التجميل والوجه', specialty: 'جراحات التجميل', priceSar: 19000, priceNote: 'ابتداءً من' },
      { name: 'تكميم المعدة بالمنظار', specialty: 'السمنة والمناظير', priceSar: 18500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'jed-5',
    name: 'عيادات أوباجي وبادرا للتجميل وزراعة الشعر (جدة)',
    type: 'center',
    regionId: 'red-sea',
    city: 'جدة',
    district: 'طريق الملك / التحلية',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'مركز متخصص في جدة لزراعة الشعر الطبيعي FUE/DHI، شد الوجه، ونحت القوام.',
    procedures: [
      { name: 'زراعة الشعر بتقنية FUE / DHI', specialty: 'زراعة الشعر', priceSar: 10000, priceNote: 'ابتداءً من' },
      { name: 'جراحات التجميل ونحت القوام', specialty: 'جراحات التجميل', priceSar: 20000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'jed-6',
    name: 'مستشفيات ومراكز مغربي للعيون والأسنان (جدة)',
    type: 'center',
    regionId: 'red-sea',
    city: 'جدة',
    district: 'طريق المدينة / الكورنيش',
    accreditation: 'JCI • CBAHI',
    rating: 4.9,
    summary: 'المقر العريق لطب العيون وتصحيح النظر وزراعة الأسنان التجميلية بعروس البحر الأحمر.',
    procedures: [
      { name: 'تصحيح الإبصار بالفيمتو ليزك', specialty: 'العيون والليزك', priceSar: 6200, priceNote: 'للعينين' },
      { name: 'ابتسامة هوليود وزراعة الأسنان', specialty: 'طب الأسنان', priceSar: 12000, priceNote: 'ابتداءً من' },
    ],
  },

  /* ============================================================================
     4. أبها ومنطقة عسير (مستشفيات ومراكز الاستشفاء)
     ============================================================================ */
  {
    id: 'abh-1',
    name: 'مستشفى عسير المركزي',
    type: 'government',
    regionId: 'abha',
    city: 'أبها',
    district: 'حي المنسك',
    accreditation: 'CBAHI',
    rating: 4.9,
    summary: 'المستشفى المرجعي الحكومي الأكبر في المنطقة الجنوبية لمختلف الجراحات الدقيقة والطوارئ.',
    procedures: [
      { name: 'التقييم الطبي للقلب والجهاز التنفسي', specialty: 'القلب والأوعية', priceSar: 4500, priceNote: 'تقديري' },
    ],
  },
  {
    id: 'abh-2',
    name: 'مستشفى أبها الخاص العالمي',
    type: 'private',
    regionId: 'abha',
    city: 'أبها',
    district: 'المحالة - طريق الملك فهد',
    accreditation: 'JCI • CBAHI',
    rating: 4.9,
    summary: 'مستشفى خاص حديث يقدم خدمات التأهيل التنفسي والجبلي وجراحات العظام والأسنان والتجميل.',
    procedures: [
      { name: 'برنامج إعادة التأهيل التنفسي والصدري', specialty: 'العلاج الطبيعي والسبا', priceSar: 6500, priceNote: 'برنامج أسبوعي' },
      { name: 'الفحص الطبي الشامل VIP', specialty: 'الفحص الشامل', priceSar: 3200, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'abh-3',
    name: 'المستشفى السعودي الألماني (عسير)',
    type: 'private',
    regionId: 'abha',
    city: 'أبها / خميس مشيط',
    district: 'طريق الملك فهد',
    accreditation: 'JCI • CBAHI',
    rating: 4.8,
    summary: 'يخدم منطقة أبها وعسير بتخصصات جراحة العظام، التجميل، السمنة، وعيادات الأسنان.',
    procedures: [
      { name: 'جراحة السمنة والمناظير', specialty: 'السمنة والمناظير', priceSar: 18500, priceNote: 'ابتداءً من' },
      { name: 'جراحات التجميل والترميم', specialty: 'جراحات التجميل', priceSar: 19000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'abh-4',
    name: 'مركز السودة للتجميل وزراعة الشعر والأسنان (أبها)',
    type: 'center',
    regionId: 'abha',
    city: 'أبها',
    district: 'حي النميص',
    accreditation: 'ترخيص وزارة الصحة',
    rating: 4.8,
    summary: 'مركز متخصص بالجنوب يجمع خدمات زراعة الشعر والليزر وابتسامة هوليود مع نقاهة الجو العليل.',
    procedures: [
      { name: 'زراعة الشعر بالاقتطاف الحديث', specialty: 'زراعة الشعر', priceSar: 9800, priceNote: 'شامل المتابعة' },
      { name: 'تجميل الأسنان والفينير', specialty: 'طب الأسنان', priceSar: 10000, priceNote: 'ابتداءً من' },
    ],
  },

  /* ============================================================================
     5. الأحساء والمنطقة الشرقية (مستشفيات ومراكز الينابيع)
     ============================================================================ */
  {
    id: 'ahs-1',
    name: 'مستشفى الملك فهد بالهفوف',
    type: 'government',
    regionId: 'ahsa',
    city: 'الأحساء',
    district: 'الهفوف',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'المستشفى الحكومي المرجعي الرئيسي لمحافظة الأحساء في الباطنة والجراحة والعظام.',
    procedures: [
      { name: 'استشارة وتقييم أمراض المفاصل والروماتيزم', specialty: 'العظام والمفاصل', priceSar: 3000, priceNote: 'تقديري' },
    ],
  },
  {
    id: 'ahs-2',
    name: 'مستشفى المانع العام (الهفوف والخبر والدمام)',
    type: 'private',
    regionId: 'ahsa',
    city: 'الأحساء / الدمام',
    district: 'الهفوف - السلمانية',
    accreditation: 'JCI • CBAHI',
    rating: 4.9,
    summary: 'أعرق شبكة مستشفيات خاصة بالمنطقة الشرقية والأحساء بجميع التخصصات الدقيقة والتجميل.',
    procedures: [
      { name: 'علاج المفاصل والعلاج الطبيعي المكثف', specialty: 'العظام والمفاصل', priceSar: 5500, priceNote: 'برنامج تأهيلي' },
      { name: 'الفحص الطبي الشامل', specialty: 'الفحص الشامل', priceSar: 3400, priceNote: 'ابتداءً من' },
      { name: 'جراحات التجميل وتنسيق القوام', specialty: 'جراحات التجميل', priceSar: 19500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ahs-3',
    name: 'مستشفى الأحساء ومجمع عبيد التخصصي',
    type: 'private',
    regionId: 'ahsa',
    city: 'الأحساء',
    district: 'طريق الظهران - الهفوف',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'مستشفى خاص رائد بالأحساء يتميز ببرامج العلاج الطبيعي والباطنة وجراحات اليوم الواحد.',
    procedures: [
      { name: 'تأهيل المفاصل والعمود الفقري', specialty: 'العلاج الطبيعي والسبا', priceSar: 4200, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'ahs-4',
    name: 'مستشفى الملك فهد الجامعي وعيادات رام (الشرقية والأحساء)',
    type: 'center',
    regionId: 'ahsa',
    city: 'الأحساء / الخبر',
    district: 'الخبر / الهفوف',
    accreditation: 'CBAHI • JCI',
    rating: 4.9,
    summary: 'تجمع بين الرعاية الأكاديمية والعيادات المتخصصة لزراعة الشعر والأسنان والجلدية والينابيع.',
    procedures: [
      { name: 'زراعة الشعر بتقنية FUE / DHI', specialty: 'زراعة الشعر', priceSar: 10000, priceNote: 'ابتداءً من' },
      { name: 'العلاج بالمياه الكبريتية والطين العلاجي', specialty: 'العلاج الطبيعي والسبا', priceSar: 4400, priceNote: 'باقة 4 أيام' },
      { name: 'تجميل وزراعة الأسنان', specialty: 'طب الأسنان', priceSar: 9800, priceNote: 'ابتداءً من' },
    ],
  },

  /* ============================================================================
     6. الطائف (مستشفيات ومراكز النقاهة)
     ============================================================================ */
  {
    id: 'tif-1',
    name: 'مجمع الملك فيصل الطبي بالطائف',
    type: 'government',
    regionId: 'taif',
    city: 'الطائف',
    district: 'طريق الشفا / السيل',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'أكبر مجمع طبي حكومي بالطائف ويضم مركزاً متقدماً للطوارئ والأعصاب والعيون.',
    procedures: [
      { name: 'تقييم أمراض الجهاز العصبي والنوم', specialty: 'التخصصات الدقيقة', priceSar: 3500, priceNote: 'تقديري' },
    ],
  },
  {
    id: 'tif-2',
    name: 'مستشفى العدواني العام (الطائف)',
    type: 'private',
    regionId: 'taif',
    city: 'الطائف',
    district: 'طريق المطار',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'أحد أبرز المستشفيات الخاصة بالطائف ومنطقة مكة في الجراحة والباطنة والجلدية والأسنان.',
    procedures: [
      { name: 'الفحص الطبي الشامل', specialty: 'الفحص الشامل', priceSar: 2600, priceNote: 'ابتداءً من' },
      { name: 'تجميل الأسنان والجلدية بالليزر', specialty: 'طب الأسنان', priceSar: 8500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'tif-3',
    name: 'مركز الهدا والشفا للعلاج العطري والنقاهة الجبلية',
    type: 'center',
    regionId: 'taif',
    city: 'الطائف',
    district: 'مرتفعات الشفا والهدا',
    accreditation: 'ترخيص وزارة الصحة والسياحة',
    rating: 4.9,
    summary: 'مركز استشفائي متخصص في علاج الأرق والتوتر باستخدام مستخلصات الورد الطائفي النقي.',
    procedures: [
      { name: 'برنامج العلاج العطري بالورد الطائفي', specialty: 'العلاج الطبيعي والسبا', priceSar: 5200, priceNote: '4 أيام شاملة الإقامة' },
      { name: 'برنامج علاج الأرق والتوازن العصبي', specialty: 'العلاج الطبيعي والسبا', priceSar: 7200, priceNote: '6 أيام' },
    ],
  },

  /* ============================================================================
     7. العلا والمدينة المنورة + بقية مناطق المملكة
     ============================================================================ */
  {
    id: 'ula-1',
    name: 'مستشفى العلا العام ومركز العافية الشمولي',
    type: 'government',
    regionId: 'alula',
    city: 'العلا',
    district: 'وسط العلا',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'المستشفى الرئيسي المعتمد لخدمة زوار وضيوف العلا مع مراكز عافية وتأمل وسط الصخور.',
    procedures: [
      { name: 'برنامج التأمل الواعي والديتوكس الفكري', specialty: 'العلاج الطبيعي والسبا', priceSar: 13800, priceNote: 'باقة 5 أيام' },
      { name: 'فحص وقائي ومتابعة صحية للزوار', specialty: 'الفحص الشامل', priceSar: 2500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'med-1',
    name: 'مستشفى الدكتور سليمان فقيه والمستشفى السعودي الألماني (المدينة ومكة)',
    type: 'private',
    regionId: 'alula',
    city: 'المدينة المنورة / مكة',
    district: 'العزيزية / طريق المطار',
    accreditation: 'JCI • CBAHI',
    rating: 4.9,
    summary: 'أحدث المستشفيات الخاصة لخدمة المعتمرين وزوار الحرمين الشريفين بتخصصات القلب والباطنة والعيون.',
    procedures: [
      { name: 'باقة الرعاية الطبية لكبار السن والمعتمرين', specialty: 'الفحص الشامل', priceSar: 3500, priceNote: 'ابتداءً من' },
      { name: 'تصحيح النظر وعلاج العيون', specialty: 'العيون والليزك', priceSar: 6500, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'qsm-1',
    name: 'مستشفى الملك فهد التخصصي ومستشفى سليمان الحبيب (القصيم)',
    type: 'private',
    regionId: 'other-regions',
    city: 'القصيم (بريدة)',
    district: 'طريق الملك عبدالله',
    accreditation: 'JCI • CBAHI',
    rating: 4.9,
    summary: 'إلى جانب مركز الأمير سلطان للقلب ببريدة، تغطي كافة جراحات القلب والعظام والتجميل والعيون بالقصيم.',
    procedures: [
      { name: 'فحص القلب والأوعية الدموية الشامل', specialty: 'القلب والأوعية', priceSar: 4500, priceNote: 'ابتداءً من' },
      { name: 'زراعة الشعر والجلدية بالليزر', specialty: 'زراعة الشعر', priceSar: 10000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'tbk-1',
    name: 'مستشفى الملك فهد للقوات المسلحة ومستشفيات تبوك التخصصية',
    type: 'government',
    regionId: 'other-regions',
    city: 'تبوك',
    district: 'تبوك',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'منظومة طبية متقدمة بالمنطقة الشمالية الغربية لتخصصات العظام والعيون والقلب والجراحة.',
    procedures: [
      { name: 'فحص وتقييم العظام والعيون', specialty: 'العظام والمفاصل', priceSar: 3200, priceNote: 'تقديري' },
    ],
  },
  {
    id: 'hal-1',
    name: 'مستشفى الملك خالد الإقليمي والمستشفى السعودي الألماني (حائل)',
    type: 'private',
    regionId: 'other-regions',
    city: 'حائل',
    district: 'طريق الملك عبدالعزيز',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'تغطي عروس الشمال بتخصصات الجراحة العامة والعظام والتجميل والأسنان والطوارئ.',
    procedures: [
      { name: 'الفحص الطبي الدوري الشامل', specialty: 'الفحص الشامل', priceSar: 2800, priceNote: 'ابتداءً من' },
      { name: 'تجميل الأسنان والجلدية', specialty: 'طب الأسنان', priceSar: 9000, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'rub-1',
    name: 'مستشفى الملك خالد بنجران ومركز الرمال الاستشفائي (نجران والربع الخالي)',
    type: 'center',
    regionId: 'rub-al-khali',
    city: 'نجران / الربع الخالي',
    district: 'نجران والأطراف الجنوبية',
    accreditation: 'CBAHI • ترخيص السياحة',
    rating: 4.8,
    summary: 'يجمع بين المرجع الطبي الرئيسي في نجران وبرامج الديتوكس والعلاج بالرمال الساخنة في الربع الخالي.',
    procedures: [
      { name: 'برنامج حمامات الرمال الساخنة والديتوكس', specialty: 'العلاج الطبيعي والسبا', priceSar: 11200, priceNote: 'باقة 5 أيام' },
      { name: 'علاج آلام العضلات والمفاصل الطبيعي', specialty: 'العظام والمفاصل', priceSar: 4800, priceNote: 'ابتداءً من' },
    ],
  },
  {
    id: 'jzn-1',
    name: 'مستشفى الملك فهد المركزي (جازان والباحة)',
    type: 'government',
    regionId: 'other-regions',
    city: 'جازان / الباحة',
    district: 'المنطقة الجنوبية',
    accreditation: 'CBAHI',
    rating: 4.8,
    summary: 'مستشفيات مرجعية متكاملة تغطي مناطق جازان والباحة والجوف بكافة التخصصات الجراحية.',
    procedures: [
      { name: 'فحص طبي واستشارات تخصصية شاملة', specialty: 'الفحص الشامل', priceSar: 2500, priceNote: 'تقديري' },
    ],
  },
];

/**
 * Normalize Arabic text so searches like "زراعة شعر بالرياض" or "تجميل في الرياض"
 * match seamlessly regardless of hamza, taa marbuta, alif maqsura, or leading "بـ/الـ".
 */
export function normalizeArabicSearch(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // remove diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

const SHORT_CITY_PREFIX_MAP: Record<string, string> = {
  بجده: 'جده',
  لجده: 'جده',
  وجده: 'جده',
  بمكه: 'مكه',
  لمكه: 'مكه',
  ومكه: 'مكه',
  بخبر: 'خبر',
};

export function stripArabicPrefix(token: string): string {
  let t = normalizeArabicSearch(token);
  if (SHORT_CITY_PREFIX_MAP[t]) return SHORT_CITY_PREFIX_MAP[t];
  if (t.startsWith('بال') && t.length > 4) t = t.slice(3);
  else if (t.startsWith('لل') && t.length > 4) t = t.slice(2);
  else if (t.startsWith('ال') && t.length > 4) t = t.slice(2);
  else if ((t.startsWith('ب') || t.startsWith('ل') || t.startsWith('و')) && t.length > 4) t = t.slice(1);
  return t;
}

const STOP_WORDS = new Set(['في', 'من', 'علي', 'عن', 'مع', 'الي', 'او', 'و', 'تكلفه', 'سعر', 'قيمه', 'ريال', 'افضل', 'مركز', 'مستشفي']);

export interface DirectoryMatch {
  facility: MedicalFacility;
  matchedProcedures: MedicalProcedure[];
}

export function searchMedicalFacilities(options: {
  query: string;
  regionId: string;
  facilityType: 'all' | FacilityType;
  specialty: string;
}): DirectoryMatch[] {
  const { query, regionId, facilityType, specialty } = options;

  const rawTokens = normalizeArabicSearch(query)
    .split(' ')
    .map((t) => stripArabicPrefix(t))
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  const results: DirectoryMatch[] = [];

  for (const fac of MEDICAL_FACILITIES) {
    if (regionId !== 'all' && fac.regionId !== regionId) continue;
    if (facilityType !== 'all' && fac.type !== facilityType) continue;

    // Filter procedures by selected specialty pill if any
    const specialtyProcs =
      specialty === 'الكل'
        ? fac.procedures
        : fac.procedures.filter((p) => normalizeArabicSearch(p.specialty).includes(normalizeArabicSearch(specialty)) || normalizeArabicSearch(p.name).includes(normalizeArabicSearch(specialty)));

    if (specialty !== 'الكل' && specialtyProcs.length === 0) continue;

    if (rawTokens.length === 0) {
      results.push({ facility: fac, matchedProcedures: specialtyProcs });
      continue;
    }

    const facMetaNorm = normalizeArabicSearch(`${fac.name} ${fac.city} ${fac.district} ${fac.summary} ${FACILITY_TYPE_LABEL[fac.type]}`);

    // A facility matches if EVERY meaningful token matches either the facility metadata OR at least one of its procedures
    const matchedProcsSet = new Set<MedicalProcedure>();
    let allTokensMatched = true;

    for (const token of rawTokens) {
      const inMeta = facMetaNorm.includes(token);
      let inAnyProc = false;
      for (const proc of specialtyProcs) {
        const procNorm = normalizeArabicSearch(`${proc.name} ${proc.specialty}`);
        if (procNorm.includes(token)) {
          inAnyProc = true;
          matchedProcsSet.add(proc);
        }
      }
      if (!inMeta && !inAnyProc) {
        allTokensMatched = false;
        break;
      }
    }

    if (allTokensMatched) {
      const matchedList =
        matchedProcsSet.size > 0
          ? Array.from(matchedProcsSet)
          : specialtyProcs;
      results.push({ facility: fac, matchedProcedures: matchedList });
    }
  }

  return results;
}
