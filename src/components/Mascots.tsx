import React from 'react';

interface MascotProps {
  className?: string;
  waving?: boolean;
}

export const TaraMascot: React.FC<MascotProps> = ({ className = 'w-24 h-28', waving = false }) => {
  return (
    <svg
      viewBox="0 0 120 140"
      className={`${className} animate-float-slow drop-shadow-md`}
      aria-label="Maskot Tara memakai caping bambu"
      role="img"
    >
      <defs>
        <linearGradient id="capingGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="55%" stopColor="#FFB300" />
          <stop offset="100%" stopColor="#C67C00" />
        </linearGradient>
        <radialGradient id="taraFace" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFE2C6" />
          <stop offset="100%" stopColor="#F1B88E" />
        </radialGradient>
        <linearGradient id="taraShirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#66BB6A" />
          <stop offset="100%" stopColor="#388E3C" />
        </linearGradient>
      </defs>

      {/* Body / Green Tunic */}
      <path d="M32 95 C32 80, 88 80, 88 95 L93 128 C93 134, 27 134, 27 128 Z" fill="url(#taraShirt)" />
      {/* Clay highlight on shirt */}
      <ellipse cx="48" cy="100" rx="12" ry="5" fill="#A5D6A7" opacity="0.5" />

      {/* Left Arm */}
      <path d="M33 93 Q16 105, 22 117" stroke="#F1B88E" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="22" cy="117" r="6" fill="#FFE2C6" />

      {/* Right Arm (waves if waving=true) */}
      <g className={waving ? 'animate-wave-hand' : ''}>
        <path
          d={waving ? 'M87 93 Q106 75, 102 58' : 'M87 93 Q104 105, 98 117'}
          stroke="#F1B88E"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={waving ? 102 : 98} cy={waving ? 58 : 117} r="6" fill="#FFE2C6" />
      </g>

      {/* Head */}
      <circle cx="60" cy="64" r="27" fill="url(#taraFace)" />
      {/* Rosy Cheeks */}
      <ellipse cx="43" cy="70" rx="5.5" ry="3.5" fill="#FF8A80" opacity="0.55" />
      <ellipse cx="77" cy="70" rx="5.5" ry="3.5" fill="#FF8A80" opacity="0.55" />

      {/* Big Friendly Eyes */}
      <ellipse cx="49" cy="61" rx="4.2" ry="5" fill="#3E2723" />
      <ellipse cx="71" cy="61" rx="4.2" ry="5" fill="#3E2723" />
      <circle cx="47.5" cy="59" r="1.7" fill="#FFFFFF" />
      <circle cx="69.5" cy="59" r="1.7" fill="#FFFFFF" />

      {/* Happy Smile */}
      <path d="M51 73 Q60 81, 69 73" stroke="#5D4037" strokeWidth="3.2" strokeLinecap="round" fill="none" />

      {/* Bamboo Conical Hat (Caping) */}
      <path d="M12 52 Q60 40, 108 52 L60 12 Z" fill="url(#capingGrad)" stroke="#8D5B3A" strokeWidth="2" />
      {/* Caping woven texture stripes */}
      <path d="M28 45 L60 18 L92 45" fill="none" stroke="#FFF4DC" strokeWidth="2" opacity="0.45" />
      <path d="M22 50 Q60 42, 98 50" fill="none" stroke="#8D5B3A" strokeWidth="2" opacity="0.5" />
      {/* Top knob */}
      <circle cx="60" cy="12" r="4" fill="#8D5B3A" />
    </svg>
  );
};

