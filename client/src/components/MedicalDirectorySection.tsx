'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Hospital,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Stethoscope,
  X,
} from 'lucide-react';
import { formatPrice } from '@/lib/format';
import { EASE } from '@/lib/motion';
import {
  FACILITY_TYPE_LABEL,
  MEDICAL_FACILITIES,
  QUICK_PROCEDURE_FILTERS,
  searchMedicalFacilities,
  type FacilityType,
  type MedicalFacility,
  type MedicalProcedure,
} from '@/lib/medical-directory';

export interface SelectedProcedureBooking {
  regionId: string;
  facilityName: string;
  city: string;
  procedureName: string;
  priceSar: number;
}

interface Props {
  activeRegion: string;
  onRegionChange: (region: string) => void;
  onSelectProcedure: (selection: SelectedProcedureBooking) => void;
  whatsappPhone?: string;
}

const REGION_TABS = [
  { id: 'all', label: 'جميع المناطق' },
  { id: 'riyadh', label: 'الرياض (40 مستشفى ومركز)' },
  { id: 'red-sea', label: 'جدة والبحر الأحمر' },
  { id: 'abha', label: 'أبها وعسير' },
  { id: 'ahsa', label: 'الأحساء والشرقية' },
  { id: 'taif', label: 'الطائف' },
  { id: 'alula', label: 'العلا والحرمين' },
  { id: 'rub-al-khali', label: 'الربع الخالي ونجران' },
  { id: 'other-regions', label: 'القصيم وتبوك وحائل وجازان' },
];

const SEARCH_EXAMPLES = [
  'زراعة شعر بالرياض',
  'تجميل بالرياض',
  'ابتسامة هوليود بالرياض',
  'تصحيح النظر ليزك',
  'فحص شامل VIP',
  'عظام ومفاصل',
  'ينابيع الأحساء',
  'جدة تجميل',
];

const TYPE_STYLE: Record<FacilityType, string> = {
  government: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  private: 'bg-sky-50 text-sky-800 border-sky-200',
  center: 'bg-gold-50 text-gold-800 border-gold-300',
};

