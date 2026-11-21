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

const VALUE_PROPS = [
  {
    icon: ShieldCheck,
    title: 'تأكيد فوري وإلغاء مرن',
    description: 'حجز مؤكد بلحظات مع مرونة كاملة لتعديل المواعيد أو الإلغاء بدون تعقيدات لمعظم الباقات.',
    badge: 'حجز مضمون 100%',
    color: 'from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-400',
  },
  {
    icon: Headphones,
    title: 'كونسيرج VIP متاح 24/7',
    description: 'مساعد سفر وكونسيرج شخصي يرافقك طوال رحلتك لتلبية أدق رغباتك واستفساراتك على مدار الساعة.',
    badge: 'خدمة كبار الشخصيات',
    color: 'from-gold-500/20 to-amber-600/10 border-gold-500/30 text-gold-400',
  },
  {
    icon: MapPin,
    title: 'شبكة فروع المملكة (13 فرعاً)',
    description: 'حضور ميداني رسمي وفروع في كافة مناطق المملكة من الرياض إلى العلا وعسير لخدمتك عن قرب.',
    badge: 'تغطية شاملة بالمملكة',
    color: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30 text-emerald-400',
  },
  {
    icon: Sparkles,
    title: 'تجارب سياحية سعودية حصرية',
    description: 'باقات متكاملة تشمل الفلل والمنتجعات الفاخرة، واليخوت الخاصة، وطائرات VIP وسيارات الرنج روفر.',
    badge: 'أعلى معايير الجودة',
    color: 'from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-400',
  },
];

export default function BookingValueProps({ items }: { items?: ValuePropItem[] }) {
  const displayItems = items && items.length > 0 ? items : VALUE_PROPS;

  return (
    <section className="relative overflow-hidden bg-white py-6 sm:py-12 text-navy-950 border-b border-slate-200/80">
      <div className="container-x relative">
        {/* 4 Cards Grid: 2x2 on Mobile (No Slider) and 4-Column on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
          {displayItems.map((item: any, idx: number) => {
            const Icon = typeof item.icon === 'string' ? (ICON_MAP[item.icon] || ShieldCheck) : item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                whileTap={{ scale: 0.96 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-gold-400/70 bg-gradient-to-b from-amber-50/40 via-white to-white p-3.5 sm:p-5 shadow-lg shadow-gold-500/10 transition-all duration-300 hover:border-gold-500 hover:ring-2 hover:ring-gold-400/40 hover:shadow-2xl hover:shadow-gold-500/25 active:border-gold-600 active:ring-4 active:ring-gold-500/30 cursor-pointer select-none"
              >
                {/* Permanent Golden Top Line */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gold-gradient shadow-sm opacity-100 transition-all duration-300 group-hover:h-2" />

                {/* Ambient Golden Glow in Corner */}
                <div className="absolute -top-10 -left-10 h-20 w-20 rounded-full bg-gold-400/15 blur-xl pointer-events-none transition-all duration-500 group-hover:scale-150 group-hover:bg-gold-400/25" />

                <div className="relative flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-4">
                  {/* Top Bar on Mobile: Icon + Badge */}
                  <div className="flex items-center justify-between sm:justify-center sm:shrink-0">
                    <div
                      className={`grid h-10 w-10 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-xl sm:rounded-2xl border bg-gradient-to-br ${item.color} shadow-md shadow-gold-500/15 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-gold`}
                    >
                      <Icon size={19} className="sm:hidden" />
                      <Icon size={23} className="hidden sm:block" />
                    </div>

                    {item.badge && (
                      <span className="sm:hidden shrink-0 rounded-full bg-gold-gradient text-navy-950 font-black px-2.5 py-0.5 text-[9px] shadow-sm transition-transform duration-300 group-hover:scale-105">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Text Content */}
                  <div className="space-y-1 sm:space-y-1.5 flex-1 min-w-0">
                    <h3 className="font-display text-xs sm:text-base font-black text-navy-950 transition-colors leading-snug group-hover:text-gold-700">
                      {item.title}
                    </h3>
                    <p className="text-[10.5px] sm:text-xs leading-relaxed text-slate-600 line-clamp-2 sm:line-clamp-none">
                      {item.description}
                    </p>
                    {item.badge && (
                      <span className="hidden sm:inline-flex items-center gap-1.5 pt-1 text-[11px] font-black text-gold-800 tracking-wide transition-all duration-300 group-hover:text-gold-600 group-hover:translate-x-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                        <span>{item.badge}</span>
                        <span className="transition-transform group-hover:-translate-x-1">←</span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
