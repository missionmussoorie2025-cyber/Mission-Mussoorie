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
import { IndiaSvgMap } from './OutsourcedMaps';

/* ============================================================================
 * 1.3 SEC 1: FIVE STEPS OF REMOTE SENSING & SPECTRAL SIGNATURES
 * ============================================================================ */
export const DiagramRemoteSensingFlow: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Five Steps of Remote Sensing & Spectral Signatures"
      mode="double-underline"
      accentColor={C.blue}
    />

    <PenSection x={40} y={96} num="1" title="How Satellites Observe Earth Without Touching It" underlineColor={C.amber} />

    {/* 5 Step Badges across Top */}
    {[
      { x: 42, title: '1. Energy Source', sub: 'Sun (Passive) or Radar (Active)', col: C.amberDark, fill: C.amberFill },
      { x: 282, title: '2. Target Bounce', sub: 'Leaves, Water & Soil reflect', col: C.greenDark, fill: C.greenFill },
      { x: 522, title: '3. Sensor Capture', sub: 'Optical / Thermal / SAR bands', col: C.blueDark, fill: C.blueFill },
      { x: 762, title: '4. NRSC Downlink', sub: 'Hyderabad ground station', col: C.purpleDark, fill: C.purpleFill },
      { x: 1002, title: '5. Thematic Map', sub: 'Crops, Floods & Bhuvan', col: C.redDark, fill: C.redFill },
    ].map((s, i) => (
      <g key={s.title}>
        <rect x={s.x} y={116} width="224" height="68" rx="7" fill={s.fill} stroke={s.col} strokeWidth="1.9" />
        <text x={s.x + 112} y={142} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={s.col} fontFamily="var(--font-pen)">
          {s.title}
        </text>
        <text x={s.x + 112} y={166} textAnchor="middle" fontSize="13" fill={C.ink} fontFamily="var(--font-pen)">
          {s.sub}
        </text>
        {i < 4 && <PenArrow x1={s.x + 225} y1={150} x2={s.x + 239} y2={150} color={C.ink} width={2.2} marker="ink" />}
      </g>
    ))}

    {/* Main Physical Scene */}
    {/* Sun */}
    <g transform="translate(112, 274)">
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => (
        <line key={d} x1="0" y1="-34" x2="0" y2="-45" stroke={C.amber} strokeWidth="2.2" transform={`rotate(${d})`} />
      ))}
      <circle cx="0" cy="0" r="32" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="2" />
      <text x="0" y="54" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        Sun Energy
      </text>
    </g>

    {/* Satellite in Orbit */}
    <g transform="translate(595, 250)">
      <rect x="-26" y="-14" width="52" height="28" rx="4" fill={C.blue} stroke={C.ink} strokeWidth="2" />
      <rect x="-74" y="-9" width="42" height="18" rx="2" fill={C.blueShade} stroke={C.ink} strokeWidth="1.6" />
      <rect x="32" y="-9" width="42" height="18" rx="2" fill={C.blueShade} stroke={C.ink} strokeWidth="1.6" />
      <circle cx="0" cy="18" r="5" fill={C.red} stroke={C.ink} strokeWidth="1.4" />
      <text x="0" y="-24" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        IRS / Resourcesat / EOS-04 / NISAR
      </text>
    </g>

    {/* Ground Targets */}
    {/* Crops */}
    <g transform="translate(195, 455)">
      <rect x="0" y="0" width="190" height="58" rx="8" fill={C.greenFill} stroke={C.green} strokeWidth="2" />
      {/* Mini sprouts */}
      <path d="M 35 0 Q 30 -18 22 -14 M 35 0 Q 42 -18 48 -14 M 150 0 Q 145 -18 137 -14 M 150 0 Q 157 -18 163 -14" fill="none" stroke={C.greenDark} strokeWidth="2.2" />
      <text x="95" y="25" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        Healthy Green Crops
      </text>
      <text x="95" y="45" textAnchor="middle" fontSize="13" fill={C.ink} fontFamily="var(--font-pen)">
        High NIR Bounce (NDVI +)
      </text>
    </g>

    {/* Water */}
    <g transform="translate(425, 455)">
      <rect x="0" y="0" width="180" height="58" rx="8" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="2" />
      <text x="90" y="25" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Rivers &amp; Lakes
      </text>
      <text x="90" y="45" textAnchor="middle" fontSize="13" fill={C.ink} fontFamily="var(--font-pen)">
        Absorbs NIR (Dark Tone)
      </text>
    </g>

    {/* Dry Soil */}
    <g transform="translate(645, 455)">
      <rect x="0" y="0" width="175" height="58" rx="8" fill={C.brownFill} stroke={C.brown} strokeWidth="2" />
      <text x="87" y="25" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
        Dry Soil &amp; Urban
      </text>
      <text x="87" y="45" textAnchor="middle" fontSize="13" fill={C.ink} fontFamily="var(--font-pen)">
        Strong Red + Thermal
      </text>
    </g>

    {/* NRSC Hyderabad Dish */}
    <g transform="translate(975, 445)">
      <path d="M -34 10 Q 0 42 34 10 Z" fill={C.purpleFill} stroke={C.purple} strokeWidth="2.2" />
      <line x1="0" y1="26" x2="0" y2="54" stroke={C.ink} strokeWidth="2.4" />
      <line x1="-22" y1="54" x2="22" y2="54" stroke={C.ink} strokeWidth="2.4" />
      <text x="0" y="74" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        NRSC Hyderabad
      </text>
      <text x="0" y="92" textAnchor="middle" fontSize="13" fill={C.inkSoft} fontFamily="var(--font-pen)">
        Downlink &amp; Processing
      </text>
    </g>

    {/* Physics Arrows */}
    <PenArrow x1={142} y1={310} x2={275} y2={446} color={C.amber} width={2.4} dashed marker="amber" />
    <PenArrow x1={296} y1={448} x2={560} y2={276} color={C.green} width={2.6} marker="green" />
    <PenArrow x1={595} y1={276} x2={518} y2={446} color={C.red} width={2.4} dashed marker="red" />
    <text x="480" y="366" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      Active SAR Pulse
    </text>
    <PenArrow x1={635} y1={276} x2={952} y2={442} color={C.purple} width={2.6} marker="purple" />

    <PenLegend
      x={860}
      y={216}
      w={380}
      title="UPSC 2015 Q71 & 2019 Q32 Trap"
      items={[
        { color: C.green, label: 'IRS tracks Crops, Soil, Minerals & Floods' },
        { color: C.blue, label: 'IRS tracks Chlorophyll & Paddy Methane' },
        { color: C.red, label: 'NOT Telecom! (That is GSAT / INSAT)' },
      ]}
    />

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Every surface reflects light uniquely (spectral signature): healthy leaves bounce NIR strongly (NDVI).',
        'ISRO’s National Remote Sensing Centre (NRSC) in Hyderabad turns satellite bits into Bhuvan maps.',
        'IRS satellites handle resource mapping, NOT telecommunications or TV broadcast (GSAT/INSAT).',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 1.3 SEC 2/3: PASSIVE VS ACTIVE SENSING & FOUR RESOLUTIONS
 * ============================================================================ */
