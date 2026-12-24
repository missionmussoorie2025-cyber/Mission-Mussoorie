import React from 'react';

/**
 * Crisp line-engraved National Emblem motif for the top of the sidebar,
 * echoing the classic UPSC study dashboard aesthetic.
 */
export const AshokaEmblemSVG: React.FC<{ className?: string }> = ({ className = 'w-14 h-16' }) => (
  <svg
    viewBox="0 0 80 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Crown / Lion silhouette stylized architectural engraving */}
    <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {/* Center Lion Head & Mane */}
      <path d="M40 8 C35 8 31 12 31 18 C31 23 34 27 35 31 L34 45 L46 45 L45 31 C46 27 49 23 49 18 C49 12 45 8 40 8 Z" fill="currentColor" fillOpacity="0.08" />
      <path d="M35 16 Q40 13 45 16" />
      <circle cx="37.5" cy="18.5" r="0.9" fill="currentColor" />
      <circle cx="42.5" cy="18.5" r="0.9" fill="currentColor" />
      <path d="M38 23 Q40 25 42 23" />
      <path d="M34 25 C31 28 31 35 34 39" />
      <path d="M46 25 C49 28 49 35 46 39" />

      {/* Left Lion Profile */}
      <path d="M31 18 C25 17 20 21 20 27 C20 32 23 36 25 39 L26 46 L34 46" fill="currentColor" fillOpacity="0.06" />
      <path d="M23 24 L26 24" />
      <path d="M21 30 C24 30 26 32 27 35" />

      {/* Right Lion Profile */}
      <path d="M49 18 C55 17 60 21 60 27 C60 32 57 36 55 39 L54 46 L46 46" fill="currentColor" fillOpacity="0.06" />
      <path d="M57 24 L54 24" />
      <path d="M59 30 C56 30 54 32 53 35" />

      {/* Abacus Base Band */}
      <rect x="20" y="47" width="40" height="10" rx="2" fill="currentColor" fillOpacity="0.08" />
      {/* Dharma Chakra in Center */}
      <circle cx="40" cy="52" r="3.8" />
      <circle cx="40" cy="52" r="1" fill="currentColor" />
      <path d="M40 48.2 V55.8 M36.2 52 H43.8 M37.3 49.3 L42.7 54.7 M42.7 49.3 L37.3 54.7" strokeWidth="1" />
      {/* Bull & Horse relief accents */}
      <circle cx="28" cy="52" r="1.5" />
      <circle cx="52" cy="52" r="1.5" />

      {/* Inverted Bell Lotus Pedestal */}
      <path d="M22 57 C20 65 16 70 16 73 L64 73 C64 70 60 65 58 57 Z" fill="currentColor" fillOpacity="0.07" />
      <path d="M28 57 C27 64 25 69 24 73" strokeWidth="1.2" />
      <path d="M35 57 C34.5 64 34 69 34 73" strokeWidth="1.2" />
      <path d="M45 57 C45.5 64 46 69 46 73" strokeWidth="1.2" />
      <path d="M52 57 C53 64 55 69 56 73" strokeWidth="1.2" />

      {/* Base Plinth */}
      <line x1="14" y1="76" x2="66" y2="76" strokeWidth="2" />
    </g>
  </svg>
);

/**
 * Architectural LBSNAA (Lal Bahadur Shastri National Academy of Administration)
 * situated on the Mussoorie hills with pine trees and Himalayan ridge backdrop,
 * in delicate line-engraved architectural styling.
 */
