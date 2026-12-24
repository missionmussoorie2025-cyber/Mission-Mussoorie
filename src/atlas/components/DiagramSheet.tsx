import React from 'react';
import { DiagramPlateMeta } from '../data/diagrams';
import {
  Plate01SolarSystem,
  Plate02GeoidShape,
  Plate03RotationSidereal,
  Plate04CoriolisWinds,
} from './diagrams/Plates1to4';
import {
  Plate05OrbitPerihelion,
  Plate06TiltSeasons,
  Plate07DayLength,
  Plate08MoonEclipses,
} from './diagrams/Plates5to8';

interface DiagramSheetProps {
  plate: DiagramPlateMeta;
  totalPlates: number;
  fitViewport?: boolean;
}

const PLATE_RENDERERS: Record<string, React.FC> = {
  'solar-system': Plate01SolarSystem,
  'geoid-shape': Plate02GeoidShape,
  'rotation-sidereal': Plate03RotationSidereal,
  'coriolis-winds': Plate04CoriolisWinds,
  'orbit-perihelion': Plate05OrbitPerihelion,
  'tilt-seasons': Plate06TiltSeasons,
  'day-length': Plate07DayLength,
  'moon-eclipses': Plate08MoonEclipses,
};

export const DiagramSheet: React.FC<DiagramSheetProps> = ({
  plate,
  totalPlates,
  fitViewport = false,
}) => {
  const SvgComponent = PLATE_RENDERERS[plate.id];

  return (
    <div className="diagram-page-wrapper w-full flex justify-center">
      <article
        aria-label={`Plate ${plate.number}: ${plate.title}`}
        className={`diagram-sheet w-full flex flex-col justify-between rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 ${
          fitViewport ? 'max-h-[calc(100vh-74px)] max-w-[1440px]' : 'max-w-[1440px]'
        }`}
      >
        {/* Plate Header */}
        <header className="flex items-end justify-between gap-4 border-b border-[#D5CFC1] pb-2 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-medium text-[#5A6577]">
              <span className="font-mono-tabular font-semibold text-[#1D4ED8]">
                PLATE {plate.number} / {String(totalPlates).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{plate.syllabusTag}</span>
            </div>
            <h2 className="font-pen text-lg sm:text-xl lg:text-[23px] font-bold leading-tight tracking-tight text-[#1E293B] truncate">
              {plate.title}
            </h2>
            <p className="text-[11px] sm:text-xs text-[#475569] leading-snug truncate">
              {plate.subtitle}
            </p>
          </div>
          <div className="shrink-0 text-right hidden sm:block">
            <div className="text-[10px] font-medium tracking-wide text-[#64748B]">
              Exam Reference
            </div>
            <div className="font-mono-tabular text-[11px] font-semibold text-[#B45309]">
              {plate.pyqTag}
            </div>
          </div>
        </header>

        {/* Main Full-Coverage Landscape Diagram Canvas */}
        <div className="flex-1 min-h-0 py-1.5 flex items-center justify-center overflow-hidden">
          {SvgComponent ? <SvgComponent /> : null}
        </div>

        {/* Footer Key Takeaways Strip */}
        <footer className="grid grid-cols-3 divide-x divide-[#D5CFC1] border-t border-[#D5CFC1] pt-1.5 shrink-0">
          {plate.takeaways.map((item) => (
            <div key={item.label} className="px-2.5 first:pl-0 last:pr-0 min-w-0">
              <div className="font-pen text-[13px] font-bold text-[#1E293B] truncate">
                {item.label}
              </div>
              <div className="text-[10.5px] text-[#475569] leading-snug line-clamp-2">
                {item.detail}
              </div>
            </div>
          ))}
        </footer>
      </article>
    </div>
  );
};
