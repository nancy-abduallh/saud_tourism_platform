'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CalendarCheck, Compass, Plane, Sparkles } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { Stagger, StaggerItem } from './Reveal';

const steps = [
  { icon: Compass, title: 'اختر وجهتك', text: 'تصفح الباقات أو أخبرنا بحلمك.' },
  { icon: Sparkles, title: 'صمّم رحلتك', text: 'يخصص الكونسيرج كل تفصيل وفق ذوقك.' },
  { icon: CalendarCheck, title: 'أكّد حجزك', text: 'حجز آمن مع إلغاء مرن وضمان أفضل سعر.' },
  { icon: Plane, title: 'عِش التجربة', text: 'نرافقك خطوة بخطوة حتى آخر لحظة.' },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-12 md:py-28 overflow-hidden">
      <div className="container-x">
        <SectionTitle eyebrow="HOW IT WORKS" title="رحلتك الفاخرة في أربع خطوات" />

        {/* Mobile Layout: Connected Vertical Luxury Timeline (Stepper) */}
        <div className="relative mt-8 space-y-4 md:hidden">
          {/* Continuous Glowing Golden Vertical Line */}
          <div className="absolute top-6 bottom-6 start-[27px] w-0.5 bg-gradient-to-b from-gold-400 via-gold-500 to-amber-600 opacity-60 pointer-events-none" />

          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative flex items-center gap-3.5 group"
            >
              {/* Step Icon Container & Number */}
              <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy-900 to-navy-950 text-gold-300 ring-4 ring-white shadow-lg border border-gold-400/50 transition-transform duration-300 group-hover:scale-105">
                <s.icon size={22} strokeWidth={1.8} />
                <span className="absolute -top-1.5 -end-1.5 grid h-5 w-5 place-items-center rounded-full bg-gold-gradient text-[10px] font-black text-navy-950 shadow-md">
                  {i + 1}
                </span>
              </div>

              {/* Step Luxury Card */}
              <div className="flex-1 rounded-2xl border-2 border-gold-400/70 sm:border sm:border-slate-200/90 bg-white p-3.5 shadow-sm transition-all duration-300 group-hover:border-gold-500/50 group-hover:shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-black text-navy-950 group-hover:text-gold-700 transition-colors">
                    {s.title}
                  </h3>
                  <span className="shrink-0 rounded-md bg-gold-50 border border-gold-200/60 px-2 py-0.5 text-[10px] font-bold text-gold-800">
                    الخطوة {i + 1}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {s.text}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Mobile Bottom CTA */}
          <div className="pt-3 text-center">
            <Link
              href="/packages"
              className="btn-gold w-full text-center py-3 text-xs font-black shadow-gold inline-flex items-center justify-center gap-2"
            >
              <span>ابدأ بتصميم وتأكيد رحلتك الآن</span>
              <span>←</span>
            </Link>
          </div>
        </div>

        {/* Desktop Layout: 4-Column Horizontal Cards with Golden Connecting Line */}
        <div className="relative mt-12 hidden md:block">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="absolute inset-x-[12%] top-10 h-px origin-right bg-gold-gradient lg:block"
          />
          <Stagger className="grid gap-8 md:grid-cols-2 lg:grid-cols-4" gap={0.2}>
            {steps.map((s, i) => (
              <StaggerItem key={s.title} className="relative text-center group">
                <div className="relative mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-navy-900 text-gold-300 shadow-xl ring-4 ring-gold-400/30 transition-transform duration-300 group-hover:scale-110">
                  <s.icon size={30} strokeWidth={1.5} />
                  <span className="absolute -end-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-gold-gradient text-sm font-black text-navy-950">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-extrabold text-navy-900 group-hover:text-gold-700 transition-colors">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-navy-900/60 leading-relaxed">{s.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
