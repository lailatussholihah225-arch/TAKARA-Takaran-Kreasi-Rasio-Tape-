import React, { useState } from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { CassavaIcon, YeastBallIcon } from '../ClayIcons';
import { MascotSpeechBubble } from '../Mascots';

interface Materi2aScreenProps {
  onPlayClick: () => void;
  onNext: () => void;
}

export const Materi2aScreen: React.FC<Materi2aScreenProps> = ({ onPlayClick, onNext }) => {
  const [yeastCount, setYeastCount] = useState(2);
  const cassavaKg = yeastCount * 2;

  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.materi2a.mascotLine} speaker="tara" compact />

      <div className="clay-card p-6 sm:p-8">
        <p className="text-base font-bold text-[#8D5B3A] mb-2">
          Materi 2a · Kesamaan Rasio & Rasio Satuan
        </p>

        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#2E7D32] mb-2">
          {TAKARA_DATA.materi2a.title}
        </h1>
        <p className="text-lg font-bold text-[#5D4037] mb-6">{TAKARA_DATA.materi2a.subtitle}</p>

        {/* Interactive Slider Control + Visual Steamer */}
        <div className="clay-card-cream p-5 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <label htmlFor="slider-ragi-2a" className="font-display font-bold text-xl text-[#3E2723]">
              Jumlah Ragi di Kukusan: <span className="text-[#D97706] tabular-nums">{yeastCount} butir</span>
            </label>
            <span className="font-display font-bold text-xl text-[#2E7D32] tabular-nums">
              Singkong: {cassavaKg} kg (Rasio {yeastCount} : {cassavaKg})
            </span>
          </div>

          <input
            id="slider-ragi-2a"
            type="range"
            min={1}
            max={4}
            step={1}
            value={yeastCount}
            onChange={(e) => {
              onPlayClick();
              setYeastCount(Number(e.target.value));
            }}
            className="w-full accent-[#FFB300] h-4 cursor-pointer mb-6"
          />

          {/* Interactive Table of 4 Steamers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TAKARA_DATA.materi2a.steamers.map((steamer) => {
              const isActive = steamer.yeast === yeastCount;
              return (
                <button
                  key={steamer.yeast}
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    setYeastCount(steamer.yeast);
                  }}
                  aria-pressed={isActive}
                  className={`rounded-3xl p-4 border-3 text-left transition-all cursor-pointer flex flex-col gap-3 ${
                    isActive
                      ? 'bg-white border-[#4CAF50] shadow-lg scale-[1.02]'
                      : 'bg-[#FFFDF8] border-[#E6D5B8] opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-lg text-[#8D5B3A]">
                      Kukusan {steamer.yeast}
                    </span>
                    <span className="font-display font-bold text-lg text-[#2E7D32] tabular-nums">
                      {steamer.yeast} : {steamer.cassavaKg}
                    </span>
                  </div>

                  {/* Visual Yeast */}
                  <div className="flex flex-wrap gap-1 items-center bg-[#FFF4DC] p-2 rounded-xl min-h-[42px]">
                    {Array.from({ length: steamer.yeast }).map((_, idx) => (
                      <YeastBallIcon key={idx} className="w-6 h-6" />
                    ))}
                    <span className="text-sm font-bold text-[#5D4037] ml-1 tabular-nums">
                      {steamer.yeast} ragi
                    </span>
                  </div>

                  {/* Visual Cassava */}
                  <div className="flex flex-wrap gap-1 items-center bg-[#E8F5E9] p-2 rounded-xl min-h-[54px]">
                    {Array.from({ length: steamer.cassavaKg }).map((_, idx) => (
                      <CassavaIcon key={idx} className="w-6 h-6" />
                    ))}
                    <span className="text-sm font-bold text-[#2E7D32] ml-1 tabular-nums">
                      {steamer.cassavaKg} kg
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Highlight Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#4CAF50] to-[#388E3C] text-white p-5 sm:p-6 shadow-md text-center">
          <p className="font-display font-bold text-xl sm:text-2xl leading-snug">
            {TAKARA_DATA.materi2a.banner}
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onNext}
            className="clay-btn clay-btn-green font-display font-bold text-xl px-7 py-3.5 min-h-[52px]"
          >
            Materi 2b ▶
          </button>
        </div>
      </div>
    </section>
  );
};
