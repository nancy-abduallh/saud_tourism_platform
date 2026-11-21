'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, Compass, HeartPulse, Luggage, MessageCircle, Sparkles } from 'lucide-react';
import clsx from 'clsx';
import type { SiteSettings } from '@/lib/types';
import { DEFAULT_SETTINGS } from '@/lib/default-data';

interface Props {
  settings?: SiteSettings;
}

export default function MobileBottomNav({ settings }: Props) {
  const pathname = usePathname();
  const phone = (settings?.phone || DEFAULT_SETTINGS.phone || '+966 57 171 3078').replace(/[^0-9]/g, '');

  const navItems = [
    {
      href: '/',
      label: 'الرئيسية',
      icon: Compass,
      isActive: pathname === '/',
    },
    {
      href: '/packages',
      label: 'الباقات',
      icon: Luggage,
      isActive: pathname.startsWith('/packages'),
    },
    {
      href: '/medical-tourism',
      label: 'استشفاء',
      icon: HeartPulse,
      badge: '✦',
      isActive: pathname.startsWith('/medical-tourism'),
    },
    {
      href: '/branches',
      label: 'فروعنا',
      icon: Building2,
      isActive: pathname.startsWith('/branches'),
    },
    {
      href: `https://wa.me/${phone}?text=${encodeURIComponent('مرحباً كونسيرج SA للسياحة، أود الاستفسار عن باقات وخدمات السفر الفاخرة.')}`,
      label: 'تواصل VIP',
      icon: MessageCircle,
      isExternal: true,
      isActive: false,
      highlight: true,
    },
  ];

  return (
    <nav
      aria-label="شريط التنقل السفلي للهاتف"
      className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-navy-950/95 backdrop-blur-2xl border-t border-gold-500/25 shadow-[0_-10px_35px_rgba(0,0,0,0.65)] bottom-nav-safe select-none"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.isActive;

          const content = (
            <div
              className={clsx(
                'relative flex flex-col items-center justify-center h-full w-full py-1 transition-all duration-200 active:scale-90',
                active ? 'text-gold-300' : 'text-slate-400 hover:text-white'
              )}
            >
              {/* Highlight background for VIP chat tab */}
              {item.highlight ? (
                <div className="relative mb-0.5 grid h-9 w-9 place-items-center rounded-2xl bg-gradient-to-br from-gold-400 to-amber-600 text-navy-950 shadow-md shadow-gold-500/30">
                  <Icon size={18} strokeWidth={2.4} />
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                </div>
              ) : (
                <div className="relative mb-0.5">
                  <Icon
                    size={20}
                    strokeWidth={active ? 2.4 : 1.8}
                    className={clsx(
                      'transition-transform duration-200',
                      active && 'scale-110 text-gold-300 drop-shadow-[0_0_8px_rgba(243,211,122,0.5)]'
                    )}
                  />
                  {item.badge && (
                    <span className="absolute -top-1 -right-2 text-[10px] font-black text-gold-400">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}

              <span
                className={clsx(
                  'text-[10px] font-bold tracking-tight leading-tight transition-colors',
                  active ? 'text-gold-300 font-black' : item.highlight ? 'text-gold-400 font-extrabold' : 'text-slate-400'
                )}
              >
                {item.label}
              </span>

              {/* Active Indicator Dot */}
              {active && (
                <span className="absolute bottom-1 h-1 w-4 rounded-full bg-gold-gradient shadow-gold animate-in fade-in zoom-in duration-300" />
              )}
            </div>
          );

          if (item.isExternal) {
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="h-full w-full"
              >
                {content}
              </a>
            );
          }

          return (
            <Link key={item.href} href={item.href} className="h-full w-full">
              {content}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
