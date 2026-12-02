import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { GoldenStarIcon } from './ClayIcons';

interface TopBarProps {
  stars: number;
  totalStars: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onHome: () => void;
  onBack?: () => void;
  onNext?: () => void;
  showHome?: boolean;
  starPop?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  stars,
  totalStars,
  soundEnabled,
  onToggleSound,
  onHome,
  onBack,
  onNext,
  showHome = true,
  starPop = false,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full px-3 sm:px-6 py-2.5 bg-[#FFF4DC]/90 backdrop-blur-md border-b-2 border-[#E6D5B8]">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Home + Back */}
        <div className="flex items-center gap-2 shrink-0">
          {showHome ? (
            <button
              type="button"
              onClick={onHome}
              aria-label="Kembali ke Menu Utama"
              className="clay-btn clay-btn-white min-w-[48px] min-h-[48px] px-3 sm:px-4 py-2 flex items-center gap-1.5 font-display font-bold text-base sm:text-lg whitespace-nowrap shrink-0"
            >
              <span aria-hidden="true">🏠</span>
              <span className="hidden sm:inline">Menu</span>
            </button>
          ) : (
            <span className="font-display font-bold text-xl sm:text-2xl text-[#8D5B3A] tracking-tight whitespace-nowrap shrink-0 px-2">
              TAKARA
            </span>
          )}

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Halaman Sebelumnya"
              className="clay-btn clay-btn-white min-w-[48px] min-h-[48px] px-3 py-2 flex items-center gap-1 font-display font-bold text-base whitespace-nowrap shrink-0"
            >
              <span aria-hidden="true">◀</span>
              <span className="hidden md:inline">Kembali</span>
            </button>
          )}
        </div>

        {/* Center/Right: Next (when relevant) + Star Counter + Sound Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Halaman Berikutnya"
              className="clay-btn clay-btn-green min-w-[48px] min-h-[48px] px-3 sm:px-4 py-2 flex items-center gap-1 font-display font-bold text-base whitespace-nowrap shrink-0"
            >
              <span className="hidden md:inline">Lanjut</span>
              <span aria-hidden="true">▶</span>
            </button>
          )}

          <div
            aria-label={`Skor bintang: ${stars} dari ${totalStars}`}
            className={`clay-card-cream px-3 sm:px-4 min-h-[48px] flex items-center gap-1.5 font-display font-bold text-lg text-[#5D4037] tabular-nums whitespace-nowrap shrink-0 ${
              starPop ? 'animate-pop-star' : ''
            }`}
          >
            <GoldenStarIcon className="w-6 h-6" filled={stars > 0} />
            <span>
              {stars}/{totalStars}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Matikan suara efek' : 'Nyalakan suara efek'}
            aria-pressed={soundEnabled}
            className={`clay-btn min-w-[48px] min-h-[48px] p-2.5 flex items-center justify-center shrink-0 ${
              soundEnabled ? 'clay-btn-amber' : 'clay-btn-white'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-6 h-6 text-[#3E2723]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-6 h-6 text-[#6D4C41]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
