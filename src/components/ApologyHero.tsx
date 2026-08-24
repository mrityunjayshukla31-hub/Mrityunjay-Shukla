import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { sounds } from '../utils/audio';

interface ApologyHeroProps {
  onForgive: () => void;
  isForgiven: boolean;
}

const NO_BUTTON_TEXTS = [
  "No, still angry 😤",
  "Are you really sure bbu? 🥺",
  "Think about my puppy eyes! 🐶",
  "I'll give you unlimited head massages! 💆‍♀️",
  "I'll buy you all your favorite snacks! 🍫🍕",
  "Shubh is crying in the corner 😭",
  "Look how big the YES button is getting! 👉",
  "Okay, what if I give you 1,000 forehead kisses? 💋",
  "It is officially illegal to stay mad at Shubh! 🚓💖",
  "Just click YES already my precious bbu! 🥰",
];

export const ApologyHero: React.FC<ApologyHeroProps> = ({ onForgive, isForgiven }) => {
  const [noCount, setNoCount] = useState(0);
  const [angerLevel, setAngerLevel] = useState(70);
  const [noButtonPosition, setNoButtonPosition] = useState<{ x: number; y: number } | null>(null);

  const handleNoInteraction = () => {
    sounds.playPop();
    setNoCount((prev) => prev + 1);

    // Randomize slight offset for playful dodge if clicked 3+ times
    if (noCount >= 2) {
      const randomX = (Math.random() - 0.5) * 200;
      const randomY = (Math.random() - 0.5) * 80;
      setNoButtonPosition({ x: randomX, y: randomY });
    }
  };

  const handleYesClick = () => {
    sounds.playTada();
    onForgive();
  };

  const currentNoText = NO_BUTTON_TEXTS[Math.min(noCount, NO_BUTTON_TEXTS.length - 1)];
  const yesButtonScale = Math.min(1 + noCount * 0.12, 1.8);

  const getAngerStatus = (level: number) => {
    if (level > 75) return { text: "Boiling Grumpy Bbu 🌋", emoji: "😡", desc: "Shubh is in maximum emergency apology mode!" };
    if (level > 45) return { text: "Softening Up Slowly... 🥺", emoji: "🥺", desc: "A few cuddles and snacks might fix this!" };
    if (level > 15) return { text: "Almost Smiling Bbu 🌸", emoji: "😌", desc: "Just one more sincere 'I love you'!" };
    return { text: "100% Forgiving Sweetheart 🥰", emoji: "💖", desc: "World peace is restored! Shubh loves Anu forever!" };
  };

  const angerStatus = getAngerStatus(angerLevel);

  return (
    <section className="relative pt-6 pb-12 px-4 sm:px-6 max-w-5xl mx-auto text-center">
      {/* Decorative Floating Sparkles */}
      <div className="absolute top-2 left-1/4 -translate-x-1/2 pointer-events-none text-rose-300/60 animate-pulse">
        <Sparkles className="w-8 h-8" />
      </div>
      <div className="absolute top-10 right-1/4 translate-x-1/2 pointer-events-none text-pink-300/60 animate-pulse">
        <Sparkles className="w-6 h-6" />
      </div>

      {/* Top Banner Tag */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100/80 border border-rose-200 text-rose-800 text-xs sm:text-sm font-semibold tracking-wide shadow-xs mb-6"
      >
        <span className="animate-bounce">💌</span>
        <span>A sincere, heartfelt message from Shubh to Anu</span>
      </motion.div>

      {/* Animated Cute Apology Mascot Character */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 15 }}
        className="relative mx-auto w-36 h-36 sm:w-44 sm:h-44 mb-6 select-none"
      >
        <div className="w-full h-full rounded-full bg-gradient-to-b from-rose-100 to-pink-100 p-2 shadow-inner border-2 border-white flex items-center justify-center relative overflow-hidden">
          {/* Cute Animated Emoji Mascot */}
          <div className="text-6xl sm:text-7xl animate-float-slow filter drop-shadow-sm">
            {isForgiven ? '🥰' : noCount > 3 ? '😭' : '🥺'}
          </div>

          {/* Floating Teardrops or Hearts */}
          <AnimatePresence>
            {!isForgiven && (
              <>
                <motion.span
                  animate={{ y: [0, 15], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                  className="absolute bottom-6 left-8 text-blue-400 text-xl font-bold"
                >
                  💧
                </motion.span>
                <motion.span
                  animate={{ y: [0, 15], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, delay: 0.8 }}
                  className="absolute bottom-6 right-8 text-blue-400 text-xl font-bold"
                >
                  💧
                </motion.span>
              </>
            )}
          </AnimatePresence>

          {isForgiven && (
            <div className="absolute inset-0 bg-rose-500/10 flex items-center justify-center">
              <span className="text-4xl animate-bounce">💖</span>
            </div>
          )}
        </div>

        {/* Floating mini heart */}
        <div className="absolute -top-2 -right-2 bg-white rounded-full p-1.5 shadow-md border border-rose-100 text-rose-500">
          <Heart className="w-5 h-5 fill-rose-500 animate-pulse" />
        </div>
      </motion.div>

      {/* Main Apology Title */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-serif-title text-4xl sm:text-5xl md:text-6xl font-bold text-slate-800 tracking-tight leading-tight mb-4"
      >
        I am so sorry, <span className="text-rose-600 underline decoration-rose-300 decoration-wavy decoration-2">Bbu Anu</span> 🥺
      </motion.h1>

      {/* Subtitle / Honest Pleading Note */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl mx-auto text-slate-600 text-base sm:text-lg leading-relaxed mb-8"
      >
        I know I made a mistake and hurt your feelings, and seeing you upset breaks my heart into pieces.
        You mean the entire world to me, Anu. Shubh promises to listen better, love harder, and never take your sweet smile for granted.
      </motion.p>

      {/* Interactive "Will you forgive me?" Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white/90 backdrop-blur-sm border border-rose-200/80 rounded-3xl p-6 sm:p-8 max-w-xl mx-auto shadow-xl shadow-rose-100/60 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-200/40 to-transparent rounded-bl-full pointer-events-none" />

        <h2 className="font-serif-title text-2xl sm:text-3xl font-bold text-slate-800 mb-2 flex items-center justify-center gap-2">
          <span>Will you forgive me, bbu?</span>
          <span className="text-rose-500">🥺👉👈</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mb-6">
          {noCount === 0
            ? "Choose wisely, Shubh's entire happiness is in your hands!"
            : `Attempted to say no ${noCount} time${noCount > 1 ? 's' : ''}... but love always wins!`}
        </p>

        {/* Buttons Container */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 min-h-[90px] relative">
          {/* YES Button (Expands as No is pressed) */}
          <motion.button
            id="forgive-yes-button"
            onClick={handleYesClick}
            style={{ transform: `scale(${yesButtonScale})` }}
            whileHover={{ scale: yesButtonScale * 1.05 }}
            whileTap={{ scale: yesButtonScale * 0.95 }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 shadow-lg shadow-rose-300 hover:shadow-rose-400 cursor-pointer flex items-center justify-center gap-2 text-base transition-shadow z-10"
          >
            <Heart className="w-5 h-5 fill-white animate-pulse" />
            <span>Yes, I forgive you Shubh! 🥰</span>
          </motion.button>

          {/* NO Button (Runs away / shows escalating funny excuses) */}
          {!isForgiven && (
            <motion.button
              id="forgive-no-button"
              onClick={handleNoInteraction}
              onMouseEnter={noCount >= 2 ? handleNoInteraction : undefined}
              animate={
                noButtonPosition
                  ? { x: noButtonPosition.x, y: noButtonPosition.y }
                  : { x: 0, y: 0 }
              }
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="w-full sm:w-auto px-5 py-3 rounded-full font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-sm cursor-pointer transition-colors shrink-0"
            >
              <span>{currentNoText}</span>
            </motion.button>
          )}
        </div>

        {/* Anger Meter Slider */}
        <div className="mt-8 pt-6 border-t border-rose-100 text-left">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
            <span className="flex items-center gap-1.5">
              <span>{angerStatus.emoji}</span>
              <span>Anu's Current Mood:</span>
              <strong className="text-rose-600">{angerStatus.text}</strong>
            </span>
            <span className="text-slate-400 font-normal">{angerLevel}% Anger</span>
          </div>

          <input
            id="anger-level-slider"
            type="range"
            min="0"
            max="100"
            value={angerLevel}
            onChange={(e) => {
              const val = Number(e.target.value);
              setAngerLevel(val);
              sounds.playPop();
              if (val <= 10 && !isForgiven) {
                onForgive();
              }
            }}
            className="w-full h-2.5 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-rose-500"
          />

          <div className="flex justify-between text-[11px] text-slate-400 mt-1.5 font-medium">
            <span>🥰 0% (Forgiving & Happy)</span>
            <span>🥺 50% (Softening)</span>
            <span>😡 100% (Super Mad)</span>
          </div>

          <p className="text-xs text-rose-500 font-medium mt-2 italic bg-rose-50/60 px-3 py-1.5 rounded-lg border border-rose-100">
            "{angerStatus.desc}"
          </p>
        </div>
      </motion.div>
    </section>
  );
};
