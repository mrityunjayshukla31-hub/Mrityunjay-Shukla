import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-rose-200/60 bg-white/60 backdrop-blur-sm py-10 px-4 text-center relative z-10">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Animated Heart Center */}
        <div className="w-10 h-10 mx-auto rounded-full bg-rose-100 flex items-center justify-center text-rose-500 shadow-xs">
          <Heart className="w-5 h-5 fill-rose-500 animate-pulse" />
        </div>

        {/* Primary Requested Credit */}
        <div className="space-y-1">
          <p className="text-base sm:text-lg font-serif-title font-bold text-slate-800 tracking-wide">
            Created with infinite love by <span className="text-rose-600">Shubh</span> for his dearest bbu <span className="text-rose-600">Anu</span> 🥺❤️
          </p>
          <p className="text-xs sm:text-sm text-slate-500">
            "You are my today, my tomorrow, and my entire forever."
          </p>
        </div>

        {/* Little note */}
        <div className="pt-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-rose-500/90 font-medium px-3 py-1 rounded-full bg-rose-50 border border-rose-100">
            <Sparkles className="w-3 h-3 text-rose-400" />
            <span>Dedicated exclusively to Bbu Anu • All mistakes acknowledged with love</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
