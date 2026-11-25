'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Check,
  CheckCircle2,
  CreditCard,
  Crown,
  Gift,
  Headphones,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { api } from '@/lib/client-api';
import { formatPrice } from '@/lib/format';
import {
  BNPL_PARTNERS,
  type BnplProviderId,
  type PaymentConfigResponse,
  type PaymentOption,
} from '@/lib/payment-partners';
import BnplCheckout from '@/components/BnplCheckout';
import MoyasarCheckout from '@/components/MoyasarCheckout';
import PaymentMethodSelector from '@/components/PaymentMethodSelector';

const MEMBERSHIP_PRICE = 100;

const BENEFITS = [
  {
    icon: Gift,
    title: 'خصومات حصرية من 40% إلى 50%',
    desc: 'تخفيض فوري بنسبة 40% إلى 50% على الباقات المختارة، الإقامات الفاخرة، وبرامج الاستشفاء حول المملكة.',
  },
  {
    icon: Award,
    title: 'ترقية مجانية للأجنحة والفلل',
    desc: 'أولوية الترقية المجانية للإطلالات البانورامية والفلل الخاصة عند التوفر في الفنادق والمنتجعات.',
  },
  {
    icon: Crown,
    title: 'استقبال خاص وخدمات كبار الشخصيات',
    desc: 'أولوية التنسيق لاستقبال المطار بسيارات فارهة وصالات كبار الشخصيات بجميع مناطق المملكة.',
  },
  {
    icon: Headphones,
    title: 'كونسيرج شخصي متاح 24/7',
    desc: 'مستشار سفر مخصص للأعضاء لتنظيم الحجوزات وتعديل المواعيد بمرونة كاملة طوال العام.',
  },
];

