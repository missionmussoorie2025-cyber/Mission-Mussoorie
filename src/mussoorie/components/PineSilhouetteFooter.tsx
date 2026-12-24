import React, { useId } from 'react';

export const PineSilhouetteFooter: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const ridgeFarId = `mussoorie-far-${uid}`;
  const ridgeMidId = `mussoorie-mid-${uid}`;
  const ridgeNearId = `mussoorie-near-${uid}`;
  const hazeId = `mussoorie-haze-${uid}`;

  return (
    <footer className="relative mt-10 w-full overflow-hidden select-none no-print">
      {/* Motto kept cleanly above the distant Mussoorie Hills horizon */}
      <div className="relative z-10 max-w-md mx-auto pt-4 pb-20 sm:pb-24 px-4 text-center flex flex-col items-center justify-center gap-1">
        <div
          className="text-base sm:text-lg font-emblem-serif font-bold tracking-wide text-[var(--fg)]"
          data-no-translate
        >
          शीलम् परं भूषणम्
        </div>
        <div
          className="text-xs font-semibold tracking-wide text-[var(--muted)]"
          data-no-translate
        >
          Mission Mussoorie 2027
        </div>
      </div>

      {/* Distant Mussoorie Hills atmospheric gradient backdrop at bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-44 text-[var(--accent)]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          <defs>
            <linearGradient id={hazeId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="55%" stopColor="currentColor" stopOpacity="0.03" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.09" />
            </linearGradient>
            <linearGradient id={ridgeFarId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.11" />
              <stop offset="70%" stopColor="currentColor" stopOpacity="0.04" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id={ridgeMidId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
              <stop offset="65%" stopColor="currentColor" stopOpacity="0.07" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id={ridgeNearId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
              <stop offset="75%" stopColor="currentColor" stopOpacity="0.11" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Soft mountain valley mist wash */}
          <rect x="0" y="20" width="1440" height="180" fill={`url(#${hazeId})`} />

          {/* Far Garhwal Himalayan horizon crest */}
          <path
            d="M0,136 C120,108 220,94 340,104 C460,114 540,76 680,82 C810,88 900,112 1030,90 C1160,68 1280,88 1440,116 L1440,200 L0,200 Z"
            fill={`url(#${ridgeFarId})`}
          />

          {/* Mid-distance Mussoorie & Camel's Back ridge */}
          <path
            d="M0,152 C140,126 260,136 390,114 C510,94 620,124 760,116 C890,108 980,88 1120,108 C1240,126 1350,116 1440,132 L1440,200 L0,200 Z"
            fill={`url(#${ridgeMidId})`}
          />

          {/* Subtle distant deodar / pine ridge accents along left & right flanks */}
          <path
            d="M78,144 L82,131 L86,144 Z M90,141 L95,126 L100,141 Z M104,143 L108,132 L112,143 Z M1318,125 L1323,111 L1328,125 Z M1332,127 L1337,114 L1342,127 Z M1348,130 L1352,118 L1356,130 Z"
            fill="currentColor"
            fillOpacity="0.14"
          />

          {/* Foreground misty foothills fading to bottom */}
          <path
            d="M0,170 C170,152 310,138 470,152 C610,164 730,140 890,146 C1050,152 1210,132 1350,148 C1395,153 1420,158 1440,162 L1440,200 L0,200 Z"
            fill={`url(#${ridgeNearId})`}
          />
        </svg>
      </div>
    </footer>
  );
};
