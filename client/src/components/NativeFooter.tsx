'use client';

import Link from 'next/link';
import {
    Building2,
    Crown,
    FileText,
    Ghost,
    HeartPulse,
    Instagram,
    Linkedin,
    Luggage,
    Mail,
    MapPin,
    MessageCircle,
    Music2,
    Phone,
    Radio,
    ShieldCheck,
    Twitter,
    Youtube,
    Compass,
    Headset,
} from 'lucide-react';
import { DEFAULT_SETTINGS } from '@/lib/default-data';
import { BNPL_PARTNERS_LIST, INSTANT_PAYMENT_LOGOS } from '@/lib/payment-partners';
import type { SiteSettings } from '@/lib/types';

const WHATSAPP_HREF =
    'https://wa.me/966571713078?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%83%D9%88%D9%86%D8%B3%D9%8A%D8%B1%D8%AC%20SA%20%D9%84%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9';

const BADGES = [
    { src: '/images/footer/mta-badge.jpg', alt: 'Medical Tourism Association', bg: 'bg-white p-1', gray: false },
    { src: '/images/footer/iso-9001.jpg', alt: 'ISO 9001:2015', bg: '', gray: false },
    { src: '/images/footer/gha-certification.jpg', alt: 'Global Healthcare Accreditation', bg: '', gray: false },
    { src: '/images/footer/ministry-of-tourism.jpg', alt: 'وزارة السياحة', bg: '', gray: true },
    { src: '/images/footer/cbahi.jpg', alt: 'CBAHI', bg: '', gray: true },
];

const EXPLORE = [
    { href: '/packages', label: 'الباقات الفاخرة', icon: Luggage },
    { href: '/medical-tourism', label: 'السياحة العلاجية', icon: HeartPulse },
    { href: '/branches', label: 'فروعنا (13)', icon: Building2 },
    { href: '/#destinations', label: 'الوجهات', icon: Compass },
    { href: '/live', label: 'حفل التدشين', icon: Radio },
    { href: '/club', label: 'نادي SA', icon: Crown },
    { href: '/contact', label: 'استشارة خاصة', icon: Headset },
    { href: '/policies', label: 'السياسات', icon: FileText },
];

