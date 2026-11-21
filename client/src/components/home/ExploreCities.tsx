'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, Compass, MapPin, Sparkles } from 'lucide-react';
import type { ExploreCityItem, PackageDetail, PackageSummary } from '@/lib/types';
import { countPackagesForLocation, formatPackageCountArabic } from '@/lib/package-counts';

const CITIES = [
  {
    name: 'حائل',
    title: 'عروس الشمال ونفود جبة',
    count: '1 باقة وتجربة',
    image: '/images/hail.jpg',
    href: '/packages?destination=hail',
    badge: 'كرم حاتمي',
  },
  {
    name: 'تبوك',
    title: 'وادي الديسة وسواحل حقل',
    count: '1 باقة وتجربة',
    image: '/images/tabuk-disah.jpg',
    href: '/packages?destination=tabuk',
    badge: 'طبيعة بكر',
  },
  {
    name: 'الطائف',
    title: 'عروس المصائف وقمم الهدا',
    count: '1 باقة وتجربة',
    image: '/images/taif.jpg',
    href: '/packages?destination=taif',
    badge: 'أجواء صيفية',
  },
  {
    name: 'القصيم',
    title: 'واحات النخيل وعنيزة التراثية',
    count: '1 باقة وتجربة',
    image: '/images/qassim.jpg',
    href: '/packages?destination=qassim',
    badge: 'نزل ريفية',
  },
  {
    name: 'الخرج',
    title: 'عيون الماء وقصر الملك عبدالعزيز',
    count: '1 باقة وتجربة',
    image: '/images/kharj-springs.jpg',
    href: '/packages?destination=kharj',
    badge: 'قريبة من الرياض',
  },
  {
    name: 'جازان',
    title: 'جزر فرسان وأرخبيل المرجان',
    count: '1 باقة وتجربة',
    image: '/images/jazan-farasan.jpg',
    href: '/packages?destination=jazan',
    badge: 'جزر فيروزية',
  },
];

export default function ExploreCities({
  items,
  packages = [],
}: {
  items?: ExploreCityItem[];
  packages?: (PackageSummary | PackageDetail)[];
}) {
  const displayCities = items && items.length > 0 ? items : CITIES;

  return (
    <section className="relative overflow-hidden bg-slate-50/80 py-14 sm:py-16 text-navy-950 border-t border-slate-200/80">
      <div className="container-x relative">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-50 px-3.5 py-1 text-xs font-bold text-gold-800">
              <Compass size={13} className="text-gold-600" />
              <span>اكتشف تنوع المملكة</span>
            </div>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-black text-navy-950">
              استكشف مدن ومناطق المملكة
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
              وجهات سياحية مميزة توفر لك تجارب ترفيهية، وتاريخية، وطبيعية استثنائية.
            </p>
          </div>

          <Link
            href="/branches"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-700 hover:text-gold-800 transition-colors group"
          >
            <span>عرض فروعنا الـ 13</span>
            <span className="transition-transform group-hover:-translate-x-1">←</span>
          </Link>
        </div>

        {/* 6 Responsive Grid Cards (2 columns on mobile app) */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 sm:gap-4">
          {displayCities.map((city, idx) => {
            const hasRealPackages = packages && packages.length > 0;
            const realCount = hasRealPackages
              ? countPackagesForLocation({ name: city.name, href: city.href }, packages)
              : null;
            const displayCount =
              realCount !== null
                ? formatPackageCountArabic(realCount)
                : (city.count && !city.count.match(/^(1[0-9]|[2-9][0-9])\s*باقة/)
                    ? city.count
                    : '1 باقة وتجربة');

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
              >
                <Link
                  href={city.href}
                  className="group relative block overflow-hidden rounded-2xl border-2 border-gold-400/70 sm:border sm:border-slate-200 bg-white p-2.5 sm:p-3 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/60 hover:shadow-xl active:scale-95"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-100 mb-2 sm:mb-3">
                    <img
                      src={city.image}
                      alt={city.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Badge */}
                    <span className="absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 rounded-md bg-navy-950/90 border border-gold-500/30 px-1.5 sm:px-2 py-0.5 text-[8px] sm:text-[9px] font-bold text-gold-300">
                      {city.badge}
                    </span>
                  </div>

                  <div className="space-y-0.5 text-start">
                    <h4 className="font-display text-xs sm:text-sm font-black text-navy-950 group-hover:text-gold-700 transition-colors truncate">
                      {city.name}
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 line-clamp-1">
                      {city.title}
                    </p>
                    <span className="block pt-0.5 sm:pt-1 text-[9px] sm:text-[10px] font-bold text-gold-700">
                      {displayCount}
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
