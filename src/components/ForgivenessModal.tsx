import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Award, Heart, Sparkles, X, CheckCircle, Share2, Star } from 'lucide-react';
import { sounds } from '../utils/audio';

interface ForgivenessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ForgivenessModal: React.FC<ForgivenessModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      sounds.playTada();

      // Fire festive heart & confetti cannon
      const end = Date.now() + 2.5 * 1000;
      const colors = ['#f43f5e', '#fb7185', '#fda4af', '#f472b6', '#ffd700', '#ffffff'];

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors: colors,
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors: colors,
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ type: 'spring', damping: 20 }}
          className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-amber-200 text-center my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close certificate"
            className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Certificate Header Banner */}
          <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 text-amber-900 flex items-center justify-center shadow-lg shadow-amber-200 mb-4 ring-4 ring-amber-100">
            <Award className="w-8 h-8" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>Official Love Decrees</span>
          </div>

          <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
            Certificate of Forgiveness
          </h2>
          <p className="text-xs text-slate-400 font-serif italic mt-0.5 mb-6">
            Authenticated by Bbu Anu's Beautiful Heart
          </p>

          {/* Certificate Body Container */}
          <div className="bg-amber-50/40 border border-dashed border-amber-300 rounded-2xl p-6 mb-6 text-left relative">
            <div className="text-center space-y-3">
              <p className="text-xs text-slate-600">
                This certificate formally declares that
              </p>

              <p className="font-serif-title font-bold text-xl text-rose-600 underline decoration-rose-300">
                Shubh
              </p>

              <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                has been wholeheartedly forgiven by his most precious, loving, and cutest girlfriend:
              </p>

              <p className="font-serif-title font-bold text-2xl text-slate-800 tracking-wide">
                👑 Anu (Bbu) 💖
              </p>

              <div className="pt-3 border-t border-amber-200/80 flex items-center justify-between text-[11px] text-slate-500">
                <div>
                  <span className="block text-slate-400">Date Issued:</span>
                  <strong>{todayFormatted}</strong>
                </div>
                <div>
                  <span className="block text-slate-400">Status:</span>
                  <strong className="text-emerald-600">100% Loved & Hugged</strong>
                </div>
              </div>
            </div>

            {/* Wax Seal Stamp */}
            <div className="mt-4 flex items-center justify-center gap-2 pt-3 border-t border-amber-200/60">
              <div className="w-8 h-8 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center shadow-xs">
                ❤️
              </div>
              <span className="font-handwriting text-xl text-rose-700 font-bold">
                Sealed forever with love
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500 mb-6 italic">
            "Thank you for your forgiving heart, bbu. Shubh promises to make you smile every single day."
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => {
                sounds.playSparkle();
                confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
              }}
              className="px-6 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xs shadow-md shadow-rose-200 cursor-pointer flex items-center justify-center gap-1.5 transition-all"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>More Confetti & Hearts! 🎉</span>
            </button>

            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors cursor-pointer"
            >
              Keep Exploring My Apology
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
