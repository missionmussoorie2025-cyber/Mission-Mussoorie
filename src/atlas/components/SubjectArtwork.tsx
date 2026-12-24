import React from 'react';
import { SubjectTheme } from '../data/subjects';

interface SubjectArtworkProps {
  subjectId: string;
  theme: SubjectTheme;
  variant?: 'light' | 'dark';
  className?: string;
}

export const SubjectArtwork: React.FC<SubjectArtworkProps> = ({
  subjectId,
  theme,
  variant = 'light',
  className = '',
}) => {
  const isLight = variant === 'light';
  const stroke = isLight ? 'var(--atlas-art-stroke)' : theme.motifColor;
  const accent = isLight ? 'var(--atlas-art-accent)' : theme.accent;

  const renderMotif = () => {
    switch (subjectId) {
      case 'ancient-history':
        return (
          <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Sanchi-style Stupa & Torana */}
            <path d="M 270 148 A 56 56 0 0 1 382 148 Z" fill={accent} fillOpacity="0.18" strokeWidth="1.5" />
            <rect x="315" y="84" width="22" height="8" rx="1.5" stroke={accent} strokeOpacity="0.82" strokeWidth="1.4" />
            <line x1="326" y1="68" x2="326" y2="84" stroke={accent} strokeOpacity="0.82" strokeWidth="1.4" />
            <line x1="316" y1="73" x2="336" y2="73" stroke={accent} strokeOpacity="0.82" strokeWidth="1.2" />
            {/* Ashokan Pillar Capital Geometry */}
            <circle cx="234" cy="64" r="22" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx="234" cy="64" r="14" stroke={accent} strokeOpacity="0.65" strokeDasharray="3 3" strokeWidth="1.3" />
            <line x1="234" y1="86" x2="234" y2="148" strokeOpacity="0.4" strokeWidth="1.8" />
          </g>
        );
      case 'medieval-history':
        return (
          <g stroke={stroke} fill="none" strokeLinecap="round">
            {/* Indo-Islamic Pointed Arch & Dome */}
            <path d="M 280 154 L 280 96 Q 280 62 325 46 Q 370 62 370 96 L 370 154" fill={accent} fillOpacity="0.17" strokeWidth="1.5" />
            <path d="M 296 154 L 296 104 Q 296 78 325 65 Q 354 78 354 104 L 354 154" stroke={accent} strokeOpacity="0.65" strokeWidth="1.3" />
            <path d="M 230 154 L 230 112 Q 230 92 252 84 Q 274 92 274 112 L 274 154" strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="325" cy="36" r="5" fill={accent} fillOpacity="0.38" stroke={accent} strokeOpacity="0.82" strokeWidth="1.2" />
          </g>
        );
      case 'modern-history':
        return (
          <g stroke={stroke} fill="none">
            {/* Wheel & Colonnade Pillars */}
            <circle cx="332" cy="84" r="44" strokeOpacity="0.48" strokeWidth="1.4" />
            <circle cx="332" cy="84" r="10" fill={accent} fillOpacity="0.3" stroke={accent} strokeOpacity="0.85" strokeWidth="1.3" />
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={332 + Math.cos(a) * 10}
                  y1={84 + Math.sin(a) * 10}
                  x2={332 + Math.cos(a) * 44}
                  y2={84 + Math.sin(a) * 44}
                  stroke={i % 2 === 0 ? accent : stroke}
                  strokeOpacity={i % 2 === 0 ? '0.52' : '0.35'}
                  strokeWidth="1.1"
                />
              );
            })}
            <path d="M 205 140 L 275 140 M 215 140 L 215 98 M 235 140 L 235 98 M 255 140 L 255 98" strokeOpacity="0.35" strokeWidth="1.4" />
            <line x1="208" y1="98" x2="268" y2="98" stroke={accent} strokeOpacity="0.6" strokeWidth="1.5" />
          </g>
        );
      case 'art-culture':
        return (
          <g stroke={stroke} fill="none" strokeLinecap="round">
            {/* Nagara Shikhara & Resonance Curves */}
            <path d="M 294 152 Q 302 90 326 42 Q 350 90 358 152 Z" fill={accent} fillOpacity="0.18" strokeWidth="1.4" />
            <path d="M 304 126 H 348 M 309 102 H 343 M 315 78 H 337" stroke={accent} strokeOpacity="0.65" strokeWidth="1.2" />
            <circle cx="326" cy="36" r="7" fill={accent} fillOpacity="0.24" stroke={accent} strokeOpacity="0.85" strokeWidth="1.3" />
            <path d="M 216 122 C 234 78, 260 130, 282 76" strokeOpacity="0.45" strokeWidth="1.4" />
            <circle cx="242" cy="88" r="18" stroke={accent} strokeOpacity="0.45" strokeDasharray="3 3" strokeWidth="1.2" />
          </g>
        );
      case 'world-history':
        return (
          <g stroke={stroke} fill="none">
            {/* Dual Hemispheres & Compass Meridians */}
            <circle cx="305" cy="86" r="46" strokeOpacity="0.42" strokeWidth="1.3" />
            <ellipse cx="305" cy="86" rx="22" ry="46" strokeOpacity="0.32" strokeWidth="1.1" />
            <line x1="259" y1="86" x2="351" y2="86" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
            <path d="M 265 65 Q 305 74 345 65 M 265 107 Q 305 98 345 107" strokeOpacity="0.28" strokeWidth="1" />
            <path d="M 366 44 L 372 62 L 390 68 L 372 74 L 366 92 L 360 74 L 342 68 L 360 62 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeOpacity="0.78" strokeWidth="1.1" />
          </g>
        );
      case 'geography':
        return (
          <g stroke={stroke} fill="none">
            {/* Tilted Globe 23.5 deg, Orbital Ellipse & Contours */}
            <ellipse cx="320" cy="92" rx="84" ry="26" transform="rotate(-14 320 92)" strokeOpacity="0.32" strokeDasharray="4 4" strokeWidth="1.2" />
            <circle cx="320" cy="88" r="42" fill={accent} fillOpacity="0.16" strokeOpacity="0.55" strokeWidth="1.5" />
            <ellipse cx="320" cy="88" rx="42" ry="14" transform="rotate(-23.5 320 88)" strokeOpacity="0.48" strokeWidth="1.2" />
            <ellipse cx="320" cy="88" rx="18" ry="42" transform="rotate(-23.5 320 88)" strokeOpacity="0.35" strokeWidth="1.1" />
            <line x1="300" y1="138" x2="340" y2="38" stroke={accent} strokeOpacity="0.85" strokeWidth="1.6" strokeDasharray="3 2" />
            <circle cx="242" cy="64" r="9" fill={accent} fillOpacity="0.4" stroke={accent} strokeOpacity="0.82" strokeWidth="1.3" />
            <path d="M 190 144 Q 225 112 260 132 T 330 140" strokeOpacity="0.3" strokeWidth="1.2" />
          </g>
        );
      case 'indian-society':
        return (
          <g stroke={stroke} fill="none">
            {/* Interlocking Community Rings */}
            <circle cx="294" cy="82" r="30" fill={accent} fillOpacity="0.15" strokeOpacity="0.5" strokeWidth="1.4" />
            <circle cx="332" cy="82" r="30" fill={accent} fillOpacity="0.15" strokeOpacity="0.5" strokeWidth="1.4" />
            <circle cx="313" cy="112" r="30" fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.65" strokeWidth="1.4" />
            <circle cx="313" cy="92" r="56" stroke={accent} strokeOpacity="0.38" strokeDasharray="4 4" strokeWidth="1.2" />
          </g>
        );
      case 'indian-polity':
        return (
          <g stroke={stroke} fill="none" strokeLinecap="round">
            {/* Sansad / Parliament Circular Colonnade */}
            <path d="M 235 66 L 315 36 L 395 66 Z" fill={accent} fillOpacity="0.18" stroke={accent} strokeOpacity="0.72" strokeWidth="1.4" />
            <line x1="242" y1="66" x2="388" y2="66" strokeWidth="1.4" />
            {[256, 278, 300, 322, 344, 366].map((x) => (
              <line key={x} x1={x} y1="70" x2={x} y2="132" strokeOpacity="0.5" strokeWidth="2.4" />
            ))}
            <line x1="234" y1="134" x2="396" y2="134" strokeWidth="1.6" />
          </g>
        );
      case 'social-justice':
        return (
          <g stroke={stroke} fill="none" strokeLinecap="round">
            {/* Scales & Radiating Shelter Arcs */}
            <line x1="322" y1="44" x2="322" y2="134" strokeWidth="1.5" strokeOpacity="0.55" />
            <line x1="274" y1="60" x2="370" y2="60" stroke={accent} strokeWidth="1.6" strokeOpacity="0.75" />
            <path d="M 258 98 Q 274 114 290 98 Z" fill={accent} fillOpacity="0.26" stroke={accent} strokeOpacity="0.78" strokeWidth="1.3" />
            <path d="M 354 98 Q 370 114 386 98 Z" fill={accent} fillOpacity="0.26" stroke={accent} strokeOpacity="0.78" strokeWidth="1.3" />
            <line x1="274" y1="60" x2="258" y2="98" strokeOpacity="0.4" strokeWidth="1" />
            <line x1="274" y1="60" x2="290" y2="98" strokeOpacity="0.4" strokeWidth="1" />
            <line x1="370" y1="60" x2="354" y2="98" strokeOpacity="0.4" strokeWidth="1" />
            <line x1="370" y1="60" x2="386" y2="98" strokeOpacity="0.4" strokeWidth="1" />
          </g>
        );
      case 'international-relations':
        return (
          <g stroke={stroke} fill="none">
            {/* Great-Circle Network Arcs */}
            <circle cx="318" cy="86" r="48" strokeOpacity="0.3" strokeWidth="1.2" />
            <path d="M 248 112 Q 305 38 378 86" stroke={accent} strokeOpacity="0.65" strokeDasharray="4 3" strokeWidth="1.4" />
            <path d="M 272 56 Q 332 108 380 54" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx="248" cy="112" r="4.5" fill={accent} fillOpacity="0.65" stroke={accent} strokeOpacity="0.85" strokeWidth="1.2" />
            <circle cx="318" cy="64" r="5" fill={accent} fillOpacity="0.75" stroke={accent} strokeOpacity="0.9" strokeWidth="1.2" />
            <circle cx="378" cy="86" r="4.5" fill={accent} fillOpacity="0.65" stroke={accent} strokeOpacity="0.85" strokeWidth="1.2" />
            <circle cx="272" cy="56" r="3.5" fill={accent} fillOpacity="0.55" stroke={accent} strokeOpacity="0.8" strokeWidth="1.2" />
          </g>
        );
      case 'indian-economy':
        return (
          <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Macro Trend & Bar Columns */}
            <rect x="248" y="106" width="18" height="32" rx="2" fill={accent} fillOpacity="0.16" strokeOpacity="0.45" strokeWidth="1.2" />
            <rect x="276" y="92" width="18" height="46" rx="2" fill={accent} fillOpacity="0.18" strokeOpacity="0.45" strokeWidth="1.2" />
            <rect x="304" y="76" width="18" height="62" rx="2" fill={accent} fillOpacity="0.22" strokeOpacity="0.5" strokeWidth="1.2" />
            <rect x="332" y="56" width="18" height="82" rx="2" fill={accent} fillOpacity="0.26" strokeOpacity="0.55" strokeWidth="1.2" />
            <path d="M 240 96 L 284 78 L 314 60 L 364 38" stroke={accent} strokeOpacity="0.88" strokeWidth="1.8" />
            <polyline points="354,36 364,38 361,48" stroke={accent} strokeOpacity="0.88" strokeWidth="1.8" />
          </g>
        );
      case 'environment-ecology':
        return (
          <g stroke={stroke} fill="none" strokeLinecap="round">
            {/* Himalayan Ridge & Botanical Leaf */}
            <path d="M 218 142 L 266 78 L 304 120 L 344 62 L 392 142" fill={accent} fillOpacity="0.14" strokeOpacity="0.45" strokeWidth="1.4" />
            <path d="M 294 94 C 294 56, 336 42, 358 46 C 354 84, 326 106, 294 94 Z" fill={accent} fillOpacity="0.24" strokeOpacity="0.65" strokeWidth="1.3" />
            <path d="M 294 94 Q 326 70 356 47" stroke={accent} strokeOpacity="0.82" strokeWidth="1.3" />
          </g>
        );
      case 'science-tech':
        return (
          <g stroke={stroke} fill="none">
            {/* Orbital Atom / Satellite & Lattice */}
            <ellipse cx="322" cy="84" rx="54" ry="20" transform="rotate(28 322 84)" strokeOpacity="0.45" strokeWidth="1.3" />
            <ellipse cx="322" cy="84" rx="54" ry="20" transform="rotate(-28 322 84)" stroke={accent} strokeOpacity="0.55" strokeWidth="1.3" />
            <ellipse cx="322" cy="84" rx="20" ry="54" strokeOpacity="0.3" strokeWidth="1.1" />
            <circle cx="322" cy="84" r="9" fill={accent} fillOpacity="0.38" stroke={accent} strokeOpacity="0.85" strokeWidth="1.4" />
            <circle cx="278" cy="56" r="4" fill={accent} fillOpacity="0.8" stroke={accent} strokeOpacity="0.9" />
            <circle cx="368" cy="108" r="4" fill={accent} fillOpacity="0.8" stroke={accent} strokeOpacity="0.9" />
          </g>
        );
      case 'internal-security':
        return (
          <g stroke={stroke} fill="none">
            {/* Radar Sweep & Shield Contours */}
            <circle cx="324" cy="86" r="50" strokeOpacity="0.28" strokeWidth="1.2" />
            <circle cx="324" cy="86" r="34" strokeOpacity="0.36" strokeDasharray="4 3" strokeWidth="1.2" />
            <circle cx="324" cy="86" r="18" stroke={accent} strokeOpacity="0.72" strokeWidth="1.3" />
            <line x1="268" y1="86" x2="380" y2="86" strokeOpacity="0.25" strokeWidth="1" />
            <line x1="324" y1="30" x2="324" y2="142" strokeOpacity="0.25" strokeWidth="1" />
            <path d="M 324 86 L 358 52 A 48 48 0 0 1 372 86 Z" fill={accent} fillOpacity="0.26" stroke="none" />
          </g>
        );
      case 'disaster-management':
        return (
          <g stroke={stroke} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Cyclone Spiral & Seismograph Trace */}
            <circle cx="332" cy="76" r="34" strokeOpacity="0.38" strokeDasharray="6 4" strokeWidth="1.3" />
            <circle cx="332" cy="76" r="16" fill={accent} fillOpacity="0.22" stroke={accent} strokeOpacity="0.72" strokeWidth="1.3" />
            <path d="M 210 116 L 245 116 L 258 92 L 270 132 L 284 74 L 298 128 L 312 108 L 348 116" stroke={accent} strokeOpacity="0.88" strokeWidth="1.6" />
          </g>
        );
      case 'ethics':
        return (
          <g stroke={stroke} fill="none" strokeLinecap="round">
            {/* Classical Triangle & Harmonic Prism */}
            <polygon points="322,38 266,130 378,130" fill={accent} fillOpacity="0.15" strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="322" cy="96" r="22" fill={accent} fillOpacity="0.14" stroke={accent} strokeOpacity="0.78" strokeWidth="1.3" />
            <line x1="240" y1="130" x2="396" y2="130" strokeOpacity="0.35" strokeWidth="1.2" />
          </g>
        );
      case 'essay':
        return (
          <g stroke={stroke} fill="none" strokeLinecap="round">
            {/* Manuscript Lines & Nib Motif */}
            <path d="M 244 54 H 374 M 244 74 H 362 M 244 94 H 370 M 244 114 H 338" strokeOpacity="0.35" strokeWidth="1.4" />
            <path d="M 340 42 L 368 70 L 332 106 L 312 112 L 318 92 Z" fill={accent} fillOpacity="0.26" stroke={accent} strokeOpacity="0.78" strokeWidth="1.4" />
            <line x1="312" y1="112" x2="334" y2="90" stroke={accent} strokeOpacity="0.85" strokeWidth="1.2" />
          </g>
        );
      case 'csat':
      default:
        return (
          <g stroke={stroke} fill="none">
            {/* Venn Diagrams & Coordinate Matrix */}
            <circle cx="298" cy="78" r="32" fill={accent} fillOpacity="0.14" strokeOpacity="0.45" strokeWidth="1.3" />
            <circle cx="338" cy="78" r="32" fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.6" strokeWidth="1.3" />
            <path d="M 244 128 H 378 M 256 62 V 136" strokeOpacity="0.35" strokeWidth="1.2" />
            <path d="M 262 122 L 292 104 L 324 110 L 362 82" stroke={accent} strokeOpacity="0.88" strokeWidth="1.6" />
          </g>
        );
    }
  };

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden select-none pointer-events-none ${className}`}
      style={{
        background: isLight
          ? 'var(--atlas-art-bg)'
          : `linear-gradient(135deg, ${theme.bgFrom} 0%, ${theme.bgVia} 52%, ${theme.bgTo} 100%)`,
      }}
    >
      {/* Subtle cartographic/editorial background grid */}
      <svg
        viewBox="0 0 400 210"
        preserveAspectRatio="xMidYMin slice"
        className={`w-full h-full ${isLight ? 'opacity-[0.84]' : 'opacity-100'}`}
      >
        <defs>
          <pattern
            id={`grid-${variant}-${subjectId}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke={isLight ? 'var(--atlas-art-grid)' : theme.motifColor}
              strokeOpacity={isLight ? '0.16' : '0.06'}
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="400" height="210" fill={`url(#grid-${variant}-${subjectId})`} />
        {/* Illustration motif removed to keep card typography pristine with no overlap */}
      </svg>

      {isLight ? (
        <>
          {/* Protect top-left paper kicker without muting top-right symbol */}
          <div
            className="absolute inset-0"
            style={{
              background: 'var(--atlas-art-scrim-left)',
            }}
          />
          {/* Solid card bottom fade so title, description, and counts are 100% crisp */}
          <div
            className="absolute inset-0"
            style={{
              background: 'var(--atlas-art-scrim-bottom)',
            }}
          />
        </>
      ) : (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(15, 23, 42, 0.12) 0%, rgba(15, 23, 42, 0.56) 54%, rgba(15, 23, 42, 0.90) 100%)',
          }}
        />
      )}
    </div>
  );
};
