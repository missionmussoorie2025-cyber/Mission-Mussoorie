import React from 'react';
import { PEN_PALETTE as C } from '../../data/diagrams';
import {
  PenArrow,
  PenBullets,
  PenDefs,
  PenLegend,
  PenPaper,
  PenSection,
  PenTitle,
} from './SvgPrimitives';
import {
  DRIFT_PIECES,
  flatMapPath,
  INDIA_ANCHORS,
  IndiaSvgMap,
  projectFlatMap,
  projectIndia,
} from './OutsourcedMaps';

const DECCAN_STATES: Record<string, { fill: string; stroke?: string }> = {
  mh: { fill: '#E7D3BC', stroke: '#7C2D12' },
  gj: { fill: '#FDE68A', stroke: '#B45309' },
  mp: { fill: '#FEF3C7', stroke: '#B45309' },
};

function buildBeltPaths(coords: Array<[number, number]>): string {
  const pts = coords
    .map(([la, lo]) => projectFlatMap('pacific-belts', la, lo))
    .filter((p): p is [number, number] => Boolean(p));
  if (!pts.length) return '';
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const dx = Math.abs(pts[i][0] - pts[i - 1][0]);
    d += dx > 220
      ? ` M ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`
      : ` L ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
  }
  return d;
}

/* ============================================================================
 * 2.1 SEC 2: SEISMIC WAVES & SHADOW ZONES (P-WAVE 105-145 VS S-WAVE >105)
 * ============================================================================ */
export const DiagramSeismicShadowZones: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Seismic Waves & Shadow Zones: How Quakes X-Ray the Earth"
      mode="double-underline"
      accentColor={C.red}
    />

    <line x1="640" y1="80" x2="640" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: P-Wave Shadow Zone (105° - 145°) */}
    <PenSection x={36} y={96} num="1" title="P-Waves (Primary): Refract in Core (105°–145° Shadow)" underlineColor={C.blue} />

    <circle cx="320" cy="340" r="185" fill={C.blueFill} opacity="0.45" stroke={C.ink} strokeWidth="2.4" />
    <circle cx="320" cy="340" r="96" fill="url(#sand-pencil)" stroke={C.amberDark} strokeWidth="2.2" />
    <circle cx="320" cy="340" r="38" fill="#FCA5A5" stroke={C.redDark} strokeWidth="1.8" />
    {/* Epicentre */}
    <circle cx="320" cy="155" r="7" fill={C.red} stroke={C.ink} strokeWidth="1.6" />
    <text x="320" y="138" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      Earthquake Focus / Epicentre (0°)
    </text>

    {/* Curved P-wave paths */}
    <path d="M 320 155 Q 230 225 142 388" fill="none" stroke={C.blueDark} strokeWidth="2.4" markerEnd="url(#arrow-blue)" />
    <path d="M 320 155 Q 410 225 498 388" fill="none" stroke={C.blueDark} strokeWidth="2.4" markerEnd="url(#arrow-blue)" />
    <path d="M 320 155 L 278 258 L 260 402 L 222 496" fill="none" stroke={C.blue} strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#arrow-blue)" />
    <path d="M 320 155 L 362 258 L 380 402 L 418 496" fill="none" stroke={C.blue} strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#arrow-blue)" />
    <path d="M 320 155 L 320 524" fill="none" stroke={C.blue} strokeWidth="2" markerEnd="url(#arrow-blue)" />

    {/* Red Highlight Shadow Zone Arcs 105°–145° */}
    <path d="M 142 388 A 185 185 0 0 0 215 492" fill="none" stroke={C.red} strokeWidth="8" opacity="0.78" />
    <path d="M 498 388 A 185 185 0 0 1 425 492" fill="none" stroke={C.red} strokeWidth="8" opacity="0.78" />

    <g fontFamily="var(--font-pen)">
      <text x="128" y="458" textAnchor="end" fontSize="14.5" fontWeight="700" fill={C.redDark}>
        P-Shadow 105°–145°
      </text>
      <text x="512" y="458" fontSize="14.5" fontWeight="700" fill={C.redDark}>
        P-Shadow 105°–145°
      </text>
      <text x="320" y="556" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.blueDark}>
        P-Waves Received (145°–180°) via Core Refraction!
      </text>
      <text x="320" y="582" textAnchor="middle" fontSize="13.5" fill={C.inkSoft}>
        Longitudinal push-pull waves · Fastest · Pass Solids + Liquids + Gases
      </text>
    </g>

    {/* Right: S-Wave Shadow Zone (>105°) */}
    <PenSection x={668} y={96} num="2" title="S-Waves (Secondary): Blocked Beyond 105° (Liquid Proof!)" underlineColor={C.green} />

    <circle cx="960" cy="340" r="185" fill={C.greenFill} opacity="0.45" stroke={C.ink} strokeWidth="2.4" />
    <circle cx="960" cy="340" r="96" fill="#FDE68A" stroke={C.red} strokeWidth="2.6" />
    <circle cx="960" cy="155" r="7" fill={C.red} stroke={C.ink} strokeWidth="1.6" />
    <text x="960" y="138" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      Earthquake Focus / Epicentre (0°)
    </text>

    {/* S-wave paths curving through mantle, stopped at outer core */}
    <path d="M 960 155 Q 868 228 782 388" fill="none" stroke={C.greenDark} strokeWidth="2.4" markerEnd="url(#arrow-green)" />
    <path d="M 960 155 Q 1052 228 1138 388" fill="none" stroke={C.greenDark} strokeWidth="2.4" markerEnd="url(#arrow-green)" />
    <line x1="960" y1="155" x2="928" y2="246" stroke={C.red} strokeWidth="2.4" strokeDasharray="4 3" />
    <line x1="960" y1="155" x2="992" y2="246" stroke={C.red} strokeWidth="2.4" strokeDasharray="4 3" />

    {/* Full Red Bottom Shadow Arc (>105° to 180°) */}
    <path d="M 782 388 A 185 185 0 0 0 1138 388" fill="none" stroke={C.red} strokeWidth="8" opacity="0.78" />

    <g fontFamily="var(--font-pen)">
      <text x="960" y="336" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.redDark}>
        LIQUID OUTER CORE
      </text>
      <text x="960" y="356" textAnchor="middle" fontSize="13.5" fill={C.ink}>
        Blocks Transverse S-Waves!
      </text>
      <text x="960" y="556" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark}>
        Complete S-Wave Shadow Zone (&gt;105° — &gt;40% of Globe!)
      </text>
      <text x="960" y="582" textAnchor="middle" fontSize="13.5" fill={C.inkSoft}>
        Transverse shear waves · Pass SOLIDS ONLY · Never enter liquids!
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Body Waves (P & S) travel inside Earth; Surface Waves (Love & Rayleigh) roll along top causing max destruction.',
        'S-waves vanish beyond 105° because liquids have no shear rigidity — proving the Outer Core is molten.',
        'P-waves bend sharply at the Mantle–Core boundary (Gutenberg 2,900 km), leaving a 105°–145° shadow band.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.1 SEC 3: INTERNAL LAYERS & DISCONTINUITIES (MODELED ON REF #3 DEPTH CHART)
 * ============================================================================ */
export const DiagramEarthInterior: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Layers of the Earth, Lithosphere & Major Discontinuities"
      mode="box"
      accentColor={C.blueDark}
    />

    {/* Ref #3 Style Horizontal Depth Chart on Left (x=70..720) */}
    <PenSection x={44} y={96} num="1" title="Earth Depth Column (0 km Surface → 6,371 km Center)" underlineColor={C.brown} />

    {/* Column Box with Layered Pencil Shading + Mountain/Ocean Top Profile */}
    <g transform="translate(55, 118)">
      {/* Crust (5-70 km) */}
      <rect x="0" y="16" width="430" height="58" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      {/* Asthenosphere / Upper Mantle (to 400-660 km) */}
      <rect x="0" y="74" width="430" height="82" fill="url(#pencil-red)" stroke={C.ink} strokeWidth="2.2" />
      {/* Lower Mantle (to 2,900 km) */}
      <rect x="0" y="156" width="430" height="122" fill="#FDBA74" opacity="0.8" stroke={C.ink} strokeWidth="2.2" />
      {/* Outer Core (2,900 - 5,150 km) */}
      <rect x="0" y="278" width="430" height="114" fill="url(#magma-pencil)" stroke={C.ink} strokeWidth="2.2" />
      {/* Inner Core (5,150 - 6,371 km) */}
      <rect x="0" y="392" width="430" height="86" fill="#EF4444" opacity="0.72" stroke={C.ink} strokeWidth="2.2" />

      {/* Top Mountain (SIAL) & Ocean (SIMA) sketch on top edge */}
      <polygon points="15,16 58,-12 96,16" fill={C.brownShade} stroke={C.ink} strokeWidth="1.8" />
      <rect x="260" y="4" width="168" height="12" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.4" />
      <text x="58" y="4" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">SIAL</text>
      <text x="345" y="13" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">Ocean SIMA</text>

      {/* Inside Layer Labels */}
      <g fontFamily="var(--font-pen)" textAnchor="middle">
        <text x="215" y="48" fontSize="16" fontWeight="700" fill={C.ink}>1. CRUST (5–70 km · Granite + Basalt)</text>
        <text x="215" y="106" fontSize="15.5" fontWeight="700" fill={C.redDark}>2. ASTHENOSPHERE (Soft Magma Zone)</text>
        <text x="215" y="128" fontSize="13" fill={C.ink}>Plates glide here (Upper Mantle top is rigid!)</text>
        <text x="215" y="212" fontSize="17" fontWeight="700" fill={C.brown}>3. LOWER MANTLE (Solid Rock · to 2,900 km)</text>
        <text x="215" y="234" fontSize="13.5" fill={C.ink}>Mg–Fe Silicates · 83% of Earth’s Volume!</text>
        <text x="215" y="330" fontSize="17" fontWeight="700" fill="#FFFFFF">4. OUTER CORE (LIQUID Fe + Ni)</text>
        <text x="215" y="352" fontSize="13.5" fill="#FEF2F2">2,900–5,150 km · Generates Magnetic Shield!</text>
        <text x="215" y="434" fontSize="17" fontWeight="700" fill="#FFFFFF">5. INNER CORE (SOLID Fe + Ni)</text>
        <text x="215" y="454" fontSize="13" fill="#FEF2F2">5,150–6,371 km · Solid by extreme pressure</text>
      </g>

      {/* Blue Gel-Pen Depth Pointer Arrows on Right (Ref #3 style!) */}
      <PenArrow x1={482} y1={74} x2={436} y2={74} color={C.blueDark} width={2.4} marker="blue" />
      <text x="492" y="68" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">Moho Discontinuity</text>
      <text x="492" y="88" fontSize="13" fill={C.inkSoft} fontFamily="var(--font-pen)">(Crust ↔ Mantle · ~35 km)</text>

      <PenArrow x1={482} y1={278} x2={436} y2={278} color={C.red} width={2.4} marker="red" />
      <text x="492" y="272" fontSize="15.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">Gutenberg Discontinuity</text>
      <text x="492" y="292" fontSize="13" fill={C.inkSoft} fontFamily="var(--font-pen)">(Mantle ↔ Liquid Core · 2,900 km)</text>

      <PenArrow x1={482} y1={392} x2={436} y2={392} color={C.purpleDark} width={2.4} marker="purple" />
      <text x="492" y="386" fontSize="15.5" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">Lehmann Discontinuity</text>
      <text x="492" y="406" fontSize="13" fill={C.inkSoft} fontFamily="var(--font-pen)">(Liquid ↔ Solid Core · 5,150 km)</text>
    </g>

    {/* Right Panel: Prelims Traps & Direct vs Indirect Sources */}
    <line x1="785" y1="80" x2="785" y2="610" stroke={C.ink} strokeWidth="2" />
    <PenSection x={810} y={96} num="2" title="Lithosphere Trap & Sources of Proof" underlineColor={C.green} />

    <g transform="translate(814, 130)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="428" height="122" rx="7" fill={C.greenFill} stroke={C.green} strokeWidth="2" />
      <text x="16" y="28" fontSize="16" fontWeight="700" fill={C.greenDark}>
        Prelims Trap: Lithosphere ≠ Crust!
      </text>
      <text x="16" y="54" fontSize="14.5" fill={C.ink}>
        • <tspan fontWeight="700">Lithosphere (0–100 km)</tspan> = Crust + Uppermost SOLID Mantle
      </text>
      <text x="16" y="78" fontSize="14.5" fill={C.ink}>
        • Tectonic Plates are <tspan fontWeight="700" fill={C.redDark}>Lithospheric slabs</tspan> gliding over
      </text>
      <text x="26" y="98" fontSize="14.5" fill={C.ink}>
        the soft ductile <tspan fontWeight="700" fill={C.redDark}>Asthenosphere</tspan>!
      </text>

      <rect x="0" y="140" width="428" height="145" rx="7" fill={C.amberFill} stroke={C.amber} strokeWidth="1.8" />
      <text x="16" y="168" fontSize="16" fontWeight="700" fill={C.amberDark}>
        How Shallow Is Human Drilling?
      </text>
      <text x="16" y="196" fontSize="14.5" fill={C.ink}>
        • Deepest hole (Kola Superdeep, Russia): <tspan fontWeight="700" fill={C.redDark}>only 12 km</tspan>
      </text>
      <text x="16" y="222" fontSize="14.5" fill={C.ink}>
        • Earth’s radius: <tspan fontWeight="700" fill={C.blueDark}>6,371 km</tspan> (we scratched 0.2%!)
      </text>
      <text x="16" y="252" fontSize="13.5" fontWeight="700" fill={C.inkSoft}>
        Direct Sources: Mines, Deep Drilling &amp; Volcano magma
      </text>

      <PenLegend
        x={0}
        y={304}
        w={428}
        title="5 Discontinuities (Top → Bottom: C-M-R-G-L)"
        items={[
          { color: C.brown, label: 'Conrad (Upper ↔ Lower Crust)' },
          { color: C.blue, label: 'Moho (Crust ↔ Mantle)' },
          { color: C.amber, label: 'Repetti (Upper ↔ Lower Mantle)' },
          { color: C.red, label: 'Gutenberg (Mantle ↔ Outer Core, 2,900 km)' },
          { color: C.purple, label: 'Lehmann (Outer ↔ Inner Core, 5,150 km)' },
        ]}
      />
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Continental Crust (SIAL: Granite, thick 30–70 km) floats higher than Oceanic Crust (SIMA: Basalt, dense 5–10 km).',
        'Earthquakes & Gravity/Magnetic/Meteorite studies serve as our indirect X-ray into deep layers.',
        'Outer Core stays liquid despite heat, while Inner Core is solid Iron–Nickel due to crushing pressure.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.1 SEC 4/5: CONTINENTAL DRIFT (WEGENER) → CONVECTION → SEA-FLOOR SPREADING
 * ============================================================================ */
export const DiagramContinentalDriftSpreading: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Evolution of Plate Theory: Pangaea Drift → Convection → Sea-Floor Spreading"
      mode="double-underline"
      accentColor={C.green}
    />

    <line x1="640" y1="80" x2="640" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: Wegener's Continental Drift (1912) */}
    <PenSection x={36} y={96} num="1" title="Wegener’s Continental Drift (1912): Pangaea Split" underlineColor={C.green} />

    {/* Pangaea Sketch with Real Outsourced Continental Jigsaw Shapes */}
    <g transform="translate(46, 124)">
      <ellipse cx="140" cy="120" rx="128" ry="98" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.8" />
      <text x="140" y="36" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        PANTHALASSA (Mega-Ocean)
      </text>
      {/* Northern Laurasia: North America + Eurasia mass */}
      <g transform="translate(98, 72) scale(0.50) rotate(14)">
        <path d={DRIFT_PIECES.northAmerica} fill="url(#land-green)" stroke={C.ink} strokeWidth="3" />
      </g>
      <path d="M 142 52 Q 192 48 214 84 Q 186 108 140 98 Z" fill="url(#land-green)" stroke={C.ink} strokeWidth="1.7" />
      {/* Southern Gondwana: Brazil <-> W. Africa jig-saw fit + India + Antarctica + Australia */}
      <g transform="translate(106, 134) scale(0.56) rotate(8)">
        <path d={DRIFT_PIECES.southAmerica} fill="url(#sand-pencil)" stroke={C.ink} strokeWidth="2.8" />
      </g>
      <g transform="translate(152, 136) scale(0.56) rotate(-10)">
        <path d={DRIFT_PIECES.africa} fill="url(#sand-pencil)" stroke={C.ink} strokeWidth="2.8" />
      </g>
      <g transform="translate(174, 138) scale(0.055) rotate(-18)">
        <IndiaSvgMap fill={C.amberFill} stroke={C.ink} strokeWidth={8} showStates={false} />
      </g>
      <g transform="translate(132, 186) scale(0.46)">
        <path d={DRIFT_PIECES.antarctica} fill="#E0F2FE" stroke={C.ink} strokeWidth="2.8" />
      </g>
      <g transform="translate(194, 174) scale(0.54) rotate(22)">
        <path d={DRIFT_PIECES.australia} fill="url(#sand-pencil)" stroke={C.ink} strokeWidth="2.8" />
      </g>
      <text x="148" y="84" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">Laurasia (N)</text>
      <text x="150" y="160" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">Gondwana</text>
      <text x="230" y="114" fontSize="12" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">Tethys Sea</text>
      <text x="140" y="236" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        PANGAEA (~250 Ma) — Real Continent Fit
      </text>
    </g>

    {/* 5 Evidences List */}
    <g transform="translate(332, 126)" fontFamily="var(--font-pen)">
      <text x="0" y="16" fontSize="15.5" fontWeight="700" fill={C.greenDark} textDecoration="underline">
        Wegener’s 5 Evidences:
      </text>
      <text x="0" y="42" fontSize="14" fill={C.ink}>1. <tspan fontWeight="700" fill={C.blueDark}>Jig-saw Fit:</tspan> Brazil ↔ W. Africa bulge</text>
      <text x="0" y="68" fontSize="14" fill={C.ink}>2. <tspan fontWeight="700" fill={C.brown}>Same Age Rocks:</tspan> 2B-yr Brazil–Africa belts</text>
      <text x="0" y="94" fontSize="14" fill={C.ink}>3. <tspan fontWeight="700" fill={C.amberDark}>Tillite Glacial:</tspan> India, Africa, Australia</text>
      <text x="0" y="120" fontSize="14" fill={C.ink}>4. <tspan fontWeight="700" fill={C.redDark}>Placer Gold:</tspan> Ghana ore source in Brazil!</text>
      <text x="0" y="146" fontSize="14" fill={C.ink}>5. <tspan fontWeight="700" fill={C.greenDark}>Fossils:</tspan> Mesosaurus &amp; Glossopteris fern</text>
      <text x="0" y="180" fontSize="13.5" fontWeight="700" fill={C.redDark}>
        ✗ Why Rejected? Weak Pole-fleeing &amp; Tidal forces!
      </text>
      <text x="0" y="200" fontSize="13" fill={C.inkSoft}>
        (Note: Ortelius drew jig-saw idea back in 1596!)
      </text>
    </g>

    {/* Bottom Left: Arthur Holmes Convection Pot */}
    <g transform="translate(48, 396)">
      <text x="0" y="14" fontSize="16.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)" textDecoration="underline">
        Missing Engine Solved: Arthur Holmes Mantle Convection (1930s)
      </text>
      <rect x="10" y="34" width="540" height="145" rx="8" fill="url(#sand-pencil)" opacity="0.65" stroke={C.ink} strokeWidth="1.8" />
      {/* Rising central plume */}
      <PenArrow x1={280} y1={164} x2={280} y2={52} color={C.red} width={3} marker="red" />
      {/* Two curling convection loops */}
      <path d="M 272 54 Q 140 50 112 108 Q 105 162 246 164" fill="none" stroke={C.red} strokeWidth="2.4" markerEnd="url(#arrow-red)" />
      <path d="M 288 54 Q 420 50 448 108 Q 455 162 314 164" fill="none" stroke={C.red} strokeWidth="2.4" markerEnd="url(#arrow-red)" />
      <text x="280" y="114" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Radioactive Heat Rises → Drags Plates Sideways!
      </text>
    </g>

    {/* Right: Harry Hess Sea-Floor Spreading (1961) */}
    <PenSection x={668} y={96} num="2" title="Harry Hess Sea-Floor Spreading (1961) — 3 Proofs" underlineColor={C.blue} />

    {/* Sea-Floor Zebra Stripes Cross-Section */}
    <g transform="translate(675, 134)">
      {/* Ocean water */}
      <rect x="10" y="20" width="545" height="65" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.6" />
      {/* Symmetric Magnetic Zebra Bands spreading out */}
      {[
        { x: 25, w: 48, fill: C.blueFill, label: 'Old' },
        { x: 73, w: 55, fill: '#FFFFFF', label: '' },
        { x: 128, w: 58, fill: C.greenFill, label: 'Mid' },
        { x: 186, w: 68, fill: C.redFill, label: 'Young' },
        { x: 310, w: 68, fill: C.redFill, label: 'Young' },
        { x: 378, w: 58, fill: C.greenFill, label: 'Mid' },
        { x: 436, w: 55, fill: '#FFFFFF', label: '' },
        { x: 491, w: 54, fill: C.blueFill, label: 'Old' },
      ].map((b, i) => (
        <rect key={i} x={b.x} y="85" width={b.w} height="52" fill={b.fill} stroke={C.ink} strokeWidth="1.4" />
      ))}

      {/* Central Ridge Peak & Magma Chimney */}
      <polygon points="246,85 282,54 318,85" fill={C.redFill} stroke={C.ink} strokeWidth="2" />
      <polygon points="264,185 276,72 288,72 300,185" fill="url(#magma-pencil)" stroke={C.redDark} strokeWidth="1.8" />
      <PenArrow x1={282} y1={174} x2={282} y2={84} color={C.red} width={2.8} marker="red" />
      <PenArrow x1={242} y1={66} x2={155} y2={66} color={C.ink} width={2.4} marker="ink" />
      <PenArrow x1={322} y1={66} x2={410} y2={66} color={C.ink} width={2.4} marker="ink" />

      <text x="282" y="42" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Mid-Ocean Ridge Crest (0 Myr New Crust)
      </text>
      <text x="58" y="160" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        OLDER (&lt;200 Ma)
      </text>
      <text x="506" y="160" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        OLDER (&lt;200 Ma)
      </text>
    </g>

    {/* 3 Proofs & Timeline */}
    <g transform="translate(678, 326)" fontFamily="var(--font-pen)">
      <text x="0" y="16" fontSize="16" fontWeight="700" fill={C.blueDark} textDecoration="underline">
        3 Key Evidence Pillars of Sea-Floor Spreading:
      </text>
      <text x="0" y="44" fontSize="14.5" fill={C.ink}>
        1. <tspan fontWeight="700" fill={C.redDark}>Mirror Magnetic Zebra Stripes:</tspan> Equidistant rock bands match Earth’s polarity flips!
      </text>
      <text x="0" y="70" fontSize="14.5" fill={C.ink}>
        2. <tspan fontWeight="700" fill={C.greenDark}>Youth of Ocean Floor:</tspan> Ocean basalt &lt;200M yrs (Continents &gt;3,200M yrs!).
      </text>
      <text x="0" y="96" fontSize="14.5" fill={C.ink}>
        3. <tspan fontWeight="700" fill={C.blueDark}>Thin Sediments:</tspan> Very thin near ridge; thickens toward continents.
      </text>

      <rect x="0" y="122" width="564" height="122" rx="7" fill={C.purpleFill} stroke={C.purple} strokeWidth="1.8" />
      <text x="16" y="148" fontSize="15.5" fontWeight="700" fill={C.purpleDark}>
        Chronological Milestones (Prelims Sequence Trap!):
      </text>
      <text x="16" y="174" fontSize="14.5" fontWeight="700" fill={C.ink}>
        Ortelius (1596) → Wegener Drift (1912) → Holmes Convection (1930s)
      </text>
      <text x="16" y="198" fontSize="14.5" fontWeight="700" fill={C.blueDark}>
        → Hess Sea-Floor Spreading (1961) → Plate Tectonics (McKenzie/Morgan 1967)
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Wegener proved Pangaea once existed, but couldn’t explain the driving engine.',
        'Mantle convection cells rise beneath Mid-Ocean Ridges, creating new basaltic floor that spreads sideways.',
        'Old ocean crust plunges back into mantle at Deep-Sea Trenches — explaining why no ocean floor exceeds 200 Ma.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.1 SEC 7: TYPES OF PLATE BOUNDARIES (CLOSELY MODELED ON REF #2!)
 * ============================================================================ */
export const DiagramPlateBoundaries: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Types of Plate Boundaries"
      mode="box"
      accentColor={C.blueDark}
    />

    {/* Horizontal Ink Dividers for the 3 Numbered Horizontal Bands (Matches Ref #2!) */}
    <line x1="24" y1="262" x2="1256" y2="262" stroke={C.ink} strokeWidth="1.8" />
    <line x1="24" y1="452" x2="1256" y2="452" stroke={C.ink} strokeWidth="1.8" />

    {/* ① CONVERGENT BOUNDARY */}
    <PenSection x={38} y={96} num="1" title="Convergent Boundary (Destructive — Collision & Subduction)" underlineColor={C.red} />

    {/* Center-Left Ref #2 Sketch: Subducting slab, magma, volcano, mountains */}
    <g transform="translate(80, 108)">
      {/* Subducting Oceanic Left Plate bending down */}
      <path d="M 10 64 L 220 64 Q 260 66 318 134 L 288 144 Q 238 88 198 88 L 10 88 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <PenArrow x1={70} y1={76} x2={165} y2={76} color={C.ink} width={2.2} marker="ink" />
      <PenArrow x1={230} y1={82} x2={278} y2={122} color={C.ink} width={2.2} marker="ink" />

      {/* Overriding Continental Right Plate + Mountains + Volcano */}
      <path d="M 228 64 L 282 28 L 315 28 L 352 44 L 395 26 L 445 58 L 540 58 L 540 88 L 282 88 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <PenArrow x1={505} y1={72} x2={415} y2={72} color={C.ink} width={2.2} marker="ink" />

      {/* Orange/Red Magma Plume cutting up to volcano peak */}
      <path d="M 255 86 Q 282 118 308 138 L 316 96 Q 294 64 298 28 L 290 28 Q 286 64 255 86 Z" fill="url(#magma-pencil)" stroke={C.red} strokeWidth="1.6" />

      <g fontFamily="var(--font-pen)">
        <text x="155" y="28" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.blueDark}>Collision / Trench</text>
        <PenArrow x1={185} y1={32} x2={220} y2={58} color={C.ink} width={1.8} marker="ink" />

        <text x="435" y="18" fontSize="15" fontWeight="700" fill={C.brown}>Fold Mountains</text>
        <PenArrow x1={430} y1={20} x2={402} y2={34} color={C.ink} width={1.8} marker="ink" />

        <text x="125" y="128" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark}>Subduction Zone</text>
        <PenArrow x1={185} y1={124} x2={242} y2={112} color={C.ink} width={1.8} marker="ink" />

        <text x="355" y="126" fontSize="15" fontWeight="700" fill={C.red}>Magma &amp; Volcano</text>
        <PenArrow x1={350} y1={120} x2={316} y2={106} color={C.ink} width={1.8} marker="ink" />
      </g>
    </g>

    {/* Right-side Subtype Summary for Convergent */}
    <g transform="translate(685, 114)" fontFamily="var(--font-pen)">
      <text x="0" y="16" fontSize="15.5" fontWeight="700" fill={C.redDark}>3 Convergent Subtypes (Exam Crucial):</text>
      <text x="0" y="42" fontSize="14.5" fill={C.ink}>• <tspan fontWeight="700" fill={C.blueDark}>Ocean–Ocean:</tspan> Mariana Trench, Japan, Philippines</text>
      <text x="0" y="66" fontSize="14.5" fill={C.ink}>• <tspan fontWeight="700" fill={C.amberDark}>Ocean–Continent:</tspan> Andes, Peru–Chile Trench</text>
      <text x="0" y="90" fontSize="14.5" fill={C.ink}>• <tspan fontWeight="700" fill={C.greenDark}>Continent–Continent:</tspan> Himalayas (No subduction → No volcanoes!)</text>
      <text x="0" y="116" fontSize="14" fontWeight="700" fill={C.redDark}>Quakes: Shallow → Deep (Wadati–Benioff 700 km!)</text>
    </g>

    {/* ② DIVERGENT BOUNDARY */}
    <PenSection x={38} y={294} num="2" title="Divergent Boundary (Constructive — Sea-Floor Spreading)" underlineColor={C.blue} />

    <g transform="translate(80, 308)">
      {/* Blue Ocean Shading above seafloor */}
      <rect x="10" y="34" width="520" height="44" fill="url(#ocean-wash)" />
      {/* Magma Pillow Rising in Center */}
      <path d="M 210 124 Q 268 42 326 124 Z" fill="url(#magma-pencil)" stroke={C.red} strokeWidth="1.6" />
      {/* Two Plates Pulling Apart */}
      <path d="M 10 68 L 236 68 L 266 50 L 262 66 L 228 88 L 10 88 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <path d="M 530 68 L 304 68 L 274 50 L 278 66 L 312 88 L 530 88 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <PenArrow x1={120} y1={78} x2={52} y2={78} color={C.ink} width={2.2} marker="ink" />
      <PenArrow x1={420} y1={78} x2={488} y2={78} color={C.ink} width={2.2} marker="ink" />

      <g fontFamily="var(--font-pen)">
        <text x="115" y="20" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.blueDark}>Sea-Floor Spreading</text>
        <PenArrow x1={125} y1={24} x2={138} y2={58} color={C.ink} width={1.8} marker="ink" />

        <text x="395" y="20" fontSize="15" fontWeight="700" fill={C.ink}>Mid-Ocean Ridge</text>
        <PenArrow x1={388} y1={20} x2={278} y2={48} color={C.ink} width={1.8} marker="ink" />

        <text x="355" y="118" fontSize="15" fontWeight="700" fill={C.redDark}>Rising Basalt Magma</text>
        <PenArrow x1={348} y1={114} x2={294} y2={92} color={C.ink} width={1.8} marker="ink" />
      </g>
    </g>

    <g transform="translate(685, 314)" fontFamily="var(--font-pen)">
      <text x="0" y="16" fontSize="15.5" fontWeight="700" fill={C.blueDark}>Plates Pull Apart → New Crust Created:</text>
      <text x="0" y="42" fontSize="14.5" fill={C.ink}>• <tspan fontWeight="700">Mid-Atlantic Ridge:</tspan> Widens Atlantic Ocean (~2.5 cm/yr)</text>
      <text x="0" y="66" fontSize="14.5" fill={C.ink}>• <tspan fontWeight="700">East African Rift Valley &amp; Red Sea:</tspan> Splitting Africa!</text>
      <text x="0" y="92" fontSize="14" fontWeight="700" fill={C.redDark}>✗ UPSC Trap: Deep trenches are NEVER at divergent ridges!</text>
    </g>

    {/* ③ TRANSFORM BOUNDARY (3D Slab Block Modeled on Ref #2!) */}
    <PenSection x={38} y={484} num="3" title="Transform Boundary (Conservative — Lateral Shear)" underlineColor={C.purple} />

    <g transform="translate(105, 496)">
      {/* 3D Top + Front + Side Slab */}
      <polygon points="100,14 405,14 345,76 40,76" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <rect x="40" y="76" width="305" height="26" fill="#C8A882" stroke={C.ink} strokeWidth="2" />
      <polygon points="345,76 405,14 405,40 345,102" fill="#A6825B" stroke={C.ink} strokeWidth="2" />
      {/* Jagged Red Fault Line cutting diagonally across center */}
      <polyline points="262,14 242,26 250,36 220,52 228,60 198,76 198,102" fill="none" stroke={C.red} strokeWidth="3" />
      {/* Sliding Opposing Arrows */}
      <PenArrow x1={170} y1={24} x2={118} y2={62} color={C.ink} width={2.8} marker="ink" />
      <PenArrow x1={275} y1={62} x2={326} y2={24} color={C.ink} width={2.8} marker="ink" />

      <g fontFamily="var(--font-pen)">
        <text x="-20" y="40" fontSize="15" fontWeight="700" fill={C.ink}>Sliding Plates</text>
        <PenArrow x1={62} y1={36} x2={105} y2={44} color={C.ink} width={1.8} marker="ink" />

        <text x="348" y="8" fontSize="15" fontWeight="700" fill={C.redDark}>Fault Line</text>
        <PenArrow x1={342} y1={6} x2={274} y2={16} color={C.ink} width={1.8} marker="ink" />

        <text x="275" y="114" fontSize="15" fontWeight="700" fill={C.redDark}>Earthquake Zone (Locked Stress)</text>
        <PenArrow x1={266} y1={110} x2={204} y2={92} color={C.ink} width={1.8} marker="ink" />
      </g>
    </g>

    <g transform="translate(685, 502)" fontFamily="var(--font-pen)">
      <text x="0" y="16" fontSize="15.5" fontWeight="700" fill={C.purpleDark}>Sideways Grinding → Crust Neither Created Nor Destroyed:</text>
      <text x="0" y="44" fontSize="14.5" fill={C.ink}>• <tspan fontWeight="700">San Andreas Fault</tspan> (California) &amp; <tspan fontWeight="700">Alpine Fault</tspan> (New Zealand)</text>
      <text x="0" y="68" fontSize="14.5" fill={C.ink}>• Mostly found perpendicular to mid-ocean ridges on seafloors</text>
      <text x="0" y="92" fontSize="14.5" fontWeight="700" fill={C.redDark}>• Causes fierce shallow earthquakes · Zero volcanism!</text>
    </g>

    <line x1="28" y1="628" x2="1252" y2="628" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={658}
      bullets={[
        'Divergent = New crust (Mid-Ocean Ridges) · Convergent = Subduction/Collision (Trenches & Fold Mtns).',
        'Transform = Sideways slip (San Andreas); crust area stays conserved with intense shallow quakes.',
        'Global Fold Mtns, Quakes & Volcanoes overlap along active convergent plate edges.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.1 SEC 8/9: MANTLE PLUMES (HAWAII) & INDIAN PLATE DRIFT (REUNION → HIMALAYAS)
 * ============================================================================ */
export const DiagramHotspotsIndianPlate: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Mantle Plume Hotspots & Journey of the Indian Plate"
      mode="double-underline"
      accentColor={C.amber}
    />

    <line x1="600" y1="80" x2="600" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: Fixed Hotspot + Moving Plate (Hawaii) */}
    <PenSection x={36} y={96} num="1" title="Mantle Plume Hotspot Conveyor (Mains 2018)" underlineColor={C.red} />

    <g transform="translate(52, 140)">
      {/* Ocean surface */}
      <rect x="10" y="135" width="500" height="58" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.6" />
      {/* Moving Lithospheric Plate */}
      <rect x="10" y="193" width="500" height="54" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2" />
      <PenArrow x1={380} y1={220} x2={125} y2={220} color={C.blueDark} width={3} marker="blue" />
      <text x="255" y="240" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Pacific Plate Moves NW →
      </text>

      {/* Stationary Hot Plume */}
      <path d="M 390 420 Q 375 330 400 247 L 435 247 Q 460 330 445 420 Z" fill="url(#magma-pencil)" stroke={C.red} strokeWidth="2" />
      <text x="418" y="348" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
        Fixed Mantle Plume
      </text>
      <text x="418" y="366" textAnchor="middle" fontSize="12.5" fill="#FEF2F2" fontFamily="var(--font-pen)">
        (Stationary!)
      </text>

      {/* Chain of Islands getting older away from plume */}
      <polygon points="390,193 418,98 446,193" fill={C.redFill} stroke={C.red} strokeWidth="2.2" />
      <path d="M 418 96 Q 408 70 434 62 Q 445 78 418 96" fill="#E2E8F0" stroke={C.ink} strokeWidth="1.3" />
      <text x="418" y="50" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Active (Hawaii)
      </text>

      <polygon points="270,193 295,126 320,193" fill={C.brownFill} stroke={C.ink} strokeWidth="1.8" />
      <text x="295" y="114" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Maui (Older)
      </text>

      <polygon points="155,193 175,152 195,193" fill={C.brownFill} stroke={C.ink} strokeWidth="1.6" />
      <text x="175" y="140" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Oahu (Extinct)
      </text>

      <polygon points="62,193 78,172 94,193" fill={C.brownShade} stroke={C.ink} strokeWidth="1.5" />
      <text x="78" y="160" textAnchor="middle" fontSize="13" fill={C.inkSoft} fontFamily="var(--font-pen)">
        Seamount
      </text>

      <text x="255" y="452" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Why Volcanoes Form Mid-Plate (Far from Plate Boundaries)!
      </text>
    </g>

    {/* Right: Indian Plate Voyage (140 Ma → Present) */}
    <PenSection x={628} y={96} num="2" title="Indian Plate Voyage: Gondwana → Réunion Plume → Himalayas" underlineColor={C.green} />

    <g transform="translate(650, 126)">
      {/* Gondwana Africa + Madagascar anchor on SW Indian Ocean */}
      <g transform="translate(46, 360) scale(0.95)">
        <path d={DRIFT_PIECES.africa} fill={C.brownFill} stroke={C.ink} strokeWidth="1.8" opacity="0.7" />
      </g>
      <g transform="translate(106, 378) scale(0.95)">
        <path d={DRIFT_PIECES.madagascar} fill={C.amberFill} stroke={C.ink} strokeWidth="1.6" />
      </g>

      {/* Eurasia Mass at Top */}
      <path d="M 40 24 L 540 24 Q 560 95 450 105 Q 290 118 140 96 Q 30 92 40 24 Z" fill={C.brownFill} stroke={C.ink} strokeWidth="2" />
      <text x="290" y="64" textAnchor="middle" fontSize="17" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
        EURASIAN PLATE (North)
      </text>
      <text x="290" y="128" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        ← TETHYS SEA Squeezed into Folded HIMALAYAS (40–50 Ma) →
      </text>

      {/* Equator line */}
      <line x1="20" y1="275" x2="570" y2="275" stroke={C.inkMuted} strokeWidth="1.5" strokeDasharray="5 4" />
      <text x="565" y="268" textAnchor="end" fontSize="12.5" fontWeight="700" fill={C.inkSoft} fontFamily="var(--font-pen)">
        Equator (0°)
      </text>

      {/* Stage 1: Southern Position ~100 Ma (Real India outline breaking off Madagascar) */}
      <g transform="translate(112, 336) scale(0.16) rotate(-26)">
        <IndiaSvgMap fill={C.blueFill} stroke={C.blue} strokeWidth={8} strokeDasharray="16 10" showStates={false} />
      </g>
      <text x="170" y="465" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        1) ~100–140 Ma: Broke from Gondwana
      </text>

      {/* Stage 2: Reunion Hotspot ~66 Ma */}
      <circle cx="242" cy="306" r="22" fill="url(#magma-pencil)" stroke={C.red} strokeWidth="2" />
      <g transform="translate(194, 214) scale(0.17) rotate(-14)">
        <IndiaSvgMap fill={C.amberFill} stroke={C.amberDark} strokeWidth={8} showStates={false} />
      </g>
      <PenArrow x1={182} y1={372} x2={228} y2={326} color={C.blue} width={2.4} marker="blue" />
      <text x="358" y="314" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        2) ~66 Ma: Crossed Réunion Hotspot!
      </text>
      <text x="358" y="334" fontSize="13.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        → Poured Deccan Traps Basalt (Black Soil!)
      </text>

      {/* Stage 3: Present Collision */}
      <g transform="translate(335, 114) scale(0.19)">
        <IndiaSvgMap fill="url(#land-green)" stroke={C.greenDark} strokeWidth={7} showStates={false} />
      </g>
      <PenArrow x1={270} y1={242} x2={345} y2={198} color={C.greenDark} width={2.8} marker="green" />
      <text x="472" y="176" fontSize="14" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        3) Still Pushing N
      </text>
      <text x="472" y="194" fontSize="13" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        (~5 cm/yr!)
      </text>
      <text x="472" y="214" fontSize="12" fill={C.ink} fontFamily="var(--font-pen)">
        E: Andaman Subduction
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Mantle plumes stay fixed while tectonic plates drift over them, building island chains like Hawaii & Réunion.',
        'Passing over the Réunion hotspot (~66 Ma) created India’s Deccan Trap basalt plateaus & Black Cotton Soil.',
        'Northward C–C collision folded Tethys sediments into the Himalayas; eastern margin subducts at Andaman.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.2 SEC 2: FOUR TYPES OF VOLCANOES
 * ============================================================================ */
export const DiagramVolcanoTypes: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Four Major Types of Volcanoes & Eruption Chemistry"
      mode="double-underline"
      accentColor={C.red}
    />

    <line x1="640" y1="80" x2="640" y2="615" stroke={C.ink} strokeWidth="1.8" />
    <line x1="24" y1="352" x2="1256" y2="352" stroke={C.ink} strokeWidth="1.8" />

    {/* 1. Shield */}
    <PenSection x={38} y={96} num="1" title="Shield Volcano (Gentle Broad Dome)" underlineColor={C.amber} />
    <g transform="translate(65, 118)">
      <path d="M 30 148 Q 185 78 340 148 Z" fill={C.amberFill} stroke={C.ink} strokeWidth="2.2" />
      <path d="M 176 112 L 176 165 L 194 165 L 194 112" fill="url(#magma-pencil)" stroke={C.red} strokeWidth="1.8" />
      <PenArrow x1={170} y1={108} x2={108} y2={128} color={C.red} width={2.2} marker="red" />
      <PenArrow x1={200} y1={108} x2={262} y2={128} color={C.red} width={2.2} marker="red" />
      <g fontFamily="var(--font-pen)">
        <text x="360" y="60" fontSize="15" fontWeight="700" fill={C.amberDark}>Ex: Mauna Loa (Hawaii)</text>
        <text x="360" y="84" fontSize="13.5" fill={C.ink}>• Thin, runny basalt lava</text>
        <text x="360" y="106" fontSize="13.5" fill={C.ink}>• Travels far → wide gentle slope</text>
        <text x="360" y="128" fontSize="13.5" fontWeight="700" fill={C.greenDark}>• Low silica · Mild flow!</text>
      </g>
    </g>

    {/* 2. Composite */}
    <PenSection x={668} y={96} num="2" title="Composite / Stratovolcano (Explosive Cone)" underlineColor={C.red} />
    <g transform="translate(680, 118)">
      {/* Ash Cloud */}
      <path d="M 160 56 Q 135 28 175 22 Q 202 8 228 28 Q 252 34 220 56 Z" fill="#CBD5E1" stroke={C.ink} strokeWidth="1.8" />
      <polygon points="50,152 174,56 198,56 322,152" fill={C.redFill} stroke={C.ink} strokeWidth="2.2" />
      <line x1="186" y1="56" x2="186" y2="165" stroke={C.red} strokeWidth="6" />
      <text x="186" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Alternating Ash + Lava Layers
      </text>
      <g fontFamily="var(--font-pen)">
        <text x="342" y="60" fontSize="15" fontWeight="700" fill={C.redDark}>Ex: Mt Fuji · Vesuvius</text>
        <text x="342" y="82" fontSize="13.5" fontWeight="700" fill={C.redDark}>  Mt Tungurahua (Ecuador!)</text>
        <text x="342" y="106" fontSize="13.5" fill={C.ink}>• Thick sticky high-silica lava</text>
        <text x="342" y="128" fontSize="13.5" fill={C.ink}>• Traps gas → Violent blasts</text>
      </g>
    </g>

    {/* 3. Caldera */}
    <PenSection x={38} y={384} num="3" title="Caldera (Collapsed Explosive Crater Lake)" underlineColor={C.purple} />
    <g transform="translate(65, 408)">
      <path d="M 35 152 L 105 78 L 138 118 L 234 118 L 267 78 L 337 152 Z" fill={C.purpleFill} stroke={C.ink} strokeWidth="2.2" />
      <ellipse cx="186" cy="112" rx="52" ry="12" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.6" />
      <g fontFamily="var(--font-pen)">
        <text x="360" y="64" fontSize="15" fontWeight="700" fill={C.purpleDark}>Ex: Lake Toba (Sumatra)</text>
        <text x="360" y="88" fontSize="13.5" fill={C.ink}>• Chamber empties during blast</text>
        <text x="360" y="110" fontSize="13.5" fill={C.ink}>• Peak caves inward into itself</text>
        <text x="360" y="132" fontSize="13.5" fontWeight="700" fill={C.blueDark}>• Most explosive of all types!</text>
      </g>
    </g>

    {/* 4. Flood Basalt Traps */}
    <PenSection x={668} y={384} num="4" title="Flood Basalt Province (Stepped Lava Plateau)" underlineColor={C.brown} />
    <g transform="translate(680, 408)">
      <rect x="44" y="84" width="270" height="22" fill={C.greenFill} stroke={C.ink} strokeWidth="1.8" />
      <rect x="34" y="106" width="290" height="22" fill={C.amberFill} stroke={C.ink} strokeWidth="1.8" />
      <rect x="24" y="128" width="310" height="24" fill={C.brownFill} stroke={C.ink} strokeWidth="1.8" />
      <line x1="179" y1="84" x2="179" y2="165" stroke={C.red} strokeWidth="5" />
      <g fontFamily="var(--font-pen)">
        <text x="352" y="64" fontSize="15" fontWeight="700" fill={C.brown}>Ex: Deccan Traps (~66 Ma)</text>
        <text x="352" y="88" fontSize="13.5" fill={C.ink}>• Long crustal fissures pour sheets</text>
        <text x="352" y="110" fontSize="13.5" fill={C.ink}>• Step-like stairs (&apos;Trappa&apos;)</text>
        <text x="352" y="132" fontSize="13.5" fontWeight="700" fill={C.greenDark}>• Weathers into Black Soil!</text>
      </g>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'UPSC 2024 Q3: Pyroclastic debris, ash/dust, Nitrogen & Sulphur compounds (SO₂) erupt from volcanoes.',
        'UPSC 2026 Q31: High-altitude SO₂ reflects sunlight, causing temporary global surface cooling (~1–2 yrs).',
        'States: Active (Barren Island, Etna), Dormant (Narcondam, Fuji), Extinct (Kilimanjaro / Popa).',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.2 SEC 3/5: INTRUSIVE PLUTONIC FORMS & VOLCANOES OF INDIA
 * ============================================================================ */
export const DiagramIntrusiveVolcanicIndia: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Intrusive Volcanic Landforms (Sill vs. Dyke) & Indian Volcanoes"
      mode="double-underline"
      accentColor={C.brown}
    />

    <line x1="755" y1="80" x2="755" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: Intrusive Crust Cross-Section */}
    <PenSection x={36} y={96} num="1" title="Intrusive (Plutonic) Bodies Inside Crust" underlineColor={C.red} />

    <g transform="translate(46, 128)">
      {/* Rock Strata Background */}
      <rect x="10" y="65" width="675" height="395" rx="6" fill="url(#rock-brown)" opacity="0.55" stroke={C.ink} strokeWidth="2.2" />
      <line x1="10" y1="150" x2="685" y2="150" stroke={C.inkSoft} strokeWidth="1.5" strokeDasharray="6 4" />
      <line x1="10" y1="238" x2="685" y2="238" stroke={C.inkSoft} strokeWidth="1.5" strokeDasharray="6 4" />
      <line x1="10" y1="326" x2="685" y2="326" stroke={C.inkSoft} strokeWidth="1.5" strokeDasharray="6 4" />

      {/* Batholith (Massive Deep Granite Dome) */}
      <path d="M 65 460 Q 225 320 430 460 Z" fill="url(#magma-pencil)" stroke={C.ink} strokeWidth="2.2" />
      <text x="235" y="426" textAnchor="middle" fontSize="16.5" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
        BATHOLITH (Huge Deep Cooled Dome)
      </text>

      {/* Laccolith (Mushroom dome lifting upper beds) */}
      <path d="M 275 238 Q 355 162 435 238 Z" fill="#FB923C" stroke={C.ink} strokeWidth="2" />
      <line x1="355" y1="238" x2="355" y2="392" stroke={C.red} strokeWidth="8" />
      <text x="355" y="156" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        LACCOLITH (Dome + Feeder Pipe)
      </text>

      {/* Sill (Horizontal Parallel Sheet) */}
      <rect x="462" y="232" width="176" height="14" rx="2" fill={C.blueDark} stroke={C.ink} strokeWidth="1.6" />
      <text x="550" y="220" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        SILL (Horizontal ALONG Beds!)
      </text>

      {/* Dyke (Vertical Wall Cutting Across Beds + Surface Volcano!) */}
      <rect x="555" y="65" width="16" height="335" fill={C.red} stroke={C.ink} strokeWidth="1.8" />
      <polygon points="525,65 563,24 601,65" fill={C.redFill} stroke={C.ink} strokeWidth="2" />
      <text x="563" y="14" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Extrusive Cone
      </text>
      <text x="630" y="132" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        DYKE (Vertical
      </text>
      <text x="630" y="150" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        ACROSS Beds!)
      </text>

      {/* Phacolith (Wave crest) & Lopolith (Saucer basin) */}
      <path d="M 55 150 Q 125 104 195 150" fill="none" stroke={C.purple} strokeWidth="10" strokeLinecap="round" />
      <text x="125" y="102" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        PHACOLITH (Fold Wave)
      </text>

      <path d="M 425 326 Q 515 372 605 326" fill="none" stroke={C.greenDark} strokeWidth="10" strokeLinecap="round" />
      <text x="515" y="384" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        LOPOLITH (Saucer Bowl)
      </text>
    </g>

    {/* Right: India's Volcanoes Map */}
    <PenSection x={782} y={96} num="2" title="Volcanoes of India (UPSC 2018 Q85)" underlineColor={C.green} />

    <g transform="translate(836, 122) scale(0.46)">
      <IndiaSvgMap
        fill="url(#land-green)"
        highlightStates={DECCAN_STATES}
        stroke={C.ink}
        strokeWidth={2.8}
        stateStrokeWidth={1.1}
      />
      {/* Deccan Traps Label over Maharashtra Plateau */}
      {(() => {
        const dec = projectIndia(19.6, 75.8);
        return (
          <text x={dec.x} y={dec.y + 8} textAnchor="middle" fontSize="24" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
            Deccan Traps
          </text>
        );
      })()}

      {/* Dhinodhar (Kutch, Gujarat) */}
      <circle cx={INDIA_ANCHORS.dhinodhar.x} cy={INDIA_ANCHORS.dhinodhar.y} r="9" fill={C.amber} stroke={C.ink} strokeWidth="2.4" />
      <text x={INDIA_ANCHORS.dhinodhar.x - 16} y={INDIA_ANCHORS.dhinodhar.y - 16} textAnchor="end" fontSize="22" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        Dhinodhar
      </text>

      {/* Tosham (Haryana) */}
      <circle cx={INDIA_ANCHORS.tosham.x} cy={INDIA_ANCHORS.tosham.y} r="9" fill={C.amber} stroke={C.ink} strokeWidth="2.4" />
      <text x={INDIA_ANCHORS.tosham.x - 16} y={INDIA_ANCHORS.tosham.y - 10} textAnchor="end" fontSize="22" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        Tosham
      </text>

      {/* Andaman Arc: Port Blair reference + Barren Island & Narcondam */}
      <circle cx={INDIA_ANCHORS.portBlair.x} cy={INDIA_ANCHORS.portBlair.y} r="5.5" fill={C.ink} />
      <circle cx={INDIA_ANCHORS.barrenIsland.x} cy={INDIA_ANCHORS.barrenIsland.y} r="10.5" fill={C.red} stroke="#FFFFFF" strokeWidth="2.4" />
      <text x={INDIA_ANCHORS.barrenIsland.x + 18} y={INDIA_ANCHORS.barrenIsland.y + 10} fontSize="24" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Barren Is. (ACTIVE!)
      </text>
      <circle cx={INDIA_ANCHORS.narcondam.x} cy={INDIA_ANCHORS.narcondam.y} r="9.5" fill={C.purple} stroke="#FFFFFF" strokeWidth="2.2" />
      <text x={INDIA_ANCHORS.narcondam.x + 18} y={INDIA_ANCHORS.narcondam.y - 6} fontSize="22" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        Narcondam (Dormant)
      </text>
    </g>

    <g transform="translate(782, 470)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="460" height="126" rx="7" fill={C.redFill} stroke={C.red} strokeWidth="1.8" />
      <text x="14" y="24" fontSize="15" fontWeight="700" fill={C.redDark}>
        UPSC 2018 Q85 Fact-Check on Barren Island:
      </text>
      <text x="14" y="48" fontSize="13.5" fill={C.ink}>
        ✓ India’s ONLY active volcano (Andaman Sea · 1991, 2005, 2017)
      </text>
      <text x="14" y="70" fontSize="13.5" fill={C.ink}>
        ✗ Located ~140 km NORTH-EAST of Port Blair (NOT west of Nicobar!)
      </text>
      <text x="14" y="92" fontSize="13.5" fill={C.ink}>
        ✗ Last eruption was in 2017 — NOT 1991!
      </text>
      <text x="14" y="114" fontSize="13" fontWeight="700" fill={C.blueDark}>
        Maharashtra Dykes served as magma feeders for Deccan Traps lava!
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Deep slow cooling makes large crystals (Granite Batholiths); surface quick cooling makes fine-grained Basalt.',
        'Memory Key: SILLS sit flat parallel to beds; DYKES cut vertically across rock strata like walls.',
        'Barren Island & Narcondam sit above the Burma–India oceanic subduction arc in the Andaman Sea.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.2 SEC 4/7/9: GLOBAL VOLCANO-QUAKE BELTS, TSUNAMI & LIQUEFACTION
 * ============================================================================ */
export const DiagramWorldVolcanoQuakeBelts: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Global Volcano & Earthquake Belts, Soil Liquefaction & Tsunamis"
      mode="double-underline"
      accentColor={C.red}
    />

    <line x1="720" y1="80" x2="720" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: World Schematic Ring of Fire + Alpine-Himalayan Belt */}
    <PenSection x={36} y={96} num="1" title="Three Major Seismic & Volcanic Belts of the World" underlineColor={C.red} />

    <g transform="translate(38, 128)">
      <defs>
        <clipPath id="world-belts-clip">
          <rect x="0" y="0" width="654" height="310" rx="8" />
        </clipPath>
      </defs>
      {/* Sea backdrop + Real World Atlas Landmasses centered on Pacific (160° E) */}
      <rect x="0" y="0" width="654" height="310" rx="8" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.8" />
      <g clipPath="url(#world-belts-clip)">
        <path d={flatMapPath('pacific-belts').gratPath} fill="none" stroke="#64748B" strokeWidth="0.6" strokeDasharray="2 2" opacity="0.45" />
        <path d={flatMapPath('pacific-belts').landPath} fill="url(#land-green)" stroke={C.greenDark} strokeWidth="0.95" />

        {/* 1. Circum-Pacific Ring of Fire (True Geographic Coordinates) */}
        <path
          d={buildBeltPaths([
            [-42, 174],
            [-21, -175],
            [-6, 150],
            [-5, 130],
            [14, 122],
            [35, 140],
            [53, 160],
            [53, -172],
            [60, -150],
            [46, -122],
            [19, -98],
            [-1, -78],
            [-22, -68],
            [-53, -72],
          ])}
          fill="none"
          stroke={C.red}
          strokeWidth="3.4"
          strokeDasharray="7 4"
          strokeLinecap="round"
        />

        {/* 2. Alpine-Himalayan Belt (True Coordinates) */}
        <path
          d={buildBeltPaths([
            [36, -6],
            [41, 14],
            [38, 28],
            [37, 45],
            [35, 72],
            [29, 85],
            [24, 94],
            [12, 94],
            [-2, 100],
            [-8, 118],
          ])}
          fill="none"
          stroke={C.amberDark}
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* 3. East African Rift / Mid-Oceanic Ridge segments */}
        <path
          d={buildBeltPaths([
            [12, 41],
            [0, 36],
            [-14, 34],
          ])}
          fill="none"
          stroke={C.blueDark}
          strokeWidth="3"
          strokeDasharray="4 3"
        />
        <path
          d={buildBeltPaths([
            [65, -19],
            [45, -28],
            [18, -45],
            [-12, -14],
            [-45, -15],
          ])}
          fill="none"
          stroke={C.blueDark}
          strokeWidth="2.8"
          strokeDasharray="4 3"
        />

        {/* Key Volcano Pinpoints */}
        {[
          { lat: 35.3, lon: 138.7, name: 'Fuji' },
          { lat: 15.1, lon: 120.3, name: 'Pinatubo' },
          { lat: 2.6, lon: 98.8, name: 'Toba' },
          { lat: 40.8, lon: 14.4, name: 'Vesuvius' },
          { lat: -1.5, lon: -78.4, name: 'Tungurahua' },
          { lat: 19.5, lon: -155.6, name: 'Hawaii' },
        ].map((v) => {
          const pt = projectFlatMap('pacific-belts', v.lat, v.lon);
          if (!pt) return null;
          return (
            <g key={v.name}>
              <circle cx={pt[0]} cy={pt[1]} r="4" fill={C.red} stroke="#FFFFFF" strokeWidth="1.2" />
              <text x={pt[0] + 6} y={pt[1] + 4} fontSize="11" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
                {v.name}
              </text>
            </g>
          );
        })}
      </g>
      <rect x="0" y="0" width="654" height="310" rx="8" fill="none" stroke={C.blue} strokeWidth="1.8" />

      <text x="328" y="148" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        PACIFIC RING OF FIRE
      </text>
      <text x="328" y="167" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        (~75% Volcanoes · ~80% Strong Quakes!)
      </text>
      <text x="128" y="84" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        Alpine–Himalayan (~21%)
      </text>
      <text x="636" y="128" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Mid-Atlantic
      </text>
    </g>

    {/* Bottom Left: Focus vs Epicentre + Scales */}
    <g transform="translate(42, 456)" fontFamily="var(--font-pen)">
      <text x="0" y="16" fontSize="15.5" fontWeight="700" fill={C.blueDark} textDecoration="underline">
        Earthquake Terms &amp; Scales:
      </text>
      <text x="0" y="44" fontSize="14.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.redDark}>Focus (Hypocentre):</tspan> Underground rupture point (rock snaps along fault)
      </text>
      <text x="0" y="68" fontSize="14.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.blueDark}>Epicentre:</tspan> Point on surface directly above Focus (strongest shaking)
      </text>
      <text x="0" y="92" fontSize="14.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.greenDark}>Richter / Moment Magnitude (Mw):</tspan> Energy released (Log scale: +1 = ~32× energy!)
      </text>
      <text x="0" y="116" fontSize="14.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.purpleDark}>Mercalli Scale (I–XII):</tspan> Visible surface damage &amp; intensity felt
      </text>
      <text x="0" y="140" fontSize="13.5" fontWeight="700" fill={C.amberDark}>
        • Human-Induced Quakes: Koyna Dam (1967, Reservoir) · Fracking wastewater
      </text>
    </g>

    {/* Right Top: Soil Liquefaction */}
    <PenSection x={744} y={96} num="2" title="Soil Liquefaction (1934 Bihar–Nepal Slump)" underlineColor={C.amber} />
    <g transform="translate(752, 128)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="490" height="162" rx="7" fill={C.amberFill} opacity="0.55" stroke={C.amber} strokeWidth="1.8" />
      {/* Normal solid sand vs Liquefied tilting building */}
      <rect x="24" y="68" width="165" height="62" fill="#E7D3BC" stroke={C.ink} strokeWidth="1.6" />
      <rect x="78" y="24" width="54" height="44" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
      <text x="106" y="148" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>Before: Solid Sand Grains</text>

      <PenArrow x1={202} y1={84} x2={252} y2={84} color={C.red} width={2.4} marker="red" />

      <rect x="270" y="68" width="195" height="62" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.8" />
      <rect x="336" y="28" width="54" height="44" transform="rotate(14 363 50)" fill="#FFFFFF" stroke={C.red} strokeWidth="2" />
      <text x="368" y="148" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.redDark}>After Shaking: Behaves like Liquid!</text>
    </g>

    {/* Right Bottom: Subsea Quake → Tsunami & INCOIS */}
    <line x1="740" y1="316" x2="1248" y2="316" stroke={C.paperRule} strokeWidth="1.6" />
    <PenSection x={744} y={350} num="3" title="Subsea Megathrust → Tsunami & INCOIS (Hyderabad)" underlineColor={C.blue} />

    <g transform="translate(752, 378)">
      {/* Seafloor Uplift -> Deep Sea Fast Wave -> Coastal Wall */}
      <path d="M 10 92 Q 150 96 275 84 L 485 28 L 485 130 L 10 130 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2" />
      {/* Ocean wedge */}
      <path d="M 10 42 Q 115 24 235 42 L 420 20 L 420 42 L 275 84 L 10 92 Z" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.8" />
      <PenArrow x1={120} y1={115} x2={120} y2={76} color={C.red} width={2.6} marker="red" />
      <text x="120" y="148" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Sudden Vertical Seafloor Lift
      </text>
      <text x="120" y="166" textAnchor="middle" fontSize="12.5" fill={C.ink} fontFamily="var(--font-pen)">
        (2004 Sumatra M9.1 → Indian Ocean)
      </text>

      {/* Deep sea vs Shoaling */}
      <text x="235" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Deep Sea: ~700 km/h (Low wave)
      </text>
      <text x="415" y="14" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Coast: Slows &amp; Towers!
      </text>

      <text x="10" y="206" fontSize="14.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        ✓ INCOIS Hyderabad (2007): DART buoys + Tide gauges give early warning!
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'UPSC Mains 2014: Fold mountains, earthquakes & volcanoes hug active convergent plate margins.',
        'Storm surges are driven by cyclones, NOT earthquakes; horizontal transform faults rarely trigger tsunamis.',
        'Soil liquefaction weakens water-logged alluvial sand (Ganga Plains) during strong seismic shaking.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.2 SEC 8: FOUR TYPES OF MOUNTAINS (FOLD, BLOCK, VOLCANIC, RESIDUAL)
 * ============================================================================ */
export const DiagramMountainTypes: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Four Types of Mountains by Origin (UPSC 2024 Q10 Check)"
      mode="double-underline"
      accentColor={C.blueDark}
    />

    <line x1="640" y1="80" x2="640" y2="615" stroke={C.ink} strokeWidth="1.8" />
    <line x1="24" y1="352" x2="1256" y2="352" stroke={C.ink} strokeWidth="1.8" />

    {/* 1. Fold Mountains */}
    <PenSection x={38} y={96} num="1" title="Fold Mountains (Compression Squeezing)" underlineColor={C.blue} />
    <g transform="translate(52, 118)">
      <path d="M 35 125 Q 95 45 155 110 Q 215 35 275 110 Q 315 70 345 125" fill="none" stroke={C.blueDark} strokeWidth="4" />
      <path d="M 35 145 Q 95 65 155 130 Q 215 55 275 130 Q 315 90 345 145" fill="none" stroke={C.amberDark} strokeWidth="3.2" />
      <PenArrow x1={10} y1={95} x2={58} y2={95} color={C.red} width={2.8} marker="red" />
      <PenArrow x1={370} y1={95} x2={322} y2={95} color={C.red} width={2.8} marker="red" />
      <text x="215" y="28" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Anticline (Arch) &amp; Syncline (Valley)
      </text>

      <g fontFamily="var(--font-pen)" transform="translate(384, 24)">
        <text x="0" y="16" fontSize="15" fontWeight="700" fill={C.blueDark}>Young Fold (Jagged):</text>
        <text x="0" y="38" fontSize="13.5" fill={C.ink}>Himalayas · Alps · Andes · Rockies</text>
        <text x="0" y="68" fontSize="15" fontWeight="700" fill={C.greenDark}>Old Fold (Eroded):</text>
        <text x="0" y="90" fontSize="13.5" fill={C.ink}>Aravallis · Urals · Appalachians</text>
        <text x="0" y="120" fontSize="13.5" fontWeight="700" fill={C.redDark}>Trap: Alps = FOLD (Not Block!)</text>
      </g>
    </g>

    {/* 2. Block Mountains */}
    <PenSection x={668} y={96} num="2" title="Block Mountains (Faulting: Horst & Graben)" underlineColor={C.amber} />
    <g transform="translate(682, 118)">
      <polygon points="24,148 24,62 115,62 115,148" fill={C.amberFill} stroke={C.ink} strokeWidth="2.2" />
      <polygon points="115,148 115,104 235,104 235,148" fill={C.blueFill} stroke={C.ink} strokeWidth="2.2" />
      <polygon points="235,148 235,62 326,62 326,148" fill={C.amberFill} stroke={C.ink} strokeWidth="2.2" />
      <text x="70" y="50" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">HORST</text>
      <text x="175" y="94" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">GRABEN (Rift)</text>
      <text x="280" y="50" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">HORST</text>

      <g fontFamily="var(--font-pen)" transform="translate(348, 24)">
        <text x="0" y="16" fontSize="15" fontWeight="700" fill={C.amberDark}>Vosges (France)</text>
        <text x="0" y="38" fontSize="13.5" fill={C.ink}>&amp; Black Forest (Germany)</text>
        <text x="0" y="64" fontSize="14.5" fontWeight="700" fill={C.blueDark}>Rhine Rift Valley between!</text>
        <text x="0" y="90" fontSize="13.5" fill={C.ink}>India: Narmada–Tapi Rift</text>
        <text x="0" y="118" fontSize="13.5" fontWeight="700" fill={C.redDark}>UPSC 2024: Vosges = BLOCK!</text>
      </g>
    </g>

    {/* 3. Volcanic Mountains */}
    <PenSection x={38} y={384} num="3" title="Volcanic Mountains (Built by Lava & Ash)" underlineColor={C.red} />
    <g transform="translate(52, 408)">
      <polygon points="48,148 165,42 195,42 312,148" fill={C.redFill} stroke={C.ink} strokeWidth="2.2" />
      <line x1="180" y1="42" x2="180" y2="152" stroke={C.red} strokeWidth="5.5" />
      <path d="M 162 40 Q 150 18 184 12 Q 212 22 195 40" fill="#E2E8F0" stroke={C.ink} strokeWidth="1.5" />
      <text x="180" y="172" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Built around Central Vent
      </text>

      <g fontFamily="var(--font-pen)" transform="translate(352, 28)">
        <text x="0" y="16" fontSize="15" fontWeight="700" fill={C.redDark}>Famous Volcanic Peaks:</text>
        <text x="0" y="42" fontSize="14" fill={C.ink}>• Mt Kilimanjaro (Tanzania)</text>
        <text x="0" y="66" fontSize="14" fill={C.ink}>• Mt Fuji (Japan)</text>
        <text x="0" y="90" fontSize="14" fill={C.ink}>• Mt Cotopaxi (Ecuador)</text>
        <text x="0" y="118" fontSize="13.5" fontWeight="700" fill={C.blueDark}>(Matterhorn/Kosciuszko ≠ Volcanic)</text>
      </g>
    </g>

    {/* 4. Residual / Relict Mountains */}
    <PenSection x={668} y={384} num="4" title="Residual Mountains (Erosion Relicts)" underlineColor={C.green} />
    <g transform="translate(682, 408)">
      <line x1="20" y1="44" x2="320" y2="44" stroke={C.inkMuted} strokeWidth="1.8" strokeDasharray="6 4" />
      <text x="170" y="34" textAnchor="middle" fontSize="12.5" fill={C.inkMuted} fontFamily="var(--font-pen)">
        Original Ancient Highland Level (Eroded Away)
      </text>
      <path d="M 20 146 L 98 146 Q 165 56 232 146 L 320 146" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <text x="165" y="128" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        Hard Rock Core Remains
      </text>

      <g fontFamily="var(--font-pen)" transform="translate(348, 28)">
        <text x="0" y="16" fontSize="15" fontWeight="700" fill={C.greenDark}>Indian Relict Highlands:</text>
        <text x="0" y="42" fontSize="14" fill={C.ink}>• Aravallis (Rajasthan–Delhi)</text>
        <text x="0" y="66" fontSize="14" fill={C.ink}>• Nilgiris &amp; Parasnath Hills</text>
        <text x="0" y="90" fontSize="14" fill={C.ink}>• Satpura &amp; Rajmahal Scarps</text>
        <text x="0" y="118" fontSize="13.5" fontWeight="700" fill={C.blueDark}>Water towers &amp; Monsoon guides!</text>
      </g>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'UPSC 2024 Q10 Trap: Vosges = Block Mountain in France (Europe); Alps = Fold Mountain (NOT Block)!',
        'Mountains feed perennial snowmelt rivers, block icy Siberian winds, and trap monsoon rain.',
        'Fragile young mountains (Himalayas) face road-cut landslides, cloudbursts, and GLOF lake bursts.',
      ]}
    />
  </svg>
);
