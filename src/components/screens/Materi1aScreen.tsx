import React, { useState } from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { BananaLeafIcon, CassavaIcon } from '../ClayIcons';
import { MascotSpeechBubble } from '../Mascots';

interface Materi1aScreenProps {
  onPlayClick: () => void;
  onNext: () => void;
}

export const Materi1aScreen: React.FC<Materi1aScreenProps> = ({ onPlayClick, onNext }) => {
  const [simplified, setSimplified] = useState(false);

  const toggleSimplify = () => {
    onPlayClick();
    setSimplified((prev) => !prev);
  };

  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.materi1a.mascotLine} speaker="tara" compact />

      <div className="clay-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-base font-bold text-[#8D5B3A]">Materi 1a · Konsep Rasio</p>
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#2E7D32] mb-3">
          {TAKARA_DATA.materi1a.title}
        </h1>

        <p className="text-lg sm:text-xl font-bold text-[#3E2723] mb-6">
          {TAKARA_DATA.materi1a.story}
        </p>

        {/* Visual Stage: Before vs After Simplification */}
        <div className="clay-card-cream p-5 sm:p-6 mb-6 transition-all duration-300">
          {!simplified ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 6 Cassava */}
              <div className="bg-white rounded-3xl p-5 border-2 border-[#E6D5B8] flex flex-col items-center">
                <p className="font-display font-bold text-xl text-[#8D5B3A] mb-3">
                  Singkong (6 buah)
                </p>
                <div className="grid grid-cols-3 gap-3 justify-items-center">
                  {Array.from({ length: TAKARA_DATA.materi1a.cassavaCount }).map((_, idx) => (
                    <div
                      key={idx}
                      className="w-14 h-14 rounded-2xl bg-[#FFF4DC] flex items-center justify-center shadow-sm transition-transform duration-300"
                    >
                      <CassavaIcon className="w-11 h-11" />
                    </div>
                  ))}
                </div>
              </div>

              {/* 4 Banana Leaves */}
              <div className="bg-white rounded-3xl p-5 border-2 border-[#E6D5B8] flex flex-col items-center">
                <p className="font-display font-bold text-xl text-[#2E7D32] mb-3">
                  Daun Pisang (4 bungkus)
                </p>
                <div className="grid grid-cols-2 gap-3 justify-items-center">
                  {Array.from({ length: TAKARA_DATA.materi1a.leafCount }).map((_, idx) => (
                    <div
                      key={idx}
                      className="w-14 h-14 rounded-2xl bg-[#E8F5E9] flex items-center justify-center shadow-sm transition-transform duration-300"
                    >
                      <BananaLeafIcon className="w-11 h-11" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[1, 2].map((groupNum) => (
                <div
                  key={groupNum}
                  className="bg-white rounded-3xl p-5 border-3 border-[#4CAF50] shadow-md flex flex-col items-center gap-3 animate-pop-star"
                >
                  <p className="font-display font-bold text-lg text-[#2E7D32]">
                    Kelompok {groupNum}: 3 Singkong : 2 Daun Pisang
                  </p>
                  <div className="flex items-center gap-4 flex-wrap justify-center">
                    <div className="flex gap-1.5 bg-[#FFF4DC] p-2.5 rounded-2xl">
                      {[1, 2, 3].map((c) => (
                        <CassavaIcon key={c} className="w-10 h-10" />
                      ))}
                    </div>
                    <span className="font-display font-bold text-2xl text-[#8D5B3A]">:</span>
                    <div className="flex gap-1.5 bg-[#E8F5E9] p-2.5 rounded-2xl">
                      {[1, 2].map((l) => (
                        <BananaLeafIcon key={l} className="w-10 h-10" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Formula Banner */}
          <div className="mt-6 text-center bg-white rounded-2xl px-5 py-4 border-2 border-[#FFB300]">
            <p className="font-display font-bold text-xl sm:text-2xl text-[#3E2723]">
              {TAKARA_DATA.materi1a.formulaInitial}
            </p>
            {simplified && (
              <div className="mt-3 pt-3 border-t-2 border-[#FFF4DC]">
                <p className="font-display font-bold text-2xl sm:text-3xl text-[#2E7D32]">
                  ✨ {TAKARA_DATA.materi1a.formulaSimplified}
                </p>
                <p className="text-base sm:text-lg font-bold text-[#5D4037] mt-1">
                  {TAKARA_DATA.materi1a.explanation}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={toggleSimplify}
            className={`clay-btn ${
              simplified ? 'clay-btn-white' : 'clay-btn-amber'
            } font-display font-bold text-xl px-7 py-3.5 min-h-[52px]`}
          >
            {simplified ? TAKARA_DATA.materi1a.resetButton : TAKARA_DATA.materi1a.simplifyButton}
          </button>

          <button
            type="button"
            onClick={onNext}
            className="clay-btn clay-btn-green font-display font-bold text-xl px-7 py-3.5 min-h-[52px]"
          >
            Materi 1b ▶
          </button>
        </div>
      </div>
    </section>
  );
};
