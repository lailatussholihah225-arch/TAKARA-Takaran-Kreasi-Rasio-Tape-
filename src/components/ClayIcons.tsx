import React from 'react';

export const CassavaIcon: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="cassavaGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#C8936C" />
        <stop offset="65%" stopColor="#8D5B3A" />
        <stop offset="100%" stopColor="#5D3A22" />
      </linearGradient>
    </defs>
    <path
      d="M14 48 C8 40, 14 26, 28 16 C40 8, 52 10, 54 16 C56 22, 46 38, 32 48 C22 54, 17 52, 14 48 Z"
      fill="url(#cassavaGrad)"
    />
    <ellipse cx="32" cy="24" rx="9" ry="3.5" transform="rotate(-32 32 24)" fill="#FFFFFF" opacity="0.28" />
    <path d="M24 38 Q29 41, 34 37" stroke="#4E2E18" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
    <path d="M35 27 Q40 29, 44 25" stroke="#4E2E18" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
  </svg>
);

export const YeastBallIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <defs>
      <radialGradient id="yeastGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="65%" stopColor="#FFE8B6" />
        <stop offset="100%" stopColor="#E0BC79" />
      </radialGradient>
    </defs>
    <circle cx="24" cy="24" r="18" fill="url(#yeastGrad)" stroke="#D4AA62" strokeWidth="1.5" />
    <ellipse cx="18" cy="16" rx="5" ry="3" transform="rotate(-25 18 16)" fill="#FFFFFF" opacity="0.85" />
    <circle cx="29" cy="27" r="1.5" fill="#C49A52" opacity="0.55" />
    <circle cx="21" cy="31" r="1.2" fill="#C49A52" opacity="0.55" />
  </svg>
);

export const BananaLeafIcon: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#81C784" />
        <stop offset="60%" stopColor="#4CAF50" />
        <stop offset="100%" stopColor="#2E7D32" />
      </linearGradient>
    </defs>
    <path
      d="M12 46 C10 26, 26 12, 52 12 C52 36, 36 52, 16 50 L10 54 L14 48 Z"
      fill="url(#leafGrad)"
    />
    <path d="M14 48 Q32 30, 50 14" stroke="#E8F5E9" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.85" />
    <path d="M24 38 L22 26 M32 30 L30 19 M34 32 L44 30 M26 40 L36 39" stroke="#C8E6C9" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
  </svg>
);

export const GoldenStarIcon: React.FC<{ className?: string; filled?: boolean }> = ({
  className = 'w-8 h-8',
  filled = true,
}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="starGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF176" />
        <stop offset="55%" stopColor="#FFB300" />
        <stop offset="100%" stopColor="#F57C00" />
      </linearGradient>
    </defs>
    <path
      d="M32 6 L39.8 21.8 L57.2 24.3 L44.6 36.6 L47.6 54 L32 45.8 L16.4 54 L19.4 36.6 L6.8 24.3 L24.2 21.8 Z"
      fill={filled ? 'url(#starGold)' : '#E7DEC8'}
      stroke={filled ? '#E65100' : '#C8B99B'}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {filled && (
      <path d="M32 11 L36 21 L27 24 Z" fill="#FFFFFF" opacity="0.55" />
    )}
  </svg>
);

export const TrophyIcon: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="trophyGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF59D" />
        <stop offset="50%" stopColor="#FFB300" />
        <stop offset="100%" stopColor="#E65100" />
      </linearGradient>
    </defs>
    {/* Handles */}
    <path d="M26 24 C10 24, 10 46, 26 48" fill="none" stroke="#FFB300" strokeWidth="6" strokeLinecap="round" />
    <path d="M70 24 C86 24, 86 46, 70 48" fill="none" stroke="#FFB300" strokeWidth="6" strokeLinecap="round" />
    {/* Cup */}
    <path d="M24 18 H72 L67 48 C65 60, 58 66, 48 66 C38 66, 31 60, 29 48 Z" fill="url(#trophyGold)" />
    <ellipse cx="38" cy="34" rx="5" ry="12" fill="#FFFFFF" opacity="0.45" />
    {/* Stem & Base */}
    <rect x="42" y="64" width="12" height="12" rx="2" fill="#FB8C00" />
    <rect x="28" y="76" width="40" height="10" rx="5" fill="#8D5B3A" />
    <rect x="33" y="78" width="30" height="3" rx="1.5" fill="#C4906B" opacity="0.5" />
  </svg>
);

export const TapeBundleIcon: React.FC<{ variant: 'sold' | 'shared'; className?: string }> = ({
  variant,
  className = 'w-10 h-10',
}) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <rect
      x="6"
      y="10"
      width="36"
      height="28"
      rx="9"
      fill={variant === 'sold' ? '#4CAF50' : '#FFB300'}
      stroke={variant === 'sold' ? '#2E7D32' : '#D97706'}
      strokeWidth="2.5"
    />
    <path d="M12 16 H36" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
    <path d="M24 10 V38" stroke="#8D5B3A" strokeWidth="3" />
    <circle cx="24" cy="24" r="4" fill="#FFF4DC" stroke="#8D5B3A" strokeWidth="2" />
  </svg>
);
