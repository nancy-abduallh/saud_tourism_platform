'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, CreditCard, Crown, Loader2, Printer, ShieldCheck, Sparkles } from 'lucide-react';
import { api } from '@/lib/client-api';
import { VIP_ADDON_PRICE, formatPrice } from '@/lib/format';
import type { PackageDetail } from '@/lib/types';
import CustomSelect from './CustomSelect';
import MoyasarCheckout from './MoyasarCheckout';

interface PaymentConfigResponse {
  enabled: boolean;
  mode: 'test' | 'live';
  publishableKey: string;
  configured: boolean;
  allowPayLater: boolean;
}

export default function PackageBooking({
  pkg,
  initialGuests = 2,
  initialDate = '',
}: {
  pkg: PackageDetail;
  initialGuests?: number;
  initialDate?: string;
}) {
  const [f, setF] = useState({
    fullName: '',
    email: '',
    phone: '',
    startDate: initialDate,
    guests: Math.min(initialGuests, pkg.maxGuests),
    vipAddon: false,
    notes: '',
  });
  const [paymentOption, setPaymentOption] = useState<'online' | 'concierge'>('online');
  const [paymentCfg, setPaymentCfg] = useState<PaymentConfigResponse>({
    enabled: true,
    mode: 'test',
    publishableKey: '',
    configured: false,
    allowPayLater: true,
  });
  const [state, setState] = useState<'idle' | 'loading' | 'checkout' | 'done'>('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    reference: string;
    total: number;
    paid?: boolean;
    paymentId?: string;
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

  const total = pkg.priceSar * f.guests + (f.vipAddon ? VIP_ADDON_PRICE * f.guests : 0);
  const today = new Date().toISOString().split('T')[0];
  const set = (k: string, v: any) => setF((s) => ({ ...s, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setState('loading');
    try {
      const r = await api<{
        ok: boolean;
        reference: string;
        total: number;
        paymentConfig?: PaymentConfigResponse;
      }>('/bookings', {
        method: 'POST',
        body: JSON.stringify({
          ...f,
          packageId: pkg.id,
          paymentOption: paymentCfg.enabled ? paymentOption : 'concierge',
        }),
      });

      const activeCfg = r.paymentConfig || paymentCfg;
      setResult({
        reference: r.reference,
        total: r.total ?? total,
        paid: false,
        paymentConfig: activeCfg,
      });

      if (paymentCfg.enabled && paymentOption === 'online') {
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
    <div className="relative rounded-3xl border-2 border-gold-500 bg-navy-900 p-6 pt-9 text-white shadow-2xl shadow-navy-950/30">
      <div className="absolute -top-4 start-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-gold-gradient px-7 py-1.5 font-display font-black text-navy-950 shadow-gold">
        <Crown size={16} /> VIP
      </div>

      <AnimatePresence mode="wait">
        {state === 'checkout' && result ? (
          <motion.div
            key="checkout"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <MoyasarCheckout
              reference={result.reference}
              amountSar={result.total}
              packageTitle={pkg.title}
              publishableKey={result.paymentConfig?.publishableKey || paymentCfg.publishableKey}
              mode={result.paymentConfig?.mode || paymentCfg.mode}
              configured={Boolean(result.paymentConfig?.configured ?? paymentCfg.configured)}
              customerName={f.fullName}
              customerEmail={f.email}
              onCancel={() => setState('idle')}
              onSuccess={(booking) => {
                setResult({
                  reference: booking.reference,
                  total: booking.totalSar ?? result.total,
                  paid: true,
                  paymentId: booking.paymentId,
                  paymentMethod: booking.paymentMethod,
                  cardLast4: booking.cardLast4,
                });
                setState('done');
              }}
            />
          </motion.div>
        ) : state === 'done' && result ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-5 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className={`mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full ${
                result.paid
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                  : 'bg-gold-gradient text-navy-950'
              }`}
            >
              <Check size={40} strokeWidth={3} />
            </motion.div>

            <h3 className="font-display text-2xl font-extrabold">
              {result.paid ? 'تم سداد وتأكيد حجزك بنجاح' : 'تم استلام طلب حجزك'}
            </h3>

            {result.paid && (
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30">
                <ShieldCheck size={13} /> مدفوع ومؤكد أونلاين
              </span>
            )}

            <p className="mt-3 text-xs text-white/70">رقم المرجع</p>
            <div className="mt-1 font-display text-3xl font-black tracking-widest text-gold-300" dir="ltr">
              {result.reference}
            </div>

            <div className="mt-4 space-y-1.5 rounded-2xl bg-navy-950/60 p-4 text-xs border border-white/10">
              <div className="flex justify-between">
                <span className="text-white/60">الإجمالي</span>
                <b className="text-gold-300 text-sm">{formatPrice(result.total)}</b>
              </div>
              {result.paymentId && (
                <div className="flex justify-between">
                  <span className="text-white/60">رقم المعاملة</span>
                  <span className="font-mono text-white/90" dir="ltr">
                    {result.paymentId}
                  </span>
                </div>
              )}
              {result.paymentMethod && (
                <div className="flex justify-between">
                  <span className="text-white/60">وسيلة الدفع</span>
                  <span className="font-bold uppercase text-white/90">
                    {result.paymentMethod} {result.cardLast4 ? `•••• ${result.cardLast4}` : ''}
                  </span>
                </div>
              )}
            </div>

            <p className="mt-4 text-xs leading-6 text-white/65">
              {result.paid
                ? 'تم اعتماد حجزك فورياً، وسيتواصل معك فريق الكونسيرج لمتابعة جدول الرحلة الخاص بك.'
                : 'سيتواصل معك فريق الكونسيرج خلال ساعات لتأكيد التفاصيل وإتمام الترتيبات.'}
            </p>

            <div className="mt-5 flex flex-col gap-2">
              {!result.paid && paymentCfg.enabled && (
                <button
                  type="button"
                  onClick={() => setState('checkout')}
                  className="btn-gold w-full py-2.5 text-xs font-extrabold cursor-pointer"
                >
                  <CreditCard size={15} /> ادفع الآن أونلاين لتأكيد الحجز فورياً
                </button>
              )}
              {result.paid && (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-400/40 bg-white/5 py-2.5 text-xs font-bold text-gold-300 hover:bg-white/10 transition cursor-pointer"
                >
                  <Printer size={14} /> طباعة تأكيد الحجز
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} className="space-y-4">
            <div className="text-center">
              <div className="text-sm text-white/60">السعر للشخص</div>
              <div className="font-display text-4xl font-black text-gold-300">{formatPrice(pkg.priceSar)}</div>
            </div>

            <input
              required
              placeholder="الاسم الكامل"
              value={f.fullName}
              onChange={(e) => set('fullName', e.target.value)}
              className="field-dark"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                required
                type="email"
                placeholder="البريد الإلكتروني"
                value={f.email}
                onChange={(e) => set('email', e.target.value)}
                className="field-dark"
                dir="ltr"
              />
              <input
                required
                placeholder="رقم الجوال"
                value={f.phone}
                onChange={(e) => set('phone', e.target.value)}
                className="field-dark"
                dir="ltr"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label text-white/70">تاريخ الرحلة</label>
                <input
                  required
                  type="date"
                  min={today}
                  value={f.startDate}
                  onChange={(e) => set('startDate', e.target.value)}
                  className="field-dark [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="label mb-1.5 block text-white/70">الضيوف</label>
                <CustomSelect
                  value={f.guests}
                  onChange={(val) => set('guests', Number(val))}
                  options={Array.from({ length: pkg.maxGuests }, (_, i) => i + 1).map((n) => ({
                    value: n,
                    label: `${n} ${n === 1 ? 'ضيف' : n === 2 ? 'ضيفان' : n <= 10 ? 'ضيوف' : 'ضيف'}`,
                  }))}
                  theme="dark"
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-white/15 px-4 py-3 text-sm">
              <span>
                خدمة VIP إضافية <span className="text-gold-300">(+{formatPrice(VIP_ADDON_PRICE)} للشخص)</span>
              </span>
              <input
                type="checkbox"
                checked={f.vipAddon}
                onChange={(e) => set('vipAddon', e.target.checked)}
                className="h-5 w-5 accent-[#c9a24b]"
              />
            </label>

            {/* Payment Option Selector */}
            {paymentCfg.enabled && (
              <div className="space-y-2 rounded-2xl border border-white/15 bg-navy-950/50 p-3">
                <div className="text-xs font-bold text-gold-300">طريقة تأكيد الحجز</div>
                <div className={`grid gap-2 ${paymentCfg.allowPayLater ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  <button
                    type="button"
                    onClick={() => setPaymentOption('online')}
                    className={`flex flex-col items-start rounded-xl border p-2.5 text-right transition cursor-pointer ${
                      paymentOption === 'online'
                        ? 'border-gold-400 bg-gold-500/15 text-white'
                        : 'border-white/10 text-white/65 hover:border-white/25'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 text-xs font-extrabold">
                      <CreditCard size={14} className="text-gold-300" /> دفع إلكتروني فوري
                    </span>
                    <span className="mt-1 text-[10px] text-white/60">مدى • Apple Pay • فيزا</span>
                  </button>

                  {paymentCfg.allowPayLater && (
                    <button
                      type="button"
                      onClick={() => setPaymentOption('concierge')}
                      className={`flex flex-col items-start rounded-xl border p-2.5 text-right transition cursor-pointer ${
                        paymentOption === 'concierge'
                          ? 'border-gold-400 bg-gold-500/15 text-white'
                          : 'border-white/10 text-white/65 hover:border-white/25'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-xs font-extrabold">
                        <Sparkles size={14} className="text-gold-300" /> عبر الكونسيرج
                      </span>
                      <span className="mt-1 text-[10px] text-white/60">تأكيد هاتفي دون سداد الآن</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            <textarea
              rows={2}
              placeholder="ملاحظات خاصة (اختياري)"
              value={f.notes}
              onChange={(e) => set('notes', e.target.value)}
              className="field-dark"
            />

            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-white/70">السعر الإجمالي</span>
              <span className="font-display text-2xl font-black text-gold-300">{formatPrice(total)}</span>
            </div>

            {error && <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-300">{error}</p>}

            <button disabled={state === 'loading'} className="btn-gold w-full flex-col !gap-0 py-3.5 leading-tight">
              {state === 'loading' ? (
                <Loader2 className="animate-spin" />
              ) : paymentCfg.enabled && paymentOption === 'online' ? (
                <>
                  <span className="text-lg">الانتقال للدفع الإلكتروني الآمن</span>
                  <span className="text-xs font-medium opacity-80">Pay via mada • Apple Pay • Visa</span>
                </>
              ) : (
                <>
                  <span className="text-lg">احجز رحلتك الفاخرة الآن</span>
                  <span className="text-xs font-medium opacity-80">Confirm Reservation</span>
                </>
              )}
            </button>

            <p className="text-center text-[10px] text-white/50">
              بإتمام الحجز فإنك توافق على{' '}
              <Link href="/policies" className="text-gold-300 underline hover:text-gold-200">
                شروط الحجز وسياسة الإلغاء والاسترجاع
              </Link>
            </p>

            <div className="flex justify-between gap-2 text-center text-[11px] text-white/60">
              <span>إلغاء مرن</span>
              <span>|</span>
              <span>ضمان أفضل الأسعار</span>
              <span>|</span>
              <span>كونسيرج 24/7</span>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
