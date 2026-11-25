import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, Lock, RefreshCw, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'الشروط والأحكام وسياسة الإلغاء والاسترجاع والخصوصية',
  description:
    'الشروط والأحكام، سياسة الإلغاء والاسترجاع، وسياسة الخصوصية وأمن المدفوعات في منصة SA للسياحة.',
};

export default function PoliciesPage() {
  return (
    <div className="bg-slate-50 pb-24 pt-28">
      <div className="container-x max-w-4xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-50 px-4 py-1.5 text-xs font-extrabold text-gold-800">
            <ShieldCheck size={15} /> السياسات والأنظمة المعتمدة
          </span>
          <h1 className="mt-4 font-display text-3xl font-black text-navy-950 sm:text-4xl">
            الشروط والأحكام وسياسة الاسترجاع والخصوصية
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-navy-900/70">
            تلتزم منصة SA للسياحة بتطبيق أعلى معايير الشفافية وحماية المستهلك وأمن المدفوعات الإلكترونية وفق أنظمة المملكة العربية السعودية.
          </p>
        </div>

        <div className="space-y-6">
          {/* 1. Booking Terms */}
          <section id="terms" className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-900 text-gold-300">
                <FileText size={20} />
              </span>
              <h2 className="font-display text-xl font-black text-navy-950">أولاً: شروط الحجز والدفع الإلكتروني</h2>
            </div>
            <ul className="list-disc space-y-2.5 pr-5 text-sm leading-7 text-navy-900/80">
              <li>تُعرض جميع أسعار الباقات والخدمات السياحية بالريال السعودي (SAR) وتشمل الترتيبات الموضحة في صفحة كل باقة.</li>
              <li>يتم تأكيد الحجز فورياً عند إتمام السداد الإلكتروني عبر بوابة الدفع المعتمدة (مدى، فيزا، ماستركارد، Apple Pay).</li>
              <li>في حال اختيار الحجز المبدئي عبر الكونسيرج، يظل الحجز قيد المراجعة حتى التأكيد والتنسيق مع العميل.</li>
              <li>يتحمل العميل مسؤولية إدخال بيانات التواصل وتواريخ السفر بدقة لضمان سلاسة الترتيبات اللوجستية والفندقية.</li>
            </ul>
          </section>

          {/* 2. Cancellation & Refund Policy */}
          <section id="refund" className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-50 text-gold-700 ring-1 ring-gold-200">
                <RefreshCw size={20} />
              </span>
              <h2 className="font-display text-xl font-black text-navy-950">ثانياً: سياسة الإلغاء والاسترجاع</h2>
            </div>
            <ul className="list-disc space-y-2.5 pr-5 text-sm leading-7 text-navy-900/80">
              <li><strong>الإلغاء قبل موعد الرحلة بـ 7 أيام أو أكثر:</strong> يحق للعميل استرجاع كامل المبلغ المدفوع بنسبة 100% أو تعديل موعد الرحلة مجاناً.</li>
              <li><strong>الإلغاء قبل موعد الرحلة بـ 3 إلى 6 أيام:</strong> يتم خصم 25% فقط كرسوم حجز تشغيلية أو استبدال المبلغ برصيد مفتوح للرحلات القادمة.</li>
              <li><strong>الإلغاء قبل أقل من 72 ساعة من موعد الرحلة:</strong> يخضع لسياسات الموردين والفنادق والطيران الخاص المرتبطة بالحجز.</li>
              <li><strong>آلية وموعد استرداد المبالغ:</strong> يتم رد المبالغ المستحقة حصرياً على نفس البطاقة أو الوسيلة البنكية التي تم السداد عبرها خلال مدة تتراوح بين <strong>5 إلى 14 يوم عمل</strong> حسب إجراءات البنك المصدر للبطاقة.</li>
            </ul>
          </section>

          {/* 3. Privacy & Payment Security */}
          <section id="privacy" className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
                <Lock size={20} />
              </span>
              <h2 className="font-display text-xl font-black text-navy-950">ثالثاً: سياسة الخصوصية وأمن البيانات</h2>
            </div>
            <ul className="list-disc space-y-2.5 pr-5 text-sm leading-7 text-navy-900/80">
              <li>تلتزم منصة SA للسياحة بحماية بيانات العملاء وعدم مشاركتها مع أي أطراف خارجية غير مرتبطة بتنفيذ الخدمات السياحية المحجوزة.</li>
              <li>لا تقوم المنصة بتخزين بيانات البطاقات البنكية نهائياً؛ تتم معالجة المدفوعات الفورية عبر بوابة <strong>Moyasar (ميسر)</strong> وبوابات التقسيط المعتمدة <strong>تمارا (Tamara)</strong> و<strong>تابي (Tabby)</strong> و<strong>MISpay</strong> المرخصة من البنك المركزي السعودي (ساما) ووفق معايير الأمان العالمية <strong>PCI-DSS</strong> وتشفير <strong>SSL/TLS</strong>.</li>
              <li>لأي استفسارات تتعلق بالحجوزات أو طلبات الاسترداد، يمكنكم التواصل معنا على مدار الساعة عبر <Link href="/contact" className="font-bold text-gold-700 underline">صفحة التواصل</Link>.</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
