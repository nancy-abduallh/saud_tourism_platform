'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BadgeCheck,
  Calculator,
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { formatPrice } from '@/lib/format';
import { EASE } from '@/lib/motion';
import { BNPL_PARTNERS_LIST, INSTANT_PAYMENT_LOGOS, splitIntoInstallments } from '@/lib/payment-partners';

const SAMPLE_AMOUNTS = [
  { title: 'عضوية النادي', subtitle: 'سعر الفرد', amount: 100 },
  { title: 'باقة العلا VIP', subtitle: 'الأكثر طلباً', amount: 7200 },
  { title: 'سياحة علاجية', subtitle: 'زراعة / تجميل', amount: 10000 },
  { title: 'باقة ملكية', subtitle: 'كبار الشخصيات', amount: 20000 },
];

export default function PaymentPartners() {
  const [selectedAmount, setSelectedAmount] = useState(7200);
  const installments = splitIntoInstallments(selectedAmount, 4);

  return (
    <section
      id="payment-partners"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/80 to-white py-12 sm:py-20 lg:py-24 border-y border-slate-200/80"
    >
      {/* Subtle Ambient Gold Accent */}
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />
      <div className="pointer-events-none absolute left-0 bottom-0 h-72 w-72 rounded-full bg-navy-900/5 blur-3xl" />

      <div className="container-x relative">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-gold-50 px-3.5 py-1 text-[10px] sm:text-xs font-extrabold text-gold-800">
            <BadgeCheck size={13} className="text-gold-600 shrink-0" />
            <span>شركاء الدفع والتمويل المعتمدون • PAYMENT PARTNERS</span>
          </div>

          <h2 className="mt-3.5 font-display text-2xl sm:text-4xl lg:text-5xl font-black text-navy-950 leading-tight">
            شركاء النجاح وبوابات{' '}
            <span className="text-gold-gradient">الدفع والتقسيط المعتمدة</span>
          </h2>

          <p className="mt-3 text-xs sm:text-base leading-relaxed text-slate-600 px-1 sm:px-0">
            سافر واحجز تجاربك الفاخرة أو برامجك العلاجية بكل مرونة؛ ادفع فوراً أو قسّم المبلغ على{' '}
            <strong className="text-navy-950">4 دفعات شهرية بدون فوائد أو رسوم إضافية</strong>.
          </p>
        </motion.div>

        {/* 3 Official BNPL Payment Partners Grid (Tamara, Tabby, MISpay) */}
        <div className="mt-8 sm:mt-12 grid gap-4 sm:gap-6 md:grid-cols-3">
          {BNPL_PARTNERS_LIST.map((partner, idx) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.45, ease: EASE }}
              whileHover={{ y: -4 }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border-2 bg-white p-4 sm:p-6 shadow-md transition-all duration-300 hover:shadow-xl ${partner.accentBorder}`}
            >
              <div>
                {/* Official Full-Width Prominent Brand Logo Showcase */}
                <div
                  className={`mb-4 sm:mb-5 flex h-24 sm:h-32 w-full items-center justify-center overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200/80 px-4 py-2.5 shadow-sm ${partner.logoBgClass}`}
                >
                  <img
                    src={partner.logo}
                    alt={`${partner.nameAr} - ${partner.nameEn}`}
                    className="max-h-18 sm:max-h-24 w-auto max-w-[88%] object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Partner Title, Badge & Description */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-display text-lg sm:text-xl font-black text-navy-950">
                      {partner.nameAr}
                    </h3>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {partner.nameEn}
                    </span>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] sm:text-[11px] font-black shrink-0 ${partner.accentPill}`}
                  >
                    {partner.shortBadge}
                  </span>
                </div>

                <p className="mt-1 text-xs font-extrabold text-gold-700">{partner.tagline}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{partner.description}</p>

                {/* Feature Checklist */}
                <ul className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-3.5">
                  {partner.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-[11px] sm:text-xs font-bold text-slate-700">
                      <CheckCircle2 size={14} className="shrink-0 text-emerald-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Footer */}
              <div className="mt-4 sm:mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400">متاح بالباقات والنادي</span>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-1.5 text-xs font-black text-navy-950 hover:text-gold-700 transition-colors"
                >
                  <span>احجز وقسّط الآن</span>
                  <ArrowLeft size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lower Split: Interactive Installment Calculator + Instant Payment Infrastructure (Moyasar) */}
        <div className="mt-6 sm:mt-10 grid gap-5 sm:gap-6 lg:grid-cols-12 items-stretch">
          {/* Interactive 4-Installment Breakdown Preview */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: EASE }}
            className="min-w-0 lg:col-span-7 rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-4 sm:p-7 shadow-sm flex flex-col justify-between space-y-4 sm:space-y-5"
          >
            {/* Responsive Header: neatly aligned icon + title on right, live price pill on left */}
            <div className="flex items-center justify-between gap-2.5 border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-xl bg-gold-50 text-gold-700 border border-gold-300">
                  <Calculator size={18} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-sm sm:text-lg font-black text-navy-950 leading-snug">
                    حاسبة التقسيط الميسّر (4 دفعات)
                  </h3>
                  <p className="text-[10.5px] sm:text-xs text-slate-500 truncate">
                    بدون فوائد عبر تمارا أو تابي أو MISpay
                  </p>
                </div>
              </div>

              <div className="shrink-0 rounded-xl border border-gold-400/60 bg-navy-950 px-3 py-1.5 text-center shadow-sm">
                <div className="text-[9px] font-bold text-gold-300/80">الإجمالي</div>
                <div className="font-display text-xs sm:text-base font-black text-gold-300 whitespace-nowrap">
                  {formatPrice(selectedAmount)}
                </div>
              </div>
            </div>

            {/* 2x2 Clean Preset Cards on Mobile, 4-Column on Desktop (never stacks into awkward single vertical pills) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SAMPLE_AMOUNTS.map((item) => {
                const active = selectedAmount === item.amount;
                return (
                  <button
                    key={item.amount}
                    type="button"
                    onClick={() => setSelectedAmount(item.amount)}
                    className={`flex flex-col items-start justify-between rounded-xl border p-2.5 text-right transition-all cursor-pointer active:scale-95 ${
                      active
                        ? 'border-gold-500 bg-gold-gradient text-navy-950 shadow-sm ring-1 ring-gold-400/50'
                        : 'border-slate-200 bg-slate-50/80 text-navy-950 hover:border-gold-400 hover:bg-gold-50/40'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-bold ${
                        active ? 'text-navy-950/80' : 'text-slate-500'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                    <span className="mt-0.5 text-[11px] sm:text-xs font-extrabold leading-tight">
                      {item.title}
                    </span>
                    <span
                      className={`mt-1 font-display text-xs sm:text-sm font-black ${
                        active ? 'text-navy-950' : 'text-gold-800'
                      }`}
                    >
                      {formatPrice(item.amount)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Custom Amount Range Slider */}
            <div className="rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-[10.5px] font-bold text-slate-600">
                <span>حرّك لاختيار أي مبلغ آخر:</span>
                <span className="text-navy-950 font-black">
                  كل دفعة: {formatPrice(installments[0]?.amountSar || 0)}
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={25000}
                step={100}
                value={selectedAmount}
                onChange={(e) => setSelectedAmount(Number(e.target.value))}
                aria-label="اختيار مبلغ الباقة لحساب الأقساط"
                className="w-full h-2 rounded-full bg-slate-200 accent-[#c9a24b] cursor-pointer"
              />
              <div className="flex justify-between text-[9.5px] font-bold text-slate-400" dir="rtl">
                <span>100 ر.س</span>
                <span>25,000 ر.س</span>
              </div>
            </div>

            {/* 4 Installments Animated Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
              {installments.map((step) => (
                <motion.div
                  key={`${step.number}-${step.amountSar}`}
                  initial={{ opacity: 0.7, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={`relative rounded-xl sm:rounded-2xl border p-2.5 sm:p-3.5 text-center ${
                    step.number === 1
                      ? 'border-gold-400 bg-gold-50/75 shadow-sm'
                      : 'border-slate-200 bg-slate-50/70'
                  }`}
                >
                  <div className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[9.5px] font-black text-navy-900 border border-slate-200/80">
                    <span>{step.number}</span>
                    <span>•</span>
                    <span>{step.label}</span>
                  </div>
                  <div className="mt-1.5 font-display text-sm sm:text-base font-black text-navy-950">
                    {formatPrice(step.amountSar)}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold text-gold-800">{step.dueText}</div>
                </motion.div>
              ))}
            </div>

            {/* Bottom Summary + Full-width CTA on Mobile */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100 pt-3.5 text-xs">
              <span className="text-[11px] text-slate-500 text-center sm:text-right">
                ✓ متوافق مع الشريعة • 0% فوائد سنوية • موافقة فورية
              </span>
              <Link
                href="/club"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-950 px-4 py-2.5 sm:py-1.5 text-[11px] sm:text-xs font-black text-gold-300 hover:bg-navy-900 transition"
              >
                <Sparkles size={13} />
                <span>اشترك بنادي SA بـ 25 ر.س × 4</span>
              </Link>
            </div>
          </motion.div>

          {/* Moyasar & Instant Cards Partner Box */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
            className="min-w-0 lg:col-span-5 rounded-2xl sm:rounded-3xl border-2 border-gold-500/40 bg-navy-gradient p-5 sm:p-7 text-white shadow-xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-gold-500/15 blur-2xl" />
            <div className="relative space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[10.5px] sm:text-[11px] font-bold text-emerald-300">
                  <Lock size={11} /> بوابة الدفع الفوري الموثقة
                </span>
                <span className="font-mono text-xs font-extrabold tracking-wider text-gold-300">
                  Moyasar • ميسر
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg sm:text-xl font-black text-white">
                  الدفع الفوري بالبطاقات والمحافظ الذكية
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                  معالجة فورية ومشفرة لجميع المدفوعات الإلكترونية عبر بوابة{' '}
                  <strong className="text-gold-300">ميسر (Moyasar)</strong> المرخصة من البنك المركزي السعودي (SAMA) ومعايير الأمان{' '}
                  <span dir="ltr" className="font-mono">PCI-DSS</span>.
                </p>
              </div>

              {/* Supported Instant Cards */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {INSTANT_PAYMENT_LOGOS.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-xl border border-white/15 bg-navy-950/65 p-2.5 flex flex-col justify-between gap-2"
                  >
                    <div className="flex h-10 sm:h-11 w-full items-center justify-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm">
                      <img
                        src={c.logo}
                        alt={c.nameAr}
                        className="max-h-7 sm:max-h-8 w-auto object-contain"
                      />
                    </div>
                    <div className="text-center">
                      <div className="text-[11px] font-black text-gold-300">{c.nameAr}</div>
                      <div className="text-[10px] text-white/65">{c.subtitle}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2 text-[11px] text-white/75">
                <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
                <span>حجز وتأكيد فوري على مدار الساعة</span>
              </div>
              <Link
                href="/packages"
                className="btn-gold w-full sm:w-auto !px-4 !py-2.5 sm:!py-2 text-xs font-black shrink-0"
              >
                <CreditCard size={13} />
                <span>تصفح الباقات</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
