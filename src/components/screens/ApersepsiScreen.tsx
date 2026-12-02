import React, { useState } from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { CassavaIcon, YeastBallIcon } from '../ClayIcons';
import { MascotSpeechBubble } from '../Mascots';

interface ApersepsiScreenProps {
  onPlayClick: () => void;
  onContinue: () => void;
}

export const ApersepsiScreen: React.FC<ApersepsiScreenProps> = ({
  onPlayClick,
  onContinue,
}) => {
  const [cassavaKg, setCassavaKg] = useState(TAKARA_DATA.apersepsi.defaultCassavaKg);
  const [yeastCount, setYeastCount] = useState(TAKARA_DATA.apersepsi.defaultYeastCount);

  // Ideal ratio is 2 kg cassava : 1 yeast ball (4 kg : 2 yeast)
  const expectedCassava = yeastCount * TAKARA_DATA.apersepsi.idealCassavaPerYeast;
  const diff = cassavaKg - expectedCassava; // positive => ragi kurang; negative => ragi kebanyakan

  let scaleStatus: 'pas' | 'kurang' | 'kebanyakan' = 'pas';
  let statusTitle = 'Takaran Pas! Tape Manis & Empuk';
  let statusHint = `Rasio ${cassavaKg} kg : ${yeastCount} ragi seimbang (setara 2 kg per 1 butir ragi).`;
  let tiltAngle = 0;

  if (diff > 0) {
    scaleStatus = 'kurang';
    statusTitle = 'Ragi Kurang! Tape Jadi Keras';
    statusHint = `Untuk ${cassavaKg} kg singkong, dibutuhkan ${cassavaKg / 2} butir ragi agar pas.`;
    tiltAngle = -10;
  } else if (diff < 0) {
    scaleStatus = 'kebanyakan';
    statusTitle = 'Ragi Kebanyakan! Tape Jadi Pahit';
    statusHint = `Untuk ${cassavaKg} kg singkong, cukup gunakan ${cassavaKg / 2} butir ragi.`;
    tiltAngle = 10;
  }

  const adjustCassava = (delta: number) => {
    onPlayClick();
    setCassavaKg((prev) => Math.min(12, Math.max(2, prev + delta)));
  };

  const adjustYeast = (delta: number) => {
    onPlayClick();
    setYeastCount((prev) => Math.min(6, Math.max(1, prev + delta)));
  };

  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.apersepsi.mascotLine} speaker="tara" compact />

      <div className="clay-card p-6 sm:p-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#8D5B3A] mb-3">
          {TAKARA_DATA.apersepsi.title}
        </h1>

        <p className="text-lg sm:text-xl font-semibold text-[#3E2723] leading-relaxed mb-6">
          {TAKARA_DATA.apersepsi.storyBeforeBold}
          <strong className="font-extrabold text-[#2E7D32] underline decoration-[#FFB300] decoration-4 underline-offset-4">
            {TAKARA_DATA.apersepsi.boldWord}
          </strong>
          {TAKARA_DATA.apersepsi.storyAfterBold}
        </p>

        {/* Interactive Balance Scale Mini-Demo */}
        <div className="clay-card-cream p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left/Top: Balance Scale Visual */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="w-full max-w-md pt-4 pb-2 flex flex-col items-center">
                {/* Tilting Beam */}
                <div
                  className="w-full flex items-end justify-between px-3 sm:px-6 transition-transform duration-300 ease-out"
                  style={{ transform: `rotate(${tiltAngle}deg)` }}
                >
                  {/* Left Pan: Cassava */}
                  <div className="flex flex-col items-center w-2/5">
                    <div className="flex flex-wrap justify-center gap-1 min-h-[56px] items-end mb-1">
                      {Array.from({ length: Math.min(cassavaKg, 6) }).map((_, i) => (
                        <CassavaIcon key={i} className="w-7 h-7 sm:w-8 sm:h-8" />
                      ))}
                      {cassavaKg > 6 && (
                        <span className="font-display font-bold text-sm text-[#8D5B3A]">
                          +{cassavaKg - 6}
                        </span>
                      )}
                    </div>
                    <div className="w-full h-3 rounded-full bg-[#8D5B3A] shadow-md" />
                    <span className="mt-1 font-display font-bold text-base sm:text-lg text-[#5D4037] tabular-nums">
                      {cassavaKg} kg Singkong
                    </span>
                  </div>

                  {/* Right Pan: Yeast */}
                  <div className="flex flex-col items-center w-2/5">
                    <div className="flex flex-wrap justify-center gap-1 min-h-[56px] items-end mb-1">
                      {Array.from({ length: yeastCount }).map((_, i) => (
                        <YeastBallIcon key={i} className="w-7 h-7 sm:w-8 sm:h-8" />
                      ))}
                    </div>
                    <div className="w-full h-3 rounded-full bg-[#FFB300] shadow-md" />
                    <span className="mt-1 font-display font-bold text-base sm:text-lg text-[#5D4037] tabular-nums">
                      {yeastCount} butir Ragi
                    </span>
                  </div>
                </div>

                {/* Fulcrum */}
                <div className="w-4/5 h-3 bg-[#6D4329] rounded-full -mt-1" />
                <div
                  className="w-0 h-0 border-l-[22px] border-l-transparent border-r-[22px] border-r-transparent border-b-[32px] border-b-[#8D5B3A]"
                  aria-hidden="true"
                />
                <div className="w-28 h-4 bg-[#5D4037] rounded-full" />
              </div>

              {/* Dual-Coded Status Feedback */}
              <div
                role="status"
                aria-live="polite"
                className={`mt-4 w-full rounded-2xl p-4 border-2 text-center ${
                  scaleStatus === 'pas'
                    ? 'bg-[#E8F5E9] border-[#4CAF50] text-[#1B5E20]'
                    : 'bg-[#FFF8E1] border-[#FFB300] text-[#5D4037]'
                }`}
              >
                <p className="font-display font-bold text-xl">
                  {scaleStatus === 'pas' ? '✅ ' : '⚠️ '}
                  {statusTitle}
                </p>
                <p className="text-base font-bold mt-1">{statusHint}</p>
              </div>
            </div>

            {/* Right/Bottom: Steppable & Draggable Controls */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Cassava Control */}
              <div className="bg-white/90 rounded-2xl p-4 border-2 border-[#E6D5B8]">
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="apersepsi-cassava" className="font-display font-bold text-lg text-[#5D4037]">
                    Singkong (kg)
                  </label>
                  <span className="font-display font-bold text-xl text-[#8D5B3A] tabular-nums">
                    {cassavaKg} kg
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => adjustCassava(-2)}
                    aria-label="Kurangi singkong 2 kg"
                    className="clay-btn clay-btn-white min-w-[48px] min-h-[48px] font-display font-bold text-2xl"
                  >
                    −
                  </button>
                  <input
                    id="apersepsi-cassava"
                    type="range"
                    min={2}
                    max={12}
                    step={2}
                    value={cassavaKg}
                    onChange={(e) => {
                      onPlayClick();
                      setCassavaKg(Number(e.target.value));
                    }}
                    className="w-full accent-[#8D5B3A] h-3 cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => adjustCassava(2)}
                    aria-label="Tambah singkong 2 kg"
                    className="clay-btn clay-btn-brown min-w-[48px] min-h-[48px] font-display font-bold text-2xl"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Yeast Control */}
              <div className="bg-white/90 rounded-2xl p-4 border-2 border-[#E6D5B8]">
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="apersepsi-yeast" className="font-display font-bold text-lg text-[#5D4037]">
                    Ragi (butir)
                  </label>
                  <span className="font-display font-bold text-xl text-[#D97706] tabular-nums">
                    {yeastCount} butir
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => adjustYeast(-1)}
                    aria-label="Kurangi ragi 1 butir"
                    className="clay-btn clay-btn-white min-w-[48px] min-h-[48px] font-display font-bold text-2xl"
                  >
                    −
                  </button>
                  <input
                    id="apersepsi-yeast"
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={yeastCount}
                    onChange={(e) => {
                      onPlayClick();
                      setYeastCount(Number(e.target.value));
                    }}
                    className="w-full accent-[#FFB300] h-3 cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => adjustYeast(1)}
                    aria-label="Tambah ragi 1 butir"
                    className="clay-btn clay-btn-amber min-w-[48px] min-h-[48px] font-display font-bold text-2xl"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onContinue}
            className="clay-btn clay-btn-green font-display font-bold text-xl sm:text-2xl px-8 py-3.5 min-h-[54px] whitespace-nowrap"
          >
            {TAKARA_DATA.apersepsi.ctaButton}
          </button>
        </div>
      </div>
    </section>
  );
};
