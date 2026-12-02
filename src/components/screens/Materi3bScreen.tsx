import React from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { TapeBundleIcon } from '../ClayIcons';
import { MascotSpeechBubble } from '../Mascots';

interface Materi3bScreenProps {
  onGoGame: () => void;
}

export const Materi3bScreen: React.FC<Materi3bScreenProps> = ({ onGoGame }) => {
  const packages = Array.from({ length: TAKARA_DATA.materi3b.totalPackages }, (_, i) =>
    i < TAKARA_DATA.materi3b.soldPackages ? 'sold' : 'shared'
  ) as Array<'sold' | 'shared'>;

  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.materi3b.mascotLine} speaker="kasep" compact />

      <div className="clay-card p-6 sm:p-8">
        <p className="text-base font-bold text-[#8D5B3A] mb-2">
          Materi 3b · Rasio pada Waktu & Bagian
        </p>

        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#2E7D32] mb-3">
          {TAKARA_DATA.materi3b.title}
        </h1>

        <p className="text-lg sm:text-xl font-bold text-[#3E2723] mb-6">
          {TAKARA_DATA.materi3b.story}
        </p>

        {/* Grid of 24 Tape Packages (15 green + 9 orange) */}
        <div className="clay-card-cream p-5 sm:p-6 mb-6">
          {/* Legend */}
          <div className="flex flex-wrap items-center gap-5 mb-5">
            <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-2xl border-2 border-[#4CAF50]">
              <TapeBundleIcon variant="sold" className="w-8 h-8" />
              <span className="font-bold text-base sm:text-lg text-[#1B5E20]">
                {TAKARA_DATA.materi3b.legendSold}
              </span>
            </div>
            <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-2xl border-2 border-[#FFB300]">
              <TapeBundleIcon variant="shared" className="w-8 h-8" />
              <span className="font-bold text-base sm:text-lg text-[#5D4037]">
                {TAKARA_DATA.materi3b.legendShared}
              </span>
            </div>
          </div>

          <div
            className="grid grid-cols-6 sm:grid-cols-8 gap-2.5 sm:gap-3 justify-items-center bg-white rounded-3xl p-4 sm:p-5 border-2 border-[#E6D5B8]"
            aria-label="24 bungkus tape: 15 terjual hijau dan 9 dibagikan oranye"
          >
            {packages.map((variant, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <TapeBundleIcon variant={variant} className="w-10 h-10 sm:w-11 sm:h-11" />
                <span className="text-xs font-extrabold text-[#5D4037] tabular-nums">
                  {idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Three Results */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
          {TAKARA_DATA.materi3b.results.map((result, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-[#E6D5B8] shadow-sm text-center"
            >
              <p className="font-display font-bold text-lg sm:text-xl text-[#3E2723] tabular-nums">
                {result}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onGoGame}
            className="clay-btn clay-btn-amber font-display font-bold text-xl sm:text-2xl px-8 py-4 min-h-[56px]"
          >
            {TAKARA_DATA.materi3b.ctaButton}
          </button>
        </div>
      </div>
    </section>
  );
};
