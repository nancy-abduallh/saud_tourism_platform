'use client';

import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  Info,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { api } from '@/lib/client-api';
import { formatPrice } from '@/lib/format';
import {
  BNPL_PARTNERS,
  splitIntoInstallments,
  type BnplProviderId,
} from '@/lib/payment-partners';

export interface BnplCheckoutProps {
  provider: BnplProviderId;
  reference: string;
  amountSar: number;
  packageTitle: string;
  configured: boolean;
  onCancel: () => void;
  onSwitchToMoyasar: () => void;
  onConfirmedPending: (booking: any) => void;
}

export default function BnplCheckout({
  provider,
  reference,
  amountSar,
  packageTitle,
  configured,
  onCancel,
  onSwitchToMoyasar,
  onConfirmedPending,
}: BnplCheckoutProps) {
  const meta = BNPL_PARTNERS[provider];
  const installments = splitIntoInstallments(amountSar, 4);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleProceed() {
    setError('');
    setLoading(true);
    try {
      const res = await api<{
        ok: boolean;
        mode: 'redirect' | 'pending_setup';
        checkoutUrl?: string;
        booking?: any;
        message?: string;
      }>('/payments/bnpl/create', {
        method: 'POST',
        body: JSON.stringify({ reference, provider }),
      });

      if (res.mode === 'redirect' && res.checkoutUrl) {
        window.location.href = res.checkoutUrl;
        return;
      }

      if (res.ok) {
        onConfirmedPending(
          res.booking || {
            reference,
            totalSar: amountSar,
            paymentGateway: provider,
            paymentMethod: `${meta.nameAr} (4 دفعات)`,
            paymentStatus: 'PENDING',
          },
        );
      }
    } catch (err: any) {
      setError(err?.message || `تعذر المتابعة مع بوابة ${meta.nameAr}`);
    } finally {
      setLoading(false);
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
          <ArrowRight size={14} /> تعديل البيانات أو الوسيلة
        </button>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 border border-emerald-400/30">
          <Lock size={11} /> تقسيط بدون فوائد 0%
        </span>
      </div>

      {/* Partner Header & Total */}
      <div className="rounded-2xl border border-gold-400/30 bg-navy-950/70 p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div
            className={`flex h-12 w-32 items-center justify-center overflow-hidden rounded-xl px-2.5 py-1.5 shadow-sm ${meta.logoBgClass}`}
          >
            <img
              src={meta.logo}
              alt={`${meta.nameAr} ${meta.nameEn}`}
              className="max-h-9 w-full object-contain"
            />
          </div>
          <div className="text-left">
            <div className="text-[10px] text-white/60">رقم المرجع</div>
            <div className="font-mono text-xs font-bold text-gold-300" dir="ltr">
              {reference}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-2.5 flex items-center justify-between">
          <div>
            <div className="text-xs text-white/70">خطة {meta.nameAr} — 4 دفعات</div>
            <div className="text-[11px] text-white/50 truncate max-w-[180px]">{packageTitle}</div>
          </div>
          <div className="text-left">
            <div className="text-[10px] text-white/55">الإجمالي</div>
            <div className="font-display text-xl font-black text-gold-300">
              {formatPrice(amountSar)}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Installments Breakdown Card */}
      <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-inner space-y-3.5">
        <div className="flex items-center justify-between text-xs font-extrabold text-navy-950">
          <span className="flex items-center gap-1.5">
            <CalendarClock size={15} className="text-gold-600" />
            <span>جدول الأقساط الشهرية عبر {meta.nameAr}</span>
          </span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
            0% فوائد
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {installments.map((step) => (
            <div
              key={step.number}
              className={`rounded-xl border p-2.5 text-center ${
                step.number === 1
                  ? 'border-gold-400 bg-gold-50/70'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="text-[10px] font-bold text-slate-500">{step.label}</div>
              <div className="mt-1 font-display text-sm font-black text-navy-950">
                {formatPrice(step.amountSar)}
              </div>
              <div className="mt-0.5 text-[10px] font-semibold text-gold-800">{step.dueText}</div>
            </div>
          ))}
        </div>

        {!configured && (
          <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-[11px] font-semibold text-amber-900 border border-amber-200 leading-relaxed">
            <Info size={15} className="shrink-0 mt-0.5 text-amber-600" />
            <span>
              سيتم تثبيت حجزك فوراً مع خطة التقسيط المختارة عبر <strong>{meta.nameAr}</strong>، وسيرسل لك فريق الكونسيرج رابط سداد الدفعة الأولى ({formatPrice(installments[0]?.amountSar || 0)}) فور تأكيد الطلب (أو بمجرد ربط مفاتيح التاجر المباشرة من لوحة التحكم).
            </span>
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-2.5 text-xs font-bold text-rose-700 border border-rose-200">
            <AlertCircle size={15} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleProceed}
          disabled={loading}
          className="w-full rounded-xl bg-navy-900 py-3 text-xs sm:text-sm font-extrabold text-gold-300 shadow-lg hover:bg-navy-800 transition flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : configured ? (
            <>
              <ShieldCheck size={16} />
              <span>
                الانتقال إلى {meta.nameAr} وسداد {formatPrice(installments[0]?.amountSar || 0)} الآن
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 size={16} />
              <span>
                تأكيد الحجز بخطة تقسيط {meta.nameAr} ({formatPrice(installments[0]?.amountSar || 0)} × 4)
              </span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onSwitchToMoyasar}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2 text-[11px] font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
        >
          <CreditCard size={13} />
          <span>أو الدفع الفوري الآن ببطاقة مدى / Apple Pay / فيزا</span>
        </button>
      </div>
    </div>
  );
}
