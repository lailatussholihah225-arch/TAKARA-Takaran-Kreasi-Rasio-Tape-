import React from 'react';
import { TAKARA_DATA } from '../../data/takaraData';
import { GoldenStarIcon } from '../ClayIcons';
import { SiKasepMascot, TaraMascot } from '../Mascots';

interface GameIntroScreenProps {
  onStartGame: () => void;
}

export const GameIntroScreen: React.FC<GameIntroScreenProps> = ({ onStartGame }) => {
  return (
    <section className="flex flex-col items-center text-center">
      <div className="clay-card w-full max-w-2xl p-6 sm:p-10">
        <div className="flex justify-center gap-3 mb-4">
          {[1, 2, 3].map((i) => (
            <GoldenStarIcon key={i} className="w-11 h-11 animate-float-slow" filled />
          ))}
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#8D5B3A] mb-3">
          {TAKARA_DATA.gameIntro.title}
        </h1>

        <p className="text-xl sm:text-2xl font-bold text-[#3E2723] mb-6">
          {TAKARA_DATA.gameIntro.description}
        </p>

        <div className="flex items-end justify-center gap-5 my-4">
          <TaraMascot className="w-24 h-28" waving />
          <SiKasepMascot className="w-20 h-24" waving />
        </div>

        <div className="clay-card-cream px-5 py-3 max-w-md mx-auto mb-7">
          <p className="text-lg font-bold text-[#4A2E1B]">{TAKARA_DATA.gameIntro.mascotLine}</p>
        </div>

        <button
          type="button"
          onClick={onStartGame}
          className="clay-btn clay-btn-amber font-display font-bold text-2xl sm:text-3xl px-12 py-4 min-h-[58px]"
        >
          {TAKARA_DATA.gameIntro.startButton}
        </button>
      </div>
    </section>
  );
};