export const DiagramPassiveActiveResolutions: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Passive Optical vs. Active Radar + Four Sensor Resolutions"
      mode="double-underline"
      accentColor={C.red}
    />

    <line x1="36" y1="322" x2="1244" y2="322" stroke={C.ink} strokeWidth="1.8" />

    {/* Top Half: Passive Optical vs Active Radar */}
    <PenSection x={40} y={96} num="1" title="Passive Optical (Blocked by Clouds) vs Active SAR (All-Weather)" underlineColor={C.blue} />

    {/* Passive Left */}
    <g transform="translate(46, 120)">
      <text x="270" y="16" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        A) PASSIVE OPTICAL (Resourcesat · Cartosat · INSAT-3D)
      </text>
      <circle cx="70" cy="70" r="24" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="1.8" />
      <rect x="330" y="34" width="44" height="20" rx="3" fill={C.blue} stroke={C.ink} strokeWidth="1.6" />
      {/* Fluffy Cloud Blocking */}
      <path d="M 185 110 Q 170 90 198 86 Q 214 68 244 82 Q 268 78 274 98 Q 294 102 282 118 Z" fill="#E2E8F0" stroke={C.ink} strokeWidth="1.8" />
      <text x="234" y="106" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Monsoon Cloud
      </text>
      <line x1="94" y1="84" x2="188" y2="104" stroke={C.amber} strokeWidth="2.2" />
      <text x="260" y="138" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        ✗ Needs Daylight &amp; Clear Skies (Blocked by clouds!)
      </text>
      <rect x="65" y="152" width="415" height="26" rx="4" fill={C.greenFill} stroke={C.green} strokeWidth="1.4" />
      <text x="272" y="170" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Measures reflected sunlight or Earth’s Thermal IR heat
      </text>
    </g>

    {/* Active Right */}
    <g transform="translate(675, 120)">
      <text x="275" y="16" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        B) ACTIVE RADAR / LiDAR (EOS-04 RISAT · NASA-ISRO NISAR)
      </text>
      <rect x="255" y="34" width="48" height="22" rx="3" fill={C.red} stroke={C.ink} strokeWidth="1.6" />
      <path d="M 215 110 Q 200 90 228 86 Q 244 68 274 82 Q 298 78 304 98 Q 324 102 312 118 Z" fill="#E2E8F0" stroke={C.ink} strokeWidth="1.8" />
      {/* Microwave waves punching straight through cloud */}
      <PenArrow x1={272} y1={58} x2={245} y2={146} color={C.red} width={2.4} marker="red" />
      <PenArrow x1={288} y1={146} x2={292} y2={62} color={C.blue} width={2.4} marker="blue" />
      <text x="415" y="96" fontSize="14" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        ✓ Pierces Clouds &amp; Darkness!
      </text>
      <rect x="65" y="152" width="420" height="26" rx="4" fill={C.blueFill} stroke={C.blue} strokeWidth="1.4" />
      <text x="275" y="170" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        NISAR (July 2025) tracks cm-scale landslides, ice &amp; crops
      </text>
    </g>

    {/* Bottom Half: 4 Resolutions Visualized */}
    <PenSection x={40} y={356} num="2" title="Four Types of Sensor Resolution (Visual Exam Guide)" underlineColor={C.green} />

    {/* 1. Spatial */}
    <g transform="translate(46, 384)" fontFamily="var(--font-pen)">
      <text x="135" y="16" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.blueDark}>
        1) Spatial (Pixel Size)
      </text>
      {/* Fine 4x4 grid vs Coarse 2x2 */}
      <g transform="translate(36, 30)">
        {[0, 20, 40, 60].map((gx) =>
          [0, 20, 40, 60].map((gy) => (
            <rect key={`${gx}-${gy}`} x={gx} y={gy} width="20" height="20" fill={(gx + gy) % 40 === 0 ? C.greenFill : C.blueFill} stroke={C.ink} strokeWidth="1" />
          )),
        )}
        <text x="40" y="98" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.greenDark}>Fine (0.5m: Car)</text>
      </g>
      <g transform="translate(156, 30)">
        <rect x="0" y="0" width="40" height="40" fill={C.amberFill} stroke={C.ink} strokeWidth="1.4" />
        <rect x="40" y="0" width="40" height="40" fill={C.blueFill} stroke={C.ink} strokeWidth="1.4" />
        <rect x="0" y="40" width="40" height="40" fill={C.blueFill} stroke={C.ink} strokeWidth="1.4" />
        <rect x="40" y="40" width="40" height="40" fill={C.amberFill} stroke={C.ink} strokeWidth="1.4" />
        <text x="40" y="98" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.redDark}>Coarse (100m)</text>
      </g>
      <text x="135" y="156" textAnchor="middle" fontSize="13.5" fill={C.inkSoft}>Smaller pixel = sharper view</text>
    </g>

    {/* 2. Spectral */}
    <g transform="translate(350, 384)" fontFamily="var(--font-pen)">
      <text x="135" y="16" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.greenDark}>
        2) Spectral (Colour Bands)
      </text>
      {[
        { x: 42, c: '#3B82F6', l: 'Blue' },
        { x: 78, c: '#22C55E', l: 'Green' },
        { x: 114, c: '#EF4444', l: 'Red' },
        { x: 150, c: '#A855F7', l: 'NIR' },
        { x: 186, c: '#F59E0B', l: 'SWIR' },
      ].map((b) => (
        <g key={b.l}>
          <rect x={b.x} y="36" width="32" height="72" rx="3" fill={b.c} opacity="0.78" stroke={C.ink} strokeWidth="1.4" />
          <text x={b.x + 16} y="126" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>{b.l}</text>
        </g>
      ))}
      <text x="135" y="156" textAnchor="middle" fontSize="13.5" fill={C.inkSoft}>Hyperspectral sees crop stress</text>
    </g>

    {/* 3. Temporal */}
    <g transform="translate(656, 384)" fontFamily="var(--font-pen)">
      <text x="135" y="16" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.redDark}>
        3) Temporal (Revisit Time)
      </text>
      {[1, 2, 3, 4].map((d, i) => (
        <g key={d} transform={`translate(${24 + i * 58}, 42)`}>
          <rect x="0" y="0" width="46" height="54" rx="5" fill="#FFFFFF" stroke={C.red} strokeWidth="1.8" />
          <rect x="0" y="0" width="46" height="16" fill={C.redFill} stroke={C.red} strokeWidth="1.2" />
          <text x="23" y="38" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.ink}>D{d}</text>
        </g>
      ))}
      <text x="135" y="126" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.redDark}>Daily vs 16-day revisit</text>
      <text x="135" y="156" textAnchor="middle" fontSize="13.5" fill={C.inkSoft}>Tracks floods &amp; forest fires live</text>
    </g>

    {/* 4. Radiometric */}
    <g transform="translate(960, 384)" fontFamily="var(--font-pen)">
      <text x="135" y="16" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.purpleDark}>
        4) Radiometric (Bit Shades)
      </text>
      {['#F8FAFC', '#E2E8F0', '#94A3B8', '#475569', '#1E293B'].map((sh, i) => (
        <rect key={sh} x={38 + i * 38} y="42" width="38" height="58" fill={sh} stroke={C.ink} strokeWidth="1.4" />
      ))}
      <text x="135" y="126" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.purpleDark}>8-bit (256) vs 11-bit (2,048)</text>
      <text x="135" y="156" textAnchor="middle" fontSize="13.5" fill={C.inkSoft}>Separates snow vs bright clouds</text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Passive sensors (Cartosat/Resourcesat) depend on Sun; Active SAR (EOS-04/NISAR) sees through clouds.',
        'There is a trade-off: very fine Spatial pixels usually cover a narrower swath (slower Temporal revisit).',
        'LiDAR uses rapid laser pulses to map 3D terrain, tree canopy heights, and urban elevation.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 1.3 SEC 4: GIS LAYER STACK & INDIAN GEOPORTALS
 * ============================================================================ */
