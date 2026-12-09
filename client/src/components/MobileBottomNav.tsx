'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, Compass, HeartPulse, Home, Luggage } from 'lucide-react';
import clsx from 'clsx';
import type { SiteSettings } from '@/lib/types';

interface Props {
  settings?: SiteSettings;
}

export default function MobileBottomNav({ settings }: Props) {
  const pathname = usePathname();

  const navItems = [
    {
      href: '/',
      label: 'الرئيسية',
      icon: Home,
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
      isSpecial: true,
      isActive: pathname.startsWith('/medical-tourism'),
    },
    {
      href: '/#destinations',
      label: 'الوجهات',
      icon: Compass,
      isActive: false,
    },
    {
      href: '/branches',
      label: 'فروعنا',
      icon: Building2,
      isActive: pathname.startsWith('/branches'),
    },
  ];

  return (
    <nav
      aria-label="شريط التنقل السفلي للهاتف"
      className="mobile-bottom-nav fixed bottom-0 inset-x-0 z-50 md:hidden bg-navy-950/95 backdrop-blur-2xl border-t border-gold-500/25 shadow-[0_-10px_35px_rgba(0,0,0,0.65)] bottom-nav-safe select-none"
    >
      <div className="mobile-bottom-nav-inner grid grid-cols-5 items-center h-[68px] px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.isActive;

          const handleNavClick = (e: React.MouseEvent) => {
            if (item.href === '/#destinations' && pathname === '/') {
              const el = document.getElementById('destinations');
              if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }
          };

          const content = (
            <div
              className={clsx(
                'relative flex flex-col items-center justify-center h-full w-full py-1 transition-all duration-200 active:scale-95',
                active ? 'text-gold-300' : 'text-slate-400 hover:text-white'
              )}
            >
              {/* Special Center Elevated Action: Medical Tourism (استشفاء) */}
              {item.isSpecial ? (
                <div className="native-bottom-nav-special relative -top-5 sm:-top-6 flex flex-col items-center">
                  <div
                    className={clsx(
                      'native-bottom-nav-special-icon relative grid h-12 w-12 place-items-center rounded-2xl transition-all duration-300 shadow-xl',
                      active
                        ? 'bg-gradient-to-br from-gold-300 via-gold-400 to-amber-500 text-navy-950 scale-105 ring-4 ring-gold-400/50 shadow-[0_0_25px_rgba(243,211,122,0.65)]'
                        : 'bg-gradient-to-br from-gold-400 via-amber-500 to-emerald-600 text-navy-950 ring-4 ring-navy-950 shadow-[0_6px_20px_rgba(0,0,0,0.5)] hover:scale-105'
                    )}
                  >
                    <Icon size={22} strokeWidth={2.4} className="animate-pulse" />
                    {/* Healing Beacon Indicator */}
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-white" />
                    </span>
                  </div>

                  <span
                    className={clsx(
                      'text-xs font-black tracking-normal leading-normal mt-1 whitespace-nowrap transition-colors drop-shadow-md',
                      active
                        ? 'text-gold-300 drop-shadow-[0_0_8px_rgba(243,211,122,0.7)]'
                        : 'text-gold-300 font-black'
                    )}
                  >
                    {item.label}
                  </span>

                  {/* Active Indicator Bar */}
                  {active && (
                    <span className="absolute -bottom-1 h-1 w-5 rounded-full bg-gold-gradient shadow-gold" />
                  )}
                </div>
              ) : (
                <>
                  <div className="relative mb-0.5">
                    <Icon
                      size={20}
                      strokeWidth={active ? 2.4 : 1.8}
                      className={clsx(
                        'transition-transform duration-200',
                        active && 'scale-110 text-gold-300 drop-shadow-[0_0_8px_rgba(243,211,122,0.5)]'
                      )}
                    />
                  </div>

                  <span
                    className={clsx(
                      'text-[10px] font-bold tracking-tight leading-tight transition-colors',
                      active ? 'text-gold-300 font-black' : 'text-slate-400'
                    )}
                  >
                    {item.label}
                  </span>

                  {/* Active Indicator Dot */}
                  {active && (
                    <span className="absolute bottom-1 h-1 w-4 rounded-full bg-gold-gradient shadow-gold animate-in fade-in zoom-in duration-300" />
                  )}
                </>
              )}
            </div>
          );

          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={handleNavClick}
              className="h-full w-full"
            >
              {content}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
