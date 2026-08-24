import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Smile, RefreshCw, Star, Flame } from 'lucide-react';
import { ReasonItem } from '../types';
import { sounds } from '../utils/audio';

const REASONS: ReasonItem[] = [
  {
    id: 'r1',
    emoji: '✨',
    title: 'Your Contagious Laugh',
    text: 'The way your whole face lights up when you laugh is the most beautiful thing in the universe.',
  },
  {
    id: 'r2',
    emoji: '🌸',
    title: 'Your Caring & Pure Heart',
    text: 'You are so thoughtful, gentle, and loving. Even when you are upset, your sweetness shines through.',
  },
  {
    id: 'r3',
    emoji: '🧸',
    title: 'The Cutest Bbu in Existence',
    text: 'Your cute pouts, your sleepy voice, your warm hugs—everything about you makes Shubh fall in love again every day.',
  },
  {
    id: 'r4',
    emoji: '💫',
    title: 'My Favorite Person to Talk To',
    text: 'Sharing my day with you, talking about silly things or deep dreams, is my favorite part of living.',
  },
  {
    id: 'r5',
    emoji: '👑',
    title: 'My Forever Queen',
    text: 'Through every bump and joy, you are the one I want to cherish, respect, and love endlessly.',
  },
];

const SHUBH_PENALTIES = [
  "Do 30 jumping jacks while saying 'I love you Anu' each time",
  "Write a 50-word poem praising Anu's beauty",
  "Make Anu her favorite cup of tea/coffee with extra love",
  "Sing Anu's favorite love song out loud",
  "Give Anu a 15-minute hand & foot massage",
  "Draw a portrait of Anu (even if it's stick figures!)",
  "Treat Anu to her favorite ice cream flavor",
];

export const CheerUpJar: React.FC = () => {
  const [hugCount, setHugCount] = useState(42);
  const [currentReasonIdx, setCurrentReasonIdx] = useState(0);
  const [currentPenalty, setCurrentPenalty] = useState(SHUBH_PENALTIES[0]);
  const [penaltySpins, setPenaltySpins] = useState(0);

  const handleGiveHug = () => {
    sounds.playHeartBeat();
    setHugCount((prev) => prev + 1);
  };

  const handleNextReason = () => {
    sounds.playSparkle();
    setCurrentReasonIdx((prev) => (prev + 1) % REASONS.length);
  };

  const handleSpinPenalty = () => {
    sounds.playPop();
    setPenaltySpins((prev) => prev + 1);
    const random = SHUBH_PENALTIES[Math.floor(Math.random() * SHUBH_PENALTIES.length)];
    setCurrentPenalty(random);
  };

  const currentReason = REASONS[currentReasonIdx];

  return (
    <section className="py-10 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Smile className="w-3.5 h-3.5" />
          <span>Cheer Up Station</span>
        </div>
        <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
          A Little Sunshine for Anu
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-lg mx-auto">
          Interactive widgets designed exclusively to bring that lovely smile back on bbu's face!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Widget 1: Virtual Hugs & Kisses Generator */}
        <div className="bg-white rounded-3xl border border-rose-200/80 p-6 shadow-md shadow-rose-100/50 flex flex-col justify-between text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-100/50 rounded-bl-full pointer-events-none" />
          <div>
            <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-3">
              <Heart className="w-6 h-6 fill-rose-500" />
            </div>
            <h3 className="font-serif-title font-bold text-slate-800 text-lg">
              Virtual Hug Dispenser
            </h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Tap the button to send unlimited warm hugs & tight cuddles straight from Shubh!
            </p>

            <div className="my-4">
              <span className="text-4xl font-serif-title font-bold text-rose-600">
                {hugCount.toLocaleString()}
              </span>
              <p className="text-[11px] font-semibold text-rose-400 uppercase tracking-wider mt-0.5">
                Warm Hugs Sent to Anu
              </p>
            </div>
          </div>

          <motion.button
            id="send-virtual-hug-btn"
            onClick={handleGiveHug}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xs shadow-md shadow-rose-200 cursor-pointer flex items-center justify-center gap-2"
          >
            <Heart className="w-4 h-4 fill-white" />
            <span>Send Another Big Cuddle! 🧸</span>
          </motion.button>
        </div>

        {/* Widget 2: Why Shubh Loves Anu (Reason Jar) */}
        <div className="bg-white rounded-3xl border border-rose-200/80 p-6 shadow-md shadow-rose-100/50 flex flex-col justify-between text-center relative">
          <div>
            <div className="w-12 h-12 mx-auto rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif-title font-bold text-slate-800 text-lg">
              Why You Are My Favorite
            </h3>
            <p className="text-xs text-slate-500 mt-1 mb-3">
              Reason {currentReasonIdx + 1} of {REASONS.length}
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentReason.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-rose-50/60 border border-rose-100 rounded-2xl p-4 my-2 text-left"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xl">{currentReason.emoji}</span>
                  <h4 className="font-serif-title font-bold text-rose-800 text-sm">
                    {currentReason.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  "{currentReason.text}"
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            id="next-reason-btn"
            onClick={handleNextReason}
            className="w-full py-2.5 px-4 rounded-2xl bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-700 font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 mt-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Next Sweet Reason ✨</span>
          </button>
        </div>

        {/* Widget 3: Shubh's Penalty Spinner */}
        <div className="bg-white rounded-3xl border border-rose-200/80 p-6 shadow-md shadow-rose-100/50 flex flex-col justify-between text-center relative">
          <div>
            <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-3">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="font-serif-title font-bold text-slate-800 text-lg">
              Shubh's Apology Penalty
            </h3>
            <p className="text-xs text-slate-500 mt-1 mb-3">
              Spun {penaltySpins} times by Bbu
            </p>

            <motion.div
              key={currentPenalty}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 my-2"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block mb-1">
                Assigned Punishment:
              </span>
              <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                "{currentPenalty}"
              </p>
            </motion.div>
          </div>

          <button
            id="spin-penalty-btn"
            onClick={handleSpinPenalty}
            className="w-full py-2.5 px-4 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs shadow-xs transition-all cursor-pointer flex items-center justify-center gap-1.5 mt-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Assign Another Penalty! ⚖️</span>
          </button>
        </div>
      </div>
    </section>
  );
};
