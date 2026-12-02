import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { TAKARA_DATA } from '../../data/takaraData';
import { MascotSpeechBubble } from '../Mascots';

interface Materi3aScreenProps {
  onPlayClick: () => void;
  onNext: () => void;
}

export const Materi3aScreen: React.FC<Materi3aScreenProps> = ({ onPlayClick, onNext }) => {
  const [revealedCount, setRevealedCount] = useState(1);
  const totalSteps = TAKARA_DATA.materi3a.steps.length;

  const handleStep = () => {
    onPlayClick();
    if (revealedCount < totalSteps) {
      setRevealedCount((prev) => prev + 1);
    } else {
      setRevealedCount(1);
    }
  };

  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.materi3a.mascotLine} speaker="tara" compact />

      <div className="clay-card p-6 sm:p-8">
        <p className="text-base font-bold text-[#8D5B3A] mb-2">
          Materi 3a · Rasio pada Waktu & Bagian
        </p>

        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#2E7D32] mb-3">
          {TAKARA_DATA.materi3a.title}
        </h1>

        <p className="text-lg sm:text-xl font-bold text-[#3E2723] mb-6">
          {TAKARA_DATA.materi3a.question}
        </p>

        {/* Warning Banner with Icon + Text (no hue-only) */}
        <div className="rounded-3xl bg-[#FFF8E1] border-3 border-[#FFB300] p-4 sm:p-5 mb-6 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#FFB300] text-[#3E2723] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="font-display font-bold text-xl text-[#5D4037]">
            {TAKARA_DATA.materi3a.warningBanner}
          </p>
        </div>

        {/* Three Animated Steps Revealed One by One */}
        <div className="flex flex-col gap-3.5 mb-6">
          {TAKARA_DATA.materi3a.steps.slice(0, revealedCount).map((step, idx) => (
            <div
              key={idx}
              className="clay-card-cream px-5 py-4 border-2 border-[#4CAF50]/40 animate-pop-star"
            >
              <p className="font-display font-bold text-xl sm:text-2xl text-[#3E2723] tabular-nums">
                {step}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleStep}
            className={`clay-btn ${
              revealedCount < totalSteps ? 'clay-btn-amber' : 'clay-btn-white'
            } font-display font-bold text-xl px-7 py-3.5 min-h-[52px]`}
          >
            {revealedCount < totalSteps
              ? TAKARA_DATA.materi3a.nextStepButton
              : TAKARA_DATA.materi3a.resetStepsButton}
          </button>

          <button
            type="button"
            onClick={onNext}
            className="clay-btn clay-btn-green font-display font-bold text-xl px-7 py-3.5 min-h-[52px]"
          >
            Materi 3b ▶
          </button>
        </div>
      </div>
    </section>
  );
};
