import React from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { GoldenStarIcon, TrophyIcon } from '../ClayIcons';
import { ConfettiBurst } from '../ConfettiBurst';
import { MascotSpeechBubble } from '../Mascots';

interface HasilAkhirScreenProps {
  stars: number;
  totalStars: number;
  onPlayAgain: () => void;
  onMenu: () => void;
  onReviewMateri: () => void;
}

export const HasilAkhirScreen: React.FC<HasilAkhirScreenProps> = ({
  stars,
  totalStars,
  onPlayAgain,
  onMenu,
  onReviewMateri,
}) => {
  const isLowScore = stars <= 2;
  const mascotMsg =
    stars >= 5
      ? TAKARA_DATA.hasilAkhir.mascotLineHigh
      : stars >= 3
      ? TAKARA_DATA.hasilAkhir.mascotLineMid
      : TAKARA_DATA.hasilAkhir.mascotLineLow;

  return (
    <section className="flex flex-col gap-5 items-center">
      <ConfettiBurst active={stars >= 3} />

      <div className="w-full max-w-2xl">
        <MascotSpeechBubble message={mascotMsg} speaker="tara" compact />
      </div>

      <div className="clay-card w-full max-w-2xl p-6 sm:p-10 text-center">
        <div className="flex justify-center mb-3">
          <TrophyIcon className="w-24 h-24 sm:w-28 sm:h-28 animate-float-slow" />
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#2E7D32] mb-2">
          {TAKARA_DATA.hasilAkhir.title}
        </h1>

        <p className="text-xl sm:text-2xl font-bold text-[#8D5B3A] mb-6">
          {TAKARA_DATA.hasilAkhir.subtitle}
        </p>

        {/* Star Score Showcase */}
        <div className="clay-card-cream p-5 sm:p-6 mb-6">
          <div className="flex justify-center gap-2 mb-3 flex-wrap">
            {Array.from({ length: totalStars }).map((_, idx) => (
              <GoldenStarIcon
                key={idx}
                className="w-10 h-10 sm:w-12 sm:h-12"
                filled={idx < stars}
              />
            ))}
          </div>
          <p className="font-display font-bold text-3xl text-[#3E2723] tabular-nums">
            Skor Kamu: {stars} / {totalStars} ⭐
          </p>
        </div>

        {/* Tier Rules */}
        <div className="flex flex-col gap-2.5 mb-7 text-left max-w-md mx-auto">
          {TAKARA_DATA.hasilAkhir.rules.map((rule, idx) => {
            const isCurrentTier = stars >= rule.min && stars <= rule.max;
            return (
              <div
                key={idx}
                className={`rounded-2xl px-4 py-3 border-2 font-bold text-lg flex items-center justify-between ${
                  isCurrentTier
                    ? 'bg-[#E8F5E9] border-[#4CAF50] text-[#1B5E20]'
                    : 'bg-white border-[#E6D5B8] text-[#5D4037]'
                }`}
              >
                <span>{rule.label}</span>
                {isCurrentTier && <span aria-label="Pencapaianmu">✅</span>}
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onPlayAgain}
            className="clay-btn clay-btn-amber font-display font-bold text-xl px-7 py-3.5 min-h-[52px]"
          >
            {TAKARA_DATA.hasilAkhir.playAgainButton}
          </button>

          <button
            type="button"
            onClick={onMenu}
            className="clay-btn clay-btn-white font-display font-bold text-xl px-7 py-3.5 min-h-[52px]"
          >
            {TAKARA_DATA.hasilAkhir.menuButton}
          </button>

          {isLowScore && (
            <button
              type="button"
              onClick={onReviewMateri}
              className="clay-btn clay-btn-green font-display font-bold text-xl px-7 py-3.5 min-h-[52px]"
            >
              {TAKARA_DATA.hasilAkhir.reviewMateriButton}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
