'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Crown, HeartPulse, ShieldCheck, Sparkles, Star } from 'lucide-react';
import SaMembershipCard from '@/components/SaMembershipCard';
import type { VipBannerConfig } from '@/lib/types';

export default function VipClubBanner({ config }: { config?: VipBannerConfig }) {
  const isLegacyTourismCopy =
    !config?.title || config.title.includes('نادي SA السياحي') || config.ctaLink === '/club';

  const title = isLegacyTourismCopy
    ? 'انضم لنادي SA العلاجي واستمتع بخصومات حتى 40% - 50%'
    : config.title;
  const subtitle = isLegacyTourismCopy
    ? 'عضوية نادي SA العلاجي بقيمة 100 ر.س للشخص الواحد تمنحك خصومات فورية تصل إلى 40% - 50% على برامج السياحة العلاجية والاستشفائية، الفحوصات الشاملة، والمستشفيات المعتمدة مع استقبال خاص بسيارات VIP.'
    : config.subtitle || '';
  const badge = isLegacyTourismCopy
    ? 'نادي SA العلاجي • الامتيازات والرعاية الطبية VIP'
    : config.badge || 'نادي SA العلاجي • برنامج الامتيازات الحصرية';
  const ctaText = isLegacyTourismCopy
    ? 'احجز باقتك العلاجية وانضم الآن'
    : config.ctaText || 'احجز باقتك العلاجية وانضم الآن';
  const rawCtaLink = config?.ctaLink || '/medical-tourism#booking-form-section';
  const ctaLink =
    rawCtaLink.startsWith('/contact') || rawCtaLink === '/club'
      ? '/medical-tourism#booking-form-section'
      : rawCtaLink;

  return (
    <section className="relative overflow-hidden bg-navy-950 py-12 sm:py-16 text-white border-y border-white/5">
      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-gold-500/40 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 p-5 sm:p-8 lg:p-11 shadow-2xl backdrop-blur-xl"
        >
          {/* Background Ambient Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-pattern opacity-15" />

          <div className="relative grid gap-8 lg:gap-10 lg:grid-cols-12 items-center">
            {/* Visual VIP Medical Membership Card Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <SaMembershipCard href={ctaLink} />
              <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-gold-500/35 bg-navy-950/75 px-3.5 py-1 text-[11px] font-bold text-gold-300 shadow-sm">
                <Crown size={12} className="text-gold-400" />
                <span>بطاقة عضوية نادي SA العلاجي • SA MEDICAL CLUB</span>
              </span>
            </div>

            {/* Information & Actions */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-3.5 py-1 text-xs font-bold text-gold-300">
                  <Sparkles size={13} className="text-gold-400" />
                  <span>{badge}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
                  {title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/80 leading-relaxed max-w-2xl">
                  {subtitle}
                </p>
              </div>

              {/* 4 Benefit Pills */}
              <div className="grid gap-3 sm:grid-cols-2 pt-1">
                {[
                  { text: 'خصومات حتى 40% - 50% على الباقات العلاجية', icon: HeartPulse },
                  { text: 'عضوية نادي SA العلاجي بـ 100 ر.س', icon: Star },
                  { text: 'أولوية الحجز بالمستشفيات والمراكز المعتمدة', icon: ShieldCheck },
                  { text: 'مرافق طبي واستقبال خاص بسيارات VIP', icon: Crown },
                ].map((b, i) => {
                  const BIcon = b.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-navy-950/60 p-3 text-xs font-bold text-white/90 backdrop-blur-md"
                    >
                      <BIcon size={16} className="text-gold-400 shrink-0" />
                      <span>{b.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={ctaLink}
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-6 py-3 text-xs font-black text-navy-950 shadow-gold transition-all hover:scale-105"
                >
                  <Sparkles size={14} />
                  <span>{ctaText}</span>
                </Link>

                <Link
                  href="/packages?category=WELLNESS"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-xs font-bold text-white transition-all hover:bg-white/10 hover:border-gold-500/40"
                >
                  <span>استعراض باقات السياحة العلاجية</span>
                  <span>←</span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
