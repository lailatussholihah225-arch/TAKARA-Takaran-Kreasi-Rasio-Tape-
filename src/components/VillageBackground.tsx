import React from 'react';

export const VillageBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      style={{
        background: 'linear-gradient(180deg, #FFEBB7 0%, #FFF4DC 48%, #E8F5E9 100%)',
      }}
    >
      {/* Warm Clay Sun */}
      <div
        className="absolute top-12 right-8 sm:right-20 w-24 h-24 sm:w-32 sm:h-32 rounded-full opacity-90"
        style={{
          background: 'radial-gradient(circle at 35% 35%, #FFF176 0%, #FFB300 80%)',
          boxShadow: '0 0 50px rgba(255, 179, 0, 0.4)',
        }}
      />

      {/* Slowly Drifting Clouds */}
      <svg
        viewBox="0 0 220 90"
        className="absolute top-14 left-[6%] w-40 sm:w-56 opacity-80 animate-drift-cloud"
      >
        <defs>
          <linearGradient id="cloudGrad1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFF4DC" />
          </linearGradient>
        </defs>
        <path
          d="M35 72 H178 C196 72 206 58 202 44 C198 31 184 26 172 30 C166 13 145 4 126 10 C115 2 92 2 80 16 C65 14 49 23 45 38 C28 38 18 50 22 62 C24 68 29 72 35 72 Z"
          fill="url(#cloudGrad1)"
        />
      </svg>

      <svg
        viewBox="0 0 220 90"
        className="hidden sm:block absolute top-24 right-[22%] w-44 opacity-70 animate-drift-cloud-reverse"
      >
        <path
          d="M35 72 H178 C196 72 206 58 202 44 C198 31 184 26 172 30 C166 13 145 4 126 10 C115 2 92 2 80 16 C65 14 49 23 45 38 C28 38 18 50 22 62 C24 68 29 72 35 72 Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* Layered Candibinangun Hills, Rice-Field Stripes & Joglo House */}
      <svg
        viewBox="0 0 1440 360"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-[38vh] min-h-[210px] max-h-[360px]"
      >
        <defs>
          <linearGradient id="farHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A5D6A7" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#81C784" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="midHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#81C784" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#66BB6A" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="nearField" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#66BB6A" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#4CAF50" stopOpacity="0.82" />
          </linearGradient>
        </defs>

        {/* Distant Rolling Hill */}
        <path
          d="M0 160 Q 260 65, 580 140 T 1180 120 Q 1340 100, 1440 135 L1440 360 L0 360 Z"
          fill="url(#farHill)"
        />

        {/* Small Traditional Joglo House Silhouette on Left Hill */}
        <g transform="translate(150, 108)" opacity="0.55">
          {/* Main Joglo Roof */}
          <path d="M55 0 L72 20 L108 32 L108 38 L2 38 L2 32 L38 20 Z" fill="#8D5B3A" />
          <path d="M55 0 L66 18 L44 18 Z" fill="#6D4329" />
          {/* House Body */}
          <rect x="14" y="38" width="82" height="32" rx="3" fill="#D7B899" />
          {/* Door & Windows */}
          <rect x="48" y="46" width="14" height="24" rx="2" fill="#8D5B3A" />
          <rect x="24" y="48" width="12" height="12" rx="2" fill="#FFF4DC" />
          <rect x="74" y="48" width="12" height="12" rx="2" fill="#FFF4DC" />
        </g>

        {/* Middle Hill */}
        <path
          d="M0 215 Q 320 140, 720 195 T 1440 175 L1440 360 L0 360 Z"
          fill="url(#midHill)"
        />

        {/* Terraced Rice-Field Stripes */}
        <path
          d="M0 250 Q 410 195, 860 235 T 1440 220 L1440 360 L0 360 Z"
          fill="url(#nearField)"
        />
        <path
          d="M0 278 Q 380 232, 820 268 T 1440 255"
          fill="none"
          stroke="#FFF4DC"
          strokeOpacity="0.35"
          strokeWidth="5"
        />
        <path
          d="M0 310 Q 430 270, 900 305 T 1440 292"
          fill="none"
          stroke="#FFF4DC"
          strokeOpacity="0.3"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
};
