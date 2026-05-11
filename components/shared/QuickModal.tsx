"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Timer, Check } from "lucide-react";
import Link from "next/link";

const DISMISS_KEY = "offer_gate_dismissed_at";
const FIVE_MINUTES = 5 * 60 * 1000;
const SCROLL_THRESHOLD = 0.5;

export function ScrollOfferGate() {
  const [isOpen, setIsOpen] = useState(false);

  // handleClose ke useCallback e wrap kora lagbe
  const handleClose = useCallback(() => {
    setIsOpen(false);
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
  }, []);

  // Scroll track
  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) return;

      const dismissedAt = localStorage.getItem(DISMISS_KEY);
      if (dismissedAt) {
        const elapsed = Date.now() - Number(dismissedAt);
        if (elapsed < FIVE_MINUTES) return;
        localStorage.removeItem(DISMISS_KEY);
      }

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      if (docHeight <= 0) return;

      if (scrollTop / docHeight >= SCROLL_THRESHOLD) {
        setIsOpen(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  // Escape key — handleClose dependency add kora hoise
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overflow-x-hidden bg-[#fafaf8] rounded-2xl sm:rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={handleClose}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/80 hover:bg-white flex items-center justify-center transition-colors shadow-sm hover:shadow-md cursor-pointer"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5 text-[#1a3c1a]" />
            </button>

            <div className="grid md:grid-cols-6">
              {/* Left - Video Section */}
              <div className="md:col-span-3 relative bg-[#1a3c1a] flex items-center justify-center aspect-video sm:aspect-auto sm:min-h-56 md:min-h-full overflow-hidden shrink-0">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-size-[16px_16px]" />

                <div className="relative w-full h-full flex items-center justify-center p-3 sm:p-6">
                  {/* Discount Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                    className="absolute top-2 right-2 sm:top-4 sm:right-4 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-[#e8f5e9] rounded-full flex items-center justify-center shadow-lg z-10"
                  >
                    <div className="text-center">
                      <span className="block text-base sm:text-xl md:text-2xl font-bold text-[#1a3c1a] leading-none">
                        20%
                      </span>
                      <span className="text-[8px] sm:text-[10px] font-semibold text-[#1a3c1a] uppercase">
                        OFF
                      </span>
                    </div>
                  </motion.div>

                  {/* Video Container — fixed aspect ratio */}
                  <div className="relative w-full max-w-120 overflow-hidden">
                    <video
                      src="videos/ds-01.webm"
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover rounded-lg shadow-md"
                    />
                  </div>
                </div>

                <p className="absolute bottom-3 sm:bottom-4 left-0 right-0 text-center text-white/60 text-[10px] sm:text-xs font-medium tracking-wider uppercase">
                  Daily Synbiotic
                </p>
              </div>

              {/* Right - Offer Content */}
              <div className="md:col-span-3 p-4 sm:p-8 md:p-10 flex flex-col justify-center">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1 rounded-full bg-[#1a3c1a]/5 w-fit mb-3 sm:mb-4">
                  <Timer className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#1a3c1a]" />
                  <span className="text-[9px] sm:text-xs font-semibold text-[#1a3c1a] uppercase tracking-wider">
                    Limited Time
                  </span>
                </div>

                <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-[#1a3c1a] leading-tight mb-2">
                  Get 20% Off Your First Order
                </h2>

                <p className="text-[#1a3c1a]/60 text-xs sm:text-sm md:text-base mb-5 sm:mb-6 leading-relaxed">
                  Start your wellness journey today. Clinically validated
                  probiotics for whole body health — now at an exclusive price
                  for new customers.
                </p>

                {/* Benefits */}
                <div className="space-y-2 mb-6 sm:space-y-2.5 sm:mb-8">
                  {[
                    "Free shipping on your first delivery",
                    "Cancel anytime, no commitments",
                    "24 strains for gut + whole body health",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <div className="flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-full bg-[#1a3c1a]/10">
                        <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-[#1a3c1a]" />
                      </div>
                      <span className="text-xs sm:text-sm text-[#1a3c1a]/80">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 sm:gap-3 mb-5 sm:mb-6">
                  <span className="text-2xl sm:text-3xl font-bold text-[#1a3c1a]">
                    $39.99
                  </span>
                  <span className="text-sm sm:text-lg text-[#1a3c1a]/40 line-through">
                    $49.99
                  </span>
                  <span className="text-xs sm:text-sm text-[#1a3c1a]/50">/month</span>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                  <Link
                    href="/shop/ds-01"
                    onClick={handleClose}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#1a3c1a] hover:bg-[#142e14] text-white text-xs sm:text-sm font-semibold py-3.5 sm:py-4 rounded-full transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Claim 20% Off
                  </Link>
                  <button
                    onClick={handleClose}
                    className="flex items-center justify-center px-4 sm:px-6 py-3.5 sm:py-4 bg-[#1a3c1a]/5 hover:bg-[#1a3c1a]/10 text-[#1a3c1a] text-xs sm:text-sm font-medium rounded-full transition-colors cursor-pointer"
                  >
                    Maybe Later
                  </button>
                </div>

                <p className="text-center text-[9px] sm:text-[10px] text-[#1a3c1a]/40 mt-3 sm:mt-4">
                  Offer valid for new customers only. Discount applied at
                  checkout.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
