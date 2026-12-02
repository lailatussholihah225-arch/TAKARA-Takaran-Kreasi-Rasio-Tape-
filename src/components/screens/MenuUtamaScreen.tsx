import React from 'react';
import { ScreenId, TAKARA_DATA } from '../../data/takaraData';
import { MascotSpeechBubble } from '../Mascots';

interface MenuUtamaScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export const MenuUtamaScreen: React.FC<MenuUtamaScreenProps> = ({ onNavigate }) => {
  const colorMap = {
    amber: 'clay-btn-amber',
    green: 'clay-btn-green',
    brown: 'clay-btn-brown',
  };

  return (
    <section className="flex flex-col gap-5">
      <MascotSpeechBubble message={TAKARA_DATA.menuUtama.mascotLine} speaker="kasep" compact />

      <div className="clay-card p-6 sm:p-8">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-center text-[#3E2723] mb-6">
          {TAKARA_DATA.menuUtama.title}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {TAKARA_DATA.menuUtama.items.map((item, idx) => {
            const isFullWidth = idx === 2;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`clay-btn ${colorMap[item.color]} ${
                  isFullWidth ? 'sm:col-span-2' : ''
                } px-6 py-5 min-h-[68px] text-left sm:text-center flex items-center justify-center font-display font-bold text-xl sm:text-2xl leading-snug`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