export default function ClubSubscriptionPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: 'الرياض',
    guests: 1,
    companions: '',
  });
  const [paymentOption, setPaymentOption] = useState<PaymentOption>('online');
  const [paymentCfg, setPaymentCfg] = useState<PaymentConfigResponse>({
    enabled: true,
    mode: 'test',
    publishableKey: '',
    configured: false,
    allowPayLater: true,
    bnpl: {
      tamara: { enabled: true, configured: false },
      tabby: { enabled: true, configured: false },
      mispay: { enabled: true, configured: false },
    },
  });
  const [state, setState] = useState<'idle' | 'loading' | 'checkout' | 'bnpl' | 'done'>('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    reference: string;
    total: number;
    paid?: boolean;
    paymentId?: string;
    paymentGateway?: string;
    paymentMethod?: string;
    cardLast4?: string;
    paymentConfig?: PaymentConfigResponse;
  } | null>(null);

  useEffect(() => {
    fetch('/api/payments/config')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          setPaymentCfg(data);
          if (!data.enabled) setPaymentOption('concierge');
        }
      })
      .catch(() => {});
  }, []);

  const totalSar = MEMBERSHIP_PRICE * form.guests;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setState('loading');
    try {
      const notes = [
        `المدينة: ${form.city}`,
        form.companions.trim() ? `المرافقون: ${form.companions.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' | ');

      const res = await api<{
        ok: boolean;
        reference: string;
        total: number;
        paymentGateway?: string;
        paymentConfig?: PaymentConfigResponse;
      }>('/bookings', {
        method: 'POST',
        body: JSON.stringify({
          bookingType: 'club_membership',
          packageId: 1,
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          guests: form.guests,
          vipAddon: false,
          notes,
          paymentOption,
        }),
      });

      const activeCfg = res.paymentConfig || paymentCfg;
      const chosenGateway = res.paymentGateway || paymentOption;
      setResult({
        reference: res.reference,
        total: res.total ?? totalSar,
        paid: false,
        paymentGateway: chosenGateway,
        paymentConfig: activeCfg,
      });

      if (chosenGateway === 'tamara' || chosenGateway === 'tabby' || chosenGateway === 'mispay') {
        setState('bnpl');
      } else if (activeCfg.enabled && chosenGateway === 'moyasar') {
        setState('checkout');
      } else {
        setState('done');
      }
    } catch (err) {
      setError((err as Error).message);
      setState('idle');
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24 pt-24 sm:pt-28">
      {/* Luxury Hero Header */}
      <section className="relative overflow-hidden bg-navy-gradient py-14 sm:py-20 text-white border-b border-gold-500/30">
        <div className="pointer-events-none absolute inset-0 bg-pattern opacity-25" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl" />

        <div className="container-x relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-gold-500/15 px-4 py-1.5 text-xs font-extrabold text-gold-300">
              <Crown size={14} /> برنامج الولاء والامتيازات الحصرية
            </span>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl font-black leading-tight">
              الاشتراك في{' '}
              <span className="text-gold-gradient">نادي SA السياحي</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
              انضم الآن لعضوية نادي SA السياحي بقيمة <strong className="text-gold-300">100 ر.س للشخص الواحد</strong> واستمتع بخصومات فورية تصل إلى <strong className="text-gold-300">40% - 50%</strong> على الباقات والرحلات والإقامات الفاخرة في جميع أنحاء المملكة.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content: Interactive Card Preview + Subscription Form */}
      <section className="container-x mt-10 sm:mt-14">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Right / Preview & Benefits Column (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Digital Membership Card Preview */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-gold-400/70 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 p-6 sm:p-7 text-white shadow-2xl">
              <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-gold-500/15 blur-2xl" />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gold-gradient text-navy-950 shadow-gold">
                    <Crown size={22} />
                  </div>
                  <div>
                    <div className="font-display text-base font-black text-white">نادي SA السياحي</div>
                    <div className="text-[10px] font-bold tracking-widest text-gold-400">SA TOURISM CLUB</div>
                  </div>
                </div>
                <span className="rounded-full border border-gold-400/50 bg-gold-500/15 px-3 py-1 text-[11px] font-black text-gold-300">
                  خصم 40% - 50%
                </span>
              </div>

              <div className="relative mt-8 space-y-1">
                <div className="text-[10px] text-white/50">اسم العضو</div>
                <div className="font-display text-lg font-extrabold text-gold-300 truncate">
                  {form.fullName.trim() || 'اسمك يظهر هنا على البطاقة'}
                </div>
              </div>

              <div className="relative mt-6 flex items-end justify-between border-t border-white/10 pt-4 text-xs">
                <div>
                  <div className="text-[10px] text-white/50">عدد الأفراد بالعضوية</div>
                  <div className="font-bold text-white">
                    {form.guests} {form.guests === 1 ? 'شخص' : form.guests === 2 ? 'شخصان' : 'أشخاص'}
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-[10px] text-white/50">رسوم العضوية</div>
                  <div className="font-display text-base font-black text-gold-300">
                    {formatPrice(totalSar)}
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits List */}
            <div id="benefits" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h2 className="font-display text-lg font-black text-navy-950 flex items-center gap-2">
                <Sparkles size={18} className="text-gold-600" />
                <span>امتيازات عضوية نادي SA السياحي</span>
              </h2>
              <div className="space-y-3.5">
                {BENEFITS.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <div key={i} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-3.5 border border-slate-100">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-300">
                        <Icon size={17} />
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-navy-950">{b.title}</div>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{b.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Left / Subscription & Checkout Form Column (Col 7) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border-2 border-gold-500 bg-navy-900 p-6 sm:p-8 text-white shadow-2xl">
              <AnimatePresence mode="wait">
                {state === 'checkout' && result ? (
                  <motion.div
                    key="checkout"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <MoyasarCheckout
                      reference={result.reference}
                      amountSar={result.total}
                      packageTitle={`اشتراك عضوية نادي SA السياحي (${form.guests} ${form.guests === 1 ? 'شخص' : 'أشخاص'})`}
                      publishableKey={result.paymentConfig?.publishableKey || paymentCfg.publishableKey}
                      mode={result.paymentConfig?.mode || paymentCfg.mode}
                      configured={Boolean(result.paymentConfig?.configured ?? paymentCfg.configured)}
                      customerName={form.fullName}
                      customerEmail={form.email}
                      onCancel={() => setState('idle')}
                      onSuccess={(booking) => {
                        setResult({
                          reference: booking.reference,
                          total: booking.totalSar ?? result.total,
                          paid: true,
                          paymentId: booking.paymentId,
                          paymentGateway: booking.paymentGateway || 'moyasar',
                          paymentMethod: booking.paymentMethod,
                          cardLast4: booking.cardLast4,
                        });
                        setState('done');
                      }}
                    />
                  </motion.div>
                ) : state === 'bnpl' &&
                  result &&
                  (paymentOption === 'tamara' || paymentOption === 'tabby' || paymentOption === 'mispay') ? (
                  <motion.div
                    key="bnpl"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <BnplCheckout
                      provider={paymentOption as BnplProviderId}
                      reference={result.reference}
                      amountSar={result.total}
                      packageTitle={`اشتراك عضوية نادي SA السياحي (${form.guests} ${form.guests === 1 ? 'شخص' : 'أشخاص'})`}
                      configured={Boolean(
                        (result.paymentConfig?.bnpl || paymentCfg.bnpl)?.[paymentOption as BnplProviderId]
                          ?.configured,
                      )}
                      onCancel={() => setState('idle')}
                      onSwitchToMoyasar={() => setState('checkout')}
                      onConfirmedPending={(booking) => {
                        setResult({
                          reference: booking.reference || result.reference,
                          total: booking.totalSar ?? result.total,
                          paid: false,
                          paymentGateway: booking.paymentGateway || paymentOption,
                          paymentMethod: booking.paymentMethod,
                        });
                        setState('done');
                      }}
                    />
                  </motion.div>
                ) : state === 'done' && result ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-6 text-center space-y-4"
                  >
                    <div
                      className={`mx-auto grid h-20 w-20 place-items-center rounded-full ${
                        result.paid ? 'bg-emerald-500 text-white' : 'bg-gold-gradient text-navy-950'
                      }`}
                    >
                      <Check size={40} strokeWidth={3} />
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-black">
                      {result.paid ? 'تم تفعيل عضويتك في نادي SA السياحي بنجاح!' : 'تم تسجيل طلب اشتراكك في نادي SA السياحي'}
                    </h2>

                    {result.paid && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30">
                        <ShieldCheck size={14} /> عضوية مفعّلة ومدفوعة
                      </span>
                    )}

                    <div>
                      <p className="text-xs text-white/60">رقم بطاقة العضوية / المرجع</p>
                      <div className="mt-1 font-display text-3xl font-black tracking-widest text-gold-300" dir="ltr">
                        {result.reference}
                      </div>
                    </div>

                    <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-navy-950/70 p-4 text-xs space-y-2 text-right">
                      <div className="flex justify-between">
                        <span className="text-white/60">صاحب العضوية</span>
                        <span className="font-bold">{form.fullName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">عدد الأفراد</span>
                        <span className="font-bold">{form.guests} × 100 ر.س</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">الخصم الممنوح</span>
                        <span className="font-bold text-emerald-300">40% - 50%</span>
                      </div>
                      <div className="flex justify-between border-t border-white/10 pt-2">
                        <span className="text-white/70">الإجمالي</span>
                        <span className="font-display text-base font-black text-gold-300">{formatPrice(result.total)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      {!result.paid &&
                        (result.paymentGateway === 'tamara' ||
                          result.paymentGateway === 'tabby' ||
                          result.paymentGateway === 'mispay') && (
                          <a
                            href={`https://wa.me/966571713078?text=${encodeURIComponent(
                              `مرحباً، قمت بتسجيل اشتراك نادي SA السياحي رقم ${result.reference} بإجمالي ${result.total} ر.س وأرغب برابط الدفع بالتقسيط عبر ${
                                BNPL_PARTNERS[result.paymentGateway as BnplProviderId]?.nameAr ||
                                result.paymentGateway
                              }.`,
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white shadow hover:bg-emerald-700"
                          >
                            <MessageCircle size={15} /> متابعة رابط التقسيط عبر الواتساب
                          </a>
                        )}
                      {result.paid ? (
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-2 rounded-xl border border-gold-400/40 bg-white/10 px-5 py-2.5 text-xs font-bold text-gold-300 hover:bg-white/15 cursor-pointer"
                        >
                          <Printer size={15} /> طباعة بطاقة العضوية
                        </button>
                      ) : (
                        paymentCfg.enabled && (
                          <button
                            type="button"
                            onClick={() => setState('checkout')}
                            className="btn-gold px-6 py-2.5 text-xs font-black cursor-pointer"
                          >
                            <CreditCard size={15} /> سداد {formatPrice(result.total)} وتفعيل البطاقة الآن
                          </button>
                        )
                      )}
                      <Link href="/packages" className="btn-gold px-6 py-2.5 text-xs font-black">
                        استكشف الباقات وابدأ بالخصم ←
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div>
                        <h2 className="font-display text-xl sm:text-2xl font-black text-white">
                          تسجيل وتفعيل عضوية النادي
                        </h2>
                        <p className="mt-1 text-xs text-white/70">
                          أكمل بياناتك لاختيار عدد الأفراد وإصدار بطاقة نادي SA السياحي فوراً
                        </p>
                      </div>
                      <div className="rounded-2xl border border-gold-400/40 bg-navy-950/70 px-4 py-2 text-center">
                        <div className="text-[10px] text-white/60">قيمة العضوية</div>
                        <div className="font-display text-xl font-black text-gold-300">100 ر.س / شخص</div>
                      </div>
                    </div>

                    {/* Number of Members Stepper */}
                    <div className="flex items-center justify-between rounded-2xl border border-white/15 bg-navy-950/60 p-4">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-500/20 text-gold-300">
                          <Users size={18} />
                        </div>
                        <div>
                          <div className="text-sm font-extrabold text-white">عدد الأشخاص المشمولين بالعضوية</div>
                          <div className="text-[11px] text-white/60">100 ر.س لكل شخص واحد</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setForm((s) => ({ ...s, guests: Math.max(1, s.guests - 1) }))}
                          className="grid h-9 w-9 place-items-center rounded-xl border border-white/20 bg-white/5 text-white hover:bg-gold-500 hover:text-navy-950 transition cursor-pointer"
                          aria-label="تقليل العدد"
                        >
                          <Minus size={15} />
                        </button>
                        <span className="w-8 text-center font-display text-lg font-black text-gold-300">
                          {form.guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => setForm((s) => ({ ...s, guests: Math.min(20, s.guests + 1) }))}
                          className="grid h-9 w-9 place-items-center rounded-xl border border-white/20 bg-white/5 text-white hover:bg-gold-500 hover:text-navy-950 transition cursor-pointer"
                          aria-label="زيادة العدد"
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-white/80">الاسم الكامل (كما سيظهر بالبطاقة) *</label>
                        <input
                          required
                          placeholder="مثال: عبدالله القحطاني"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          className="field-dark"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-white/80">رقم الجوال (واتساب) *</label>
                        <input
                          required
                          placeholder="05xxxxxxxx"
                          dir="ltr"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="field-dark"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-white/80">البريد الإلكتروني *</label>
                        <input
                          required
                          type="email"
                          placeholder="name@example.com"
                          dir="ltr"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="field-dark"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-white/80">المدينة</label>
                        <input
                          placeholder="الرياض / جدة / الدمام..."
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          className="field-dark"
                        />
                      </div>
                    </div>

                    {form.guests > 1 && (
                      <div>
                        <label className="mb-1.5 block text-xs font-bold text-white/80">
                          أسماء الأفراد المرافقين (اختياري)
                        </label>
                        <input
                          placeholder="اكتب أسماء المشمولين معك في العضوية..."
                          value={form.companions}
                          onChange={(e) => setForm({ ...form, companions: e.target.value })}
                          className="field-dark"
                        />
                      </div>
                    )}

                    {/* Payment Method Choice */}
                    <PaymentMethodSelector
                      value={paymentOption}
                      onChange={setPaymentOption}
                      totalSar={totalSar}
                      config={paymentCfg}
                      title="طريقة سداد قيمة العضوية"
                      onlineLabel="دفع إلكتروني وتفعيل فوري"
                      onlineSubtitle="مدى • Apple Pay • Visa / MC"
                      conciergeLabel="تسجيل عبر خدمة العملاء"
                      conciergeSubtitle="تفعيل وتنسيق عبر الواتساب"
                    />

                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-sm text-white/75">إجمالي رسوم العضوية ({form.guests} {form.guests === 1 ? 'شخص' : 'أشخاص'})</span>
                      <span className="font-display text-3xl font-black text-gold-300">{formatPrice(totalSar)}</span>
                    </div>

                    {error && (
                      <p className="rounded-xl bg-red-500/15 px-3 py-2 text-xs font-bold text-red-300">{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={state === 'loading'}
                      className="btn-gold w-full !py-3.5 text-sm font-black shadow-gold cursor-pointer"
                    >
                      {state === 'loading' ? (
                        <Loader2 className="animate-spin" />
                      ) : paymentOption === 'tamara' ||
                        paymentOption === 'tabby' ||
                        paymentOption === 'mispay' ? (
                        `المتابعة لتقسيط ${formatPrice(totalSar)} عبر ${BNPL_PARTNERS[paymentOption].nameAr} (4 دفعات)`
                      ) : paymentCfg.enabled && paymentOption === 'online' ? (
                        `ادفع ${formatPrice(totalSar)} وفعّل عضوية النادي الآن`
                      ) : (
                        `تأكيد الاشتراك بـ ${formatPrice(totalSar)}`
                      )}
                    </button>

                    <p className="text-center text-[11px] text-white/50">
                      بإتمام الاشتراك فإنك توافق على{' '}
                      <Link href="/policies" className="text-gold-300 underline">
                        الشروط والأحكام وسياسة الاسترجاع
                      </Link>
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
