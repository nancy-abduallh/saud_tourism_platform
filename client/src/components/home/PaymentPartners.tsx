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
import { BNPL_PARTNERS_LIST, splitIntoInstallments } from '@/lib/payment-partners';

const SAMPLE_AMOUNTS = [
  { label: 'عضوية النادي (100 ر.س)', amount: 100 },
  { label: 'باقة سريعة (3,600 ر.س)', amount: 3600 },
  { label: 'باقة العلا VIP (7,200 ر.س)', amount: 7200 },
  { label: 'سياحة علاجية (10,000 ر.س)', amount: 10000 },
  { label: 'باقة ملكية (20,000 ر.س)', amount: 20000 },
];

export default function PaymentPartners() {
  const [selectedAmount, setSelectedAmount] = useState(7200);
  const installments = splitIntoInstallments(selectedAmount, 4);

  return (
    <section
      id="payment-partners"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-white py-16 sm:py-24 border-y border-slate-200/80"
    >
      {/* Subtle Ambient Gold Accent */}
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />
      <div className="pointer-events-none absolute left-0 bottom-0 h-80 w-80 rounded-full bg-navy-900/5 blur-3xl" />

      <div className="container-x relative">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-50 px-4 py-1.5 text-xs font-extrabold text-gold-800">
            <BadgeCheck size={14} className="text-gold-600" />
            <span>AUTHORIZED PAYMENT PARTNERS • شركاء الدفع والتمويل المعتمدون</span>
          </div>

          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-black text-navy-950 leading-tight">
            شركاء النجاح وبوابات{' '}
            <span className="text-gold-gradient">الدفع والتقسيط المعتمدة</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
            سافر واحجز تجاربك الفاخرة أو برامجك العلاجية بكل مرونة؛ ادفع فوراً بالبطاقات السعودية والعالمية، أو قسّم مبلغ حجزك على{' '}
            <strong className="text-navy-950">4 دفعات شهرية بدون فوائد أو رسوم إضافية</strong> بالتعاون مع أبرز شركاء التقنية المالية المرخصين في المملكة.
          </p>
        </div>

        {/* 3 Official BNPL Payment Partners Grid (Tamara, Tabby, MISpay) */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BNPL_PARTNERS_LIST.map((partner, idx) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${partner.accentBorder}`}
            >
              <div>
                {/* Official Full-Width Prominent Brand Logo Showcase */}
                <div
                  className={`mb-5 flex h-32 sm:h-36 w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200/80 px-4 py-3 shadow-sm ${partner.logoBgClass}`}
                >
                  <img
                    src={partner.logo}
                    alt={`${partner.nameAr} - ${partner.nameEn}`}
                    className="max-h-24 sm:max-h-28 w-auto max-w-[92%] object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Partner Title, Badge & Description */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-display text-xl font-black text-navy-950">{partner.nameAr}</h3>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
                      {partner.nameEn}
                    </span>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-black shrink-0 ${partner.accentPill}`}
                  >
                    {partner.shortBadge}
                  </span>
                </div>
                <p className="mt-1 text-xs font-extrabold text-gold-700">{partner.tagline}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{partner.description}</p>

                {/* Feature Checklist */}
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {partner.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      <CheckCircle2 size={14} className="shrink-0 text-emerald-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Footer */}
              <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between">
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
        <div className="mt-10 grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Interactive 4-Installment Breakdown Preview */}
          <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-50 text-gold-700 border border-gold-300">
                    <Calculator size={19} />
                  </span>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-black text-navy-950">
                      حاسبة التقسيط الميسّر (4 دفعات بدون فوائد)
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      اختر قيمة الباقة لمعاينة جدول الدفعات عبر تمارا، تابي، أو MISpay
                    </p>
                  </div>
                </div>
                <span className="rounded-xl bg-navy-950 px-3.5 py-1.5 font-display text-sm font-black text-gold-300">
                  {formatPrice(selectedAmount)}
                </span>
              </div>

              {/* Sample Amount Chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {SAMPLE_AMOUNTS.map((item) => (
                  <button
                    key={item.amount}
                    type="button"
                    onClick={() => setSelectedAmount(item.amount)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                      selectedAmount === item.amount
                        ? 'bg-gold-gradient text-navy-950 font-black shadow-sm'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-gold-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* 4 Installments Timeline */}
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {installments.map((step) => (
                  <div
                    key={step.number}
                    className={`rounded-2xl border p-3.5 text-center transition ${
                      step.number === 1
                        ? 'border-gold-400 bg-gold-50/70'
                        : 'border-slate-200 bg-slate-50/70'
                    }`}
                  >
                    <div className="text-[10px] font-bold text-slate-500">{step.label}</div>
                    <div className="mt-1 font-display text-base font-black text-navy-950">
                      {formatPrice(step.amountSar)}
                    </div>
                    <div className="mt-1 text-[10px] font-semibold text-gold-800">{step.dueText}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
              <span className="text-slate-500">
                ✓ التوافق الشرعي 100% • 0% فوائد سنوية • موافقة فورية عند إتمام الحجز
              </span>
              <Link
                href="/club"
                className="inline-flex items-center gap-1 font-black text-gold-700 hover:text-gold-800"
              >
                <Sparkles size={13} />
                <span>اشترك بنادي SA بـ 25 ر.س × 4</span>
              </Link>
            </div>
          </div>

          {/* Moyasar & Instant Cards Partner Box */}
          <div className="lg:col-span-5 rounded-3xl border-2 border-gold-500/40 bg-navy-gradient p-6 sm:p-7 text-white shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-gold-500/15 blur-2xl" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300">
                  <Lock size={11} /> بوابة الدفع الفوري الموثقة
                </span>
                <span className="font-mono text-xs font-extrabold tracking-wider text-gold-300">
                  Moyasar • ميسر
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-black text-white">
                  الدفع الفوري بالبطاقات والمحافظ الذكية
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  معالجة فورية ومشفرة لجميع المدفوعات الإلكترونية عبر بوابة{' '}
                  <strong className="text-gold-300">ميسر (Moyasar)</strong> المرخصة من البنك المركزي السعودي (SAMA) ومعايير الأمان{' '}
                  <span dir="ltr" className="font-mono">PCI-DSS</span>.
                </p>
              </div>

              {/* Supported Instant Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 pt-1">
                {[
                  { name: 'مدى mada', sub: 'بطاقات البنوك السعودية' },
                  { name: 'Apple Pay', sub: 'دفع سريع بلمسة واحدة' },
                  { name: 'VISA', sub: 'ائتمانية وخصم مباشر' },
                  { name: 'Mastercard', sub: 'قبول عالمي فوري' },
                ].map((c) => (
                  <div
                    key={c.name}
                    className="rounded-xl border border-white/10 bg-navy-950/60 px-3 py-2.5"
                  >
                    <div className="text-xs font-black text-gold-300">{c.name}</div>
                    <div className="text-[10px] text-white/60">{c.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2 text-[11px] text-white/75">
                <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
                <span>حجز وتأكيد فوري على مدار الساعة</span>
              </div>
              <Link
                href="/packages"
                className="btn-gold !px-4 !py-2 text-xs font-black shrink-0"
              >
                <CreditCard size={13} />
                <span>تصفح الباقات</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
