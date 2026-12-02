import React from 'react';
import { ScreenId, TAKARA_DATA } from '../../data/takaraData';
import { MascotSpeechBubble } from '../Mascots';

interface MenuMateriScreenProps {
  onSelectMateri: (screen: ScreenId) => void;
}

export const MenuMateriScreen: React.FC<MenuMateriScreenProps> = ({ onSelectMateri }) => {
  const cardBtnClasses = ['clay-btn-green', 'clay-btn-amber', 'clay-btn-brown'];

  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.menuMateri.mascotLine} speaker="kasep" compact />

      <div className="clay-card p-6 sm:p-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-center text-[#3E2723] mb-6">
          {TAKARA_DATA.menuMateri.title}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TAKARA_DATA.menuMateri.cards.map((card, idx) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectMateri(card.id)}
              className={`clay-btn ${cardBtnClasses[idx % cardBtnClasses.length]} p-6 min-h-[190px] flex flex-col items-center justify-center text-center gap-3`}
            >
              <span className="text-4xl" aria-hidden="true">
                {card.icon}
              </span>
              <span className="font-display font-bold text-xl sm:text-2xl leading-snug">
                {card.title}
              </span>
              <span className="text-base font-bold opacity-90 leading-snug">
                {card.subtitle}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
