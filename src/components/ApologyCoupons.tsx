import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Ticket, Sparkles, Check, Gift } from 'lucide-react';
import { CouponItem } from '../types';
import { sounds } from '../utils/audio';

const INITIAL_COUPONS: CouponItem[] = [
  {
    id: 'c1',
    title: 'Win Any Argument',
    benefit: 'Play this card anytime, and Shubh instantly surrenders and admits you were 100% right.',
    icon: '👑',
    code: 'ANU-QUEEN-01',
    isRedeemed: false,
    color: 'from-amber-400 to-orange-400',
  },
  {
    id: 'c2',
    title: '30-Min Deluxe Head & Back Massage',
    benefit: 'Complete with gentle hair strokes, relaxing head massage, and zero complaints.',
    icon: '💆‍♀️',
    code: 'MASSAGE-HEAVEN',
    isRedeemed: false,
    color: 'from-pink-400 to-rose-400',
  },
  {
    id: 'c3',
    title: 'Late Night Food / Boba Run',
    benefit: 'Shubh will order or fetch whatever cravings you have at any hour.',
    icon: '🧋',
    code: 'MIDNIGHT-TREAT',
    isRedeemed: false,
    color: 'from-purple-400 to-pink-400',
  },
  {
    id: 'c4',
    title: 'Movie Marathon of Your Choice',
    benefit: 'You choose all the movies/shows, and Shubh prepares snacks and hugs.',
    icon: '🍿',
    code: 'CUDDLE-CINEMA',
    isRedeemed: false,
    color: 'from-rose-400 to-red-400',
  },
  {
    id: 'c5',
    title: 'All-Day Chore Exemption',
    benefit: 'Sit back like the queen you are while Shubh handles everything.',
    icon: '🧹',
    code: 'ROYAL-REST',
    isRedeemed: false,
    color: 'from-teal-400 to-emerald-400',
  },
  {
    id: 'c6',
    title: 'Unlimited Kisses & Hugs Pass',
    benefit: 'Non-expiring voucher for infinite affection whenever you demand it.',
    icon: '💋',
    code: 'LOVE-FOREVER',
    isRedeemed: false,
    color: 'from-fuchsia-400 to-pink-400',
  },
];

export const ApologyCoupons: React.FC = () => {
  const [coupons, setCoupons] = useState<CouponItem[]>(INITIAL_COUPONS);

  const handleRedeem = (id: string) => {
    sounds.playTada();
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isRedeemed: true, redeemedAt: now } : c))
    );
  };

  return (
    <section className="py-10 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-2">
          <Gift className="w-3.5 h-3.5" />
          <span>Bbu's Exclusive Perks</span>
        </div>
        <h2 className="font-serif-title text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
          Apology Redemption Coupons
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-lg mx-auto">
          These vouchers are 100% legally binding in Shubh's heart. Redeem them whenever you wish!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((coupon, idx) => (
          <motion.div
            key={coupon.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.07 }}
            className={`relative rounded-3xl border-2 overflow-hidden bg-white shadow-md transition-all ${
              coupon.isRedeemed
                ? 'border-emerald-300 opacity-90'
                : 'border-dashed border-rose-200 hover:border-rose-400 hover:shadow-xl'
            }`}
          >
            {/* Top Color Banner */}
            <div className={`h-3 bg-gradient-to-r ${coupon.color}`} />

            <div className="p-6">
              {/* Ticket Icon & Header */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl">{coupon.icon}</span>
                  <div>
                    <h3 className="font-serif-title font-bold text-slate-800 text-base leading-tight">
                      {coupon.title}
                    </h3>
                    <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                      Code: {coupon.code}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                {coupon.benefit}
              </p>

              {/* Coupon Cutout Circles on edges */}
              <div className="relative border-t border-dashed border-slate-200 pt-4 flex items-center justify-between">
                <div className="text-[11px] text-slate-400 font-medium">
                  Valid for: <strong>Anu only</strong>
                </div>

                {coupon.isRedeemed ? (
                  <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    <Check className="w-3.5 h-3.5" />
                    <span>Redeemed ({coupon.redeemedAt})</span>
                  </div>
                ) : (
                  <button
                    id={`redeem-coupon-btn-${coupon.id}`}
                    onClick={() => handleRedeem(coupon.id)}
                    className="px-4 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold shadow-xs cursor-pointer transition-all transform active:scale-95 flex items-center gap-1"
                  >
                    <Ticket className="w-3.5 h-3.5" />
                    <span>Redeem Now</span>
                  </button>
                )}
              </div>
            </div>

            {/* Redeemed Stamp Overlay */}
            {coupon.isRedeemed && (
              <div className="absolute inset-0 bg-emerald-500/5 pointer-events-none flex items-center justify-center">
                <div className="border-4 border-emerald-600/60 rounded-xl px-4 py-2 rotate-[-12deg] text-emerald-700 font-serif-title font-black text-xl tracking-widest uppercase opacity-80">
                  REDEEMED
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};
