'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Building2,
  Calendar,
  Compass,
  HeartPulse,
  Luggage,
  Menu,
  MessageCircle,
  Phone,
  Radio,
  Search,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react';
import clsx from 'clsx';
import { EASE } from '@/lib/motion';
import LiveBanner from './LiveBanner';
import MobileSearchModal from './MobileSearchModal';
import type { LiveStreamSettings } from '@/lib/types';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [liveSettings, setLiveSettings] = useState<LiveStreamSettings | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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
  useEffect(() => setOpen(false), [pathname]);

  // Prevent background scroll when mobile menu drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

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
        .catch(() => {});
    };

    fetchLive();
    const interval = setInterval(fetchLive, 30000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const solid = scrolled || pathname !== '/' || open;

  const liveStatus = liveSettings?.status || (liveSettings?.isLive ? 'LIVE' : 'UPCOMING');

  const liveNavLabel =
    liveStatus === 'LIVE'
      ? 'بث مباشر الآن 🔴'
      : liveStatus === 'ENDED'
      ? 'تسجيل الحفل 🎬'
      : 'حفل التدشين ⏳';

  const links = [
    { href: '/', label: 'الرئيسية', icon: Compass },
    { href: '/packages', label: 'الباقات الفاخرة', icon: Luggage },
    { href: '/medical-tourism', label: 'السياحة العلاجية ✦', icon: HeartPulse },
    { href: '/branches', label: 'فروعنا (13 فرعاً)', icon: Building2 },
    { href: '/#destinations', label: 'الوجهات السياحية', icon: Compass },
    { href: '/#vip', label: 'خدمات VIP', icon: Sparkles },
    { href: '/#testimonials', label: 'آراء الضيوف', icon: Star },
    { href: '/live', label: liveNavLabel, highlight: true, status: liveStatus, icon: Radio },
    { href: '/contact', label: 'تواصل معنا', icon: Phone },
  ];

  // Links for mobile drawer (excluding items already present in the bottom navigation bar: Home, Packages, Medical Tourism, Branches, Contact)
  const mobileDrawerLinks = [
    { href: '/#destinations', label: 'الوجهات السياحية بالمملكة', icon: Compass },
    { href: '/#vip', label: 'خدمات VIP الفاخرة', icon: Sparkles },
    { href: '/#testimonials', label: 'آراء وتجارب الضيوف', icon: Star },
    { href: '/#owner', label: 'رسالة المالك والريادة', icon: Users },
    { href: '/live', label: liveNavLabel, highlight: true, status: liveStatus, icon: Radio },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={clsx(
        'fixed inset-x-0 top-0 z-[9995] transition-all duration-500',
        solid ? 'border-b border-gold-500/20 bg-navy-950/90 shadow-lg shadow-black/20 backdrop-blur-xl' : 'bg-gradient-to-b from-navy-950/80 to-transparent',
      )}
    >
      <LiveBanner settings={liveSettings} />
      <div className="container-x flex h-16 md:h-20 items-center justify-between gap-4 sm:gap-6">
        <Link href="/" className="group flex items-center gap-2.5 sm:gap-3">
          <img src="/logo.png" alt="SA للسياحة" className="h-10 w-10 md:h-12 md:w-12 rounded-full ring-2 ring-gold-500/60 transition-transform duration-300 group-hover:scale-105" />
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

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {links
            .filter((l) => l.href !== '/')
            .map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={clsx(
                  'group relative py-2 text-sm font-medium transition-colors',
                  l.highlight
                    ? clsx(
                        'flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-black shadow-md transition-all',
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
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-center scale-x-0 bg-gold-gradient transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </Link>
            ))}
        </nav>

        {/* Action Buttons & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/packages" className="btn-gold hidden !py-2.5 text-sm sm:inline-flex">احجز الآن</Link>

          {/* Mobile Search Icon Button in Navbar */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex lg:hidden items-center justify-center h-10 w-10 rounded-xl bg-gold-500/15 border border-gold-400/40 text-gold-300 hover:bg-gold-500 hover:text-navy-950 active:scale-90 transition-transform shadow-sm"
            aria-label="البحث عن باقة أو وجهة"
          >
            <Search size={18} />
          </button>

          {/* Quick WhatsApp Concierge Button on Mobile */}
          <a
            href="https://wa.me/966571713078?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%83%D9%88%D9%86%D8%B3%D9%8A%D8%B1%D8%AC%20SA%20%D9%84%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9"
            target="_blank"
            rel="noopener noreferrer"
            className="flex lg:hidden items-center justify-center h-10 w-10 rounded-xl bg-gold-500/15 border border-gold-400/40 text-gold-300 active:scale-90 transition-transform"
            aria-label="واتساب كونسيرج"
          >
            <MessageCircle size={18} />
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            className="grid lg:hidden h-10 w-10 place-items-center rounded-xl bg-white/10 border border-white/15 text-white active:scale-90 transition-transform"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Full-Screen Native App Drawer / Sheet for Mobile (Portaled to body to escape parent transforms) */}
      {mounted && createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              key="mobile-app-drawer"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-x-0 top-16 bottom-0 z-[9990] overflow-y-auto bg-navy-950/98 backdrop-blur-2xl border-t border-gold-500/20 lg:hidden px-4 py-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* VIP Concierge Live Status Card */}
                <div className="rounded-2xl border border-gold-500/40 bg-gradient-to-r from-navy-900 to-navy-950 p-4 shadow-xl shadow-black/40">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                      </span>
                      <span className="text-xs font-bold text-white">كونسيرج SA الفاخر</span>
                    </div>
                    <span className="rounded-full bg-gold-500/20 px-2.5 py-0.5 text-[10px] font-bold text-gold-300 border border-gold-500/30">
                      متاح 24/7 VIP
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-white/70 leading-relaxed">
                    فريقنا مستعد لتصميم جدول رحلتك، حجز الطيران، وتجهيز الإقامات الخاصة فوراً.
                  </p>
                  <a
                    href="https://wa.me/966571713078?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%83%D9%88%D9%86%D8%B3%D9%8A%D8%B1%D8%AC%20SA%20%D9%84%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gold-gradient py-2 text-xs font-black text-navy-950 shadow-gold"
                  >
                    <MessageCircle size={14} />
                    <span>محادثة فورية مع الكونسيرج</span>
                  </a>
                </div>

                {/* Quick Search Trigger in Drawer */}
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setSearchOpen(true);
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-gold-500/30 bg-gold-500/10 px-3.5 py-2.5 text-xs font-bold text-gold-300 transition-all active:scale-[0.98]"
                >
                  <div className="flex items-center gap-2.5">
                    <Search size={16} className="text-gold-400" />
                    <span>تخصيص وبحث الرحلات (نافذة سريعة)</span>
                  </div>
                  <span className="text-[10px] bg-gold-500/20 px-2 py-0.5 rounded-full border border-gold-500/30 text-gold-200">
                    ابحث الآن
                  </span>
                </button>

                {/* Navigation Items App List (Filtered for Mobile Drawer) */}
                <div className="space-y-1.5 pt-1">
                  {mobileDrawerLinks.map((l) => {
                    const Icon = l.icon || Compass;
                    const isActive = pathname === l.href;
                    return (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className={clsx(
                          'flex items-center justify-between rounded-xl px-3.5 py-3 text-xs sm:text-sm font-bold transition-all active:scale-[0.98]',
                          l.highlight && liveStatus === 'LIVE'
                            ? 'border border-red-500/50 bg-red-600/20 text-red-200'
                            : l.highlight && liveStatus === 'ENDED'
                            ? 'border border-blue-500/50 bg-blue-500/20 text-blue-200'
                            : l.highlight
                            ? 'border border-gold-500/40 bg-gold-500/15 text-gold-300'
                            : isActive
                            ? 'border border-gold-500/30 bg-white/10 text-gold-300'
                            : 'border border-transparent text-white/85 hover:bg-white/5 hover:text-white'
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/5 border border-white/10 text-gold-400">
                            <Icon size={16} />
                          </div>
                          <span>{l.label}</span>
                        </div>
                        <span className="text-white/40 text-xs">←</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Actions inside Drawer */}
              <div className="mt-6 pt-4 border-t border-white/10 space-y-3 pb-safe">
                <Link
                  href="/packages"
                  onClick={() => setOpen(false)}
                  className="btn-gold w-full text-center py-3 text-sm font-black"
                >
                  احجز باقتك الآن
                </Link>
                <div className="flex items-center justify-center gap-2 text-center text-[11px] text-white/60">
                  <Phone size={12} className="text-gold-400" />
                  <span dir="ltr" className="font-mono">+966 57 171 3078</span>
                  <span>• خدمة عملاء VIP</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Mobile Search Bottom Sheet Pop Card (Slides from bottom to up) */}
      <MobileSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </motion.header>
  );
}
