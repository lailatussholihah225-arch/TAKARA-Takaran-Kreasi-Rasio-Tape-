import React from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { GoldenStarIcon } from '../ClayIcons';
import { MascotSpeechBubble } from '../Mascots';

interface TujuanScreenProps {
  onBackMenu: () => void;
  onNext: () => void;
}

export const TujuanScreen: React.FC<TujuanScreenProps> = ({ onBackMenu, onNext }) => {
  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.tujuan.mascotLine} speaker="kasep" compact />

      <div className="clay-card p-6 sm:p-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#2E7D32] mb-6">
          {TAKARA_DATA.tujuan.title}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TAKARA_DATA.tujuan.objectives.map((objective, idx) => (
            <article
              key={idx}
              className="clay-card-cream p-5 sm:p-6 flex flex-col items-center text-center gap-4"
            >
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-md">
                <GoldenStarIcon className="w-14 h-14" filled />
              </div>
              <p className="text-lg font-bold text-[#3E2723] leading-relaxed">{objective}</p>
            </article>
          ))}
        </div>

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
            className="clay-btn clay-btn-amber font-display font-bold text-lg px-6 py-3 min-h-[48px]"
          >
            Proses Pembuatan Tape ▶
          </button>
        </div>
      </div>
    </section>
  );
};
