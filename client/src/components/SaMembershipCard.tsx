'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface SaMembershipCardProps {
  variant?: 'medical';
  href?: string;
  className?: string;
}

/**
 * Renders the official نادي SA العلاجي (SA Medical Club) VIP membership card with
 * exact proportional corner geometry, subtle metallic glow, and hover light sweep.
 */
export default function SaMembershipCard({
  href = '/medical-tourism#booking-form-section',
  className = '',
}: SaMembershipCardProps) {
  const cardBody = (
    <motion.div
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative mx-auto w-full max-w-[490px] ${className}`}
    >
      {/* Subtle golden & emerald ambient glow behind the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-gold-500/25 via-[#014c21]/30 to-[#FFDCA6]/15 opacity-75 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Exact proportion rounded card frame (4.8% / 8.2% matches card corner radius at any width) */}
      <div
        className="relative overflow-hidden shadow-[0_22px_50px_-12px_rgba(0,0,0,0.85),0_0_36px_-10px_rgba(212,175,55,0.35)] transition-shadow duration-500 group-hover:shadow-[0_28px_60px_-12px_rgba(0,0,0,0.9),0_0_48px_-8px_rgba(212,175,55,0.5)]"
        style={{ borderRadius: '4.8% / 8.2%' }}
      >
        <img
          src="/images/sa-medical-club-card.webp?v=3"
          alt="بطاقة عضوية نادي SA العلاجي - SA MEDICAL CLUB VIP Card"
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

  if (href) {
    return (
      <Link
        href={href}
        aria-label="الانتقال إلى حجز برامج وعضوية نادي SA العلاجي"
        className="block w-full max-w-[490px] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-3xl"
      >
        {cardBody}
      </Link>
    );
  }

  return cardBody;
}
