'use client';

import { CreditCard, Sparkles } from 'lucide-react';
import { formatPrice } from '@/lib/format';
import {
  BNPL_PARTNERS_LIST,
  INSTANT_PAYMENT_LOGOS,
  splitIntoInstallments,
  type PaymentConfigResponse,
  type PaymentOption,
} from '@/lib/payment-partners';

interface PaymentMethodSelectorProps {
  value: PaymentOption;
  onChange: (opt: PaymentOption) => void;
  totalSar: number;
  config: PaymentConfigResponse;
  title?: string;
  onlineLabel?: string;
  onlineSubtitle?: string;
  conciergeLabel?: string;
  conciergeSubtitle?: string;
}

export default function PaymentMethodSelector({
  value,
  onChange,
  totalSar,
  config,
  title = 'اختر وسيلة الدفع أو التقسيط المناسبة',
  onlineLabel = 'دفع إلكتروني فوري',
  onlineSubtitle = 'مدى • Apple Pay • Visa / Mastercard',
  conciergeLabel = 'التنسيق عبر الكونسيرج',
  conciergeSubtitle = 'تأكيد هاتفي دون سداد الآن',
}: PaymentMethodSelectorProps) {
  const firstInstallment = splitIntoInstallments(totalSar, 4)[0]?.amountSar ?? 0;

  const activeBnpl = BNPL_PARTNERS_LIST.filter((p) => {
    if (!config.bnpl) return true;
    return config.bnpl[p.id]?.enabled !== false;
  });

  if (!config.enabled && activeBnpl.length === 0 && !config.allowPayLater) {
    return null;
  }

  return (
    <div className="space-y-2.5 rounded-2xl border border-white/15 bg-navy-950/55 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-gold-300">{title}</span>
        {activeBnpl.length > 0 && (
          <span className="rounded-full bg-gold-500/15 border border-gold-400/30 px-2 py-0.5 text-[10px] font-bold text-gold-200">
            0% فوائد متاح
          </span>
        )}
      </div>

      {/* Top Row: Instant Card Payment + Concierge */}
      {(config.enabled || config.allowPayLater) && (
        <div
          className={`grid gap-2 ${
            config.enabled && config.allowPayLater ? 'grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {config.enabled && (
            <button
              type="button"
              onClick={() => onChange('online')}
              className={`flex flex-col items-start rounded-xl border p-2.5 text-right transition cursor-pointer ${
                value === 'online'
                  ? 'border-gold-400 bg-gold-500/15 text-white ring-1 ring-gold-400/40'
                  : 'border-white/10 text-white/70 hover:border-white/25'
              }`}
            >
              <span className="flex items-center gap-1.5 text-xs font-extrabold">
                <CreditCard size={14} className="text-gold-300 shrink-0" />
                <span>{onlineLabel}</span>
              </span>
              <span className="mt-1 text-[10px] text-white/60 leading-snug">{onlineSubtitle}</span>
              <div className="mt-2 flex flex-wrap items-center gap-1">
                {INSTANT_PAYMENT_LOGOS.map((m) => (
                  <span key={m.id} className="inline-flex h-5 items-center rounded bg-white px-1.5 py-0.5">
                    <img src={m.logo} alt={m.nameAr} className="h-3.5 w-auto object-contain" />
                  </span>
                ))}
              </div>
            </button>
          )}

          {config.allowPayLater && (
            <button
              type="button"
              onClick={() => onChange('concierge')}
              className={`flex flex-col items-start rounded-xl border p-2.5 text-right transition cursor-pointer ${
                value === 'concierge'
                  ? 'border-gold-400 bg-gold-500/15 text-white ring-1 ring-gold-400/40'
                  : 'border-white/10 text-white/70 hover:border-white/25'
              }`}
            >
              <span className="flex items-center gap-1.5 text-xs font-extrabold">
                <Sparkles size={14} className="text-gold-300 shrink-0" />
                <span>{conciergeLabel}</span>
              </span>
              <span className="mt-1 text-[10px] text-white/60 leading-snug">{conciergeSubtitle}</span>
            </button>
          )}
        </div>
      )}

      {/* BNPL Gateways Row: Tamara, Tabby, MISpay */}
      {activeBnpl.length > 0 && (
        <div className="space-y-1.5 pt-1">
          <div className="text-[10px] font-bold text-white/55">
            أو قسّم المبلغ على 4 دفعات شهرية بدون فوائد عبر:
          </div>
          <div className="grid grid-cols-3 gap-2">
            {activeBnpl.map((partner) => {
              const isSelected = value === partner.id;
              return (
                <button
                  key={partner.id}
                  type="button"
                  onClick={() => onChange(partner.id)}
                  className={`flex flex-col items-center justify-between rounded-xl border p-2 text-center transition cursor-pointer ${
                    isSelected
                      ? 'border-gold-400 bg-gold-500/20 text-white ring-1 ring-gold-400/50 shadow-sm'
                      : 'border-white/15 bg-white/5 text-white/80 hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  <div
                    className={`flex h-12 sm:h-14 w-full items-center justify-center overflow-hidden rounded-xl px-2 py-1.5 shadow-sm ${partner.logoBgClass}`}
                  >
                    <img
                      src={partner.logo}
                      alt={`${partner.nameAr} ${partner.nameEn}`}
                      className="max-h-9 sm:max-h-11 w-full object-contain"
                    />
                  </div>
                  <span className="mt-1.5 text-[10px] font-extrabold text-white">
                    {partner.nameAr}
                  </span>
                  <span className="text-[9.5px] font-bold text-gold-300" dir="rtl">
                    {formatPrice(firstInstallment)} × 4
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
