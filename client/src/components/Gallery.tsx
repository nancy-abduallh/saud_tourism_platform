'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import clsx from 'clsx';
import { Img } from './Img';

export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);

  const shown = images.slice(0, 5);
  const big = shown.length >= 3;

  const nextMobile = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveMobileIdx((prev) => (prev + 1) % images.length);
  };

  const prevMobile = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveMobileIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      {/* ========================================================= */}
      {/* 1. Mobile Layout: Full-Width Swipeable Gallery with All Images */}
      {/* ========================================================= */}
      <div className="block sm:hidden w-full">
        {/* Main Active Image Box */}
        <div
          className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-gold-400/80 bg-navy-900 shadow-md select-none"
          onClick={() => setOpen(activeMobileIdx)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMobileIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full w-full"
            >
              <Img
                src={images[activeMobileIdx] || shown[0]}
                alt={`${title} ${activeMobileIdx + 1}`}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent pointer-events-none" />

          {/* Navigation Arrows for Mobile */}
          {images.length > 1 && (
            <>
              {/* Next in RTL: points Left */}
              <button
                type="button"
                onClick={nextMobile}
                className="absolute start-2 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full bg-navy-950/75 border border-gold-400/50 text-gold-300 shadow-md backdrop-blur-md active:scale-90"
                aria-label="الصورة التالية"
              >
                <ChevronLeft size={18} />
              </button>

              {/* Prev in RTL: points Right */}
              <button
                type="button"
                onClick={prevMobile}
                className="absolute end-2 top-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full bg-navy-950/75 border border-gold-400/50 text-gold-300 shadow-md backdrop-blur-md active:scale-90"
                aria-label="الصورة السابقة"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}

          {/* Bottom Indicators */}
          <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between text-white pointer-events-none">
            <span className="rounded-full bg-navy-950/85 border border-gold-400/50 px-2.5 py-1 text-[10px] font-bold text-gold-300 backdrop-blur-md">
              {activeMobileIdx + 1} / {images.length}
            </span>

            <span className="inline-flex items-center gap-1 rounded-full bg-navy-950/85 border border-white/20 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
              <Expand size={11} className="text-gold-400" />
              <span>عرض كامل</span>
            </span>
          </div>
        </div>

        {/* Thumbnail Preview Strip on Mobile (Allows jumping to any image) */}
        {images.length > 1 && (
          <div className="mt-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 px-0.5 touch-scroll">
            {images.map((src, idx) => {
              const isActive = idx === activeMobileIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveMobileIdx(idx)}
                  className={clsx(
                    'relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-200 active:scale-95',
                    isActive
                      ? 'border-gold-500 ring-2 ring-gold-400/50 scale-105 opacity-100 shadow-md'
                      : 'border-slate-200/90 opacity-60 hover:opacity-100'
                  )}
                  aria-label={`عرض الصورة ${idx + 1}`}
                >
                  <Img src={src} alt={`${title} ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* 2. Desktop Layout: Luxury 5-Image Mosaic Grid (Unchanged)  */}
      {/* ========================================================= */}
      <div
        className={clsx(
          'hidden sm:grid h-[380px] lg:h-[450px] gap-3',
          big ? 'grid-cols-4 grid-rows-2' : 'grid-cols-2'
        )}
      >
        {shown.map((src, i) => (
          <motion.button
            key={i}
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className={clsx(
              'group relative overflow-hidden rounded-2xl bg-navy-900 border border-slate-200/80 shadow-sm transition-all duration-300 hover:border-gold-400 hover:shadow-xl',
              big && i === 0 && 'col-span-2 row-span-2'
            )}
          >
            <Img
              src={src}
              alt={`${title} ${i + 1}`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-navy-950/0 transition group-hover:bg-navy-950/20" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-navy-950/30 backdrop-blur-[2px]">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gold-gradient text-navy-950 shadow-gold">
                <Expand size={18} />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* ========================================================= */}
      {/* 3. Full-Screen Lightbox Modal for All Screen Sizes        */}
      {/* ========================================================= */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] grid place-items-center bg-navy-950/95 p-4 backdrop-blur-md"
            onClick={() => setOpen(null)}
          >
            {/* Top Bar */}
            <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
              <span className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold text-gold-300 border border-gold-400/40">
                {open + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-gold-500 hover:text-navy-950 transition-colors"
                aria-label="إغلاق"
              >
                <X size={24} />
              </button>
            </div>

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen((open + 1) % images.length);
                  }}
                  className="absolute start-4 top-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-gold-400 hover:text-navy-950 transition-colors shadow-lg z-10"
                  aria-label="التالي"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen((open - 1 + images.length) % images.length);
                  }}
                  className="absolute end-4 top-1/2 -translate-y-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-gold-400 hover:text-navy-950 transition-colors shadow-lg z-10"
                  aria-label="السابق"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}

            {/* Main Lightbox Image */}
            <motion.div
              key={open}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl shadow-2xl border border-gold-400/30"
            >
              <Img src={images[open]} alt={title} className="max-h-[85vh] w-full object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
