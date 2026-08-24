import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HeartHandshake, Eye, Coffee, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { PromiseItem } from '../types';
import { sounds } from '../utils/audio';

const INITIAL_PROMISES: PromiseItem[] = [
  {
    id: 'p1',
    title: 'Listen with Open Ears & Open Heart',
    description: 'I promise to pause, listen without being defensive, and prioritize your feelings over being right.',
    icon: '👂',
    isSealed: false,
    tag: 'Communication',
  },
  {
    id: 'p2',
    title: 'Never Let Us Sleep Angry',
    description: 'No matter how tough a day is, I will never turn my back or let you go to sleep feeling unloved or alone.',
    icon: '🌙',
    isSealed: false,
    tag: 'Comfort & Peace',
  },
  {
    id: 'p3',
    title: 'Unlimited Hugs, Forehead Kisses & Head Pats',
    description: 'Instant supply of warm cuddles, soothing back rubs, and comforting warmth whenever you feel low.',
    icon: '🧸',
    isSealed: false,
    tag: 'Affection',
  },
  {
    id: 'p4',
    title: 'Emergency Snack & Boba/Chai Duty',
    description: 'Whether it is cravings, grumpy moods, or tiredness, I will fetch your favorite food without hesitation.',
    icon: '🧋',
    isSealed: false,
    tag: 'Care & Pampering',
  },
  {
    id: 'p5',
    title: 'Be Your Safe Space Forever',
    description: 'To protect your heart, support your dreams, celebrate your wins, and love you unconditionally every single day.',
    icon: '💖',
    isSealed: false,
    tag: 'Eternal Promise',
  },
];

export const PromiseCards: React.FC = () => {
  const [promises, setPromises] = useState<PromiseItem[]>(INITIAL_PROMISES);

  const handleSealPromise = (id: string) => {
    sounds.playSparkle();
    setPromises((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isSealed: !item.isSealed } : item))
    );
  };

  const sealedCount = promises.filter((p) => p.isSealed).length;

  return (
    <section className="py-10 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Shubh's Golden Vows</span>
        </div>
        <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
          Promises from Shubh to Bbu Anu
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-lg mx-auto">
          Tap each card to formally seal these promises in our love contract!
        </p>

        <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-rose-200 text-xs font-medium text-slate-600 shadow-xs">
          <span>Sealed by Anu:</span>
          <span className="font-bold text-rose-600">
            {sealedCount} of {promises.length} Promises Sealed 📜
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {promises.map((promise, index) => (
          <motion.div
            key={promise.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className={`rounded-3xl p-6 border transition-all duration-300 relative flex flex-col justify-between ${
              promise.isSealed
                ? 'bg-gradient-to-br from-rose-50 to-pink-50/80 border-rose-300 shadow-md shadow-rose-100'
                : 'bg-white border-slate-200/80 hover:border-rose-200 hover:shadow-lg hover:shadow-rose-50'
            }`}
          >
            {/* Sealed Stamp Badge */}
            {promise.isSealed && (
              <div className="absolute top-4 right-4 bg-rose-500 text-white rounded-full p-1 shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            )}

            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl p-2 rounded-2xl bg-rose-100/60">{promise.icon}</span>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {promise.tag}
                  </span>
                  <h3 className="font-serif-title font-bold text-slate-800 text-base mt-1">
                    {promise.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                "{promise.description}"
              </p>
            </div>

            <button
              id={`seal-promise-btn-${promise.id}`}
              onClick={() => handleSealPromise(promise.id)}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                promise.isSealed
                  ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                  : 'bg-slate-900 text-white hover:bg-rose-600 shadow-xs'
              }`}
            >
              {promise.isSealed ? (
                <>
                  <span>✓ Sealed with Bbu's Stamp</span>
                </>
              ) : (
                <>
                  <span>Seal This Promise 📜</span>
                </>
              )}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