export const DiagramGisLayersAndGnss: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Geographic Information System (GIS): Transparent Layer Stack"
      mode="double-underline"
      accentColor={C.green}
    />

    <line x1="700" y1="80" x2="700" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: 5 Isometric Stacked Sheets */}
    <PenSection x={40} y={96} num="1" title="Stacking Spatial Data Above Satellite Imagery" underlineColor={C.green} />

    {[
      { y: 120, name: 'Layer 5: Hospitals & Wells', kind: 'POINTS', fill: C.redFill, stroke: C.red },
      { y: 205, name: 'Layer 4: Highways & Rail', kind: 'LINES', fill: C.amberFill, stroke: C.amberDark },
      { y: 290, name: 'Layer 3: Floods & Forests', kind: 'POLYGONS', fill: C.purpleFill, stroke: C.purple },
      { y: 375, name: 'Layer 2: Rivers & Watersheds', kind: 'LINES', fill: C.blueFill, stroke: C.blue },
      { y: 460, name: 'Layer 1: Satellite Image Base', kind: 'RASTER', fill: C.greenFill, stroke: C.green },
    ].map((lyr, idx) => (
      <g key={lyr.name}>
        <polygon
          points={`90,${lyr.y + 18} 310,${lyr.y + 18} 258,${lyr.y + 66} 38,${lyr.y + 66}`}
          fill={lyr.fill}
          stroke={lyr.stroke}
          strokeWidth="2.2"
        />
        {/* Tiny sketch marks inside each layer */}
        {idx === 0 && (
          <>
            <circle cx="145" cy={lyr.y + 42} r="4.5" fill={C.red} />
            <circle cx="215" cy={lyr.y + 34} r="4.5" fill={C.red} />
          </>
        )}
        {idx === 1 && <path d={`M 85 ${lyr.y + 52} Q 170 ${lyr.y + 34} 265 ${lyr.y + 44}`} fill="none" stroke={C.amberDark} strokeWidth="2.6" />}
        {idx === 2 && <ellipse cx="180" cy={lyr.y + 42} rx="42" ry="12" fill={C.purpleShade} opacity="0.6" stroke={C.purple} />}
        {idx === 3 && <path d={`M 95 ${lyr.y + 30} C 150 ${lyr.y + 55}, 190 ${lyr.y + 28}, 250 ${lyr.y + 52}`} fill="none" stroke={C.blue} strokeWidth="2.6" />}

        <PenArrow x1={315} y1={lyr.y + 42} x2={365} y2={lyr.y + 42} color={lyr.stroke} width={2} marker="ink" />
        <text x="374" y={lyr.y + 38} fontSize="16" fontWeight="700" fill={lyr.stroke} fontFamily="var(--font-pen)">
          {lyr.name}
        </text>
        <text x="374" y={lyr.y + 56} fontSize="13" fontWeight="700" fill={C.inkSoft} fontFamily="var(--font-pen)">
          Vector/Data Type: {lyr.kind}
        </text>
      </g>
    ))}

    {/* Right: Vector vs Raster + India Governance Portals */}
    <PenSection x={726} y={96} num="2" title="GIS Data Types & India’s Digital Public Atlas" underlineColor={C.blue} />

    <g transform="translate(730, 128)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="510" height="128" rx="7" fill={C.blueFill} stroke={C.blue} strokeWidth="1.8" />
      <text x="16" y="26" fontSize="16" fontWeight="700" fill={C.blueDark}>
        Vector vs. Raster Data Inside GIS:
      </text>
      <text x="16" y="54" fontSize="14.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.redDark}>Vector (Objects):</tspan> Points (wells), Lines (roads), Polygons (forests).
      </text>
      <text x="16" y="80" fontSize="14.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.greenDark}>Raster (Grid):</tspan> Satellite photos, Elevation DEM, Rainfall pixels.
      </text>
      <text x="16" y="108" fontSize="14" fontWeight="700" fill={C.purpleDark}>
        Rule: Remote Sensing = Eyes in sky · GIS = Brain analyzing layers!
      </text>

      <text x="0" y="164" fontSize="16.5" fontWeight="700" fill={C.greenDark} textDecoration="underline">
        Flagship Indian GIS Platforms:
      </text>

      <rect x="0" y="180" width="510" height="82" rx="7" fill={C.greenFill} stroke={C.green} strokeWidth="1.8" />
      <text x="16" y="206" fontSize="15.5" fontWeight="700" fill={C.greenDark}>1) ISRO Bhuvan Geoportal (NRSC)</text>
      <text x="16" y="230" fontSize="13.5" fill={C.ink}>Free 2D/3D Indian satellite imagery, watershed, crop &amp; disaster overlays.</text>

      <rect x="0" y="274" width="510" height="82" rx="7" fill={C.amberFill} stroke={C.amber} strokeWidth="1.8" />
      <text x="16" y="300" fontSize="15.5" fontWeight="700" fill={C.amberDark}>2) PM Gati Shakti Master Plan (2021)</text>
      <text x="16" y="324" fontSize="13.5" fill={C.ink}>Integrates 16+ Ministries (Rail, Road, Forest, Telecom) on one GIS map!</text>

      <rect x="0" y="368" width="510" height="82" rx="7" fill={C.purpleFill} stroke={C.purple} strokeWidth="1.8" />
      <text x="16" y="394" fontSize="15.5" fontWeight="700" fill={C.purpleDark}>3) SVAMITVA Scheme (Drone + GIS)</text>
      <text x="16" y="418" fontSize="13.5" fill={C.ink}>Maps rural abadi properties with cm accuracy for clear bank loan cards.</text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'GIS overlays separate spatial layers (roads, rivers, floods) to ask “Where?” and “What if?”.',
        'Locational analysis sits at a single site; Areal analysis compares patterns across whole regions (Mains 2025).',
        'Combining Drones + AI + GIS + Remote Sensing speeds up PMFBY crop loss and urban planning.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 1.3 SEC 5: GNSS — GPS, INDIA'S NAVIC (7 SATELLITES) & GAGAN
 * ============================================================================ */
