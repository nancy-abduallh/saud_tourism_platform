'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, Headphones, MapPin, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import type { ValuePropItem } from '@/lib/types';

const ICON_MAP: Record<string, any> = {
  ShieldCheck,
  Headphones,
  MapPin,
  Sparkles,
  Zap,
  Clock,
  Award,
};

// Refined, concise luxury value props designed specifically to avoid mobile text truncation and badge crowding
const VALUE_PROPS = [
  {
    icon: ShieldCheck,
    title: 'تأكيد فوري وإلغاء مرن',
    description: 'حجز فوري ومؤكد مع مرونة كاملة لتعديل المواعيد.',
    badge: 'مضمون 100%',
    fullBadge: 'حجز مؤكد ومضمون 100%',
    color: 'from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-500',
  },
  {
    icon: Headphones,
    title: 'كونسيرج VIP متاح 24/7',
    description: 'مساعد كونسيرج يرافقك لتلبية رغباتك على مدار الساعة.',
    badge: 'خدمة VIP',
    fullBadge: 'خدمة كبار الشخصيات 24/7',
    color: 'from-gold-500/20 to-amber-600/10 border-gold-500/30 text-gold-600',
  },
  {
    icon: MapPin,
    title: '13 فرعاً حول المملكة',
    description: 'تواجد ميداني رسمي بفروعنا في كافة وجهات المملكة.',
    badge: '13 فرعاً',
    fullBadge: 'شبكة فروع المملكة (13 فرعاً)',
    color: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-500',
  },
  {
    icon: Sparkles,
    title: 'تجارب سياحية حصرية',
    description: 'باقات فاخرة للفلل واليخوت الخاصة وطائرات VIP.',
    badge: 'حصري وفخم',
    fullBadge: 'أعلى معايير الفخامة والخصوصية',
    color: 'from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-500',
  },
];

// Normalize titles, descriptions and badges to prevent overflow, awkward wrapping or truncation
function normalizePropItem(item: any, idx: number) {
  const fallback = VALUE_PROPS[idx % VALUE_PROPS.length];
  let title = item.title || fallback.title;
  let description = item.description || fallback.description;
  let badge = item.badge || fallback.badge;

  // Clean titles if legacy verbose data is provided
  if (title.includes('شبكة فروع المملكة')) {
    title = '13 فرعاً حول المملكة';
  } else if (title.includes('تجارب سياحية سعودية حصرية')) {
    title = 'تجارب سياحية حصرية';
  }

  // Clean descriptions if legacy truncated data is provided
  if (description.includes('حجز مؤكد بلحظات')) {
    description = 'حجز فوري ومؤكد مع مرونة كاملة لتعديل المواعيد.';
  } else if (description.includes('مساعد سفر وكونسيرج')) {
    description = 'مساعد كونسيرج يرافقك لتلبية رغباتك على مدار الساعة.';
  } else if (description.includes('حضور ميداني رسمي')) {
    description = 'تواجد ميداني رسمي بفروعنا في كافة وجهات المملكة.';
  } else if (description.includes('باقات متكاملة تشمل الفلل')) {
    description = 'باقات فاخرة للفلل واليخوت الخاصة وطائرات VIP.';
  }

  // Compact badges for mobile header
  if (badge.includes('كبار الشخصيات')) {
    badge = 'خدمة VIP';
  } else if (badge.includes('تغطية شاملة')) {
    badge = '13 فرعاً';
  } else if (badge.includes('أعلى معايير')) {
    badge = 'حصري وفخم';
  } else if (badge.includes('100%')) {
    badge = 'مضمون 100%';
  }

  return {
    ...item,
    title,
    description,
    badge,
    fullBadge: fallback.fullBadge || badge,
    color: item.color || fallback.color,
  };
}

export default function BookingValueProps({ items }: { items?: ValuePropItem[] }) {
  const rawItems = items && items.length > 0 ? items : VALUE_PROPS;
  const displayItems = rawItems.map((item, idx) => normalizePropItem(item, idx));

  return (
    <section className="relative overflow-hidden bg-white py-5 sm:py-10 text-navy-950 border-b border-slate-200/80">
      <div className="container-x relative">
        {/* 4 Cards Grid: 2x2 on Mobile and 4-Column on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
          {displayItems.map((item: any, idx: number) => {
            const Icon = typeof item.icon === 'string' ? (ICON_MAP[item.icon] || ShieldCheck) : item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.96 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-gold-400/80 bg-gradient-to-b from-amber-50/60 via-white to-amber-50/20 p-3 sm:p-5 shadow-md shadow-gold-500/10 transition-all duration-300 hover:border-gold-500 hover:ring-2 hover:ring-gold-400/40 hover:shadow-xl hover:shadow-gold-500/20 active:border-gold-600 active:ring-4 active:ring-gold-500/30 cursor-pointer select-none"
              >
                {/* Permanent Golden Top Line */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gold-gradient shadow-sm opacity-100 transition-all duration-300 group-hover:h-2" />

                {/* Ambient Golden Glow in Corner */}
                <div className="absolute -top-10 -left-10 h-20 w-20 rounded-full bg-gold-400/15 blur-xl pointer-events-none transition-all duration-500 group-hover:scale-150 group-hover:bg-gold-400/25" />

                <div className="relative flex flex-col justify-between h-full space-y-2 sm:space-y-3">
                  {/* Top Bar: Icon + Compact Badge */}
                  <div className="flex items-center justify-between gap-1.5">
                    <div
                      className={`grid h-9 w-9 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-xl sm:rounded-2xl border bg-gradient-to-br ${item.color} shadow-sm shadow-gold-500/15 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                    >
                      <Icon size={18} className="sm:hidden" />
                      <Icon size={22} className="hidden sm:block" />
                    </div>

                    {item.badge && (
                      <span className="shrink-0 rounded-full bg-amber-50/90 border border-gold-400/60 text-gold-900 font-extrabold px-2 py-0.5 text-[9px] sm:text-[10px] shadow-sm transition-transform duration-300 group-hover:scale-105">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Text Content */}
                  <div className="space-y-1">
                    <h3 className="font-display text-xs sm:text-base font-black text-navy-950 transition-colors leading-snug group-hover:text-gold-700">
                      {item.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs leading-relaxed text-slate-600 font-medium">
                      {item.description}
                    </p>
                  </div>

                  {/* Desktop Trust Note */}
                  {item.fullBadge && (
                    <div className="hidden sm:flex items-center gap-1.5 pt-1 text-[11px] font-black text-gold-800 tracking-wide transition-all duration-300 group-hover:text-gold-600 group-hover:translate-x-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                      <span className="truncate">{item.fullBadge}</span>
                      <span className="transition-transform group-hover:-translate-x-1">←</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
