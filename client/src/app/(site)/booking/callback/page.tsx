'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Loader2, Printer, ShieldCheck, XCircle } from 'lucide-react';
import { api } from '@/lib/client-api';
import { formatPrice } from '@/lib/format';

function CallbackContent() {
  const searchParams = useSearchParams();
  const gatewayParam = searchParams.get('gateway') || '';
  const paymentId =
    searchParams.get('id') ||
    searchParams.get('payment_id') ||
    searchParams.get('orderId') ||
    searchParams.get('checkoutId') ||
    '';
  const statusParam = searchParams.get('status') || searchParams.get('paymentStatus') || '';
  const messageParam = searchParams.get('message') || '';
  const reference = searchParams.get('ref') || '';

  const [state, setState] = useState<'verifying' | 'paid' | 'failed'>('verifying');
  const [booking, setBooking] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    async function verify() {
      if (!reference) {
        setState('failed');
        setErrorMsg('لم يتم العثور على رقم مرجع الحجز في رابط العودة.');
        return;
      }

      if (statusParam && !['paid', 'approved', 'authorised', 'success'].includes(statusParam.toLowerCase())) {
        setState('failed');
        setErrorMsg(messageParam || 'لم تكتمل عملية الدفع بنجاح لدى البنك أو بوابة التقسيط.');
        return;
      }

      try {
        const res = await api<{ ok: boolean; booking?: any; message?: string }>('/payments/verify', {
          method: 'POST',
          body: JSON.stringify({
            paymentId,
            reference,
            gateway: gatewayParam || undefined,
          }),
        });
        if (res.ok && res.booking) {
          setBooking(res.booking);
          setState('paid');
        } else {
          setErrorMsg(res.message || 'تعذر التحقق من حالة الدفع.');
          setState('failed');
        }
      } catch (err: any) {
        setErrorMsg(err?.message || 'حدث خطأ أثناء التحقق من عملية الدفع.');
        setState('failed');
      }
    }

    verify();
  }, [paymentId, statusParam, messageParam, reference]);

  return (
    <div className="min-h-[80vh] bg-slate-50 pt-32 pb-20">
      <div className="container-x max-w-2xl">
        <div className="rounded-3xl border border-gold-400/30 bg-white p-8 sm:p-10 shadow-xl text-center">
          {state === 'verifying' && (
            <div className="py-12 space-y-4">
              <Loader2 className="mx-auto h-14 w-14 animate-spin text-gold-600" />
              <h1 className="font-display text-2xl font-black text-navy-950">
                جاري التحقق من عملية الدفع...
              </h1>
              <p className="text-sm text-slate-500">
                يتم الآن مطابقة بيانات العملية مع بوابة ميسر وتأكيد حجزك فوراً.
              </p>
            </div>
          )}

          {state === 'paid' && booking && (
            <div className="space-y-6">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-100 text-emerald-600 ring-8 ring-emerald-50">
                <CheckCircle2 size={44} />
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                  <ShieldCheck size={14} /> عملية دفع موثقة ومؤكدة
                </span>
                <h1 className="mt-3 font-display text-3xl font-black text-navy-950">
                  تم تأكيد حجزك وسداد المبلغ بنجاح
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                  شكراً لاختيارك SA للسياحة. تم اعتماد رحلتك وإشعار فريق الكونسيرج VIP.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 text-sm space-y-3 text-right">
                <div className="flex justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-slate-500">رقم المرجع</span>
                  <span className="font-mono font-black text-navy-950" dir="ltr">
                    {booking.reference}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">الباقة السياحية</span>
                  <span className="font-bold text-navy-950">{booking.packageTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">الاسم</span>
                  <span className="font-bold text-navy-950">{booking.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">تاريخ البدء</span>
                  <span className="font-bold text-navy-950" dir="ltr">
                    {booking.startDate ? new Date(booking.startDate).toLocaleDateString('en-GB') : '-'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">عدد الضيوف</span>
                  <span className="font-bold text-navy-950">{booking.guests}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">وسيلة الدفع</span>
                  <span className="font-bold uppercase text-navy-950">
                    {booking.paymentMethod || 'بطاقة بنكية'}{' '}
                    {booking.cardLast4 ? `•••• ${booking.cardLast4}` : ''}
                  </span>
                </div>
                {booking.paymentId && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">رقم العملية (Moyasar)</span>
                    <span className="font-mono text-xs text-slate-700" dir="ltr">
                      {booking.paymentId}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-slate-200 pt-3 text-base">
                  <span className="font-bold text-navy-950">المبلغ المدفوع</span>
                  <span className="font-display font-black text-emerald-700">
                    {formatPrice(booking.totalSar)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-navy-950 hover:bg-slate-50 transition cursor-pointer"
                >
                  <Printer size={16} /> طباعة الإيصال
                </button>
                <Link href="/packages" className="btn-gold px-6 py-3 text-sm font-extrabold">
                  استكشاف باقات أخرى
                </Link>
              </div>
            </div>
          )}

          {state === 'failed' && (
            <div className="py-6 space-y-5">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-rose-100 text-rose-600 ring-8 ring-rose-50">
                <XCircle size={44} />
              </div>
              <h1 className="font-display text-2xl font-black text-navy-950">
                تعذر إتمام عملية الدفع
              </h1>
              <p className="mx-auto max-w-md rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 border border-rose-200">
                {errorMsg || 'تم إلغاء عملية الدفع أو رفضها من قبل البنك المصدر للبطاقة.'}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link href="/packages" className="btn-gold px-6 py-3 text-sm font-extrabold">
                  العودة للباقات والمحاولة مجدداً
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-navy-950 hover:bg-slate-50 transition"
                >
                  التواصل مع الكونسيرج
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BookingCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[70vh] place-items-center pt-28">
          <Loader2 className="h-10 w-10 animate-spin text-gold-600" />
        </div>
      }
    >
      <CallbackContent />
    </Suspense>
  );
}