export const SiKasepMascot: React.FC<MascotProps> = ({ className = 'w-20 h-24', waving = false }) => {
  return (
    <svg
      viewBox="0 0 110 130"
      className={`${className} animate-float-slow drop-shadow-md`}
      style={{ animationDelay: '0.6s' }}
      aria-label="Maskot Si Kasep si singkong lucu"
      role="img"
    >
      <defs>
        <radialGradient id="kasepBody" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#C4906B" />
          <stop offset="65%" stopColor="#8D5B3A" />
          <stop offset="100%" stopColor="#5D3A22" />
        </radialGradient>
        <linearGradient id="kasepLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#81C784" />
          <stop offset="100%" stopColor="#2E7D32" />
        </linearGradient>
      </defs>

      {/* Cute Cassava Leaf Sprout on Top */}
      <path d="M55 24 C45 6, 26 10, 34 26 C40 31, 50 28, 55 24 Z" fill="url(#kasepLeaf)" />
      <path d="M55 24 C66 5, 85 11, 76 26 C70 31, 60 28, 55 24 Z" fill="url(#kasepLeaf)" />

      {/* Little Arms */}
      <path d="M27 72 Q12 68, 15 56" stroke="#8D5B3A" strokeWidth="8" strokeLinecap="round" fill="none" />
      <g className={waving ? 'animate-wave-hand' : ''}>
        <path
          d={waving ? 'M83 72 Q99 56, 95 44' : 'M83 72 Q98 68, 95 56'}
          stroke="#8D5B3A"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Plump 3D-Clay Cassava Root Body */}
      <path
        d="M55 22 C76 22, 87 42, 85 72 C83 102, 72 118, 55 118 C38 118, 27 102, 25 72 C23 42, 34 22, 55 22 Z"
        fill="url(#kasepBody)"
      />
      {/* Glossy Highlight */}
      <ellipse cx="42" cy="42" rx="7" ry="15" transform="rotate(-14 42 42)" fill="#FFFFFF" opacity="0.24" />
      {/* Subtle cassava skin lines */}
      <path d="M35 88 Q44 90, 50 88" stroke="#5D3A22" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
      <path d="M62 96 Q70 98, 76 95" stroke="#5D3A22" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />

      {/* Cream Inner Belly Patch */}
      <ellipse cx="55" cy="76" rx="20" ry="22" fill="#FFF4DC" opacity="0.92" />

      {/* Big Expressive Eyes */}
      <circle cx="44" cy="56" r="7.5" fill="#FFFFFF" />
      <circle cx="66" cy="56" r="7.5" fill="#FFFFFF" />
      <circle cx="45" cy="56" r="4.5" fill="#3E2723" />
      <circle cx="67" cy="56" r="4.5" fill="#3E2723" />
      <circle cx="43.5" cy="54" r="1.8" fill="#FFFFFF" />
      <circle cx="65.5" cy="54" r="1.8" fill="#FFFFFF" />

      {/* Rosy Cheeks */}
      <ellipse cx="35" cy="65" rx="4.5" ry="2.8" fill="#FF8A65" opacity="0.6" />
      <ellipse cx="75" cy="65" rx="4.5" ry="2.8" fill="#FF8A65" opacity="0.6" />

      {/* Cheerful Smile */}
      <path d="M47 68 Q55 76, 63 68" stroke="#3E2723" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
};

interface SpeechBubbleProps {
  message: string;
  speaker?: 'tara' | 'kasep';
  compact?: boolean;
}

export const MascotSpeechBubble: React.FC<SpeechBubbleProps> = ({
  message,
  speaker = 'tara',
  compact = false,
}) => {
  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${compact ? 'py-1' : 'py-2'}`}>
      <div className="shrink-0">
        {speaker === 'tara' ? (
          <TaraMascot className={compact ? 'w-16 h-20 sm:w-20 sm:h-24' : 'w-20 h-24 sm:w-24 sm:h-28'} />
        ) : (
          <SiKasepMascot className={compact ? 'w-16 h-20 sm:w-20 sm:h-24' : 'w-20 h-24 sm:w-24 sm:h-28'} />
        )}
      </div>
      <div className="relative clay-card-cream px-4 py-3 sm:px-5 sm:py-3.5 max-w-xl">
        {/* Speech Tail */}
        <div
          aria-hidden="true"
          className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rotate-45 bg-[#FFF6E0] border-l-2 border-b-2 border-white/80"
        />
        <p className="relative text-base sm:text-lg font-bold text-[#4A2E1B] leading-snug">
          {message}
        </p>
      </div>
    </div>
  );
};