export const LBSNAAHillsSilhouetteSVG: React.FC<{ className?: string }> = ({ className = 'w-44 h-24' }) => (
  <svg
    viewBox="0 0 220 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Distant Himalayan Mountain Ridges */}
    <path
      d="M0 64 C25 48 55 42 85 46 C115 50 145 36 175 42 C195 46 210 52 220 58 L220 100 L0 100 Z"
      fill="currentColor"
      fillOpacity="0.05"
    />
    <path
      d="M10 68 Q50 34 95 48 T180 38 Q205 44 220 54"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeDasharray="2 2"
      opacity="0.45"
    />
    <path
      d="M0 76 C30 62 65 56 105 60 C145 64 175 52 220 66 L220 100 L0 100 Z"
      fill="currentColor"
      fillOpacity="0.07"
    />
    <path
      d="M0 75 Q60 55 110 59 T220 65"
      stroke="currentColor"
      strokeWidth="1.1"
      opacity="0.6"
    />

    {/* Mountain Pine / Deodar Trees on Ridge Flanks */}
    {/* Left Flank Pines */}
    <g stroke="currentColor" strokeWidth="0.9" opacity="0.75" fill="currentColor" fillOpacity="0.15">
      <path d="M16 68 L20 54 L24 68 Z M17 62 L20 51 L23 62 Z" />
      <line x1="20" y1="68" x2="20" y2="73" strokeWidth="1.2" />
      <path d="M25 72 L30 55 L35 72 Z M26 65 L30 52 L34 65 Z" />
      <line x1="30" y1="72" x2="30" y2="78" strokeWidth="1.2" />
      <path d="M35 75 L39 63 L43 75 Z" />
      <line x1="39" y1="75" x2="39" y2="80" strokeWidth="1" />
    </g>

    {/* Right Flank Pines */}
    <g stroke="currentColor" strokeWidth="0.9" opacity="0.75" fill="currentColor" fillOpacity="0.15">
      <path d="M178 75 L182 61 L186 75 Z" />
      <line x1="182" y1="75" x2="182" y2="81" strokeWidth="1" />
      <path d="M187 72 L192 53 L197 72 Z M188 64 L192 50 L196 64 Z" />
      <line x1="192" y1="72" x2="192" y2="78" strokeWidth="1.2" />
      <path d="M198 68 L202 56 L206 68 Z" />
      <line x1="202" y1="68" x2="202" y2="74" strokeWidth="1.2" />
    </g>

    {/* Terraced Hill Slope / Foundation Ridge */}
    <path
      d="M30 84 C60 77 100 76 140 77 C170 78 195 82 205 86 L200 98 C160 97 120 96 80 97 C50 98 32 96 22 93 Z"
      fill="currentColor"
      fillOpacity="0.10"
      stroke="currentColor"
      strokeWidth="1.1"
    />

    {/* LBSNAA Main Academy Heritage Building */}
    {/* Flagpole & Indian Tricolor atop portico */}
    <line x1="110" y1="12" x2="110" y2="34" stroke="currentColor" strokeWidth="1.3" />
    <path d="M110 13 L123 16 L110 20 Z" fill="currentColor" fillOpacity="0.55" />
    <circle cx="110" cy="12" r="1.2" fill="currentColor" />

    {/* Central Triangular Pediment (LBSNAA Grand Facade) */}
    <path
      d="M86 42 L110 30 L134 42 Z"
      fill="currentColor"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    {/* Academy Pediment Medallion / Clock motif */}
    <circle cx="110" cy="38" r="2.4" stroke="currentColor" strokeWidth="0.8" fill="currentColor" fillOpacity="0.2" />

    {/* Entablature Cornice Band */}
    <rect x="84" y="42" width="52" height="3.5" rx="0.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1" />

    {/* Central Colonnade Portico Recess */}
    <rect x="86" y="45.5" width="48" height="30" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.1" />

    {/* Classical Portico Pillars (6 Pillars) */}
    {[89, 98, 106, 114, 122, 131].map((x, i) => (
      <line key={i} x1={x} y1="45.5" x2={x} y2="75.5" stroke="currentColor" strokeWidth="2.2" />
    ))}

    {/* Upper floor balcony / balustrade line behind pillars */}
    <line x1="86" y1="59" x2="134" y2="59" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />

    {/* Central Grand Entrance Arch */}
    <path
      d="M106 75.5 V65 C106 63 108 61 110 61 C112 61 114 63 114 65 V75.5"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="currentColor"
      fillOpacity="0.3"
    />

    {/* Upper center pediment arched window */}
    <path
      d="M107.5 57 V53 C107.5 51.5 108.5 50.5 110 50.5 C111.5 50.5 112.5 51.5 112.5 53 V57 Z"
      fill="currentColor"
      fillOpacity="0.25"
      stroke="currentColor"
      strokeWidth="0.8"
    />

    {/* Left Building Wing */}
    {/* Roof Cornice & Gable */}
    <path d="M44 48 L84 44 L84 47 L44 50 Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1" />
    {/* Left Wing Facade */}
    <rect x="45" y="49" width="39" height="26.5" fill="currentColor" fillOpacity="0.09" stroke="currentColor" strokeWidth="1.1" />
    {/* Left Wing Colonial Windows (2 rows x 3 columns) */}
    {[51, 63, 75].map((x, i) => (
      <g key={i}>
        <rect x={x} y="53" width="5" height="7" rx="0.8" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="0.7" />
        <line x1={x + 2.5} y1="53" x2={x + 2.5} y2="60" stroke="currentColor" strokeWidth="0.5" />
        <line x1={x} y1="56.5" x2={x + 5} y2="56.5" stroke="currentColor" strokeWidth="0.5" />
        <rect x={x} y="64" width="5" height="8" rx="0.8" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="0.7" />
        <line x1={x + 2.5} y1="64" x2={x + 2.5} y2="72" stroke="currentColor" strokeWidth="0.5" />
        <line x1={x} y1="68" x2={x + 5} y2="68" stroke="currentColor" strokeWidth="0.5" />
      </g>
    ))}

    {/* Right Building Wing */}
    {/* Roof Cornice & Gable */}
    <path d="M136 44 L176 48 L176 50 L136 47 Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1" />
    {/* Right Wing Facade */}
    <rect x="136" y="49" width="39" height="26.5" fill="currentColor" fillOpacity="0.09" stroke="currentColor" strokeWidth="1.1" />
    {/* Right Wing Colonial Windows (2 rows x 3 columns) */}
    {[142, 154, 166].map((x, i) => (
      <g key={i}>
        <rect x={x} y="53" width="5" height="7" rx="0.8" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="0.7" />
        <line x1={x + 2.5} y1="53" x2={x + 2.5} y2="60" stroke="currentColor" strokeWidth="0.5" />
        <line x1={x} y1="56.5" x2={x + 5} y2="56.5" stroke="currentColor" strokeWidth="0.5" />
        <rect x={x} y="64" width="5" height="8" rx="0.8" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="0.7" />
        <line x1={x + 2.5} y1="64" x2={x + 2.5} y2="72" stroke="currentColor" strokeWidth="0.5" />
        <line x1={x} y1="68" x2={x + 5} y2="68" stroke="currentColor" strokeWidth="0.5" />
      </g>
    ))}

    {/* Stepped Stone Terrace Plinth */}
    <rect x="38" y="75.5" width="144" height="3" rx="0.5" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1" />
    <rect x="32" y="78.5" width="156" height="3" rx="0.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="0.9" />

    {/* Central Academy Steps into Valley */}
    <path
      d="M100 81.5 L120 81.5 L124 93 L96 93 Z"
      fill="currentColor"
      fillOpacity="0.18"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    <line x1="99" y1="84.5" x2="121" y2="84.5" stroke="currentColor" strokeWidth="0.7" />
    <line x1="98" y1="87.5" x2="122" y2="87.5" stroke="currentColor" strokeWidth="0.7" />
    <line x1="97" y1="90.5" x2="123" y2="90.5" stroke="currentColor" strokeWidth="0.7" />

    {/* Terraced Hill Ground Contours */}
    <path
      d="M12 96 C45 92 85 91 125 93 C165 95 195 93 208 97"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M24 100 C60 97 100 97 140 98 C175 99 196 98 204 102"
      stroke="currentColor"
      strokeWidth="0.8"
      opacity="0.5"
    />
  </svg>
);

/**
 * Backwards-compatibility alias for ParliamentSilhouetteSVG pointing to the updated LBSNAA artwork.
 */
export const ParliamentSilhouetteSVG = LBSNAAHillsSilhouetteSVG;

