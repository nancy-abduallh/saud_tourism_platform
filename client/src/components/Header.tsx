'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Compass,
  HeartPulse,
  Luggage,
  MessageCircle,
  Phone,
  Radio,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import clsx from 'clsx';
import { EASE } from '@/lib/motion';
import LiveBanner from './LiveBanner';
import MobileSearchModal from './MobileSearchModal';
import type { LiveStreamSettings } from '@/lib/types';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [liveSettings, setLiveSettings] = useState<LiveStreamSettings | null>(null);

  useEffect(() => {
    const handleOpen = () => setSearchOpen(true);
    window.addEventListener('open-search-modal', handleOpen);
    return () => window.removeEventListener('open-search-modal', handleOpen);
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    let isMounted = true;
    const fetchLive = () => {
      fetch('/api/live', { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (isMounted && data?.settings) {
            setLiveSettings(data.settings);
          }
        })
        .catch(() => { });
    };
    fetchLive();
    const interval = setInterval(fetchLive, 30000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const solid = scrolled || pathname !== '/';

  const liveStatus = liveSettings?.status || (liveSettings?.isLive ? 'LIVE' : 'UPCOMING');
  const showLiveInNavbar = liveSettings?.showInNavbar !== false;

  const liveNavLabel =
    liveStatus === 'LIVE'
      ? 'بث مباشر الآن 🔴'
      : liveStatus === 'ENDED'
        ? 'تسجيل الحفل 🎬'
        : 'حفل التدشين ⏳';

  const links = [
    { href: '/', label: 'الرئيسية', icon: Compass },
    { href: '/packages', label: 'الباقات الفاخرة', icon: Luggage },
    { href: '/medical-tourism', label: 'السياحة العلاجية', icon: HeartPulse },
    { href: '/branches', label: 'فروعنا (13)', icon: Building2 },
    { href: '/#destinations', label: 'الوجهات', icon: Compass },
    { href: '/#vip', label: 'خدمات VIP', icon: Sparkles },
    { href: '/#testimonials', label: 'آراء الضيوف', icon: Star },
    ...(showLiveInNavbar
      ? [{ href: '/live', label: liveNavLabel, highlight: true, status: liveStatus, icon: Radio }]
      : []),
    { href: '/contact', label: 'تواصل معنا', icon: Phone },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={clsx(
        'site-header fixed inset-x-0 top-0 z-[9995] transition-all duration-500',
        solid ? 'border-b border-gold-500/20 bg-navy-950/90 shadow-lg shadow-black/20 backdrop-blur-xl' : 'bg-gradient-to-b from-navy-950/80 to-transparent',
      )}
    >
      <LiveBanner settings={liveSettings} />
      <div className="native-header-row container-x flex h-16 md:h-20 items-center justify-between gap-3 xl:gap-6">
        <Link href="/" className="native-brand group flex min-w-0 items-center gap-2.5 sm:gap-3 shrink-0">
          <img src="/logo.png?v=3" alt="SA للسياحة" className="native-brand-logo h-10 w-10 md:h-12 md:w-12 rounded-full ring-2 ring-gold-500/60 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col text-start leading-none">
            <span
              className="allura-regular font-allura text-3xl md:text-4xl leading-none text-gold-gradient drop-shadow-[0_2px_10px_rgba(243,211,122,0.45)]"
              style={{ fontFamily: '"Allura", cursive' }}
              dir="ltr"
            >
              SA
            </span>
            <span className="font-display text-[10px] md:text-[11px] font-bold tracking-[0.25em] text-white leading-tight -mt-0.5">
              للسياحة
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links (Single Line, No Awkward Stacking) */}
        <nav className="hidden lg:flex items-center gap-2.5 xl:gap-4 2xl:gap-6 text-xs xl:text-sm font-bold whitespace-nowrap">
          {links
            .filter((l) => l.href !== '/contact')
            .map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={clsx(
                  'relative py-2 transition-colors whitespace-nowrap shrink-0',
                  l.highlight
                    ? clsx(
                      'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black shadow-md transition-all whitespace-nowrap shrink-0',
                      liveStatus === 'LIVE'
                        ? 'border border-red-500/60 bg-red-600/25 text-red-200 hover:bg-red-600 hover:text-white ring-2 ring-red-500/30'
                        : liveStatus === 'ENDED'
                          ? 'border border-blue-500/50 bg-blue-500/15 text-blue-200 hover:bg-blue-600 hover:text-white'
                          : 'border border-gold-500/40 bg-gold-500/10 text-gold-300 hover:bg-gold-500 hover:text-navy-950 shadow-gold'
                    )
                    : 'text-white/85 hover:text-gold-300'
                )}
              >
                {l.label}
                {!l.highlight && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-center scale-x-0 bg-gold-gradient transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </Link>
            ))}
        </nav>

        {/* Action Buttons */}
        <div className="native-header-actions flex items-center gap-2 sm:gap-3 shrink-0">
          <Link href="/packages" className="btn-gold hidden !py-2 !px-4 xl:!py-2.5 xl:!px-5 text-xs xl:text-sm font-black whitespace-nowrap shrink-0 sm:inline-flex">
            احجز الآن
          </Link>

          {/* Mobile Live Button in upper navbar beside search icon */}
          {showLiveInNavbar && (
          <Link
            href="/live"
            className={clsx(
              'native-live-btn flex lg:hidden items-center gap-1.5 h-10 px-3 rounded-xl text-xs font-black transition-all active:scale-95 shadow-sm',
              liveStatus === 'LIVE'
                ? 'border border-red-500/70 bg-red-600/25 text-red-200 ring-2 ring-red-500/40 animate-pulse'
                : liveStatus === 'ENDED'
                  ? 'border border-blue-500/50 bg-blue-500/15 text-blue-200'
                  : 'border border-gold-500/40 bg-gold-500/15 text-gold-300 hover:bg-gold-500 hover:text-navy-950 shadow-gold'
            )}
            aria-label={liveNavLabel}
          >
            <Radio
              size={15}
              className={clsx(
                liveStatus === 'LIVE' ? 'text-red-400 animate-pulse' : 'text-gold-400'
              )}
            />
            <span className="whitespace-nowrap font-black text-[11px]">
              {liveStatus === 'LIVE' ? 'مباشر' : 'حفل التدشين'}
            </span>
            {liveStatus === 'LIVE' && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
            )}
          </Link>
          )}

          {/* Mobile Search Icon Button in Navbar */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="native-icon-btn flex lg:hidden items-center justify-center h-10 w-10 rounded-xl bg-gold-500/15 border border-gold-400/40 text-gold-300 hover:bg-gold-500 hover:text-navy-950 active:scale-90 transition-transform shadow-sm"
            aria-label="البحث عن باقة أو وجهة"
          >
            <Search size={18} />
          </button>

          {/* Quick WhatsApp Concierge Button on Mobile */}
          <a
            href="https://wa.me/966571713078?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%83%D9%88%D9%86%D8%B3%D9%8A%D8%B1%D8%AC%20SA%20%D9%84%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9"
            target="_blank"
            rel="noopener noreferrer"
            className="native-icon-btn flex lg:hidden items-center justify-center h-10 w-10 rounded-xl bg-gold-500/15 border border-gold-400/40 text-gold-300 active:scale-90 transition-transform"
            aria-label="واتساب كونسيرج"
          >
            <MessageCircle size={18} />
          </a>
        </div>
      </div>

      {/* Mobile Search Bottom Sheet Pop Card (Slides from bottom to up) */}
      <MobileSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </motion.header>
  );
}