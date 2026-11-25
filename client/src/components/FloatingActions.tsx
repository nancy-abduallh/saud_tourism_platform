'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import type { SiteSettings } from '@/lib/types';

export default function FloatingActions({ settings }: { settings?: SiteSettings } = {}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <div className="fixed bottom-[84px] start-2.5 md:bottom-6 md:start-6 z-40 flex flex-col gap-3">
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="grid h-9 w-9 md:h-12 md:w-12 place-items-center rounded-full bg-navy-900/90 backdrop-blur-md text-gold-300 shadow-lg ring-1 ring-gold-500/50 hover:bg-navy-800 transition-colors"
            aria-label="للأعلى"
          >
            <ArrowUp size={16} className="md:w-5 md:h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