export const DiagramGnssNavicGagan: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="GNSS Navigation: GPS vs. India’s NavIC (7 Sats) vs. GAGAN"
      mode="double-underline"
      accentColor={C.blue}
    />

    <line x1="650" y1="80" x2="650" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: NavIC 7-Satellite Footprint Map Over India */}
    <PenSection x={36} y={96} num="1" title="NavIC / IRNSS: 3 GEO + 4 GSO (India + 1,500 km)" underlineColor={C.green} />

    {/* 1,500 km Footprint Oval */}
    <ellipse cx="325" cy="340" rx="225" ry="205" fill={C.greenFill} opacity="0.4" stroke={C.green} strokeWidth="2.4" strokeDasharray="7 5" />
    <text x="325" y="158" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
      Primary Service Footprint: India + 1,500 km Ring
    </text>

    {/* Official India Outline centered inside 1,500 km Footprint */}
    <g transform="translate(206, 204) scale(0.39)">
      <IndiaSvgMap fill="url(#land-green)" stroke={C.ink} strokeWidth={3.2} showStates={false} />
    </g>

    {/* 3 GEO Satellites along Equator arc below */}
    {[195, 325, 455].map((sx, i) => (
      <g key={sx} transform={`translate(${sx}, 500)`}>
        <rect x="-14" y="-8" width="28" height="16" rx="2" fill={C.blue} stroke={C.ink} strokeWidth="1.6" />
        <rect x="-32" y="-5" width="16" height="10" fill={C.blueShade} stroke={C.ink} strokeWidth="1.2" />
        <rect x="16" y="-5" width="16" height="10" fill={C.blueShade} stroke={C.ink} strokeWidth="1.2" />
        <text x="0" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
          GEO {i + 1}
        </text>
      </g>
    ))}

    {/* 4 GSO Figure-8 Satellites */}
    {[
      [148, 250], [148, 395], [502, 250], [502, 395],
    ].map(([gx, gy], i) => (
      <g key={i} transform={`translate(${gx}, ${gy})`}>
        <rect x="-14" y="-8" width="28" height="16" rx="2" fill={C.red} stroke={C.ink} strokeWidth="1.6" />
        <text x="0" y="22" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
          GSO {i + 1} (29° tilt)
        </text>
      </g>
    ))}

    <text x="325" y="576" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
      UPSC 2018 Q61: 3 GEO (stationary) + 4 GSO = 7 Satellites (Regional, NOT Global!)
    </text>

    {/* Right Top: GAGAN Augmentation Architecture */}
    <PenSection x={678} y={96} num="2" title="GAGAN (ISRO + AAI): Precision Aviation Shield" underlineColor={C.amber} />

    <g transform="translate(684, 128)" fontFamily="var(--font-pen)">
      {/* GPS Sat -> Ground Ref Station -> GEO Broadcast -> Plane */}
      <rect x="30" y="10" width="130" height="44" rx="6" fill={C.blueFill} stroke={C.blue} strokeWidth="1.8" />
      <text x="95" y="36" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark}>US GPS Signals</text>

      <PenArrow x1={95} y1={56} x2={95} y2={106} color={C.blue} width={2.2} marker="blue" />

      <rect x="18" y="112" width="155" height="54" rx="6" fill={C.amberFill} stroke={C.amber} strokeWidth="1.8" />
      <text x="95" y="135" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.amberDark}>Ground Ref Stations</text>
      <text x="95" y="155" textAnchor="middle" fontSize="12.5" fill={C.ink}>Compute GPS errors</text>

      <PenArrow x1={176} y1={138} x2={246} y2={58} color={C.amber} width={2.2} marker="amber" />

      <rect x="242" y="10" width="145" height="46" rx="6" fill={C.redFill} stroke={C.red} strokeWidth="1.8" />
      <text x="314" y="38" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark}>GSAT GEO Payload</text>

      <PenArrow x1={388} y1={42} x2={446} y2={106} color={C.red} width={2.4} marker="red" />

      <rect x="382" y="112" width="160" height="54" rx="6" fill={C.greenFill} stroke={C.green} strokeWidth="1.8" />
      <text x="462" y="135" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.greenDark}>Aircraft &amp; Ships</text>
      <text x="462" y="155" textAnchor="middle" fontSize="12.5" fill={C.ink}>Safe landing · Rail/Sea</text>

      <text x="280" y="196" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark}>
        UPSC 2025 Q94: Helps Aviation PLUS Railways, Marine &amp; Bay of Bengal!
      </text>
    </g>

    {/* Right Bottom: Atomic Clock Timing Uses (UPSC 2018 Q55) */}
    <line x1="674" y1="348" x2="1248" y2="348" stroke={C.paperRule} strokeWidth="1.6" />
    <PenSection x={678} y={380} num="3" title="Why GPS / NavIC Time Sync Matters (UPSC 2018 Q55)" underlineColor={C.purple} />

    <g transform="translate(684, 408)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="555" height="176" rx="7" fill={C.purpleFill} stroke={C.purple} strokeWidth="1.8" />
      <text x="16" y="28" fontSize="15.5" fontWeight="700" fill={C.purpleDark}>
        Every GNSS Satellite Carries Atomic Clocks (Position + Nanosecond Time):
      </text>
      <text x="16" y="58" fontSize="14.5" fill={C.ink}>
        ✓ <tspan fontWeight="700" fill={C.blueDark}>Mobile Networks (4G/5G):</tspan> Synchronises base-station tower handoffs
      </text>
      <text x="16" y="84" fontSize="14.5" fill={C.ink}>
        ✓ <tspan fontWeight="700" fill={C.greenDark}>Banking &amp; Stock Markets:</tspan> Exact microsecond transaction timestamps
      </text>
      <text x="16" y="110" fontSize="14.5" fill={C.ink}>
        ✓ <tspan fontWeight="700" fill={C.amberDark}>Power Grids:</tspan> Matches AC frequency across India’s national grid
      </text>
      <text x="16" y="146" fontSize="14" fontWeight="700" fill={C.redDark}>
        NavIC Services: Standard Positioning (Civilian) + Restricted (Encrypted Defence)
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Built after 1999 Kargil GPS denial, NavIC gives India sovereign positioning & storm alerts for fishers.',
        'NavIC uses 7 satellites (3 GEO + 4 GSO) upgraded with newer L1-band NVS satellites for smartphones.',
        'GAGAN augments US GPS over Indian airspace, serving aviation, railways, marine & road transport.',
      ]}
    />
  </svg>
);
