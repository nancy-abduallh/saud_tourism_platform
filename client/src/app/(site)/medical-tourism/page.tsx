'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  BadgePercent,
  Building2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Gift,
  Globe,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import rawData from '@/lib/medical-network-data.json';
import rawDetails from '@/lib/medical-center-details.json';

interface MedicalCenter {
  id: string;
  name: string;
  category: string;
  image: string;
  gift: boolean;
}

interface MedicalTown {
  id: number;
  name: string;
  regionId: number;
  centers: MedicalCenter[];
}

interface MedicalRegion {
  id: number;
  name: string;
  townIds: number[];
}

interface MedicalNetworkData {
  regions: MedicalRegion[];
  towns: MedicalTown[];
}

interface MedicalDiscountItem {
  label: string;
  value: string;
}

interface MedicalCenterDetail {
  id: string;
  name: string;
  discounts: MedicalDiscountItem[];
  address: string;
  phone: string;
  mobile: string;
  website: string;
  mapUrl: string;
}

const INITIAL_DATA = rawData as MedicalNetworkData;
const INITIAL_DETAILS_MAP = rawDetails as Record<string, MedicalCenterDetail>;
const PAGE_SIZE = 24;

export default function MedicalTourismPage() {
  const [DATA, setNetworkData] = useState<MedicalNetworkData>(INITIAL_DATA);
  const [DETAILS_MAP, setDetailsMap] = useState<Record<string, MedicalCenterDetail>>(INITIAL_DETAILS_MAP);

  useEffect(() => {
    let active = true;
    fetch('/api/medical-tourism', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!active || !json?.regions || !json?.towns) return;
        setNetworkData({ regions: json.regions, towns: json.towns });
        if (json.details) setDetailsMap(json.details);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  const [selectedRegionId, setSelectedRegionId] = useState<number | 'all'>('all');
  const [selectedTownId, setSelectedTownId] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [giftOnly, setGiftOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCenter, setSelectedCenter] = useState<{
    center: MedicalCenter;
    town: MedicalTown;
    regionName: string;
  } | null>(null);
  const [detailTab, setDetailTab] = useState<'discounts' | 'info' | 'map'>('discounts');

  useEffect(() => {
    if (!selectedCenter) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCenter(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCenter]);

  const regionMap = useMemo(() => {
    const map = new Map<number, MedicalRegion>();
    DATA.regions.forEach((r) => map.set(r.id, r));
    return map;
  }, []);

  const townMap = useMemo(() => {
    const map = new Map<number, MedicalTown>();
    DATA.towns.forEach((t) => map.set(t.id, t));
    return map;
  }, []);

  const regionStats = useMemo(() => {
    const stats = new Map<number, { centersCount: number; activeTowns: number; totalTowns: number }>();
    DATA.regions.forEach((r) => {
      let centersCount = 0;
      let activeTowns = 0;
      r.townIds.forEach((tid) => {
        const t = townMap.get(tid);
        if (t && t.centers.length > 0) {
          centersCount += t.centers.length;
          activeTowns += 1;
        }
      });
      stats.set(r.id, { centersCount, activeTowns, totalTowns: r.townIds.length });
    });
    return stats;
  }, [townMap]);

  const totalCenters = useMemo(
    () => DATA.towns.reduce((sum, t) => sum + t.centers.length, 0),
    [],
  );

  const activeTownsCount = useMemo(
    () => DATA.towns.filter((t) => t.centers.length > 0).length,
    [],
  );

  const availableTowns = useMemo(() => {
    if (selectedRegionId === 'all') {
      return DATA.towns;
    }
    return DATA.towns.filter((t) => t.regionId === selectedRegionId);
  }, [selectedRegionId]);

  const filteredCenters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list: Array<{ center: MedicalCenter; town: MedicalTown; regionName: string }> = [];

    for (const town of DATA.towns) {
      if (selectedRegionId !== 'all' && town.regionId !== selectedRegionId) continue;
      if (selectedTownId !== 'all' && town.id !== selectedTownId) continue;
      if (town.centers.length === 0) continue;

      const regionName = regionMap.get(town.regionId)?.name ?? '';

      for (const center of town.centers) {
        if (giftOnly && !center.gift) continue;
        if (q) {
          const hay = `${center.name} ${center.category} ${town.name} ${regionName} #${center.id}`.toLowerCase();
          if (!hay.includes(q)) continue;
        }
        list.push({ center, town, regionName });
      }
    }
    return list;
  }, [selectedRegionId, selectedTownId, searchQuery, giftOnly, regionMap]);

  const totalPages = Math.max(1, Math.ceil(filteredCenters.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCenters = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredCenters.slice(start, start + PAGE_SIZE);
  }, [filteredCenters, safePage]);

  const handleSelectRegion = (rid: number | 'all') => {
    setSelectedRegionId(rid);
    setSelectedTownId('all');
    setCurrentPage(1);
  };

  const handleSelectTown = (tid: number | 'all') => {
    setSelectedTownId(tid);
    if (tid !== 'all') {
      const t = townMap.get(tid);
      if (t) setSelectedRegionId(t.regionId);
    }
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSelectedRegionId('all');
    setSelectedTownId('all');
    setSearchQuery('');
    setGiftOnly(false);
    setCurrentPage(1);
  };

  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const start = Math.max(1, safePage - 2);
    const end = Math.min(totalPages, safePage + 2);
    for (let i = start; i <= end; i += 1) pages.push(i);
    return pages;
  }, [safePage, totalPages]);

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-navy-950 pb-24 md:pb-16 overflow-x-clip max-w-full">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 text-white pt-28 pb-12 sm:pt-32 sm:pb-16">
        <img
          src="/images/medical-hero-bg.jpg"
          alt="الشبكة الطبية في المملكة العربية السعودية"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-900/75 to-navy-950/95" />
        <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />

        <div className="container-x relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-white/10 px-4 py-1.5 text-xs font-bold text-gold-300 backdrop-blur-md">
            <Sparkles size={14} className="text-gold-400 shrink-0" />
            <span>الشبكة الطبية المعتمدة • SA للسياحة</span>
          </div>

          <h1 className="mt-4 font-display text-2xl sm:text-4xl lg:text-5xl font-black leading-tight">
            الشبكة الطبية في{' '}
            <span className="text-gold-300">المملكة العربية السعودية</span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-xs sm:text-base text-slate-200 leading-relaxed">
            تصفّح جميع المناطق والمدن والمراكز الطبية والمستشفيات والصيدليات والعيادات المشاركة بخصومات طبية حصرية من 30% إلى 80%.
          </p>

          {/* Live Network Stats */}
          <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-4">
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md px-3 py-3">
              <div className="text-lg sm:text-2xl font-black text-gold-300">{DATA.regions.length}</div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-200">مناطق</div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md px-3 py-3">
              <div className="text-lg sm:text-2xl font-black text-gold-300">
                {activeTownsCount} <span className="text-xs font-bold text-slate-300">/ {DATA.towns.length}</span>
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-200">مدينة مفعّلة</div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md px-3 py-3">
              <div className="text-lg sm:text-2xl font-black text-gold-300">
                {totalCenters.toLocaleString('en-US')}
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-slate-200">مركز طبي</div>
            </div>
          </div>
        </div>
      </section>

      {/* Regions & Search Sticky Bar */}
      <section className="sticky top-16 md:top-20 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="container-x py-2.5 sm:py-3 space-y-2 sm:space-y-3">
          {/* Region Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => handleSelectRegion('all')}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                selectedRegionId === 'all'
                  ? 'bg-navy-950 text-gold-300 shadow-sm'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-gold-400'
              }`}
            >
              كل المناطق ({totalCenters.toLocaleString('en-US')})
            </button>
            {DATA.regions.map((reg) => {
              const st = regionStats.get(reg.id);
              const count = st?.centersCount ?? 0;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => handleSelectRegion(reg.id)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                    selectedRegionId === reg.id
                      ? 'bg-gradient-to-l from-gold-400 to-gold-500 text-navy-950 font-black shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-gold-400'
                  }`}
                >
                  {reg.name} ({count > 0 ? count.toLocaleString('en-US') : 'قريباً'})
                </button>
              );
            })}
          </div>

          {/* Search + Town Dropdown + Gift Filter */}
          <div className="grid grid-cols-12 gap-1.5 sm:gap-2.5 items-stretch">
            <div className="relative col-span-5">
              <Search size={14} className="absolute right-2.5 sm:right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none sm:w-4 sm:h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="ابحث باسم المركز، المدينة، التخصص، أو الرقم..."
                className="w-full h-full rounded-xl border border-slate-200 bg-slate-50 pr-7 pl-6 sm:pr-10 sm:pl-9 py-2 sm:py-2.5 text-[11px] sm:text-sm text-navy-950 placeholder:text-slate-400 focus:border-gold-500 focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  aria-label="مسح البحث"
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-900 cursor-pointer"
                >
                  <X size={13} className="sm:w-[15px] sm:h-[15px]" />
                </button>
              )}
            </div>

            <div className="col-span-4">
              <select
                value={selectedTownId}
                onChange={(e) => {
                  const val = e.target.value === 'all' ? 'all' : Number(e.target.value);
                  handleSelectTown(val);
                }}
                aria-label="اختر المدينة"
                className="w-full h-full rounded-xl border border-slate-200 bg-slate-50 px-2 sm:px-3.5 py-2 sm:py-2.5 text-[11px] sm:text-sm font-bold text-navy-950 truncate focus:border-gold-500 focus:bg-white focus:outline-none"
              >
                <option value="all">
                  كل المدن ({availableTowns.filter((t) => t.centers.length > 0).length} مدينة مفعّلة)
                </option>
                {availableTowns.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} {t.centers.length > 0 ? `(${t.centers.length} مركز)` : '(قريباً)'}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-3 flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => {
                  setGiftOnly((prev) => !prev);
                  setCurrentPage(1);
                }}
                className={`flex-1 min-w-0 h-full inline-flex items-center justify-center gap-1 sm:gap-1.5 rounded-xl border px-1.5 sm:px-3 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                  giftOnly
                    ? 'border-gold-500 bg-gold-50 text-navy-950 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-gold-400'
                }`}
              >
                <Gift size={13} className="text-gold-600 shrink-0 sm:w-3.5 sm:h-3.5" />
                <span className="truncate">عروض خاصة</span>
              </button>

              {(selectedRegionId !== 'all' || selectedTownId !== 'all' || searchQuery || giftOnly) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  title="إعادة ضبط"
                  aria-label="إعادة ضبط"
                  className="shrink-0 h-full inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-2 sm:px-3 py-2 sm:py-2.5 text-xs font-bold text-slate-600 hover:border-navy-900 hover:text-navy-950 transition cursor-pointer"
                >
                  <RotateCcw size={13} className="sm:hidden" />
                  <span className="hidden sm:inline">إعادة ضبط</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Cities Quick Chips for Selected Region */}
      {selectedRegionId !== 'all' && (
        <section className="container-x pt-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-black text-navy-950">
                <MapPin size={16} className="text-gold-600" />
                <span>مدن {regionMap.get(selectedRegionId)?.name}</span>
              </div>
              <span className="text-xs font-bold text-slate-500">
                {availableTowns.length} مدينة
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleSelectTown('all')}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  selectedTownId === 'all'
                    ? 'bg-navy-950 text-gold-300'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-gold-400'
                }`}
              >
                كل المدن
              </button>
              {availableTowns.map((t) => {
                const active = selectedTownId === t.id;
                const empty = t.centers.length === 0;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTown(t.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                      active
                        ? 'bg-gradient-to-l from-gold-400 to-gold-500 text-navy-950 font-black shadow-sm'
                        : empty
                          ? 'border border-dashed border-slate-200 bg-slate-50 text-slate-400 hover:border-slate-300'
                          : 'border border-slate-200 bg-slate-50 text-navy-900 hover:border-gold-400'
                    }`}
                  >
                    {t.name}{' '}
                    <span className="opacity-75">
                      ({empty ? 'قريباً' : t.centers.length})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Results Header & Centers Grid */}
      <section className="container-x pt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Stethoscope size={18} className="text-gold-600" />
            <h2 className="text-base sm:text-xl font-black text-navy-950">
              {selectedTownId !== 'all'
                ? `المراكز الطبية في ${townMap.get(selectedTownId)?.name}`
                : selectedRegionId !== 'all'
                  ? `المراكز الطبية في ${regionMap.get(selectedRegionId)?.name}`
                  : 'جميع المراكز الطبية المعتمدة'}
            </h2>
          </div>
          <div className="text-xs font-bold text-slate-600">
            {filteredCenters.length > 0
              ? `المعروض ${(safePage - 1) * PAGE_SIZE + 1} - ${Math.min(safePage * PAGE_SIZE, filteredCenters.length)} من أصل ${filteredCenters.length.toLocaleString('en-US')} مركز`
              : '0 نتائج'}
          </div>
        </div>

        {paginatedCenters.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <Building2 size={36} className="mx-auto text-slate-300" />
            <h3 className="mt-3 text-base font-black text-navy-950">
              {selectedTownId !== 'all' && (townMap.get(selectedTownId)?.centers.length ?? 0) === 0
                ? `سيتم إضافة مراكز ${townMap.get(selectedTownId)?.name} قريباً`
                : 'لا توجد مراكز مطابقة للبحث'}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              جرّب اختيار منطقة أو مدينة أخرى أو مسح نص البحث.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 rounded-xl bg-navy-950 px-5 py-2.5 text-xs font-bold text-gold-300 hover:bg-navy-900 transition cursor-pointer"
            >
              عرض كل المراكز
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {paginatedCenters.map(({ center, town, regionName }) => {
              const hasDetails = Boolean(DETAILS_MAP[center.id]);
              return (
              <article
                key={`${town.id}-${center.id}`}
                onClick={() => {
                  setSelectedCenter({ center, town, regionName });
                  setDetailTab('discounts');
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCenter({ center, town, regionName });
                    setDetailTab('discounts');
                  }
                }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-md cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-navy-900">
                      {center.category}
                    </span>
                    <div className="flex items-center gap-1">
                      {hasDetails && (
                        <span className="rounded-full bg-navy-950/90 px-2 py-0.5 text-[10px] font-bold text-gold-300">
                          الأسعار والخصم
                        </span>
                      )}
                      {center.gift && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gold-50 border border-gold-300 px-2.5 py-0.5 text-[10.5px] font-black text-gold-800">
                          <Gift size={11} />
                          عرض خاص
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Circular Gold-Bordered Medallion */}
                  <div className="mx-auto my-2 flex h-24 w-24 items-center justify-center rounded-full border-2 border-gold-400/80 bg-white p-2 shadow-sm overflow-hidden">
                    <img
                      src={center.image}
                      alt={center.name}
                      loading="lazy"
                      className="h-full w-full rounded-full object-contain"
                    />
                  </div>

                  <h3 className="mt-3 text-center text-sm font-black text-navy-950 leading-snug line-clamp-2 min-h-[2.5rem]">
                    {center.name}
                  </h3>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 font-bold text-slate-600 truncate">
                    <MapPin size={12} className="text-gold-600 shrink-0" />
                    <span className="truncate">{town.name}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-extrabold text-emerald-700 shrink-0">
                    <ShieldCheck size={11} />
                    30% - 80%
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10.5px] text-slate-400 font-semibold">
                  <span>{regionName}</span>
                  <span>#{center.id}</span>
                </div>
              </article>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-navy-950 disabled:opacity-40 hover:border-gold-400 transition cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight size={14} />
              السابق
            </button>

            {pageNumbers[0] > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setCurrentPage(1)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-navy-950 hover:border-gold-400 cursor-pointer"
                >
                  1
                </button>
                {pageNumbers[0] > 2 && <span className="px-1 text-xs text-slate-400">...</span>}
              </>
            )}

            {pageNumbers.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setCurrentPage(num)}
                className={`rounded-xl px-3.5 py-2 text-xs font-black transition cursor-pointer ${
                  num === safePage
                    ? 'bg-navy-950 text-gold-300 shadow-sm'
                    : 'border border-slate-200 bg-white text-navy-950 hover:border-gold-400'
                }`}
              >
                {num}
              </button>
            ))}

            {pageNumbers[pageNumbers.length - 1] < totalPages && (
              <>
                {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
                  <span className="px-1 text-xs text-slate-400">...</span>
                )}
                <button
                  type="button"
                  onClick={() => setCurrentPage(totalPages)}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-navy-950 hover:border-gold-400 cursor-pointer"
                >
                  {totalPages}
                </button>
              </>
            )}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-navy-950 disabled:opacity-40 hover:border-gold-400 transition cursor-pointer disabled:cursor-not-allowed"
            >
              التالي
              <ChevronLeft size={14} />
            </button>
          </div>
        )}
      </section>

      {/* Center Details Modal */}
      {selectedCenter && (() => {
        const detail = DETAILS_MAP[selectedCenter.center.id];
        return (
          <div
            className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-navy-950/75 backdrop-blur-sm p-0 sm:p-6"
            onClick={() => setSelectedCenter(null)}
          >
            <div
              className="relative flex max-h-[90dvh] sm:max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-gold-400/25 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Drag Handle */}
              <div className="flex justify-center bg-navy-950 pt-2.5 pb-1 sm:hidden">
                <span className="h-1 w-10 rounded-full bg-white/25" />
              </div>

              {/* Modal Header */}
              <div className="flex items-start justify-between gap-3 border-b border-gold-400/20 bg-gradient-to-l from-navy-950 via-navy-900 to-navy-950 px-4 py-4 sm:px-6 sm:py-5 text-white">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full border-2 border-gold-400 bg-white p-1.5 shadow-md ring-4 ring-gold-400/15 overflow-hidden">
                    <img
                      src={selectedCenter.center.image}
                      alt={selectedCenter.center.name}
                      className="h-full w-full rounded-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                      <span className="rounded-full bg-gold-400/20 border border-gold-400/30 px-2.5 py-0.5 text-[10.5px] font-bold text-gold-300">
                        {selectedCenter.center.category}
                      </span>
                      {selectedCenter.center.gift && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-black text-navy-950">
                          <Gift size={10} />
                          عرض خاص
                        </span>
                      )}
                      <span className="text-[11px] font-medium text-slate-300">
                        {selectedCenter.town.name} • {selectedCenter.regionName}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-lg font-black text-white leading-snug">
                      {selectedCenter.center.name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCenter(null)}
                  aria-label="إغلاق"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white transition cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Segmented Pill Tabs */}
              <div className="px-4 sm:px-6 pt-3.5 pb-2 bg-white border-b border-slate-100">
                <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100/90 p-1 text-[11px] sm:text-xs font-black">
                  <button
                    type="button"
                    onClick={() => setDetailTab('discounts')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 transition cursor-pointer ${
                      detailTab === 'discounts'
                        ? 'bg-white text-navy-950 shadow-sm ring-1 ring-slate-200/80'
                        : 'text-slate-500 hover:text-navy-900'
                    }`}
                  >
                    <BadgePercent size={15} className="text-gold-600 shrink-0" />
                    <span className="truncate">معلومات الخصم</span>
                    {detail && detail.discounts.length > 0 && (
                      <span className="hidden sm:inline-flex items-center justify-center rounded-full bg-gold-100 px-1.5 py-0.5 text-[10px] font-black text-gold-800">
                        {detail.discounts.length}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDetailTab('info')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 transition cursor-pointer ${
                      detailTab === 'info'
                        ? 'bg-white text-navy-950 shadow-sm ring-1 ring-slate-200/80'
                        : 'text-slate-500 hover:text-navy-900'
                    }`}
                  >
                    <FileText size={15} className="text-gold-600 shrink-0" />
                    <span className="truncate">معلومات المركز</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDetailTab('map')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 transition cursor-pointer ${
                      detailTab === 'map'
                        ? 'bg-white text-navy-950 shadow-sm ring-1 ring-slate-200/80'
                        : 'text-slate-500 hover:text-navy-900'
                    }`}
                  >
                    <MapPin size={15} className="text-gold-600 shrink-0" />
                    <span className="truncate">الموقع</span>
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
                {detailTab === 'discounts' && (
                  detail && detail.discounts.length > 0 ? (
                    <div className="space-y-2">
                      {detail.discounts.map((item, idx) => {
                        const isNote = !item.value;
                        return (
                          <div
                            key={idx}
                            className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm transition ${
                              isNote
                                ? 'border-amber-200/80 bg-amber-50/70 text-amber-950'
                                : 'border-slate-200/80 bg-slate-50/70 hover:border-gold-300/80 hover:bg-white'
                            }`}
                          >
                            <span className={`${isNote ? 'font-bold text-xs' : 'font-semibold text-navy-950'} leading-relaxed`}>
                              {item.label}
                            </span>
                            {item.value && (
                              <span className="shrink-0 min-w-[72px] text-center rounded-xl bg-gradient-to-l from-gold-400 to-gold-500 px-3 py-1.5 text-xs font-black text-navy-950 shadow-sm">
                                {item.value}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 sm:p-8 text-center">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                        <ShieldCheck size={26} />
                      </div>
                      <p className="mt-3 text-sm sm:text-base font-black text-navy-950">
                        خصم الشبكة الطبية: 30% - 80%
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                        تفاصيل الأسعار التفصيلية لهذا المركز قيد التحديث. يرجى إبراز البطاقة عند الاستقبال للاستفادة من الخصم المعتمد.
                      </p>
                    </div>
                  )
                )}

                {detailTab === 'info' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5 sm:p-4">
                      <div className="text-[11px] font-bold text-slate-500 mb-1">اسم المركز</div>
                      <div className="text-sm sm:text-base font-black text-navy-950">
                        {detail?.name || selectedCenter.center.name}
                      </div>
                    </div>
                    <div className="sm:col-span-2 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5 sm:p-4">
                      <div className="text-[11px] font-bold text-slate-500 mb-1">المدينة والمنطقة</div>
                      <div className="text-sm font-bold text-navy-950">
                        {selectedCenter.town.name} — {selectedCenter.regionName}
                      </div>
                    </div>
                    {detail?.address && (
                      <div className="sm:col-span-2 flex items-start gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5 sm:p-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-950/5 text-gold-600">
                          <MapPin size={18} />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold text-slate-500 mb-0.5">العنوان</div>
                          <div className="text-sm font-bold text-navy-950 leading-relaxed">{detail.address}</div>
                        </div>
                      </div>
                    )}
                    {detail?.phone && (
                      <div className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5 sm:p-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-950/5 text-gold-600">
                          <Phone size={18} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-slate-500 mb-0.5">هاتف</div>
                          <a
                            href={`tel:${detail.phone.replace(/[^\d+]/g, '')}`}
                            className="text-sm font-black text-navy-950 hover:text-gold-600 transition"
                            dir="ltr"
                          >
                            {detail.phone}
                          </a>
                        </div>
                      </div>
                    )}
                    {detail?.mobile && (
                      <div className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5 sm:p-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-950/5 text-gold-600">
                          <Smartphone size={18} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-slate-500 mb-0.5">جوال</div>
                          <a
                            href={`tel:${detail.mobile.replace(/[^\d+]/g, '')}`}
                            className="text-sm font-black text-navy-950 hover:text-gold-600 transition"
                            dir="ltr"
                          >
                            {detail.mobile}
                          </a>
                        </div>
                      </div>
                    )}
                    {detail?.website && (
                      <div className="sm:col-span-2 flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/80 p-3.5 sm:p-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-950/5 text-gold-600">
                          <Globe size={18} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-slate-500 mb-0.5">الموقع الإلكتروني</div>
                          <a
                            href={detail.website.startsWith('http') ? detail.website : `https://${detail.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-navy-950 hover:text-gold-600 break-all transition"
                          >
                            {detail.website}
                          </a>
                        </div>
                      </div>
                    )}
                    {!detail && (
                      <p className="sm:col-span-2 text-xs text-slate-500 text-center py-2">
                        بيانات التواصل التفصيلية قيد الإضافة لهذا المركز (#{selectedCenter.center.id}).
                      </p>
                    )}
                  </div>
                )}

                {detailTab === 'map' && (
                  <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-6 sm:p-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-100 text-gold-700 shadow-sm">
                      <MapPin size={28} />
                    </div>
                    <h4 className="mt-3 text-sm sm:text-base font-black text-navy-950">
                      موقع {selectedCenter.center.name}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      {selectedCenter.town.name} — {selectedCenter.regionName}
                    </p>
                    {detail?.address && (
                      <p className="mt-2 text-xs sm:text-sm font-semibold text-slate-700 max-w-md mx-auto">
                        {detail.address}
                      </p>
                    )}
                    {detail?.mapUrl ? (
                      <a
                        href={detail.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-gold-400 to-gold-500 px-6 py-3 text-xs sm:text-sm font-black text-navy-950 shadow-md hover:brightness-105 transition"
                      >
                        <ExternalLink size={15} />
                        الذهاب إلى الموقع على خرائط قوقل
                      </a>
                    ) : (
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selectedCenter.center.name} ${selectedCenter.town.name}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy-950 px-6 py-3 text-xs sm:text-sm font-black text-gold-300 shadow-md hover:bg-navy-900 transition"
                      >
                        <ExternalLink size={15} />
                        البحث عن الموقع في خرائط قوقل
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Sticky Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/90 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                  <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                  <span>يرجى إبراز البطاقة عند الاستقبال</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-400">#{selectedCenter.center.id}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedCenter(null)}
                    className="rounded-xl bg-navy-950 px-4 py-2 text-xs font-black text-gold-300 hover:bg-navy-900 transition cursor-pointer"
                  >
                    إغلاق
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