export default function NativeFooter({ settings = DEFAULT_SETTINGS }: { settings?: SiteSettings }) {
    const s = settings || DEFAULT_SETTINGS;

    const phone = s.phone || '+966 57 171 3078';
    const email = s.email || 'info@saudtourism.sa';
    const address = s.address || 'الرياض، المملكة العربية السعودية';
    const telHref = `tel:${phone.replace(/[^\d+]/g, '')}`;
    const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

    const socials = [
        { name: 'Instagram', href: s.instagramUrl, icon: Instagram },
        { name: 'X', href: s.twitterUrl, icon: Twitter },
        { name: 'YouTube', href: s.youtubeUrl, icon: Youtube },
        { name: 'TikTok', href: s.tiktokUrl, icon: Music2 },
        { name: 'Snapchat', href: s.snapchatUrl, icon: Ghost },
        { name: 'LinkedIn', href: s.linkedinUrl, icon: Linkedin },
    ].filter((x) => Boolean(x.href && x.href.trim() !== '' && x.href !== '#'));

    const actions = [
        { label: 'اتصال', href: telHref, icon: Phone, external: false },
        { label: 'واتساب', href: WHATSAPP_HREF, icon: MessageCircle, external: true },
        { label: 'البريد', href: `mailto:${email}`, icon: Mail, external: false },
        { label: 'الموقع', href: mapHref, icon: MapPin, external: true },
    ];

    const year = new Date().getFullYear();

    return (
        <footer
            dir="rtl"
            className="relative overflow-hidden bg-navy-950 text-white/80"
            aria-label="تذييل التطبيق"
        >
            <div className="h-px bg-gold-gradient" />
            <div className="bg-pattern pointer-events-none absolute inset-0 opacity-20" />

            <div className="relative px-4 pb-6 pt-7">
                {/* Brand */}
                <div className="flex items-center gap-3">
                    <img
                        src="/logo.png?v=3"
                        alt="Soud Trading"
                        className="h-14 w-14 rounded-full bg-navy-900 object-contain ring-2 ring-gold-400/60"
                    />
                    <div className="flex flex-col items-start leading-tight gap-1">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-white via-[#FFFDF8] to-[#FFF3DB] p-1.5 ring-2 ring-gold-400/70 shadow-md shadow-black/30">
                            <img
                                src="/logo-s.png?v=6"
                                alt="Soud Trading"
                                className="h-full w-full object-contain"
                            />
                        </span>
                        <div className="text-[11px] font-semibold text-gold-400">
                            تجارب وباقات سياحية فاخرة
                        </div>
                    </div>
                </div>

                {/* Quick contact actions */}
                <div className="mt-5 grid grid-cols-4 gap-2.5">
                    {actions.map((a) => {
                        const Icon = a.icon;
                        return (
                            <a
                                key={a.label}
                                href={a.href}
                                {...(a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className="flex flex-col items-center gap-1.5 rounded-2xl border border-gold-500/30 bg-navy-900/80 py-3 text-gold-300 transition active:scale-95 active:bg-gold-500/20"
                            >
                                <Icon size={20} />
                                <span className="text-[11px] font-bold text-white/85">{a.label}</span>
                            </a>
                        );
                    })}
                </div>

                {/* VIP line */}
                <a
                    href={telHref}
                    className="mt-3 flex items-center justify-between rounded-2xl border border-gold-500/30 bg-gradient-to-l from-gold-500/15 to-navy-900/80 px-4 py-3 active:scale-[0.99]"
                >
                    <div>
                        <div className="text-[11px] font-bold text-gold-300">خط VIP على مدار الساعة</div>
                        <div dir="ltr" className="mt-0.5 text-start font-mono text-base font-black tracking-wide text-white">
                            {phone}
                        </div>
                    </div>
                    <span className="rounded-lg bg-gold-500/20 px-2 py-1 text-[10px] font-black text-gold-300">24/7</span>
                </a>

                <p className="mt-3 flex items-start gap-2 text-[12px] leading-relaxed text-white/65">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-gold-400" />
                    <span>{address}</span>
                </p>

                {/* Explore tiles */}
                <h4 className="mb-3 mt-6 font-display text-sm font-black text-gold-300">استكشف</h4>
                <div className="grid grid-cols-2 gap-2.5">
                    {EXPLORE.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-navy-900/70 px-3 py-3 text-[12px] font-bold text-white/90 transition active:scale-95 active:border-gold-400/50"
                            >
                                <Icon size={16} className="shrink-0 text-gold-400" />
                                <span className="truncate">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>

                {/* Accreditations (horizontal scroll) */}
                <h4 className="mb-3 mt-6 flex items-center gap-2 font-display text-sm font-black text-gold-300">
                    <ShieldCheck size={15} className="text-gold-400" />
                    <span>اعتمادات وشراكات</span>
                </h4>
                <div className="no-scrollbar touch-scroll -mx-4 flex gap-2.5 overflow-x-auto px-4">
                    <div className="h-14 shrink-0 overflow-hidden rounded-xl border border-gold-400/40">
                        <img
                            src="/images/footer/our-world-logo.png"
                            alt="عالمنا والأعمال للسياحة"
                            className="h-full w-auto object-cover"
                            loading="lazy"
                        />
                    </div>
                    {BADGES.map((b) => (
                        <div
                            key={b.src}
                            className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gold-400/35 ${b.bg}`}
                        >
                            <img
                                src={b.src}
                                alt={b.alt}
                                loading="lazy"
                                className={`h-full w-full ${b.bg ? 'rounded-lg object-contain' : 'object-cover'} ${b.gray ? 'opacity-50 grayscale' : ''
                                    }`}
                            />
                        </div>
                    ))}
                </div>

                {/* Payment partners (horizontal scroll) */}
                <h4 className="mb-3 mt-6 font-display text-sm font-black text-gold-300">وسائل الدفع والتقسيط</h4>
                <div className="no-scrollbar touch-scroll -mx-4 flex gap-2 overflow-x-auto px-4">
                    {BNPL_PARTNERS_LIST.map((p) => (
                        <span
                            key={p.id}
                            className={`inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-white/10 px-2.5 ${p.logoBgClass}`}
                            title={p.nameAr}
                        >
                            <img src={p.logo} alt={p.nameAr} className="h-5 w-auto object-contain" loading="lazy" />
                        </span>
                    ))}
                    {INSTANT_PAYMENT_LOGOS.map((m) => (
                        <span
                            key={m.id}
                            className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white px-2.5"
                            title={m.nameAr}
                        >
                            <img src={m.logo} alt={m.nameAr} className="h-5 w-auto object-contain" loading="lazy" />
                        </span>
                    ))}
                </div>

                {/* Social */}
                {socials.length > 0 && (
                    <div className="mt-6 flex items-center justify-center gap-2.5">
                        {socials.map((x) => (
                            <a
                                key={x.name}
                                href={x.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={x.name}
                                className="grid h-11 w-11 place-items-center rounded-xl border border-gold-500/35 bg-navy-900/80 text-gold-300 transition active:scale-90 active:bg-gold-400 active:text-navy-950"
                            >
                                <x.icon size={18} />
                            </a>
                        ))}
                    </div>
                )}

                {/* Legal */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-white/10 pt-4 text-[11px] text-white/55">
                    <Link href="/policies#terms" className="active:text-gold-300">شروط الحجز</Link>
                    <span>•</span>
                    <Link href="/policies#refund" className="active:text-gold-300">سياسة الاسترجاع</Link>
                    <span>•</span>
                    <Link href="/policies#privacy" className="active:text-gold-300">الخصوصية</Link>
                </div>
                <p className="mt-2 text-center text-[11px] text-white/45">
                    © {year} <span className="font-bold text-gold-400">SA للسياحة</span> • جميع الحقوق محفوظة
                </p>
            </div>
        </footer>
    );
}