import React from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { MascotSpeechBubble } from '../Mascots';

interface PetunjukScreenProps {
  onBackMenu: () => void;
  onNext: () => void;
}

export const PetunjukScreen: React.FC<PetunjukScreenProps> = ({ onBackMenu, onNext }) => {
  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.petunjuk.mascotLine} speaker="tara" compact />

      <div className="clay-card p-6 sm:p-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#8D5B3A] mb-6">
          {TAKARA_DATA.petunjuk.title}
        </h1>

        <ol className="flex flex-col gap-3.5">
          {TAKARA_DATA.petunjuk.steps.map((step, idx) => (
            <li
              key={idx}
              className="clay-card-cream px-5 py-4 flex items-center gap-4 text-lg sm:text-xl font-bold text-[#3E2723]"
            >
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-2xl bg-[#FFB300] text-[#3E2723] font-display font-bold text-xl flex items-center justify-center shrink-0 shadow-sm"
              >
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackMenu}
            className="clay-btn clay-btn-white font-display font-bold text-lg px-6 py-3 min-h-[48px]"
          >
            ◀ Kembali ke Menu
          </button>
          <button
            type="button"
            onClick={onNext}
            className="clay-btn clay-btn-green font-display font-bold text-lg px-6 py-3 min-h-[48px]"
          >
            Tujuan Pembelajaran ▶
          </button>
        </div>
      </div>
    </section>
  );
};
