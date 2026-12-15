'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  RotateCcw,
  Save,
  Share2,
  Sparkles,
  Twitter,
  Youtube,
  Clock,
  FileText,
  AlertCircle,
  Quote,
  User,
  Image as ImageIcon,
  CreditCard,
  KeyRound,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { api } from '@/lib/client-api';
import { DEFAULT_SETTINGS } from '@/lib/default-data';
import type { SiteSettings } from '@/lib/types';

export default function SettingsPage() {
  const [form, setForm] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshingWebhook, setRefreshingWebhook] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      setLoading(true);
      const data = await api<SiteSettings>('/admin/settings', { auth: true });
      if (data) {
        setForm({
          instagramUrl: data.instagramUrl ?? DEFAULT_SETTINGS.instagramUrl,
          twitterUrl: data.twitterUrl ?? DEFAULT_SETTINGS.twitterUrl,
          youtubeUrl: data.youtubeUrl ?? DEFAULT_SETTINGS.youtubeUrl,
          tiktokUrl: data.tiktokUrl ?? DEFAULT_SETTINGS.tiktokUrl,
          snapchatUrl: data.snapchatUrl ?? DEFAULT_SETTINGS.snapchatUrl,
          linkedinUrl: data.linkedinUrl ?? DEFAULT_SETTINGS.linkedinUrl,
          whatsappNumber: data.whatsappNumber ?? DEFAULT_SETTINGS.whatsappNumber,
          whatsappMessage: data.whatsappMessage ?? DEFAULT_SETTINGS.whatsappMessage,
          phone: data.phone ?? DEFAULT_SETTINGS.phone,
          email: data.email ?? DEFAULT_SETTINGS.email,
          address: data.address ?? DEFAULT_SETTINGS.address,
          workingHours: data.workingHours ?? DEFAULT_SETTINGS.workingHours,
          footerDescription: data.footerDescription ?? DEFAULT_SETTINGS.footerDescription,
          copyrightText: data.copyrightText ?? DEFAULT_SETTINGS.copyrightText,
          ownerName: data.ownerName ?? DEFAULT_SETTINGS.ownerName,
          ownerTitle: data.ownerTitle ?? DEFAULT_SETTINGS.ownerTitle,
          ownerMessage: data.ownerMessage ?? DEFAULT_SETTINGS.ownerMessage,
          ownerImage: data.ownerImage ?? DEFAULT_SETTINGS.ownerImage,
          paymentEnabled: data.paymentEnabled ?? DEFAULT_SETTINGS.paymentEnabled,
          paymentMode: data.paymentMode ?? DEFAULT_SETTINGS.paymentMode,
          moyasarPublishableKey: data.moyasarPublishableKey ?? DEFAULT_SETTINGS.moyasarPublishableKey,
          moyasarSecretKey: data.moyasarSecretKey ?? '',
          hasMoyasarSecretKey: Boolean(data.hasMoyasarSecretKey),
          moyasarWebhookVerificationCode: data.moyasarWebhookVerificationCode ?? '',
          moyasarWebhookVerificationAt: data.moyasarWebhookVerificationAt ?? '',
          allowPayLater: data.allowPayLater ?? DEFAULT_SETTINGS.allowPayLater,
          tamaraEnabled: data.tamaraEnabled ?? DEFAULT_SETTINGS.tamaraEnabled,
          tamaraApiToken: data.tamaraApiToken ?? '',
          hasTamaraApiToken: Boolean(data.hasTamaraApiToken),
          tabbyEnabled: data.tabbyEnabled ?? DEFAULT_SETTINGS.tabbyEnabled,
          tabbyPublicKey: data.tabbyPublicKey ?? DEFAULT_SETTINGS.tabbyPublicKey,
          tabbySecretKey: data.tabbySecretKey ?? '',
          hasTabbySecretKey: Boolean(data.hasTabbySecretKey),
          tabbyMerchantCode: data.tabbyMerchantCode ?? DEFAULT_SETTINGS.tabbyMerchantCode,
          mispayEnabled: data.mispayEnabled ?? DEFAULT_SETTINGS.mispayEnabled,
          mispayAppId: data.mispayAppId ?? DEFAULT_SETTINGS.mispayAppId,
          mispayAppSecret: data.mispayAppSecret ?? '',
          hasMispayAppSecret: Boolean(data.hasMispayAppSecret),
        });
      }
    } catch (err: any) {
      showToast('error', err.message || 'فشل تحميل الإعدادات');
    } finally {
      setLoading(false);
    }
  }

  function showToast(type: 'success' | 'error', message: string) {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4500);
  }

  function handleChange(field: keyof SiteSettings, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e?: React.FormEvent) {
    if (e) e.preventDefault();
    try {
      setSaving(true);
      const updated = await api<SiteSettings>('/admin/settings', {
        method: 'PUT',
        body: JSON.stringify(form),
        auth: true,
      });
      if (updated) setForm(updated);
      showToast('success', 'تم حفظ وتحديث روابط الفوتر وقنوات التواصل بنجاح');
    } catch (err: any) {
      showToast('error', err.message || 'فشل حفظ الإعدادات');
    } finally {
      setSaving(false);
    }
  }

  async function handleRefreshWebhookCode() {
    try {
      setRefreshingWebhook(true);
      const data = await api<SiteSettings>('/admin/settings', { auth: true });
      if (data) {
        setForm((prev) => ({
          ...prev,
          moyasarWebhookVerificationCode: data.moyasarWebhookVerificationCode ?? '',
          moyasarWebhookVerificationAt: data.moyasarWebhookVerificationAt ?? '',
        }));
      }
    } catch {
      // Ignore transient polling error
    } finally {
      setRefreshingWebhook(false);
    }
  }

  function handleResetDefault() {
    if (confirm('هل أنت متأكد من استعادة القيم الافتراضية؟')) {
      setForm(DEFAULT_SETTINGS);
      showToast('success', 'تمت استعادة القيم الافتراضية. اضغط "حفظ التغييرات" لتأكيدها.');
    }
  }

  const cleanWaNumber = (form.whatsappNumber || '').replace(/[^0-9]/g, '');
  const testWaUrl = cleanWaNumber
    ? `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(form.whatsappMessage || '')}`
    : '#';

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="h-8 w-8 animate-spin text-gold-500" />
          <span className="text-sm font-medium text-slate-500">جاري تحميل إعدادات الفوتر وقنوات التواصل...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      {/* Toast Alert */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed start-1/2 top-6 z-50 flex -translate-x-1/2 items-center gap-3 rounded-2xl px-6 py-3.5 shadow-2xl backdrop-blur-md ${
              toast.type === 'success'
                ? 'border border-emerald-500/30 bg-emerald-900/90 text-emerald-100'
                : 'border border-rose-500/30 bg-rose-900/90 text-rose-100'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-300" />
            ) : (
              <AlertCircle className="h-5 w-5 text-rose-300" />
            )}
            <span className="text-sm font-semibold">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient text-navy-950 shadow-gold">
              <Share2 size={20} />
            </span>
            <div>
              <h1 className="font-display text-2xl font-black text-navy-950">إعدادات الفوتر والروابط وقنوات التواصل</h1>
              <p className="mt-0.5 text-xs text-slate-500">
                إدارة روابط وسائل التواصل الاجتماعي، رقم الواتساب المباشر، ومعلومات التواصل في أسفل الموقع
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleResetDefault}
            disabled={saving}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RotateCcw size={15} /> استعادة الافتراضي
          </button>
          <button
            type="button"
            onClick={() => handleSubmit()}
            disabled={saving}
            className="btn-gold flex items-center gap-2 px-5 py-2.5 text-xs font-bold shadow-lg"
          >
            {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save size={16} />}
            حفظ التغييرات
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section 0: كلمة المالك والمؤسس (الأستاذ / سعود الشمري) */}
        <div className="rounded-2xl border-2 border-gold-500/40 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-50 text-gold-600 ring-1 ring-gold-300">
                <Quote size={22} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900 flex items-center gap-2">
                  كلمة المالك والمؤسس (في الصفحة الرئيسية)
                  <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-[10px] font-bold text-gold-800">
                    قسم رسمي مميز
                  </span>
                </h2>
                <p className="text-xs text-slate-500">
                  تظهر في الصفحة الرئيسية تحت عنوان "كلمة الأستاذ / سعود الشمري - المالك"
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-navy-900">
                    اسم المالك / القيادة <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.ownerName ?? ''}
                    onChange={(e) => handleChange('ownerName', e.target.value)}
                    placeholder="سعود الشمري"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-navy-900">
                    المنصب أو الصفة <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.ownerTitle ?? ''}
                    onChange={(e) => handleChange('ownerTitle', e.target.value)}
                    placeholder="المالك"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-navy-900">
                  نص كلمة المالك <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={8}
                  value={form.ownerMessage ?? ''}
                  onChange={(e) => handleChange('ownerMessage', e.target.value)}
                  placeholder="اكتب كلمة ورؤية المالك هنا..."
                  className="w-full rounded-xl border border-slate-200 p-4 text-sm leading-relaxed text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 font-sans"
                />
                <p className="mt-1 text-[11px] text-slate-400">
                  يمكنك استخدام أسطر فارغة للفصل بين الفقرات لعرضها بشكل منسق وفاخر.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-navy-900">
                  رابط صورة المالك الرسمية (URL)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={form.ownerImage ?? ''}
                  onChange={(e) => handleChange('ownerImage', e.target.value)}
                  placeholder="https://... أو /images/owner.jpg"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  في حال ترك الحقل فارغاً، يظهر الختم القيادي الملكي الفاخر لشعار المنصة تلقائياً حتى تقوم بإضافة الصورة في أي وقت.
                </p>
              </div>
            </div>

            {/* Preview Box on the Right */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-navy-950 text-white border border-gold-500/30">
              <span className="text-[11px] font-bold text-gold-400 mb-3">معاينة بطاقة المالك بالموقع:</span>
              <div className="relative aspect-[4/5] w-full max-w-[200px] rounded-2xl overflow-hidden border border-gold-500/40 bg-navy-900 flex flex-col items-center justify-center p-4 text-center">
                {form.ownerImage ? (
                  <img
                    src={form.ownerImage}
                    alt="صورة المالك"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="h-16 w-16 rounded-full border-2 border-gold-500/60 flex items-center justify-center bg-gold-500/10 mb-2">
                      <span className="font-serif text-xl font-bold text-gold-300">SA</span>
                    </div>
                    <span className="text-xs font-bold text-white mt-1">{form.ownerName || 'سعود الشمري'}</span>
                    <span className="text-[10px] text-gold-400 font-semibold">{form.ownerTitle || 'المالك'}</span>
                    <span className="mt-2 text-[9px] text-white/50">الختم القيادي مفعل</span>
                  </div>
                )}
              </div>
              <p className="mt-3 text-[11px] text-center text-white/60">
                {form.ownerImage ? '✓ تم ضبط صورة المالك' : 'سيظهر الختم القيادي حتى رفع الصورة'}
              </p>
            </div>
          </div>
        </div>

        {/* Section: Payment Gateway (Moyasar) */}
        <div className="rounded-2xl border-2 border-emerald-500/30 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
                <CreditCard size={22} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900 flex items-center gap-2">
                  بوابة الدفع الإلكتروني (Moyasar - ميسر)
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      form.moyasarPublishableKey && (form.hasMoyasarSecretKey || (form.moyasarSecretKey && !form.moyasarSecretKey.startsWith('••••')))
                        ? form.paymentMode === 'live'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-sky-100 text-sky-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {form.moyasarPublishableKey && (form.hasMoyasarSecretKey || (form.moyasarSecretKey && !form.moyasarSecretKey.startsWith('••••')))
                      ? form.paymentMode === 'live'
                        ? 'مفعل (الحساب الحي Live)'
                        : 'مفعل (البيئة التجريبية Test)'
                      : 'وضع المحاكاة (بانتظار المفاتيح)'}
                  </span>
                </h2>
                <p className="text-xs text-slate-500">
                  ربط مدى وApple Pay والبطاقات الائتمانية مع السجل التجاري والآيبان البنكي عبر ميسر
                </p>
              </div>
            </div>

            <a
              href="https://dashboard.moyasar.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-navy-900 transition hover:bg-slate-100"
            >
              لوحة تحكم Moyasar <ExternalLink size={13} />
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Enable Online Payments Toggle */}
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 p-4 hover:bg-slate-50/70">
              <div>
                <div className="text-xs font-bold text-navy-900">تفعيل الدفع الإلكتروني في الحجوزات</div>
                <div className="mt-0.5 text-[11px] text-slate-500">إتاحة الدفع الفوري عبر مدى وApple Pay وفيزا</div>
              </div>
              <input
                type="checkbox"
                checked={form.paymentEnabled !== false}
                onChange={(e) => handleChange('paymentEnabled', e.target.checked)}
                className="h-5 w-5 accent-emerald-600"
              />
            </label>

            {/* Allow Pay Later / Concierge Toggle */}
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 p-4 hover:bg-slate-50/70">
              <div>
                <div className="text-xs font-bold text-navy-900">إتاحة الحجز المبدئي عبر الكونسيرج</div>
                <div className="mt-0.5 text-[11px] text-slate-500">السماح للعميل بطلب الحجز والتنسيق الهاتفي بدون دفع فوري</div>
              </div>
              <input
                type="checkbox"
                checked={form.allowPayLater !== false}
                onChange={(e) => handleChange('allowPayLater', e.target.checked)}
                className="h-5 w-5 accent-[#c9a24b]"
              />
            </label>

            {/* Mode Selector */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-xs font-bold text-navy-900">وضع التشغيل (Environment Mode)</label>
              <div className="grid grid-cols-2 gap-3 max-w-md">
                <button
                  type="button"
                  onClick={() => handleChange('paymentMode', 'test')}
                  className={`rounded-xl border px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                    form.paymentMode !== 'live'
                      ? 'border-amber-500 bg-amber-50 text-amber-900 ring-2 ring-amber-400/20'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  تجريبي (Test / Sandbox)
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('paymentMode', 'live')}
                  className={`rounded-xl border px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
                    form.paymentMode === 'live'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  حقيقي مباشر (Live)
                </button>
              </div>
            </div>

            {/* Publishable Key */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-navy-900">
                <KeyRound size={14} className="text-gold-600" /> Publishable Key (المفتاح العام)
              </label>
              <input
                type="text"
                dir="ltr"
                value={form.moyasarPublishableKey ?? ''}
                onChange={(e) => handleChange('moyasarPublishableKey', e.target.value)}
                placeholder="pk_test_... أو pk_live_..."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 font-mono text-xs text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
              <p className="mt-1 text-[11px] text-slate-500">يستخدم لعرض نموذج الدفع الآمن من ميسر.</p>
            </div>

            {/* Secret Key */}
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-navy-900">
                <Lock size={14} className="text-emerald-600" /> Secret Key (المفتاح السري للتحقق)
              </label>
              <input
                type="password"
                dir="ltr"
                value={form.moyasarSecretKey ?? ''}
                onChange={(e) => handleChange('moyasarSecretKey', e.target.value)}
                placeholder="sk_test_... أو sk_live_..."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 font-mono text-xs text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
              <p className="mt-1 text-[11px] text-slate-500">يُحفظ بأمان على الخادم للتحقق من نجاح المدفوعات (لا يظهر للزوار).</p>
            </div>

            {/* Webhook Info */}
            <div className="md:col-span-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-3">
              <div>
                <div className="flex items-center gap-1.5 font-bold text-navy-900">
                  <ShieldCheck size={15} className="text-emerald-600" /> رابط الـ Webhook لإعدادات ميسر:
                </div>
                <code className="mt-1.5 block rounded-lg bg-white px-3 py-2 font-mono text-[11px] text-slate-700 border border-slate-200" dir="ltr">
                  https://saudtourism.ksaplatforms.com/api/payments/webhook
                </code>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5">
                <div className="space-y-0.5">
                  <div className="font-bold text-navy-900">كود تفعيل الـ Webhook من ميسر (Verification Code):</div>
                  {form.moyasarWebhookVerificationCode ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <code
                        className="rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 font-mono text-sm font-black tracking-widest text-emerald-800"
                        dir="ltr"
                      >
                        {form.moyasarWebhookVerificationCode}
                      </code>
                      {form.moyasarWebhookVerificationAt && (
                        <span className="text-[11px] text-slate-500">
                          آخر وصول: {new Date(form.moyasarWebhookVerificationAt).toLocaleString('ar-SA')}
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-500">
                      عند الضغط على &quot;Resend code&quot; في لوحة ميسر سيظهر كود التحقق المكون من 6 أرقام هنا تلقائياً.
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleRefreshWebhookCode}
                  disabled={refreshingWebhook}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-bold text-navy-900 hover:bg-slate-100 disabled:opacity-60 cursor-pointer"
                >
                  <RefreshCw size={12} className={refreshingWebhook ? 'animate-spin' : ''} />
                  تحديث الكود
                </button>
              </div>
            </div>
          </div>

          {/* Installment Partners (Tamara, Tabby, MISpay) */}
          <div className="mt-8 border-t border-slate-100 pt-6 space-y-5">
            <div>
              <h3 className="font-display text-base font-extrabold text-navy-900 flex items-center gap-2">
                <span>بوابات التقسيط والشراء الآن والدفع لاحقاً (تمارا • تابي • MISpay)</span>
                <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-[10px] font-bold text-gold-800">
                  4 دفعات بدون فوائد
                </span>
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                تظهر الشركاء بالصفحة الرئيسية وخيارات الحجز؛ وعند إضافة مفاتيح التاجر المباشرة يتم التحويل تلقائياً لبوابة كل شريك.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {/* Tamara */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src="/images/partners/tamara.jpg" alt="تمارا" className="h-7 w-auto rounded bg-white px-1.5 py-0.5 object-contain border border-slate-200" />
                    <span className="text-xs font-black text-navy-900">تمارا (Tamara)</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.tamaraEnabled !== false}
                    onChange={(e) => handleChange('tamaraEnabled', e.target.checked)}
                    className="h-4 w-4 accent-emerald-600"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold text-slate-700">Tamara API Token</label>
                  <input
                    type="password"
                    dir="ltr"
                    value={form.tamaraApiToken ?? ''}
                    onChange={(e) => handleChange('tamaraApiToken', e.target.value)}
                    placeholder="Bearer API Token من لوحة تمارا"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-[11px]"
                  />
                </div>
              </div>

              {/* Tabby */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src="/images/partners/tabby.jpg" alt="تابي" className="h-7 w-auto rounded bg-white px-1.5 py-0.5 object-contain border border-slate-200" />
                    <span className="text-xs font-black text-navy-900">تابي (Tabby)</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.tabbyEnabled !== false}
                    onChange={(e) => handleChange('tabbyEnabled', e.target.checked)}
                    className="h-4 w-4 accent-emerald-600"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-slate-700">Public Key</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={form.tabbyPublicKey ?? ''}
                      onChange={(e) => handleChange('tabbyPublicKey', e.target.value)}
                      placeholder="pk_..."
                      className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-bold text-slate-700">Merchant Code</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={form.tabbyMerchantCode ?? ''}
                      onChange={(e) => handleChange('tabbyMerchantCode', e.target.value)}
                      placeholder="SA_TOURISM"
                      className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px]"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold text-slate-700">Secret Key</label>
                  <input
                    type="password"
                    dir="ltr"
                    value={form.tabbySecretKey ?? ''}
                    onChange={(e) => handleChange('tabbySecretKey', e.target.value)}
                    placeholder="sk_..."
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-[11px]"
                  />
                </div>
              </div>

              {/* MISpay */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src="/images/partners/mispay.png" alt="MISpay" className="h-7 w-auto rounded bg-[#6222D0] px-1.5 py-0.5 object-contain" />
                    <span className="text-xs font-black text-navy-900">MISpay</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.mispayEnabled !== false}
                    onChange={(e) => handleChange('mispayEnabled', e.target.checked)}
                    className="h-4 w-4 accent-emerald-600"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold text-slate-700">App ID</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={form.mispayAppId ?? ''}
                    onChange={(e) => handleChange('mispayAppId', e.target.value)}
                    placeholder="MISpay App ID"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold text-slate-700">App Secret</label>
                  <input
                    type="password"
                    dir="ltr"
                    value={form.mispayAppSecret ?? ''}
                    onChange={(e) => handleChange('mispayAppSecret', e.target.value)}
                    placeholder="MISpay App Secret"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 1: WhatsApp Configuration */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
                <MessageCircle size={22} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900">رقم الواتساب والمحادثة المباشرة</h2>
                <p className="text-xs text-slate-500">يتحكم في زر الواتساب العائم في أسفل الموقع ورابط التواصل السريع</p>
              </div>
            </div>

            {cleanWaNumber && (
              <a
                href={testWaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
              >
                تجربة الرابط فورياً <ExternalLink size={13} />
              </a>
            )}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs font-bold text-navy-900">
                  رقم الواتساب (مع كود الدولة) <span className="text-rose-500">*</span>
                </label>
                <span className="text-[11px] font-normal text-slate-400">
                  مثال: 966501234567
                </span>
              </div>
              <input
                type="text"
                dir="ltr"
                value={form.whatsappNumber}
                onChange={(e) => handleChange('whatsappNumber', e.target.value)}
                placeholder="966500000000"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
              <p className="mt-1.5 text-[11px] text-slate-500">
                أدخل الرقم الدولي مباشرة دون أصفار في البداية وبدون علامة الزائد (+) (مثال للسعودية: 9665xxxxxxx).
              </p>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-navy-900">
                الرسالة التلقائية الافتراضية للعميل
              </label>
              <input
                type="text"
                value={form.whatsappMessage ?? ''}
                onChange={(e) => handleChange('whatsappMessage', e.target.value)}
                placeholder="مرحباً، أود الاستفسار عن باقات وتجارب SA للسياحة الفاخرة"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
              <p className="mt-1.5 text-[11px] text-slate-500">
                هذه الرسالة تظهر مكتوبة وجاهزة للعميل عند فتح محادثة الواتساب مع المنصة.
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: Social Media Links */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold-50 text-gold-600 ring-1 ring-gold-200">
                <Share2 size={22} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900">روابط منصات التواصل الاجتماعي</h2>
                <p className="text-xs text-slate-500">تظهر في العمود الأول للفوتر كأيقونات ذهبية تفاعلية</p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {/* Instagram */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
                  <Instagram size={15} className="text-pink-600" /> إنستغرام (Instagram)
                </label>
                {form.instagramUrl && (
                  <a
                    href={form.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-gold-600 transition-colors"
                  >
                    فتح الرابط <ExternalLink size={11} />
                  </a>
                )}
              </div>
              <input
                type="url"
                dir="ltr"
                value={form.instagramUrl}
                onChange={(e) => handleChange('instagramUrl', e.target.value)}
                placeholder="https://instagram.com/your-account"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>

            {/* Twitter / X */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
                  <Twitter size={15} className="text-sky-500" /> إكس / تويتر (X / Twitter)
                </label>
                {form.twitterUrl && (
                  <a
                    href={form.twitterUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-gold-600 transition-colors"
                  >
                    فتح الرابط <ExternalLink size={11} />
                  </a>
                )}
              </div>
              <input
                type="url"
                dir="ltr"
                value={form.twitterUrl}
                onChange={(e) => handleChange('twitterUrl', e.target.value)}
                placeholder="https://x.com/your-account"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>

            {/* YouTube */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
                  <Youtube size={15} className="text-red-600" /> يوتيوب (YouTube)
                </label>
                {form.youtubeUrl && (
                  <a
                    href={form.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-gold-600 transition-colors"
                  >
                    فتح الرابط <ExternalLink size={11} />
                  </a>
                )}
              </div>
              <input
                type="url"
                dir="ltr"
                value={form.youtubeUrl}
                onChange={(e) => handleChange('youtubeUrl', e.target.value)}
                placeholder="https://youtube.com/@your-channel"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>

            {/* TikTok */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
                  <span className="font-black text-black">TikTok</span> تيك توك
                </label>
                {form.tiktokUrl && (
                  <a
                    href={form.tiktokUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-gold-600 transition-colors"
                  >
                    فتح الرابط <ExternalLink size={11} />
                  </a>
                )}
              </div>
              <input
                type="url"
                dir="ltr"
                value={form.tiktokUrl}
                onChange={(e) => handleChange('tiktokUrl', e.target.value)}
                placeholder="https://tiktok.com/@your-account"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>

            {/* Snapchat */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
                  <span className="font-black text-amber-500">Snapchat</span> سناب شات
                </label>
                {form.snapchatUrl && (
                  <a
                    href={form.snapchatUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-gold-600 transition-colors"
                  >
                    فتح الرابط <ExternalLink size={11} />
                  </a>
                )}
              </div>
              <input
                type="url"
                dir="ltr"
                value={form.snapchatUrl}
                onChange={(e) => handleChange('snapchatUrl', e.target.value)}
                placeholder="https://snapchat.com/add/your-account"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>

            {/* LinkedIn */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-xs font-bold text-navy-900">
                  <Linkedin size={15} className="text-blue-700" /> لينكد إن (LinkedIn)
                </label>
                {form.linkedinUrl && (
                  <a
                    href={form.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-gold-600 transition-colors"
                  >
                    فتح الرابط <ExternalLink size={11} />
                  </a>
                )}
              </div>
              <input
                type="url"
                dir="ltr"
                value={form.linkedinUrl}
                onChange={(e) => handleChange('linkedinUrl', e.target.value)}
                placeholder="https://linkedin.com/company/your-company"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Official Contact Details */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-200">
                <Phone size={22} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900">معلومات التواصل الرسمية</h2>
                <p className="text-xs text-slate-500">تظهر في صفحة التواصل المباشرة وميتاداتا المنصة</p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-navy-900">
                <Phone size={14} className="text-gold-500" /> رقم الهاتف الرسمي
              </label>
              <input
                type="text"
                dir="ltr"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+966 11 000 0000"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-navy-900">
                <Mail size={14} className="text-gold-500" /> البريد الإلكتروني الرسمي
              </label>
              <input
                type="email"
                dir="ltr"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="info@saudtourism.sa"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-navy-900">
                <MapPin size={14} className="text-gold-500" /> المقر والعنوان
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="الرياض، المملكة العربية السعودية"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-navy-900">
                <Clock size={14} className="text-gold-500" /> ساعات العمل والكونسيرج
              </label>
              <input
                type="text"
                value={form.workingHours}
                onChange={(e) => handleChange('workingHours', e.target.value)}
                placeholder="كونسيرج VIP متاح 24/7"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Footer Texts & Branding */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-purple-50 text-purple-600 ring-1 ring-purple-200">
                <FileText size={22} />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-navy-900">نصوص وهوية الفوتر</h2>
                <p className="text-xs text-slate-500">النبذة التعريفية بجانب الشعار وحقوق الملكية في نهاية الموقع</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-bold text-navy-900">النبذة التعريفية للمنصة في الفوتر</label>
              <textarea
                rows={3}
                value={form.footerDescription}
                onChange={(e) => handleChange('footerDescription', e.target.value)}
                placeholder="نصنع رحلات سعودية فاخرة تجمع بين عراقة التاريخ وروعة الطبيعة وأرقى مستويات الضيافة."
                className="w-full rounded-xl border border-slate-200 p-4 text-xs transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-navy-900">نص حقوق الملكية والنشر</label>
              <input
                type="text"
                value={form.copyrightText}
                onChange={(e) => handleChange('copyrightText', e.target.value)}
                placeholder="© 2026 سعود للسياحة. جميع الحقوق محفوظة."
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs transition focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
              />
            </div>
          </div>
        </div>

        {/* Live Preview Panel */}
        <div className="overflow-hidden rounded-2xl border-2 border-gold-400/40 bg-navy-950 p-6 text-white shadow-xl">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-gold-300">
              <Sparkles size={16} />
              <span className="font-display text-sm font-bold">معاينة مباشرة لمظهر الفوتر في الموقع</span>
            </div>
            <span className="text-xs text-white/50">تحديث فوري أثناء الكتابة</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-md">
              <p className="text-xs leading-6 text-white/70">{form.footerDescription}</p>
              <div className="mt-3 text-[11px] text-white/40">{form.copyrightText}</div>
            </div>

            <div className="flex items-center gap-3">
              {form.instagramUrl && (
                <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/40 text-gold-300 shadow-sm">
                  <Instagram size={18} />
                </span>
              )}
              {form.twitterUrl && (
                <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/40 text-gold-300 shadow-sm">
                  <Twitter size={18} />
                </span>
              )}
              {form.youtubeUrl && (
                <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/40 text-gold-300 shadow-sm">
                  <Youtube size={18} />
                </span>
              )}
              {form.linkedinUrl && (
                <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/40 text-gold-300 shadow-sm">
                  <Linkedin size={18} />
                </span>
              )}
              {form.whatsappNumber && (
                <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500 text-white shadow-lg">
                  <MessageCircle size={20} />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Save Bar */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={handleResetDefault}
            disabled={saving}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RotateCcw size={16} /> استعادة الافتراضي
          </button>
          <button
            type="submit"
            disabled={saving}
            className="btn-gold flex items-center gap-2 px-8 py-3 text-sm font-bold shadow-xl"
          >
            {saving ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Save size={18} />}
            حفظ كافة التغييرات
          </button>
        </div>
      </form>
    </div>
  );
}
