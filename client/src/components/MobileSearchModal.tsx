'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, MapPin, Search, Sparkles, Users, X } from 'lucide-react';
import CustomSelect, { type SelectOption } from './CustomSelect';
import { CATEGORY_LABEL, type Destination } from '@/lib/types';
import { DEFAULT_DESTINATIONS } from '@/lib/default-data';

interface Props {
  open: boolean;
  onClose: () => void;
  destinations?: Destination[];
}

export default function MobileSearchModal({ open, onClose, destinations }: Props) {
  const router = useRouter();
  const [destList, setDestList] = useState<Destination[]>(
    destinations && destinations.length > 0 ? destinations : DEFAULT_DESTINATIONS
  );
  const [dest, setDest] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(2);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch latest destinations if not provided
  useEffect(() => {
    if (!destinations || destinations.length === 0) {
      fetch('/api/destinations', { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            setDestList(data);
          }
        })
        .catch(() => {});
    }
  }, [destinations]);

  // Lock body scroll when search popup is open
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

  // Handle escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const destinationOptions: SelectOption[] = [
    { value: '', label: 'جميع الوجهات بالمملكة' },
    ...destList.map((d) => ({
      value: d.slug,
      label: d.name,
      badge: d.nameEn || undefined,
    })),
  ];

  const categoryOptions: SelectOption[] = [
    { value: '', label: 'كافة التصنيفات' },
    ...Object.entries(CATEGORY_LABEL).map(([k, v]) => ({
      value: k,
      label: v,
    })),
  ];

  const guestOptions: SelectOption[] = [1, 2, 3, 4, 5, 6, 8, 10].map((n) => ({
    value: n,
    label: `${n} ${n === 1 ? 'ضيف' : n === 2 ? 'ضيفان' : n <= 10 ? 'ضيوف' : 'ضيف'}`,
  }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (dest) p.set('destination', dest);
    if (category) p.set('category', category);
    if (date) p.set('date', date);
    p.set('guests', String(guests));

    onClose();
    router.push(`/packages?${p.toString()}`);
  }

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[9999] flex flex-col justify-end">
          {/* Dimmed Dark Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Bottom-Up Pop Card */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-h-[90vh] overflow-y-auto rounded-t-[32px] border-t-2 border-gold-400/80 bg-gradient-to-b from-navy-900 via-navy-950 to-navy-950 p-5 sm:p-7 text-white shadow-[0_-15px_40px_rgba(0,0,0,0.8)] pb-safe"
            role="dialog"
            aria-modal="true"
            aria-label="تصفية وبحث الرحلات"
          >
            {/* Top Indicator Drag Bar */}
            <div className="mx-auto mb-3.5 h-1.5 w-12 rounded-full bg-white/25" />

            {/* Header */}
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-gold-500/20 text-gold-300 border border-gold-500/30">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-black text-white">
                    تخصيص وبحث الرحلات الفاخرة
                  </h3>
                  <p className="text-[11px] text-white/60">
                    اختر وجهتك المفضلة، وتاريخ السفر وعدد الضيوف
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 hover:text-white active:scale-90 transition-all"
                aria-label="إغلاق نافذة البحث"
              >
                <X size={18} />
              </button>
            </div>

            {/* Search Form */}
            <form onSubmit={submit} className="space-y-4">
              {/* Destination */}
              <div>
                <label className="label mb-1.5 flex items-center gap-2 text-xs font-bold text-white/90">
                  <MapPin size={14} className="text-gold-400" />
                  <span>الوجهة السياحية</span>
                </label>
                <CustomSelect
                  value={dest}
                  onChange={(val) => setDest(String(val))}
                  options={destinationOptions}
                  placeholder="جميع الوجهات بالمملكة"
                  theme="dark"
                  menuWidth="w-full"
                  maxHeight="max-h-56"
                />
              </div>

              {/* Arrival Date */}
              <div>
                <label className="label mb-1.5 flex items-center gap-2 text-xs font-bold text-white/90">
                  <CalendarDays size={14} className="text-gold-400" />
                  <span>تاريخ الوصول المرغوب</span>
                </label>
                <input
                  type="date"
                  value={date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDate(e.target.value)}
                  className="field-dark [color-scheme:dark] text-sm"
                />
              </div>

              {/* Category & Guests */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label mb-1.5 block text-xs font-bold text-white/90">
                    التصنيف / التجربة
                  </label>
                  <CustomSelect
                    value={category}
                    onChange={(val) => setCategory(String(val))}
                    options={categoryOptions}
                    placeholder="الكل"
                    theme="dark"
                    align="right"
                    direction="up"
                    menuWidth="w-[280px]"
                    maxHeight="max-h-48"
                  />
                </div>

                <div>
                  <label className="label mb-1.5 flex items-center gap-1.5 text-xs font-bold text-white/90">
                    <Users size={14} className="text-gold-400" />
                    <span>عدد الضيوف</span>
                  </label>
                  <CustomSelect
                    value={guests}
                    onChange={(val) => setGuests(Number(val))}
                    options={guestOptions}
                    theme="dark"
                    align="left"
                    direction="up"
                    menuWidth="w-[220px]"
                    maxHeight="max-h-48"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-gold w-full py-3.5 text-sm font-black flex items-center justify-center gap-2 shadow-gold active:scale-95 transition-transform"
                >
                  <Search size={18} />
                  <span>استكشاف الباقات والرحلات المطابقة</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
