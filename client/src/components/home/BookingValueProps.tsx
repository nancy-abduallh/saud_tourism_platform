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
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3 sm:p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:bg-white hover:shadow-xl hover:shadow-gold-500/10 active:scale-[0.99]"
              >
                {/* Accent Top Line on Hover */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-4">
                  {/* Top Bar on Mobile: Icon + Badge */}
                  <div className="flex items-center justify-between sm:justify-center sm:shrink-0">
                    <div
                      className={`grid h-9 w-9 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-xl sm:rounded-2xl border bg-gradient-to-br ${item.color} shadow-sm transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon size={18} className="sm:hidden" />
                      <Icon size={22} className="hidden sm:block" />
                    </div>

                    {item.badge && (
                      <span className="sm:hidden shrink-0 rounded-full bg-gold-50 border border-gold-200/70 px-2 py-0.5 text-[9px] font-bold text-gold-800">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Text Content */}
                  <div className="space-y-1 sm:space-y-1.5 flex-1 min-w-0">
                    <h3 className="font-display text-xs sm:text-base font-black text-navy-950 group-hover:text-gold-700 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[10.5px] sm:text-xs leading-relaxed text-slate-600 line-clamp-2 sm:line-clamp-none">
                      {item.description}
                    </p>
                    {item.badge && (
                      <span className="hidden sm:inline-block pt-1 text-[10.5px] font-bold text-gold-700 tracking-wide">
                        {item.badge} ←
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
