'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Info,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { api } from '@/lib/client-api';
import { formatPrice } from '@/lib/format';
import { INSTANT_PAYMENT_LOGOS } from '@/lib/payment-partners';

declare global {
  interface Window {
    Moyasar?: {
      init: (config: Record<string, any>) => void;
    };
  }
}

export interface MoyasarCheckoutProps {
  reference: string;
  amountSar: number;
  packageTitle: string;
  publishableKey: string;
  mode: 'test' | 'live';
  configured: boolean;
  customerName: string;
  customerEmail: string;
  onSuccess: (booking: any) => void;
  onCancel: () => void;
}

const SANDBOX_METHODS = [
  { id: 'mada', label: 'مدى (mada)', last4: '0000', cardDemo: '4200 0000 0000 0000' },
  { id: 'visa', label: 'Visa / Mastercard', last4: '1111', cardDemo: '4111 1111 1111 1111' },
  { id: 'applepay', label: 'Apple Pay', last4: '8888', cardDemo: 'Apple Pay Wallet' },
] as const;

export default function MoyasarCheckout({
  reference,
  amountSar,
  packageTitle,
  publishableKey,
  mode,
  configured,
  onSuccess,
  onCancel,
}: MoyasarCheckoutProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mpfReady, setMpfReady] = useState(false);
  const [mpfError, setMpfError] = useState('');

  // Sandbox simulator state (active only when real Moyasar keys are not yet configured)
  const [simMethod, setSimMethod] = useState<'mada' | 'visa' | 'applepay'>('mada');
  const [simStep, setSimStep] = useState<'card' | 'otp'>('card');
  const [simOtp, setSimOtp] = useState('1234');
  const [simLoading, setSimLoading] = useState(false);
  const [simError, setSimError] = useState('');

  const useRealMoyasar = configured && Boolean(publishableKey);

  useEffect(() => {
    if (!useRealMoyasar) return;
    let cancelled = false;
    setMpfReady(false);
    setMpfError('');

    const loadCss = () => {
      if (document.getElementById('moyasar-mpf-css')) return;
      const link = document.createElement('link');
      link.id = 'moyasar-mpf-css';
      link.rel = 'stylesheet';
      link.href = 'https://cdn.moyasar.com/mpf/1.14.0/moyasar.css';
      document.head.appendChild(link);
    };

    const initMoyasar = () => {
      if (cancelled || !window.Moyasar || !containerRef.current) return;
      try {
        // Isolate Moyasar's Preact DOM mutations (which overwrite element.id to "mysr-form-form-el")
        // inside a React-unmanaged child container and pass the Element directly.
        containerRef.current.innerHTML = '';
        const mountEl = document.createElement('div');
        mountEl.className = 'sa-moyasar-form';
        mountEl.dir = 'ltr';
        containerRef.current.appendChild(mountEl);

        const origin = window.location.origin;
        window.Moyasar.init({
          element: mountEl,
          amount: Math.round(amountSar * 100),
          currency: 'SAR',
          description: `حجز باقة: ${packageTitle} (${reference})`,
          publishable_api_key: publishableKey,
          callback_url: `${origin}/booking/callback?ref=${encodeURIComponent(reference)}`,
          methods: ['creditcard', 'applepay'],
          apple_pay: {
            country: 'SA',
            label: 'SA للسياحة',
            validate_merchant_url: 'https://api.moyasar.com/v1/applepay/initiate',
          },
          metadata: {
            booking_reference: reference,
            package_title: packageTitle,
          },
          language: 'ar',
        });
        setMpfReady(true);
      } catch (err: any) {
        setMpfError(err?.message || 'تعذر تهيئة نموذج الدفع الإلكتروني');
      }
    };

    const handleScriptError = () => {
      document.getElementById('moyasar-mpf-js')?.remove();
      if (!cancelled) setMpfError('تعذر الاتصال بخادم بوابة ميسر للدفع.');
    };

    loadCss();

    const existingScript = document.getElementById('moyasar-mpf-js') as HTMLScriptElement | null;
    if (window.Moyasar) {
      initMoyasar();
    } else if (existingScript) {
      existingScript.addEventListener('load', initMoyasar);
      existingScript.addEventListener('error', handleScriptError);
    } else {
      const script = document.createElement('script');
      script.id = 'moyasar-mpf-js';
      script.src = 'https://cdn.moyasar.com/mpf/1.14.0/moyasar.js';
      script.async = true;
      script.onload = initMoyasar;
      script.onerror = handleScriptError;
      document.body.appendChild(script);
    }

    return () => {
      cancelled = true;
      if (existingScript) {
        existingScript.removeEventListener('load', initMoyasar);
        existingScript.removeEventListener('error', handleScriptError);
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [useRealMoyasar, amountSar, packageTitle, reference, publishableKey]);

  async function handleSandboxConfirm(e: React.FormEvent) {
    e.preventDefault();
    setSimError('');

    if (simMethod !== 'applepay' && simStep === 'card') {
      setSimStep('otp');
      return;
    }

    setSimLoading(true);
    try {
      const methodMeta = SANDBOX_METHODS.find((m) => m.id === simMethod) || SANDBOX_METHODS[0];
      const res = await api<{ ok: boolean; booking: any }>('/payments/verify', {
        method: 'POST',
        body: JSON.stringify({
          reference,
          sandboxConfirm: true,
          paymentMethod: methodMeta.id,
          cardLast4: methodMeta.last4,
        }),
      });
      if (res.ok && res.booking) {
        onSuccess(res.booking);
      }
    } catch (err: any) {
      setSimError(err?.message || 'تعذر إتمام عملية المحاكاة');
    } finally {
      setSimLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1 text-xs font-bold text-gold-300 hover:text-gold-200 transition-colors cursor-pointer"
        >
          <ArrowRight size={14} /> تعديل البيانات
        </button>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 border border-emerald-400/30">
          <Lock size={11} /> اتصال مشفر SSL
        </span>
      </div>

      {/* Booking & Amount Summary */}
      <div className="rounded-2xl border border-gold-400/30 bg-navy-950/70 p-4">
        <div className="flex items-center justify-between text-xs text-white/60">
          <span>رقم المرجع</span>
          <span className="font-mono font-bold text-gold-300" dir="ltr">
            {reference}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm text-white/80">المبلغ المطلوب سداده</span>
          <span className="font-display text-2xl font-black text-gold-300">
            {formatPrice(amountSar)}
          </span>
        </div>
      </div>

      {/* Supported Saudi Payment Badges */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {INSTANT_PAYMENT_LOGOS.map((brand) => (
          <span
            key={brand.id}
            className="inline-flex h-8 items-center justify-center rounded-lg bg-white px-2.5 py-1 shadow-sm"
            title={brand.nameAr}
          >
            <img src={brand.logo} alt={brand.nameAr} className="h-5 w-auto object-contain" />
          </span>
        ))}
      </div>

      {useRealMoyasar ? (
        <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-inner">
          {mode === 'test' && (
            <div className="mb-3 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-800 border border-amber-200">
              <Info size={14} className="shrink-0" />
              <span>بوابة ميسر تعمل حالياً في الوضع التجريبي (Test Mode)</span>
            </div>
          )}
          {!mpfReady && !mpfError && (
            <div className="flex items-center justify-center gap-2 py-8 text-sm text-slate-500">
              <Loader2 className="h-5 w-5 animate-spin text-gold-600" />
              <span>جاري تحميل نموذج الدفع الآمن (Moyasar)...</span>
            </div>
          )}
          {mpfError && (
            <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs font-bold text-rose-700 border border-rose-200">
              <AlertCircle size={16} className="shrink-0" />
              <span>{mpfError}</span>
            </div>
          )}
          <div id="sa-moyasar-form" ref={containerRef} dir="ltr" />
        </div>
      ) : (
        /* Built-in Sandbox Preview Simulator (used until client inserts Moyasar keys) */
        <form
          onSubmit={handleSandboxConfirm}
          className="rounded-2xl border border-gold-400/40 bg-white p-4 text-slate-900 shadow-inner space-y-4"
        >
          <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-2.5 text-[11px] font-semibold text-amber-900 border border-amber-200">
            <Info size={15} className="shrink-0 mt-0.5 text-amber-600" />
            <span>
              وضع المحاكاة التجريبي (Sandbox): يمكن اختبار الدفع الآن. لتشغيل الدفع الفعلي عبر ميسر، أضف مفاتيح API من لوحة التحكم &gt; الإعدادات.
            </span>
          </div>

          {simStep === 'card' ? (
            <>
              <div className="grid grid-cols-3 gap-1.5">
                {SANDBOX_METHODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSimMethod(m.id)}
                    className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition cursor-pointer ${
                      simMethod === m.id
                        ? 'border-navy-900 bg-navy-900 text-gold-300 shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {simMethod === 'applepay' ? (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center space-y-2">
                  <Smartphone className="mx-auto h-7 w-7 text-navy-900" />
                  <div className="text-xs font-bold text-navy-900">الدفع السريع عبر Apple Pay</div>
                  <div className="text-[11px] text-slate-500">محاكاة المصادقة الحيوية (Face ID / Touch ID)</div>
                </div>
              ) : (
                <div className="space-y-2.5 text-right">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      رقم البطاقة التجريبية ({simMethod === 'mada' ? 'مدى' : 'ائتمانية'})
                    </label>
                    <div className="relative">
                      <input
                        readOnly
                        dir="ltr"
                        value={SANDBOX_METHODS.find((m) => m.id === simMethod)?.cardDemo || ''}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono font-bold text-slate-800"
                      />
                      <CreditCard size={14} className="absolute right-3 top-2.5 text-slate-400" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">الانتهاء</label>
                      <input
                        readOnly
                        dir="ltr"
                        value="12 / 29"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono font-bold text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">رمز الأمان CVC</label>
                      <input
                        readOnly
                        dir="ltr"
                        value="123"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-mono font-bold text-slate-800"
                      />
                    </div>
                  </div>
                </div>
              )}

              {simError && (
                <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">{simError}</p>
              )}

              <button
                type="submit"
                disabled={simLoading}
                className="w-full rounded-xl bg-navy-900 py-3 text-sm font-extrabold text-gold-300 shadow-lg hover:bg-navy-800 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {simLoading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <>
                    <ShieldCheck size={16} />
                    <span>
                      {simMethod === 'applepay'
                        ? `دفع ${formatPrice(amountSar)} عبر Apple Pay`
                        : `متابعة ودفع ${formatPrice(amountSar)}`}
                    </span>
                  </>
                )}
              </button>
            </>
          ) : (
            /* 3D Secure OTP Simulator Step */
            <div className="space-y-3 text-center">
              <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                <ShieldCheck size={22} />
              </div>
              <div className="text-sm font-extrabold text-navy-900">التحقق البنكي الآمن (3D Secure)</div>
              <p className="text-[11px] text-slate-500">
                تم إرسال رمز تحقق تجريبي إلى جوالك المسجل بالبنك لتأكيد سداد {formatPrice(amountSar)}
              </p>
              <input
                type="text"
                dir="ltr"
                value={simOtp}
                onChange={(e) => setSimOtp(e.target.value)}
                maxLength={6}
                className="mx-auto block w-40 rounded-xl border-2 border-navy-900/20 px-4 py-2 text-center font-mono text-lg font-black tracking-widest text-navy-900 focus:border-gold-500 focus:outline-none"
              />
              {simError && (
                <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">{simError}</p>
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSimStep('card')}
                  className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  رجوع
                </button>
                <button
                  type="submit"
                  disabled={simLoading}
                  className="flex-[2] rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white shadow hover:bg-emerald-700 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {simLoading ? <Loader2 size={15} className="animate-spin" /> : <CheckCircle2 size={15} />}
                  <span>تأكيد الدفع الآن</span>
                </button>
              </div>
            </div>
          )}
        </form>
      )}

      <p className="text-center text-[11px] leading-relaxed text-white/50">
        جميع المعاملات محمية بتشفير بنكي وتخضع لإشراف البنك المركزي السعودي عبر بوابة Moyasar.
      </p>
    </div>
  );
}
