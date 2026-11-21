'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BadgeCheck, Gem, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Img } from './Img';
import { Reveal, Stagger, StaggerItem } from './Reveal';

const features = [
  { icon: Gem, title: 'تجارب حصرية', text: 'وصول إلى أماكن وفعاليات لا تُتاح للعامة.' },
  { icon: ShieldCheck, title: 'خصوصية تامة', text: 'رحلات خاصة بالكامل وفرق تحترم خصوصيتك.' },
  { icon: HeartHandshake, title: 'ضيافة سعودية أصيلة', text: 'كرم الضيافة بأرقى صورها في كل محطة.' },
  { icon: BadgeCheck, title: 'ضمان أفضل الأسعار', text: 'نطابق أي عرض مماثل ونضمن إلغاءً مرناً.' },
];

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  
  // Symmetrical parallax transforms so both cards move gracefully while keeping their exact geometrical center constant
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-slate-50 py-20 md:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal x={60}>
          <div className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-gold-500">WHY SA TOURISM</div>
          <h2 className="font-display text-3xl font-black leading-snug text-navy-900 sm:text-4xl lg:text-5xl">لماذا يختارنا نخبة المسافرين؟</h2>
          <p className="mt-5 text-lg leading-8 text-navy-900/60">نؤمن بأن الفخامة الحقيقية تكمن في التفاصيل. لذلك نصمم كل رحلة كعمل فني فريد يحكي قصتك الخاصة.</p>
          <Stagger className="mt-9 grid gap-5 sm:grid-cols-2">
            {features.map((f) => (
              <StaggerItem key={f.title}>
                <div className="flex gap-4 rounded-2xl border-2 border-gold-400/60 bg-white p-5 shadow transition-all hover:border-gold-400 hover:shadow-xl hover:shadow-gold-500/20">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-300"><f.icon size={22} /></span>
                  <div>
                    <h3 className="font-display font-bold text-navy-900">{f.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-navy-900/60">{f.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>

        <div className="relative mx-auto grid w-full max-w-lg grid-cols-2 gap-3 sm:gap-5 h-auto lg:h-[520px] items-center my-6 lg:my-0">
          {/* Card 1: Elevated height with aspect-[4/5], staggered offset, and parallax motion */}
          <motion.div
            style={{ y: y1 }}
            className="aspect-[4/5] sm:aspect-[3/4] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl border-2 sm:border-4 border-gold-400/80 sm:border-white shadow-xl sm:shadow-2xl mt-6 lg:mt-10"
          >
            <Img src="/images/gallery-1.jpg" alt="تجربة سياحية فاخرة في صحراء المملكة العربية السعودية" className="h-full w-full object-cover" />
          </motion.div>

          {/* Card 2: Elevated height with aspect-[4/5], opposite staggered offset, and opposite parallax motion */}
          <motion.div
            style={{ y: y2 }}
            className="aspect-[4/5] sm:aspect-[3/4] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl border-2 sm:border-4 border-gold-400/80 sm:border-white shadow-xl sm:shadow-2xl mb-6 lg:mb-10"
          >
            <Img src="/images/gallery-2.jpg" alt="ضيافة سعودية أصيلة في مخيم فاخر" className="h-full w-full object-cover" />
          </motion.div>

          {/* Center Floating Badge: Pinned at the exact middle center of both cards */}
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="rounded-xl sm:rounded-2xl border-2 border-gold-400 bg-navy-900/95 px-3.5 py-2 sm:px-6 sm:py-4 text-center shadow-2xl shadow-navy-950/80 backdrop-blur-md">
              <div className="font-display text-xl sm:text-3xl font-black text-gold-gradient" dir="ltr">13</div>
              <div className="mt-0.5 whitespace-nowrap text-[10.5px] sm:text-sm font-bold text-white/95">فرعاً يغطي المملكة</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
