import React, { useState } from 'react';
import { FloatingHearts } from './components/FloatingHearts';
import { Header } from './components/Header';
import { ApologyHero } from './components/ApologyHero';
import { LoveLetter } from './components/LoveLetter';
import { PromiseCards } from './components/PromiseCards';
import { ApologyCoupons } from './components/ApologyCoupons';
import { CheerUpJar } from './components/CheerUpJar';
import { ForgivenessModal } from './components/ForgivenessModal';
import { Footer } from './components/Footer';

export default function App() {
  const [isForgiven, setIsForgiven] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleForgive = () => {
    setIsForgiven(true);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50/70 via-pink-50/40 to-rose-100/50 text-slate-800 flex flex-col relative overflow-x-hidden selection:bg-rose-200 selection:text-rose-900">
      {/* Interactive Floating Hearts background */}
      <FloatingHearts />

      {/* Top Navigation & Sound Controller */}
      <Header onForgiveClick={handleForgive} />

      {/* Main Apology Content Flow */}
      <main className="flex-1 relative z-10 space-y-4 sm:space-y-8">
        {/* Hero with interactive "Will you forgive me?" & Anger Meter */}
        <ApologyHero onForgive={handleForgive} isForgiven={isForgiven} />

        {/* Heartfelt Handwritten Open Letter */}
        <LoveLetter />

        {/* Shubh's Golden Apology Promises */}
        <PromiseCards />

        {/* Redeemable Perks & Vouchers for Bbu */}
        <ApologyCoupons />

        {/* Cheer Up Station & Virtual Hugs */}
        <CheerUpJar />
      </main>

      {/* Official Forgiveness Celebration Modal */}
      <ForgivenessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Dedicated Footer with Shubh for Anu statement */}
      <Footer />
    </div>
  );
}
