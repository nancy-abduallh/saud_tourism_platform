'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Building2, MapPin, MessageCircle, Phone, Sparkles, Star } from 'lucide-react';
import type { Branch, PackageDetail, PackageSummary } from '@/lib/types';
import { countPackagesForLocation, formatPackageCountArabic } from '@/lib/package-counts';

interface Props {
  branches: Branch[];
  packages?: (PackageSummary | PackageDetail)[];
}

export default function BranchesHomeSection({ branches, packages = [] }: Props) {
  // Highlight top 8 branches on homepage or all 13 as sleek cards
  const displayBranches = branches.slice(0, 8);

  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white">
      {/* Background glow and subtle grid */}
      <div className="absolute inset-0 bg-pattern opacity-30" />
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container-x relative">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-bold text-gold-300">
              <Building2 size={14} /> شبكة فروع SA الميدانية (مختلفة عن الوجهات)
            </div>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              حاضرون في <span className="text-gold-gradient">13 مدينة ومنطقة</span> عبر المملكة
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
              بالإضافة إلى باقاتنا ووجهاتنا السياحية، تنتشر مكاتب وفروع SA للسياحة في كافة أرجاء
              المملكة لتقديم أرقى خدمات الاستقبال، الدعم اللوجستي، ورعاية الضيوف على مدار الساعة.
            </p>
          </div>

          <Link
            href="/branches"
            className="btn-outline group flex shrink-0 items-center gap-2 !py-3 !text-sm"
          >
            <span>استكشف كافة الفروع (13 فرعاً)</span>
            <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* 13 Cities Badges Bar */}
        <div className="mt-8 sm:mt-10 flex flex-nowrap sm:flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-navy-900/40 p-3 sm:p-3.5 backdrop-blur-md overflow-x-auto no-scrollbar touch-scroll -mx-4 sm:mx-0 px-4 sm:px-3.5">
          <span className="me-2 text-xs font-bold text-gold-400 shrink-0">مدن الفروع:</span>
          {branches.map((b) => (
            <Link
              key={b.id}
              href={`/branches#branch-${b.id}`}
              className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                b.isMain
                  ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40 hover:bg-gold-500 hover:text-navy-950'
                  : 'bg-white/5 text-white/80 border border-white/10 hover:border-gold-500/30 hover:bg-white/10 hover:text-white'
              }`}
            >
              {b.city} {b.isMain ? '★' : ''}
            </Link>
          ))}
        </div>

        {/* Featured Branch Cards Grid (Swipeable on mobile) */}
        <div className="mt-6 sm:mt-8 flex sm:grid overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4 touch-scroll">
          {displayBranches.map((branch) => {
            const branchPhone = branch.phone || '+966 57 171 3078';
            const cleanPhone = branchPhone.replace(/[^0-9+]/g, '');

            return (
              <div
                key={branch.id}
                className={`group flex flex-col justify-between rounded-2xl border-2 border-gold-400/70 sm:border p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl w-[80vw] max-w-[290px] shrink-0 sm:w-auto snap-center ${
                  branch.isMain
                    ? 'sm:border-gold-500/50 bg-gradient-to-b from-navy-900 to-navy-950 shadow-gold/10'
                    : 'sm:border-white/10 bg-navy-900/50 backdrop-blur-md hover:border-gold-500/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 font-semibold text-gold-400">
                      <MapPin size={12} /> {branch.region}
                    </span>
                    {branch.isMain && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-gold-500/20 px-2 py-0.5 text-[10px] font-bold text-gold-300">
                        <Star size={10} className="fill-gold-400 text-gold-400" /> المقر الرئيسي
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-white transition group-hover:text-gold-300">
                    {branch.name}
                  </h3>
                  <div className="mt-1 flex items-center justify-between text-[11px]">
                    <span className="font-sans text-white/50">{branch.city}</span>
                    <span className="font-bold text-gold-400">
                      {formatPackageCountArabic(
                        countPackagesForLocation({ name: branch.name, city: branch.city }, packages)
                      )}
                    </span>
                  </div>

                  {branch.description && (
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-white/70">
                      {branch.description}
                    </p>
                  )}
                </div>

                <div className="mt-5 border-t border-white/10 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`tel:${cleanPhone}`}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gold-gradient py-2 text-xs font-black text-navy-950 shadow-gold transition hover:opacity-90"
                      dir="ltr"
                    >
                      <Phone size={13} /> {branchPhone}
                    </a>
                    <Link
                      href="/branches"
                      className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-white/80 transition hover:bg-white/10 hover:text-gold-300"
                    >
                      التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Bar */}
        <div className="mt-10 text-center">
          <Link
            href="/branches"
            className="btn-gold inline-flex items-center gap-2 !px-8 !py-3 text-sm"
          >
            <Building2 size={16} />
            <span>عرض دليل شبكة الفروع الـ 13 ومواقعها بالتفصيل</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
