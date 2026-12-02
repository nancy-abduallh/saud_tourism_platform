'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Compass,
  Crown,
  Heart,
  HeartHandshake,
  HeartPulse,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Sun,
  Trees,
  Waves,
  Wind,
} from 'lucide-react';
import SaMembershipCard from '@/components/SaMembershipCard';
import type { MedicalDestinationItem } from '@/lib/types';

const HIGHLIGHT_DESTINATIONS = [
  {
    id: 'abha',
    name: 'أبها',
    title: 'منتجع جبلي هادئ',
    desc: 'منحدرات خضراء وهواء بارد نقي في منتزه عسير الوطني لسلام داخلي عميق.',
    image: '/images/medical-abha.jpg',
    badge: 'استرخاء جبلي',
  },
  {
    id: 'red-sea',
    name: 'ساحل البحر الأحمر',
    title: 'ملاذ صحي وشاطئي',
    desc: 'يوغا شاطئية وعلاجات السبا المريحة أمام مياه البحر الأحمر الصافية بكورنيش جدة.',
    image: '/images/medical-redsea-jeddah.jpg',
    badge: 'ملاذ صحي',
  },
  {
    id: 'ahsa',
    name: 'الأحساء',
    title: 'جمال الطبيعة وينابيع ساخنة',
    desc: 'ينابيع الهفوف ذات الخصائص العلاجية وحمامات طينية وواحات النخيل وجبل القارة.',
    image: '/images/medical-ahsa.jpg',
    badge: 'ينابيع علاجية',
  },
  {
    id: 'taif',
    name: 'الطائف',
    title: 'جنة زهور للاسترخاء',
    desc: 'مدينة الورود بهوائها الجبلي وحدائق قصر شبرا لتهدئة الحواس واستعادة النشاط.',
    image: '/images/medical-taif.jpg',
    badge: 'علاج عطري',
  },
  {
    id: 'alula',
    name: 'العلا',
    title: 'التوازن بين الحاضر والماضي',
    desc: 'تأمل وسكينة بين الصخور القديمة والبلدة القديمة وصخرة الفيل لإعادة التوازن الروحي.',
    image: '/images/medical-alula.jpg',
    badge: 'سكينة وتأمل',
  },
  {
    id: 'rub-al-khali',
    name: 'الصحراء العربية',
    title: 'السكينة والهدوء بالربع الخالي',
    desc: 'رحلات استرخاء روحية وممارسة اليوغا ورؤية النجوم وسط الكثبان الرملية الشاسعة.',
    image: '/images/medical-rub-al-khali.jpg',
    badge: 'سكينة الصحراء',
  },
  {
    id: 'riyadh',
    name: 'الرياض',
    title: 'حديقة السلام ومرافق العافية',
    desc: 'استرخاء في حديقة السلام والبحيرة ومراكز اللياقة والمنتجعات الصحية بالحي الدبلوماسي.',
    image: '/images/medical-salam-park.jpg',
    badge: 'عافية العاصمة',
  },
];

interface MedicalHeroConfig {
  badge?: string;
  title?: string;
  subtitle?: string;
  whatsappPhone?: string;
}

