import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles, Heart } from 'lucide-react';
import { sounds } from '../utils/audio';

interface HeaderProps {
  onForgiveClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onForgiveClick }) => {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  const handleToggleMusic = () => {
    const nextState = sounds.toggleMusicBox((playing) => setIsPlayingMusic(playing));
    setIsPlayingMusic(nextState);
  };

  return (
    <header className="relative z-10 w-full border-b border-rose-100 bg-white/70 backdrop-blur-md sticky top-0 px-4 sm:px-8 py-3 transition-all">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Romantic Couple Monogram */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-400 to-pink-300 flex items-center justify-center text-white shadow-md shadow-rose-200 ring-2 ring-white">
            <Heart className="w-5 h-5 fill-white animate-pulse-soft" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif-title font-bold text-slate-800 text-base sm:text-lg tracking-wide">
                Shubh
              </span>
              <span className="text-rose-500 text-xs font-semibold px-1.5 py-0.5 rounded-full bg-rose-100/80">
                ❤️
              </span>
              <span className="font-serif-title font-bold text-rose-600 text-base sm:text-lg tracking-wide">
                Anu
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium leading-none">
              A Special Apology for my Bbu 🥺
            </p>
          </div>
        </div>

        {/* Center: Dedication Notice on larger screens */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200/60 text-xs text-rose-700 font-medium shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-rose-500" />
          <span>Created with love by <strong>Shubh</strong> for his <strong>bbu Anu</strong> 🥺</span>
        </div>

        {/* Right: Sound Control & Quick Forgive */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            id="music-toggle-btn"
            onClick={handleToggleMusic}
            aria-label="Toggle sweet background music"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border cursor-pointer ${
              isPlayingMusic
                ? 'bg-rose-500 text-white border-rose-500 shadow-sm shadow-rose-200'
                : 'bg-white text-slate-600 border-slate-200 hover:border-rose-300 hover:text-rose-600'
            }`}
          >
            {isPlayingMusic ? (
              <>
                <Volume2 className="w-3.5 h-3.5 animate-bounce" />
                <span className="hidden sm:inline">Music: On 🎵</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Play Melody 🎶</span>
              </>
            )}
          </button>

          <button
            id="quick-forgive-header-btn"
            onClick={onForgiveClick}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-rose-200 hover:shadow-lg hover:from-rose-600 hover:to-pink-600 transition-all cursor-pointer transform active:scale-95"
          >
            <span>Forgive Shubh 🥺</span>
          </button>
        </div>
      </div>
    </header>
  );
};