export default function MedicalDirectorySection({
  activeRegion,
  onRegionChange,
  onSelectProcedure,
  whatsappPhone = '966571713078',
}: Props) {
  const [query, setQuery] = useState('');
  const [facilityType, setFacilityType] = useState<'all' | FacilityType>('all');
  const [specialty, setSpecialty] = useState('الكل');
  const [showAll, setShowAll] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const matches = useMemo(
    () =>
      searchMedicalFacilities({
        query,
        regionId: activeRegion,
        facilityType,
        specialty,
      }),
    [query, activeRegion, facilityType, specialty],
  );

  const riyadhHospCount = useMemo(
    () => MEDICAL_FACILITIES.filter((f) => f.regionId === 'riyadh' && f.type !== 'center').length,
    [],
  );
  const riyadhCenterCount = useMemo(
    () => MEDICAL_FACILITIES.filter((f) => f.regionId === 'riyadh' && f.type === 'center').length,
    [],
  );

  const activeAdvancedCount =
    (facilityType !== 'all' ? 1 : 0) + (specialty !== 'الكل' ? 1 : 0);

  const visibleMatches = showAll ? matches : matches.slice(0, 12);

  function mapRegionToDestId(regionId: string): string {
    if (regionId === 'other-regions') return 'riyadh';
    return regionId;
  }

  const filterBody = (
    <div className="grid gap-4 lg:grid-cols-12 pt-3 border-t border-white/10">
      <div className="min-w-0 lg:col-span-5">
        <div className="mb-2 text-[11px] sm:text-xs font-bold text-white/80 flex items-center gap-1.5">
          <Building2 size={13} className="text-gold-400" /> نوع المنشأة الطبية:
        </div>
        <div className="flex overflow-x-auto no-scrollbar touch-scroll sm:flex-wrap gap-1.5 pb-0.5 max-w-full">
          {(
            [
              { id: 'all', label: 'الكل' },
              { id: 'government', label: 'حكومي ومرجعي' },
              { id: 'private', label: 'مستشفى خاص' },
              { id: 'center', label: 'مركز طبي متخصص' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setFacilityType(t.id);
                setShowAll(false);
              }}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all cursor-pointer active:scale-95 ${
                facilityType === t.id
                  ? 'bg-emerald-500 text-white shadow'
                  : 'border border-white/15 bg-white/5 text-white/75 hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="min-w-0 lg:col-span-7">
        <div className="mb-2 text-[11px] sm:text-xs font-bold text-white/80 flex items-center gap-1.5">
          <Stethoscope size={13} className="text-gold-400" /> التخصص أو الإجراء الطبي:
        </div>
        <div className="flex overflow-x-auto no-scrollbar touch-scroll sm:flex-wrap gap-1.5 pb-0.5 max-w-full">
          {QUICK_PROCEDURE_FILTERS.map((spec) => (
            <button
              key={spec}
              type="button"
              onClick={() => {
                setSpecialty(spec);
                setShowAll(false);
              }}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all cursor-pointer active:scale-95 ${
                specialty === spec
                  ? 'bg-gold-400 text-navy-950 font-black'
                  : 'border border-white/15 bg-white/5 text-white/75 hover:bg-white/10'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="medical-directory"
      className="scroll-mt-32 md:scroll-mt-24 py-12 sm:py-20 bg-white border-t border-slate-200 overflow-x-clip"
    >
      <div className="container-x">
        {/* Header & Riyadh KPIs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mx-auto max-w-4xl text-center mb-7 sm:mb-10"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-3.5 py-1 text-[11px] sm:text-xs font-extrabold text-emerald-800">
            <Hospital size={13} className="text-emerald-600 shrink-0" />
            <span>دليل المستشفيات والمراكز الطبية والتكاليف التقديرية</span>
          </div>

          <h2 className="mt-3 font-display text-xl sm:text-3xl lg:text-4xl font-black text-navy-950 leading-snug">
            ابحث عن الإجراء الطبي والمستشفى أو المركز المناسب بالتكلفة
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed px-1 sm:px-0">
            دليل شامل يضم <strong className="text-navy-950">أفضل {riyadhHospCount} مستشفى حكومي وخاص</strong> و{' '}
            <strong className="text-navy-950">أفضل {riyadhCenterCount} مركز طبي متخصص بالرياض</strong>، بالإضافة إلى أبرز المستشفيات والمراكز في كافة مناطق المملكة.
          </p>

          {/* Summary Stat Pills: compact 2x2 on Mobile, 4-Col on Desktop */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5 text-xs">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-2.5 sm:p-3.5">
              <div className="font-display text-lg sm:text-2xl font-black text-emerald-800">{riyadhHospCount}</div>
              <div className="font-bold text-[11px] sm:text-xs text-emerald-950 leading-tight mt-0.5">
                مستشفى حكومي وخاص بالرياض
              </div>
            </div>
            <div className="rounded-2xl border border-gold-300 bg-gold-50/75 p-2.5 sm:p-3.5">
              <div className="font-display text-lg sm:text-2xl font-black text-gold-800">{riyadhCenterCount}</div>
              <div className="font-bold text-[11px] sm:text-xs text-navy-950 leading-tight mt-0.5">
                مركز طبي متخصص بالرياض
              </div>
            </div>
            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-2.5 sm:p-3.5">
              <div className="font-display text-lg sm:text-2xl font-black text-sky-900">{MEDICAL_FACILITIES.length}</div>
              <div className="font-bold text-[11px] sm:text-xs text-sky-950 leading-tight mt-0.5">
                إجمالي المنشآت المعتمدة
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-2.5 sm:p-3.5">
              <div className="font-display text-base sm:text-xl font-black text-navy-950 leading-7 sm:leading-8">
                جميع المناطق
              </div>
              <div className="font-bold text-[11px] sm:text-xs text-slate-700 leading-tight mt-0.5">
                تغطية شاملة للمملكة
              </div>
            </div>
          </div>
        </motion.div>

        {/* Search & Filter Box */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mb-6 sm:mb-8 rounded-2xl sm:rounded-3xl border-2 border-gold-400/50 bg-navy-950 p-4 sm:p-7 text-white shadow-2xl space-y-4"
        >
          {/* Search Input */}
          <div className="relative">
            <Search size={18} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gold-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowAll(false);
              }}
              placeholder="اكتب الإجراء والمدينة (مثال: زراعة شعر بالرياض)..."
              className="w-full rounded-xl sm:rounded-2xl border border-gold-400/40 bg-navy-900/90 py-3 sm:py-4 pr-10 pl-10 text-xs sm:text-sm font-bold text-white placeholder:text-white/50 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30 transition"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-1.5 text-white/75 hover:bg-white/20 hover:text-white cursor-pointer"
                aria-label="مسح البحث"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Quick Search Example Chips — Horizontal scrollable ribbon on mobile, wrapped on desktop */}
          <div className="flex items-center gap-2 text-[11px] min-w-0 max-w-full">
            <span className="text-gold-300 font-bold shrink-0">بحث سريع:</span>
            <div className="flex overflow-x-auto no-scrollbar touch-scroll sm:flex-wrap gap-1.5 pb-0.5 min-w-0 flex-1">
              {SEARCH_EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => {
                    setQuery(ex);
                    onRegionChange('all');
                    setSpecialty('الكل');
                    setFacilityType('all');
                    setShowAll(true);
                  }}
                  className={`shrink-0 rounded-full border px-3 py-1 font-semibold transition-all cursor-pointer active:scale-95 ${
                    query === ex
                      ? 'border-gold-400 bg-gold-500/25 text-gold-200'
                      : 'border-white/15 bg-white/5 text-white/85 hover:border-gold-400 hover:bg-gold-500/20 hover:text-gold-200'
                  }`}
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          {/* Region Filter Tabs — Horizontal scrollable ribbon on mobile */}
          <div className="border-t border-white/10 pt-3.5 min-w-0 max-w-full">
            <div className="mb-2 text-[11px] sm:text-xs font-bold text-gold-300 flex items-center gap-1.5">
              <MapPin size={13} /> تصفية حسب المنطقة / الوجهة:
            </div>
            <div className="flex overflow-x-auto no-scrollbar touch-scroll sm:flex-wrap gap-1.5 sm:gap-2 pb-0.5 max-w-full">
              {REGION_TABS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    onRegionChange(r.id);
                    setShowAll(false);
                  }}
                  className={`shrink-0 rounded-xl px-3 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold transition-all cursor-pointer active:scale-95 ${
                    activeRegion === r.id
                      ? 'bg-gold-gradient text-navy-950 font-black shadow-gold'
                      : 'border border-white/15 bg-white/5 text-white/80 hover:bg-white/10'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Collapsible Filter Trigger (< md screens) */}
          <div className="md:hidden border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="flex w-full items-center justify-between rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-white cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-gold-400" />
                <span>تصفية حسب نوع المنشأة والتخصص</span>
                {activeAdvancedCount > 0 && (
                  <span className="rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-black text-navy-950">
                    {activeAdvancedCount}
                  </span>
                )}
              </span>
              <ChevronDown
                size={15}
                className={`text-gold-300 transition-transform duration-300 ${
                  mobileFiltersOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {mobileFiltersOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="overflow-hidden"
                >
                  {filterBody}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Always-visible Filters on Desktop (md+) */}
          <div className="hidden md:block">{filterBody}</div>
        </motion.div>

        {/* Results Count Bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs sm:text-sm font-extrabold text-navy-950">
            تم العثور على <span className="text-gold-700 font-black">{matches.length}</span> مستشفى ومركز طبي
            {query.trim() && (
              <span className="mr-1.5 text-xs font-semibold text-slate-500">
                للبحث: &quot;{query.trim()}&quot;
              </span>
            )}
          </div>
          {(query || activeRegion !== 'all' || facilityType !== 'all' || specialty !== 'الكل') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onRegionChange('all');
                setFacilityType('all');
                setSpecialty('الكل');
              }}
              className="rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-600 border border-rose-200 hover:bg-rose-100 cursor-pointer"
            >
              إعادة ضبط الفلاتر ✕
            </button>
          )}
        </div>

        {/* Results Grid */}
        {visibleMatches.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-3xl border border-slate-200 bg-slate-50 p-10 text-center space-y-3"
          >
            <Search size={36} className="mx-auto text-slate-400" />
            <h3 className="font-display text-lg font-black text-navy-950">
              لم يتم العثور على نتائج مطابقة تماماً
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              جرّب البحث بكلمات أوسع مثل &quot;زراعة شعر&quot; أو &quot;تجميل&quot; أو اختر المنطقة من الأزرار أعلاه، أو تواصل مع الكونسيرج لترتيب أي مستشفى أو مركز خاص ترغب به.
            </p>
          </motion.div>
        ) : (
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleMatches.map(({ facility, matchedProcedures }, idx) => (
              <FacilityCard
                key={facility.id}
                index={idx}
                facility={facility}
                procedures={matchedProcedures}
                whatsappPhone={whatsappPhone}
                onSelectProcedure={(proc) =>
                  onSelectProcedure({
                    regionId: mapRegionToDestId(facility.regionId),
                    facilityName: facility.name,
                    city: facility.city,
                    procedureName: proc.name,
                    priceSar: proc.priceSar,
                  })
                }
              />
            ))}
          </div>
        )}

        {/* Show All / Collapse Toggle */}
        {matches.length > 12 && (
          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-gold w-full sm:w-auto !px-8 !py-3 text-xs font-black shadow-gold cursor-pointer"
            >
              {showAll
                ? 'عرض عدد أقل ↑'
                : `عرض جميع النتائج (${matches.length} مستشفى ومركز طبي) ↓`}
            </button>
          </div>
        )}

        <p className="mt-5 text-center text-[11px] text-slate-500 leading-relaxed">
          * الأسعار المعروضة هي متوسطات وتكاليف تقديرية إرشادية (ابتداءً من) بالريال السعودي، ويتم تأكيد التكلفة النهائية بعد التقييم الطبي الأولي مع المستشفى أو المركز المختار.
        </p>
      </div>
    </section>
  );
}

function FacilityCard({
  index,
  facility,
  procedures,
  whatsappPhone,
  onSelectProcedure,
}: {
  index: number;
  facility: MedicalFacility;
  procedures: MedicalProcedure[];
  whatsappPhone: string;
  onSelectProcedure: (proc: MedicalProcedure) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.35, delay: Math.min((index % 6) * 0.04, 0.2), ease: EASE }}
      className="min-w-0 flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm hover:border-gold-400 hover:shadow-xl transition-all"
    >
      <div>
        {/* Top Meta Badges */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${TYPE_STYLE[facility.type]}`}>
            {FACILITY_TYPE_LABEL[facility.type]}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-black text-amber-700 border border-amber-200">
            <Star size={11} className="fill-amber-500 text-amber-500" />
            {facility.rating.toFixed(1)}
          </span>
        </div>

        {/* Name & Location */}
        <h3 className="font-display text-sm sm:text-base font-black text-navy-950 leading-snug">
          {facility.name}
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-bold text-slate-500">
          <span className="inline-flex items-center gap-1 text-navy-900">
            <MapPin size={12} className="text-gold-600 shrink-0" />
            {facility.city} • {facility.district}
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-700">
            <ShieldCheck size={12} className="shrink-0" /> {facility.accreditation}
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-600">{facility.summary}</p>

        {/* Procedures & Costs Box */}
        <div className="mt-3.5 space-y-2 min-w-0">
          <div className="flex items-center gap-1 text-[11px] font-extrabold text-navy-900">
            <Sparkles size={12} className="text-gold-600 shrink-0" />
            <span>الإجراءات الطبية والتكاليف التقديرية:</span>
          </div>
          {procedures.map((proc, idx) => (
            <div
              key={idx}
              className="w-full max-w-full overflow-hidden flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 p-2.5 text-xs"
            >
              <div className="min-w-0 flex-1">
                <div className="font-bold text-navy-950 flex items-start gap-1.5 leading-snug">
                  <CheckCircle2 size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{proc.name}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10.5px] text-slate-500">
                  <span>{proc.priceNote ? `${proc.priceNote}:` : ''}</span>
                  <strong className="text-gold-700 font-black text-xs">{formatPrice(proc.priceSar)}</strong>
                  {proc.priceSar >= 400 && (
                    <span className="rounded bg-white px-1.5 py-0.5 text-[9.5px] font-bold text-slate-600 border border-slate-200">
                      أو {formatPrice(Math.round(proc.priceSar / 4))} × 4
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectProcedure(proc)}
                className="shrink-0 rounded-lg bg-navy-950 px-3 py-1.5 text-[10.5px] font-extrabold text-gold-300 hover:bg-gold-500 hover:text-navy-950 transition active:scale-95 cursor-pointer"
              >
                احجز الآن
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onSelectProcedure(procedures[0])}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold-gradient py-2.5 px-3 text-[11px] font-black text-navy-950 shadow-sm hover:scale-[1.02] active:scale-95 transition cursor-pointer"
        >
          <CalendarCheck size={13} />
          <span>تنسيق وحجز في هذا المركز</span>
        </button>

        <a
          href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
            `مرحباً، أود الاستفسار وحجز إجراء طبي في:\n${facility.name} (${facility.city})\nالإجراء: ${procedures[0]?.name || ''} — التكلفة التقديرية: ${procedures[0] ? formatPrice(procedures[0].priceSar) : ''}`,
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition"
          title="استشارة واتساب فورية"
        >
          <MessageCircle size={16} />
        </a>
      </div>
    </motion.div>
  );
}
