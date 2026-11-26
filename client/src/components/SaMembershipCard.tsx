'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export type SaCardVariant = 'tourism' | 'medical';

interface SaMembershipCardProps {
  variant?: SaCardVariant;
  href?: string;
  className?: string;
}

const CARD_META: Record<
  SaCardVariant,
  { src: string; alt: string; defaultHref: string; ariaLabel: string; glowClass: string }
> = {
  tourism: {
    src: '/images/sa-tourism-club-card.webp',
    alt: 'بطاقة عضوية نادي SA السياحي - TOURISM EST. VIP Card',
    defaultHref: '/club',
    ariaLabel: 'الانتقال إلى صفحة اشتراك نادي SA السياحي',
    glowClass: 'from-gold-500/25 via-amber-300/15 to-sky-400/15',
  },
  medical: {
    src: '/images/sa-medical-club-card.webp',
    alt: 'بطاقة عضوية نادي SA العلاجي - SA MEDICAL CLUB VIP Card',
    defaultHref: '/medical-tourism#booking-form-section',
    ariaLabel: 'الانتقال إلى حجز برامج وعضوية نادي SA العلاجي',
    glowClass: 'from-gold-500/25 via-emerald-400/15 to-sky-400/15',
  },
};

/**
 * Renders an official SA VIP membership card (`tourism` or `medical` variant) with
 * exact proportional corner geometry, subtle metallic glow, and hover light sweep.
 */
export default function SaMembershipCard({
  variant = 'tourism',
  href,
  className = '',
}: SaMembershipCardProps) {
  const meta = CARD_META[variant];
  const targetHref = href ?? meta.defaultHref;

  const cardBody = (
    <motion.div
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative mx-auto w-full max-w-[490px] ${className}`}
    >
      {/* Subtle metallic ambient glow behind the card */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr ${meta.glowClass} opacity-75 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
      />

      {/* Exact proportion rounded card frame (4.8% / 8.2% matches card corner radius at any width) */}
      <div
        className="relative overflow-hidden shadow-[0_22px_50px_-12px_rgba(0,0,0,0.85),0_0_36px_-10px_rgba(212,175,55,0.35)] transition-shadow duration-500 group-hover:shadow-[0_28px_60px_-12px_rgba(0,0,0,0.9),0_0_48px_-8px_rgba(212,175,55,0.5)]"
        style={{ borderRadius: '4.8% / 8.2%' }}
      >
        <img
          src={meta.src}
          alt={meta.alt}
          width={1200}
          height={709}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full select-none object-cover"
        />

        {/* Metallic specular light sweep on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
        />
      </div>
    </motion.div>
  );

  if (targetHref) {
    return (
      <Link
        href={targetHref}
        aria-label={meta.ariaLabel}
        className="block w-full max-w-[490px] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-3xl"
      >
        {cardBody}
      </Link>
    );
  }

  return cardBody;
}
