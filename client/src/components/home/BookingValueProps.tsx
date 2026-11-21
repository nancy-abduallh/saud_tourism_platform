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
    <section className="relative overflow-hidden bg-white py-8 sm:py-14 text-navy-950 border-b border-slate-200/80">
      <div className="container-x relative">
        <div className="flex sm:grid overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 touch-scroll">
          {displayItems.map((item: any, idx: number) => {
            const Icon = typeof item.icon === 'string' ? (ICON_MAP[item.icon] || ShieldCheck) : item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 sm:p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:bg-white hover:shadow-xl hover:shadow-gold-500/10 min-w-[78vw] sm:min-w-0 max-w-[300px] sm:max-w-none shrink-0 snap-center"
              >
                {/* Accent Top Line */}
                <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="flex items-start gap-4">
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl border bg-gradient-to-br ${item.color} shadow-inner transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={24} />
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm sm:text-base font-black text-navy-950 group-hover:text-gold-600 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    <span className="inline-block pt-1 text-[10px] font-bold text-gold-700 tracking-wide">
                      {item.badge} ←
                    </span>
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