export default function MedicalTourismSection({
  destinations,
  heroConfig,
}: {
  destinations?: MedicalDestinationItem[];
  heroConfig?: MedicalHeroConfig;
}) {
  const items =
    destinations && destinations.length > 0
      ? destinations.map((d) => ({
          id: d.id,
          name: d.name,
          title: d.title,
          desc: d.description ? (d.description.length > 100 ? d.description.slice(0, 95) + '...' : d.description) : '',
          image: d.image,
          badge: d.badge,
        }))
      : HIGHLIGHT_DESTINATIONS;

  // Show only 3 cards on the main page as requested
  const displayItems = items.slice(0, 3);
  const totalCount = 7;

  const badgeText = heroConfig?.badge || 'السياحة العلاجية والاستشفائية في المملكة';
  const titleText = heroConfig?.title || 'وجهات الاستشفاء والعافية الطبيعية في المملكة';
  const subtitleText =
    heroConfig?.subtitle ||
    'بيئات طبيعية ساحرة وملاذات هادئة صُممت لتمنح الجسد والروح فرصة للاسترخاء، واستعادة النشاط، والسلام الداخلي.';

  const waPhone = (heroConfig?.whatsappPhone || '966571713078').replace(/[^0-9]/g, '');

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16 sm:py-24 border-t border-slate-200">
      {/* Ambient Glow */}
      <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-gold-500/5 blur-3xl pointer-events-none" />

      <div className="container-x relative">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-800 shadow-sm">
            <Sun size={15} className="text-emerald-600" />
            <span>{badgeText}</span>
          </div>

          <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-black text-navy-950 leading-tight">
            {titleText}
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            {subtitleText}
          </p>
        </div>

        {/* Destination Cards Grid (Swipeable snap cards on mobile) */}
        <div className="flex sm:grid overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 touch-scroll">
          {displayItems.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="w-[85vw] max-w-[320px] shrink-0 sm:w-auto snap-center"
            >
              <Link
                href={`/medical-tourism#dest-${dest.id}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-gold-400/70 sm:border sm:border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-gold-500/50 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative aspect-[16/8.5] sm:aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent opacity-90" />

                  {/* Top Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-navy-950/85 px-3 py-1 text-[11px] font-bold text-gold-300 backdrop-blur-md">
                    <Sparkles size={11} className="text-gold-400" />
                    <span>{dest.badge}</span>
                  </div>

                  {/* Name on image bottom */}
                  <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-white">
                    <div className="font-display text-lg font-black">{dest.name}</div>
                    <span className="text-xs text-gold-300 font-bold">{dest.title}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {dest.desc}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                    <span className="font-bold text-emerald-700 group-hover:underline">
                      تفاصيل الوجهة وكيفية الحجز
                    </span>
                    <span className="text-slate-400 transition-transform group-hover:-translate-x-1">
                      ←
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Destinations Button */}
        <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
          <Link
            href="/packages?category=WELLNESS"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gold-gradient px-8 py-3.5 text-xs font-black text-navy-950 shadow-gold transition-all hover:scale-105 active:scale-95 group text-center"
          >
            <span>استعراض باقات السياحة العلاجية والحجز الفوري</span>
            <span className="transition-transform group-hover:-translate-x-1">←</span>
          </Link>

          <Link
            href="/medical-tourism"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-navy-900/20 bg-navy-900 hover:bg-navy-800 px-6 py-3.5 text-xs font-bold text-gold-300 transition-all hover:scale-105 active:scale-95 shadow-sm text-center"
          >
            <span>الشبكة الطبية (+285 مركزاً) ووجهات الاستشفاء الـ {totalCount}</span>
          </Link>

          <Link
            href="/medical-tourism#booking-form-section"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 px-6 py-3.5 text-xs font-bold text-slate-800 transition-all hover:scale-105 active:scale-95 shadow-sm text-center"
          >
            <span>طلب برنامج استشفائي خاص</span>
          </Link>
        </div>

        {/* Medical Club Card & Quick Booking Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 relative overflow-hidden rounded-3xl border border-gold-500/40 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 p-5 sm:p-8 lg:p-11 text-white shadow-2xl"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-pattern opacity-15" />

          <div className="relative grid gap-8 lg:gap-10 lg:grid-cols-12 items-center">
            {/* Official SA Medical Club Card */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <SaMembershipCard variant="medical" href="/medical-tourism#booking-form-section" />
              <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-navy-950/80 px-3.5 py-1 text-[11px] font-bold text-gold-300 shadow-sm">
                <HeartPulse size={12} className="text-emerald-400" />
                <span>بطاقة عضوية نادي SA العلاجي • SA MEDICAL CLUB</span>
              </span>
            </div>

            {/* Medical Club Copy, Perks & CTAs */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-right">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold text-emerald-300">
                  <Heart size={13} className="text-gold-400 fill-gold-400" />
                  <span>نادي SA العلاجي • امتيازات الرعاية والاستشفاء VIP</span>
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-black text-white leading-tight">
                  بطاقة نادي SA العلاجي وخصومات حتى{' '}
                  <span className="text-gold-gradient">40% - 50%</span>
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  احصل على عضوية نادي SA العلاجي للاستفادة الحصرية من الشبكة الطبية المعتمدة التي تضم أكثر من 285 مستشفى ومركزاً طبياً ومختبراً وصيدلية في مختلف مناطق ومدن المملكة، مع خصومات فورية وأولوية تنسيق ومرافق طبي واستقبال بسيارات VIP.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 pt-1 text-right">
                {[
                  { text: 'خصومات فورية حتى 40% - 50%+ في الشبكة الطبية', icon: HeartPulse },
                  { text: 'أكثر من 285 مستشفى ومركزاً ومختبراً معتمداً', icon: ShieldCheck },
                  { text: 'تغطية شاملة لمناطق ومدن المملكة مع خرائط الوصول', icon: MapPin },
                  { text: 'مرافق طبي واستقبال خاص بسيارات VIP', icon: Crown },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-navy-950/60 p-3 text-xs font-bold text-white/90 backdrop-blur-md"
                    >
                      <Icon size={16} className="text-gold-400 shrink-0" />
                      <span>{item.text}</span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/medical-tourism#booking-form-section"
                  className="btn-gold !py-3 !px-6 text-xs font-black shadow-gold text-center justify-center"
                >
                  احجز باقتك العلاجية وانضم للنادي
                </Link>
                <a
                  href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                    'مرحباً، أود الاستفسار عن بطاقة نادي SA العلاجي وبرامج السياحة العلاجية والاستشفائية في المملكة.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-5 py-3 text-xs font-bold text-white transition-all backdrop-blur-md active:scale-95 text-center"
                >
                  <MessageCircle size={15} />
                  <span>واتساب كونسيرج العافية</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
