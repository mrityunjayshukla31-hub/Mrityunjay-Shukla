import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MailOpen, Heart, Sparkles, Send, Check } from 'lucide-react';
import { sounds } from '../utils/audio';

export const LoveLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [hasSentReply, setHasSentReply] = useState(false);

  const toggleLetter = () => {
    sounds.playSparkle();
    setIsOpen(!isOpen);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    sounds.playTada();
    setHasSentReply(true);
  };

  return (
    <section className="py-8 px-4 sm:px-6 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>From Shubh's Heart</span>
        </div>
        <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
          An Open Letter to My Dearest Anu
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-lg mx-auto">
          Tap the sealed envelope below to unfold Shubh's deepest apology and sincere feelings.
        </p>
      </div>

      {/* Envelope / Letter Interactive Container */}
      <div className="relative max-w-2xl mx-auto">
        {!isOpen ? (
          /* Sealed Envelope View */
          <motion.div
            id="sealed-envelope-card"
            onClick={toggleLetter}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="cursor-pointer bg-gradient-to-br from-amber-50 via-rose-50 to-pink-50 border-2 border-dashed border-rose-300 rounded-3xl p-8 sm:p-12 text-center shadow-lg shadow-rose-100 relative overflow-hidden group transition-all"
          >
            {/* Top Seal Stamp */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-gradient-to-tr from-rose-600 to-red-500 text-white flex items-center justify-center shadow-md shadow-rose-300 ring-4 ring-rose-100 group-hover:scale-110 transition-transform mb-6">
              <span className="font-handwriting text-2xl sm:text-3xl font-bold tracking-tight">
                S ❤️ A
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 text-rose-700 font-serif-title text-xl sm:text-2xl font-bold mb-2">
              <Mail className="w-6 h-6 text-rose-500" />
              <span>For: My Precious Bbu Anu 🥺</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-6">
              "To the girl who holds my heart, I am writing this because my world feels incomplete when you are sad..."
            </p>

            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-rose-200 group-hover:bg-rose-600 transition-colors">
              <MailOpen className="w-4 h-4" />
              <span>Click to Break Wax Seal & Read</span>
            </span>
          </motion.div>
        ) : (
          /* Unfolded Letter View */
          <motion.div
            id="opened-letter-content"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', damping: 20 }}
            className="bg-[#fffdfa] border border-amber-200/80 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-rose-100/70 relative"
          >
            {/* Decorative Stamp / Watermark */}
            <div className="absolute top-6 right-6 border-2 border-rose-300/40 rounded-lg p-2 text-rose-300 font-serif text-[10px] uppercase tracking-widest rotate-6 pointer-events-none">
              Special Delivery<br />To Anu 💌
            </div>

            {/* Letter Header */}
            <div className="border-b border-amber-100 pb-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="font-handwriting text-3xl sm:text-4xl text-rose-600 font-bold">
                  My Sweetest Anu (Bbu),
                </span>
                <button
                  onClick={toggleLetter}
                  className="text-xs text-slate-400 hover:text-slate-600 underline cursor-pointer"
                >
                  Fold back
                </button>
              </div>
              <p className="text-xs text-slate-400 font-serif italic mt-1">
                Written with genuine remorse & infinite love
              </p>
            </div>

            {/* Handwritten Body */}
            <div className="font-handwriting text-2xl sm:text-3xl text-slate-700 leading-relaxed space-y-4">
              <p>
                I am sitting here thinking about everything, and my heart feels so heavy knowing that I caused you pain or made you feel anything less than cherished.
              </p>

              <p>
                You are not just my girlfriend; you are my peace, my favorite laugh, my safe haven, and the brightest part of every single day. Seeing you hurt—especially because of me—is the worst feeling in the world.
              </p>

              <p>
                I am truly sorry for my impatience, my thoughtlessness, or any moment where I didn't listen as closely as you deserved. I never want to be the reason for your tears; I only ever want to be the reason you feel safe, loved, and protected.
              </p>

              <p>
                Please take your time, but please know that Shubh is here, holding your hand in his heart, ready to make things right in every way possible.
              </p>

              <div className="pt-4 text-right">
                <p className="text-rose-600 font-bold">Forever & always yours,</p>
                <p className="text-3xl sm:text-4xl text-slate-800 font-bold">Shubh ❤️</p>
              </div>
            </div>

            {/* Anu's Reply Box */}
            <div className="mt-8 pt-6 border-t border-amber-100 bg-rose-50/40 -mx-6 sm:-mx-10 -mb-6 sm:-mb-10 p-6 sm:p-8 rounded-b-3xl">
              <h4 className="font-serif-title font-bold text-slate-800 text-sm sm:text-base mb-2 flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span>Send a little message back to Shubh:</span>
              </h4>

              {!hasSentReply ? (
                <form onSubmit={handleSendReply} className="space-y-3">
                  <textarea
                    id="anu-reply-textarea"
                    rows={2}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Tell Shubh how you feel, what you want him to do, or send a cute demand... ✍️"
                    className="w-full text-sm p-3 rounded-2xl bg-white border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 text-slate-700 placeholder:text-slate-400"
                  />
                  <div className="flex justify-end">
                    <button
                      id="send-reply-btn"
                      type="submit"
                      disabled={!replyText.trim()}
                      className="px-4 py-2 rounded-full bg-rose-500 hover:bg-rose-600 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm cursor-pointer transition-all"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send note to Shubh 💌</span>
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-emerald-200 rounded-2xl p-4 text-center text-emerald-800 shadow-xs"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-2">
                    <Check className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-semibold">Message delivered straight to Shubh's heart! 💖</p>
                  <p className="text-xs text-slate-500 mt-1 italic">"{replyText}"</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
