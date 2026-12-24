import React from 'react';

interface GrowthArcDialProps {
  score: number; // 0 to 100
  title?: string;
  subtitle?: string;
  isLegacy?: boolean;
}

export const GrowthArcDial: React.FC<GrowthArcDialProps> = ({
  score,
  title = 'Growth Arc',
  subtitle = 'UPSC Preparation Momentum'
}) => {
  const clampedScore = Math.max(0, Math.min(100, score));

  // Gauge coordinates
  const cx = 150;
  const cy = 120;
  const outerR = 105;
  const innerR = 68;

  const getPoint = (radius: number, valuePct: number): [number, number] => {
    const angle = Math.PI * (1 - valuePct / 100);
    return [
      parseFloat((cx + radius * Math.cos(angle)).toFixed(1)),
      parseFloat((cy - radius * Math.sin(angle)).toFixed(1))
    ];
  };

  const createArc = (startPct: number, endPct: number): string => {
    const [o1x, o1y] = getPoint(outerR, startPct);
    const [o2x, o2y] = getPoint(outerR, endPct);
    const [i2x, i2y] = getPoint(innerR, endPct);
    const [i1x, i1y] = getPoint(innerR, startPct);
    return `M ${o1x} ${o1y} A ${outerR} ${outerR} 0 0 1 ${o2x} ${o2y} L ${i2x} ${i2y} A ${innerR} ${innerR} 0 0 0 ${i1x} ${i1y} Z`;
  };

  const bands = [
    { start: 0, end: 40, color: '#C05654', label: 'Foundation' },
    { start: 40, end: 75, color: '#C8873D', label: 'Consolidate' },
    { start: 75, end: 90, color: '#4FA382', label: 'Peak' },
    { start: 90, end: 100, color: '#1E3554', label: 'Mussoorie' }
  ];

  const [nx, ny] = getPoint(outerR - 10, clampedScore);

  let zoneBadge = 'Foundation';
  let zoneColor = '#C05654';
  if (clampedScore >= 90) {
    zoneBadge = 'Mussoorie Bound';
    zoneColor = '#1E3554';
  } else if (clampedScore >= 75) {
    zoneBadge = 'Peak Readiness';
    zoneColor = '#4FA382';
  } else if (clampedScore >= 40) {
    zoneBadge = 'Steady Momentum';
    zoneColor = '#C8873D';
  }

  return (
    <div className="neu-card p-5 h-full flex flex-col justify-between transition-colors">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div>
          <h2 className="text-base font-bold text-[#1B2C47] dark:text-[#F1F5F9] tracking-tight">
            {title}
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{subtitle}</p>
        </div>
        <span
          className="text-[11px] font-semibold px-2.5 py-1 rounded-full text-white shrink-0 shadow-xs"
          style={{ backgroundColor: zoneColor }}
        >
          {zoneBadge}
        </span>
      </div>

      <div className="relative flex justify-center py-2">
        <div className="neu-inset rounded-2xl px-4 py-2 w-full flex justify-center">
          <svg
            viewBox="0 0 300 170"
            className="w-full max-w-[280px] select-none"
            role="img"
            aria-label={`Preparation Growth Arc speedometer indicating ${clampedScore.toFixed(1)} percent, in ${zoneBadge}`}
          >
            {bands.map((band, idx) => (
              <path
                key={idx}
                d={createArc(band.start, band.end)}
                fill={band.color}
                className="transition-all duration-300 opacity-95 hover:opacity-100"
                stroke="var(--bg-page)"
                strokeWidth="2.5"
              />
            ))}

            <line
              x1={cx}
              y1={cy}
              x2={nx}
              y2={ny}
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="text-[#1B2C47] dark:text-[#F1F5F9] transition-all duration-700 ease-out"
            />
            <circle cx={cx} cy={cy} r="7" className="fill-[#1B2C47] dark:fill-[#F1F5F9]" />
            <circle cx={cx} cy={cy} r="2.5" className="fill-[#EEF1F6] dark:fill-[#141C27]" />

            <text
              x={cx}
              y={cy + 34}
              textAnchor="middle"
              className="font-bold text-2xl font-mono-num fill-[#1B2C47] dark:fill-[#F1F5F9]"
            >
              {clampedScore.toFixed(1)}%
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/5 grid grid-cols-4 gap-1 text-center text-[10px] font-semibold">
        <span className="text-[#C05654]">0–40% Start</span>
        <span className="text-[#C8873D]">40–75% Build</span>
        <span className="text-[#4FA382]">75–90% Peak</span>
        <span className="text-[#1E3554] dark:text-[#8FB0F0]">90%+ LBSNAA</span>
      </div>
    </div>
  );
};
