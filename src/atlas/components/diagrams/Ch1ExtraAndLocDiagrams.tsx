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
  flatMapPath,
  INDIA_ANCHORS,
  IndiaSvgMap,
  projectFlatMap,
  projectIndia,
  WorldGlobe,
} from './OutsourcedMaps';

const TROPIC_STATES: Record<string, { fill: string; stroke?: string }> = {
  gj: { fill: '#FDE68A', stroke: '#B45309' },
  rj: { fill: '#FDE68A', stroke: '#B45309' },
  mp: { fill: '#FDE68A', stroke: '#B45309' },
  ct: { fill: '#FDE68A', stroke: '#B45309' },
  jh: { fill: '#FDE68A', stroke: '#B45309' },
  wb: { fill: '#FDE68A', stroke: '#B45309' },
  tr: { fill: '#FDE68A', stroke: '#B45309' },
  mz: { fill: '#FDE68A', stroke: '#B45309' },
};

const IST_STATES: Record<string, { fill: string; stroke?: string }> = {
  up: { fill: '#FECACA', stroke: '#B91C1C' },
  mp: { fill: '#FECACA', stroke: '#B91C1C' },
  ct: { fill: '#FECACA', stroke: '#B91C1C' },
  or: { fill: '#FECACA', stroke: '#B91C1C' },
  ap: { fill: '#FECACA', stroke: '#B91C1C' },
};

/* ============================================================================
 * 1.1 SEC 7: EQUINOXES, SOLSTICES & TROPIC OF CANCER (8 INDIAN STATES)
 * ============================================================================ */
export const DiagramEquinoxSolsticeDates: React.FC = () => (
  <svg viewBox="0 0 1280 740" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={740} />
    <PenTitle
      y={42}
      title="Equinoxes, Solstices & Tropic of Cancer Across India"
      mode="double-underline"
      accentColor={C.red}
    />

    <line x1="775" y1="80" x2="775" y2="625" stroke={C.ink} strokeWidth="2" />

    {/* Left: 4 Cardinal Solar Dates */}
    <PenSection x={38} y={96} num="1" title="Where the Overhead Noon Sun Strikes (4 Cardinal Dates)" underlineColor={C.amber} />

    {[
      {
        x: 42,
        y: 126,
        date: '21 MARCH',
        event: 'Vernal Equinox',
        sunLat: 'Equator (0°)',
        lineY: 96,
        color: C.greenDark,
        fill: C.greenFill,
        note: '12h Day = 12h Night globally',
      },
      {
        x: 408,
        y: 126,
        date: '21 JUNE',
        event: 'Summer Solstice',
        sunLat: 'Tropic of Cancer (23.5° N)',
        lineY: 74,
        color: C.redDark,
        fill: C.redFill,
        note: 'All Lat > 0° get >12h Sun (24h @ 66.5°N)',
      },
      {
        x: 42,
        y: 376,
        date: '23 SEPT',
        event: 'Autumnal Equinox',
        sunLat: 'Equator (0°)',
        lineY: 96,
        color: C.amberDark,
        fill: C.amberFill,
        note: 'Circle of Illumination hits both Poles',
      },
      {
        x: 408,
        y: 376,
        date: '22 DEC',
        event: 'Winter Solstice',
        sunLat: 'Tropic of Capricorn (23.5° S)',
        lineY: 118,
        color: C.blueDark,
        fill: C.blueFill,
        note: 'N. Shortest Day · 24h Sun @ Antarctica',
      },
    ].map((d, idx) => (
      <g key={d.date} transform={`translate(${d.x}, ${d.y})`}>
        <text x="165" y="18" textAnchor="middle" fontSize="17" fontWeight="700" fill={d.color} fontFamily="var(--font-pen)">
          {d.date} · {d.event}
        </text>
        <WorldGlobe
          cx={165}
          cy={96}
          r={56}
          rotateLon={-74}
          rotateLat={-14}
          showGraticule={false}
          clipId={`eq-sol-globe-${idx}`}
        />
        {/* Equator & Tropics */}
        <line x1="112" y1="74" x2="218" y2="74" stroke={C.red} strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="109" y1="96" x2="221" y2="96" stroke={C.ink} strokeWidth="2" />
        <line x1="112" y1="118" x2="218" y2="118" stroke={C.blueDark} strokeWidth="1.5" strokeDasharray="3 2" />
        {/* Overhead Sun Arrow */}
        <circle cx="290" cy={d.lineY} r="18" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="1.8" />
        <PenArrow x1={266} y1={d.lineY} x2={224} y2={d.lineY} color={C.red} width={2.6} marker="red" />
        <text x="165" y="176" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
          Subsolar: {d.sunLat}
        </text>
        <text x="165" y="196" textAnchor="middle" fontSize="13" fill={d.color} fontFamily="var(--font-pen)">
          {d.note}
        </text>
      </g>
    ))}

    {/* Right: Tropic of Cancer Across 8 Indian States */}
    <PenSection x={800} y={96} num="2" title="23.5° N Across India (8 States)" underlineColor={C.green} />

    <g transform="translate(870, 124) scale(0.51)">
      <IndiaSvgMap
        fill="url(#land-green)"
        highlightStates={TROPIC_STATES}
        stroke={C.ink}
        strokeWidth={2.6}
        stateStrokeWidth={1.1}
      />
      {/* Tropic of Cancer cutting 8 states */}
      {(() => {
        const yT = projectIndia(23.5, 78).y;
        return (
          <>
            <line x1="-18" y1={yT} x2="628" y2={yT} stroke={C.red} strokeWidth="4.8" strokeDasharray="12 6" />
            {[70.5, 74.3, 77.5, 82.8, 85.3, 87.8, 91.5, 92.8].map((lon, idx) => {
              const pt = projectIndia(23.5, lon);
              return <circle key={idx} cx={pt.x} cy={pt.y} r="7" fill={C.redDark} stroke="#FFFFFF" strokeWidth="1.8" />;
            })}
            <text x="310" y={yT - 18} textAnchor="middle" fontSize="22" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
              Tropic of Cancer (23°30′ N)
            </text>
          </>
        );
      })()}
    </g>

    <g transform="translate(806, 488)" fontFamily="var(--font-pen)">
      <text x="0" y="14" fontSize="15.5" fontWeight="700" fill={C.redDark} textDecoration="underline">
        8 States (West → East):
      </text>
      <text x="0" y="38" fontSize="14.5" fill={C.ink}>
        1. Gujarat · 2. Rajasthan · 3. MP · 4. Chhattisgarh
      </text>
      <text x="0" y="60" fontSize="14.5" fill={C.ink}>
        5. Jharkhand · 6. W. Bengal · 7. Tripura · 8. Mizoram
      </text>
      <text x="0" y="88" fontSize="14" fontWeight="700" fill={C.blueDark}>
        UPSC 2024 Q15: On 21 June, Cancer &amp; Arctic Circle get &gt;12h!
      </text>
      <text x="0" y="108" fontSize="13.5" fill={C.inkSoft}>
        (Mahi River crosses the Tropic of Cancer twice!)
      </text>
    </g>

    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={664}
      bullets={[
        'Equinoxes (21 Mar, 23 Sep): Sun overhead at 0° Equator; day & night ~12h everywhere.',
        'Solstices (21 Jun, 22 Dec): Sun reaches extreme 23.5° N (Cancer) and 23.5° S (Capricorn).',
        'Tropic of Cancer divides India into tropical South (2 overhead Suns/yr) & subtropical North.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 1.1 SEC 10: SIX SURFACE FORCES (UPSC 2013 Q18) & SPIN/ORBIT CHANGES
 * ============================================================================ */
export const DiagramSpinOrbitChanges: React.FC = () => (
  <svg viewBox="0 0 1280 740" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={740} />
    <PenTitle
      y={42}
      title="Six Forces Shaping Earth’s Surface & Slow Spin / Orbit Shifts"
      mode="double-underline"
      accentColor={C.green}
    />

    <line x1="690" y1="80" x2="690" y2="625" stroke={C.ink} strokeWidth="2" />

    {/* Left: 6 Dynamic Forces Wheel (UPSC Prelims 2013 Q18) */}
    <PenSection x={40} y={96} num="1" title="6 Drivers of Earth’s Surface Changes (UPSC 2013 Q18)" underlineColor={C.blue} />

    {/* Center Earth */}
    <g transform="translate(345, 360)">
      <WorldGlobe cx={0} cy={0} r={68} rotateLon={-76} rotateLat={-18} showGraticule={false} clipId="spin-center-globe" />
      <rect x="-46" y="-14" width="92" height="42" rx="6" fill="#FFFFFF" opacity="0.86" stroke={C.ink} strokeWidth="1" />
      <text x="0" y="4" textAnchor="middle" fontSize="16.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Dynamic
      </text>
      <text x="0" y="23" textAnchor="middle" fontSize="16.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Surface
      </text>
    </g>

    {/* 6 Force Nodes around Earth */}
    {[
      { x: 130, y: 176, title: '1. EM Radiation (Sun)', sub: 'Weathering, Winds & Rain', color: C.amberDark, fill: C.amberFill, ax: 278, ay: 300 },
      { x: 560, y: 176, title: '2. Geothermal Heat', sub: 'Mantle convection & Volcanoes', color: C.redDark, fill: C.redFill, ax: 412, ay: 300 },
      { x: 96, y: 360, title: '3. Gravity Force', sub: 'Rivers, Landslides & Isostasy', color: C.brown, fill: C.brownFill, ax: 274, ay: 360 },
      { x: 594, y: 360, title: '4. Plate Movements', sub: 'Himalayas, Ridges & Trenches', color: C.purpleDark, fill: C.purpleFill, ax: 416, ay: 360 },
      { x: 145, y: 536, title: '5. Earth Rotation', sub: 'Coriolis, Tides & Day Heating', color: C.blueDark, fill: C.blueFill, ax: 286, ay: 416 },
      { x: 545, y: 536, title: '6. Earth Revolution', sub: 'Seasons & Freeze–Thaw Cycles', color: C.greenDark, fill: C.greenFill, ax: 404, ay: 416 },
    ].map((f) => (
      <g key={f.title}>
        <PenArrow x1={f.x} y1={f.y} x2={f.ax} y2={f.ay} color={f.color} width={2.2} marker="ink" />
        <rect x={f.x - 105} y={f.y - 30} width="210" height="58" rx="6" fill={f.fill} stroke={f.color} strokeWidth="1.8" />
        <text x={f.x} y={f.y - 4} textAnchor="middle" fontSize="15" fontWeight="700" fill={f.color} fontFamily="var(--font-pen)">
          {f.title}
        </text>
        <text x={f.x} y={f.y + 16} textAnchor="middle" fontSize="12.5" fill={C.ink} fontFamily="var(--font-pen)">
          {f.sub}
        </text>
      </g>
    ))}

    {/* Right: Spin Slowdown & Milankovitch Orbital Cycles */}
    <PenSection x={718} y={96} num="2" title="How Spin & Orbit Are Changing" underlineColor={C.red} />

    {/* A) Tidal Braking */}
    <g transform="translate(724, 130)" fontFamily="var(--font-pen)">
      <text x="0" y="16" fontSize="16" fontWeight="700" fill={C.blueDark}>
        A) Tidal Friction &amp; Melting Ice Slow Spin
      </text>
      <WorldGlobe cx={88} cy={78} r={36} rotateLon={-70} rotateLat={-15} showGraticule={false} clipId="tidal-globe" />
      <circle cx="210" cy="78" r="13" fill="url(#moon-soft)" stroke={C.ink} strokeWidth="1.8" />
      <PenArrow x1={226} y1={78} x2={268} y2={78} color={C.blue} width={2.2} marker="blue" />
      <text x="275" y="70" fontSize="13.5" fontWeight="700" fill={C.blueDark}>
        Moon drifts +3.8 cm/yr!
      </text>
      <text x="275" y="90" fontSize="13" fill={C.ink}>
        Day lengthens +2 ms/century
      </text>
      <text x="0" y="138" fontSize="13.5" fill={C.inkSoft}>
        • Melting polar ice moves water equatorward → Ice-skater arms out → slower spin!
      </text>
    </g>

    {/* B) Milankovitch Cycles */}
    <line x1="716" y1="296" x2="1248" y2="296" stroke={C.paperRule} strokeWidth="1.6" />
    <PenSection x={718} y={328} num="3" title="Milankovitch Cycles (Ice Age Pacemaker)" underlineColor={C.purple} />

    <g transform="translate(724, 354)" fontFamily="var(--font-pen)">
      {/* 1. Eccentricity */}
      <ellipse cx="75" cy="36" rx="52" ry="26" fill="none" stroke={C.blue} strokeWidth="2" />
      <ellipse cx="75" cy="36" rx="58" ry="18" fill="none" stroke={C.red} strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="152" y="28" fontSize="15" fontWeight="700" fill={C.blueDark}>
        1. Eccentricity (100,000 yrs)
      </text>
      <text x="152" y="48" fontSize="13" fill={C.inkSoft}>
        Orbit stretches from circular ↔ oval
      </text>

      {/* 2. Obliquity */}
      <WorldGlobe cx={75} cy={118} r={24} rotateLon={-30} rotateLat={-15} tiltDeg={23.5} showGraticule={false} clipId="obliquity-globe" />
      <line x1="65" y1="88" x2="85" y2="148" stroke={C.red} strokeWidth="2.2" />
      <line x1="60" y1="88" x2="90" y2="148" stroke={C.blue} strokeWidth="1.8" strokeDasharray="3 2" />
      <text x="152" y="110" fontSize="15" fontWeight="700" fill={C.redDark}>
        2. Obliquity Tilt (41,000 yrs)
      </text>
      <text x="152" y="130" fontSize="13" fill={C.inkSoft}>
        Axial tilt nods between 22.1° and 24.5°
      </text>

      {/* 3. Precession */}
      <WorldGlobe cx={75} cy={202} r={22} rotateLon={-76} rotateLat={-15} showGraticule={false} clipId="precession-globe" />
      <ellipse cx="75" cy="176" rx="18" ry="6" fill="none" stroke={C.purple} strokeWidth="2" />
      <line x1="75" y1="224" x2="75" y2="176" stroke={C.purple} strokeWidth="2.2" />
      <text x="152" y="196" fontSize="15" fontWeight="700" fill={C.purpleDark}>
        3. Axial Precession (26,000 yrs)
      </text>
      <text x="152" y="216" fontSize="13" fill={C.inkSoft}>
        Spinning top wobble (Polaris ↔ Vega)
      </text>
    </g>

    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={664}
      bullets={[
        'UPSC 2013 Q18: ALL 6 forces (Solar EM, Geothermal, Gravity, Plates, Rotation, Revolution) shape Earth.',
        'Moon’s tidal drag steadily slows Earth’s spin while pushing the Moon outward +3.8 cm/year.',
        'Milankovitch variations (100k, 41k, 26k yrs) pace Earth’s Pleistocene Ice Ages & Interglacials.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 1.2 SEC 1: LATITUDE PARALLELS VS LONGITUDE MERIDIANS
 * ============================================================================ */
export const DiagramLatLongGrid: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Latitude (Parallels) vs. Longitude (Meridians)"
      mode="double-underline"
      accentColor={C.blue}
    />

    <line x1="640" y1="80" x2="640" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: Latitude Parallels */}
    <PenSection x={36} y={96} num="1" title="Latitude (Parallels) — Climate & Day Length" underlineColor={C.blue} />

    <WorldGlobe cx={242} cy={340} r={175} rotateLon={-30} rotateLat={-10} showGraticule={false} clipId="latlong-left-globe" />
    <line x1="242" y1="145" x2="242" y2="535" stroke={C.inkMuted} strokeWidth="1.5" strokeDasharray="4 4" />
    <text x="242" y="136" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
      90° N (North Pole)
    </text>
    <text x="242" y="555" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
      90° S (South Pole)
    </text>

    {/* Torrid zone tint */}
    <path d="M 80 272 Q 242 288 404 272 L 404 408 Q 242 424 80 408 Z" fill="#FEF08A" opacity="0.45" />

    {/* Parallels */}
    <path d="M 122 214 Q 242 228 362 214" fill="none" stroke={C.purple} strokeWidth="2.4" strokeDasharray="6 3" />
    <path d="M 80 272 Q 242 288 404 272" fill="none" stroke={C.amberDark} strokeWidth="2.6" />
    <path d="M 67 340 Q 242 360 417 340" fill="none" stroke={C.red} strokeWidth="3.4" />
    <path d="M 80 408 Q 242 424 404 408" fill="none" stroke={C.amberDark} strokeWidth="2.6" />
    <path d="M 122 466 Q 242 480 362 466" fill="none" stroke={C.purple} strokeWidth="2.4" strokeDasharray="6 3" />

    {/* Distance Callout */}
    <PenArrow x1={120} y1={282} x2={120} y2={336} color={C.greenDark} width={2.2} marker="green" />
    <text x="44" y="304" fontSize="13.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
      1° ≈ 111 km
    </text>
    <text x="38" y="322" fontSize="12" fill={C.inkSoft} fontFamily="var(--font-pen)">
      (Everywhere!)
    </text>

    {/* Right-side clean labels for Globe A */}
    <g fontFamily="var(--font-pen)">
      <PenArrow x1={364} y1={214} x2={426} y2={198} color={C.purple} width={1.8} marker="purple" />
      <text x="432" y="196" fontSize="15" fontWeight="700" fill={C.purpleDark}>Arctic Circle (66.5° N)</text>
      <text x="432" y="213" fontSize="12.5" fill={C.inkSoft}>24h Sun on 21 June</text>

      <PenArrow x1={405} y1={272} x2={426} y2={264} color={C.amberDark} width={1.8} marker="amber" />
      <text x="432" y="264" fontSize="15" fontWeight="700" fill={C.amberDark}>Tropic of Cancer (23.5° N)</text>
      <text x="432" y="281" fontSize="12.5" fill={C.inkSoft}>Crosses 8 Indian states</text>

      <PenArrow x1={418} y1={340} x2={428} y2={340} color={C.red} width={2} marker="red" />
      <text x="432" y="338" fontSize="15.5" fontWeight="700" fill={C.redDark}>Equator (0° Great Circle)</text>
      <text x="432" y="355" fontSize="12.5" fill={C.inkSoft}>12h day always · Lake Victoria</text>

      <PenArrow x1={405} y1={408} x2={426} y2={410} color={C.amberDark} width={1.8} marker="amber" />
      <text x="432" y="408" fontSize="15" fontWeight="700" fill={C.amberDark}>Tropic of Capricorn (23.5° S)</text>
      <text x="432" y="425" fontSize="12.5" fill={C.inkSoft}>Overhead Sun on 22 Dec</text>

      <PenArrow x1={364} y1={466} x2={426} y2={474} color={C.purple} width={1.8} marker="purple" />
      <text x="432" y="472" fontSize="15" fontWeight="700" fill={C.purpleDark}>Antarctic Circle (66.5° S)</text>
      <text x="432" y="489" fontSize="12.5" fill={C.inkSoft}>24h Sun on 22 Dec</text>
    </g>

    {/* Right: Longitude Meridians + Comparison */}
    <PenSection x={666} y={96} num="2" title="Longitude (Meridians) — East–West Time Grid" underlineColor={C.green} />

    <WorldGlobe cx={852} cy={285} r={142} rotateLon={0} rotateLat={-15} showGraticule={false} clipId="latlong-right-globe" />
    <line x1="710" y1="285" x2="994" y2="285" stroke={C.inkMuted} strokeWidth="1.4" strokeDasharray="4 3" />
    {/* Prime Meridian + converging arcs */}
    <line x1="852" y1="143" x2="852" y2="427" stroke={C.red} strokeWidth="3.2" />
    <path d="M 852 143 Q 785 285 852 427" fill="none" stroke={C.blueDark} strokeWidth="2" />
    <path d="M 852 143 Q 730 285 852 427" fill="none" stroke={C.blueDark} strokeWidth="2" />
    <path d="M 852 143 Q 919 285 852 427" fill="none" stroke={C.greenDark} strokeWidth="2" />
    <path d="M 852 143 Q 974 285 852 427" fill="none" stroke={C.greenDark} strokeWidth="2" />
    <circle cx="852" cy="143" r="5" fill={C.ink} />
    <circle cx="852" cy="427" r="5" fill={C.ink} />

    <g fontFamily="var(--font-pen)">
      <text x="1020" y="168" fontSize="15" fontWeight="700" fill={C.redDark}>Prime Meridian (0°)</text>
      <text x="1020" y="186" fontSize="13" fill={C.inkSoft}>Passes through Greenwich (UK)</text>

      <text x="1020" y="232" fontSize="15" fontWeight="700" fill={C.greenDark}>EAST (0°–180° E): Time AHEAD (+)</text>
      <text x="1020" y="250" fontSize="13" fill={C.inkSoft}>India IST = 82°30′ E (+5h 30m)</text>

      <text x="1020" y="294" fontSize="15" fontWeight="700" fill={C.blueDark}>WEST (0°–180° W): Time BEHIND (−)</text>
      <text x="1020" y="312" fontSize="13" fill={C.inkSoft}>Americas lag behind GMT</text>

      <text x="1020" y="356" fontSize="15" fontWeight="700" fill={C.purpleDark}>Spacing Shrinks to 0 at Poles!</text>
      <text x="1020" y="374" fontSize="13" fill={C.inkSoft}>111.3 km at 0° → 0 km at 90°</text>
    </g>

    {/* Hand-ruled Comparison Box */}
    <g transform="translate(668, 444)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="576" height="148" rx="6" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
      <line x1="0" y1="32" x2="576" y2="32" stroke={C.ink} strokeWidth="1.5" />
      <text x="14" y="22" fontSize="14.5" fontWeight="700" fill={C.ink}>Quick Revision</text>
      <text x="160" y="22" fontSize="14.5" fontWeight="700" fill={C.blueDark}>LATITUDE (Parallels)</text>
      <text x="380" y="22" fontSize="14.5" fontWeight="700" fill={C.greenDark}>LONGITUDE (Meridians)</text>

      <text x="14" y="56" fontSize="13.5" fontWeight="700" fill={C.ink}>Shape / Length</text>
      <text x="160" y="56" fontSize="13.5" fill={C.inkSoft}>Full circles; shrink Poleward</text>
      <text x="380" y="56" fontSize="13.5" fill={C.inkSoft}>Equal half-circles (N→S)</text>

      <text x="14" y="84" fontSize="13.5" fontWeight="700" fill={C.ink}>Spacing</text>
      <text x="160" y="84" fontSize="13.5" fill={C.inkSoft}>Always ~111 km apart</text>
      <text x="380" y="84" fontSize="13.5" fill={C.inkSoft}>111 km @ Eq → 0 @ Poles</text>

      <text x="14" y="112" fontSize="13.5" fontWeight="700" fill={C.ink}>Main Control</text>
      <text x="160" y="112" fontSize="13.5" fontWeight="700" fill={C.blueDark}>Climate &amp; Sunlight</text>
      <text x="380" y="112" fontSize="13.5" fontWeight="700" fill={C.greenDark}>Local &amp; Standard Time</text>

      <text x="14" y="138" fontSize="13.5" fontWeight="700" fill={C.ink}>India Span</text>
      <text x="160" y="138" fontSize="13.5" fill={C.inkSoft}>8°4′ N – 37°6′ N</text>
      <text x="380" y="138" fontSize="13.5" fill={C.inkSoft}>68°7′ E – 97°25′ E</text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Parallels never intersect and control solar heating; Meridians converge at Poles and decide time.',
        'Equator (0°) passes through Lake Victoria (NOT Lake Tanganyika); Prime Meridian crosses Greenwich.',
        'Only the Equator & pairs of opposite meridians form Great Circles (shortest flight paths).',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 1.2 SEC 2: TIME FORMULA, DIRECTION RULE & INTERNATIONAL DATE LINE
 * ============================================================================ */
export const DiagramTimeCalculation: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Calculating Time from Longitude & International Date Line (180°)"
      mode="double-underline"
      accentColor={C.amber}
    />

    {/* Top Section: 4-Step Conversion Flow */}
    <PenSection x={40} y={96} num="1" title="Core Conversion Formula: 360° in 24 Hours" underlineColor={C.blue} />

    {[
      { x: 42, title: '1) Full Spin', l1: '360° = 24 Hours', l2: '(West → East)', c: C.blue, fill: C.blueFill },
      { x: 350, title: '2) Per Hour', l1: '360° ÷ 24 = 15°/hr', l2: '(1 Time Zone)', c: C.amber, fill: C.amberFill },
      { x: 658, title: '3) Per Degree', l1: '60 ÷ 15 = 4 min / 1°', l2: '(7°30′ = 30 min)', c: C.green, fill: C.greenFill },
      { x: 966, title: '4) India IST Check', l1: '82.5° × 4 = 330 min', l2: '= GMT + 5h 30m!', c: C.red, fill: C.redFill },
    ].map((s, i) => (
      <g key={s.title}>
        <rect x={s.x} y={118} width="265" height="86" rx="8" fill={s.fill} stroke={s.c} strokeWidth="2" />
        <text x={s.x + 132} y={144} textAnchor="middle" fontSize="16" fontWeight="700" fill={s.c} fontFamily="var(--font-pen)">
          {s.title}
        </text>
        <text x={s.x + 132} y={168} textAnchor="middle" fontSize="16.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
          {s.l1}
        </text>
        <text x={s.x + 132} y={190} textAnchor="middle" fontSize="13.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
          {s.l2}
        </text>
        {i < 3 && <PenArrow x1={s.x + 268} y1={161} x2={s.x + 304} y2={161} color={C.ink} width={2.4} marker="ink" />}
      </g>
    ))}

    {/* Middle Number Line: East Gain vs West Loss */}
    <line x1="80" y1="278" x2="1200" y2="278" stroke={C.ink} strokeWidth="2.8" />
    {[
      { x: 130, deg: '180° W (IDL)', tm: '12:00 Midnight (Prev)', col: C.redDark },
      { x: 375, deg: '45° W', tm: '9:00 AM (−3h)', col: C.blueDark },
      { x: 640, deg: '0° GMT (London)', tm: '12:00 Noon (Base)', col: C.ink },
      { x: 905, deg: '82°30′ E (IST)', tm: '5:30 PM (+5h 30m)', col: C.greenDark },
      { x: 1150, deg: '180° E (IDL)', tm: '12:00 Midnight (Next)', col: C.greenDark },
    ].map((t) => (
      <g key={t.deg}>
        <circle cx={t.x} cy={278} r="6.5" fill={t.col} stroke="#FFFFFF" strokeWidth="1.5" />
        <text x={t.x} y={258} textAnchor="middle" fontSize="15" fontWeight="700" fill={t.col} fontFamily="var(--font-pen)">
          {t.deg}
        </text>
        <text x={t.x} y={304} textAnchor="middle" fontSize="14" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
          {t.tm}
        </text>
      </g>
    ))}
    <PenArrow x1={600} y1={328} x2={380} y2={328} color={C.red} width={2.4} marker="red" />
    <text x="490" y="348" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      ← WEST: LOSE / SUBTRACT TIME (Earlier clock)
    </text>
    <PenArrow x1={680} y1={328} x2={900} y2={328} color={C.green} width={2.4} marker="green" />
    <text x="790" y="348" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
      EAST: GAIN / ADD TIME (Ahead!) →
    </text>

    {/* Bottom Half: International Date Line (180°) Sketch */}
    <line x1="34" y1="376" x2="1246" y2="376" stroke={C.ink} strokeWidth="1.8" />
    <PenSection x={40} y={408} num="2" title="International Date Line (~180° Zigzag Across Pacific Ocean)" underlineColor={C.red} />

    <g transform="translate(80, 424)">
      <defs>
        <clipPath id="idl-pacific-clip">
          <rect x="0" y="0" width="660" height="170" rx="8" />
        </clipPath>
      </defs>
      {/* Sea ocean tint + real World Atlas Pacific landmasses */}
      <rect x="0" y="0" width="660" height="170" rx="8" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.8" />
      <g clipPath="url(#idl-pacific-clip)">
        <path d={flatMapPath('pacific-idl').gratPath} fill="none" stroke="#64748B" strokeWidth="0.6" strokeDasharray="2 2" opacity="0.45" />
        <path d={flatMapPath('pacific-idl').landPath} fill={C.greenFill} stroke={C.greenDark} strokeWidth="1" opacity="0.88" />
      </g>
      <rect x="0" y="0" width="660" height="170" rx="8" fill="none" stroke={C.blue} strokeWidth="1.8" />
      {/* Zigzag Red IDL line calibrated along real Pacific coordinates */}
      {(() => {
        const pts = [
          [75, 180],
          [66, -169],
          [53, -170],
          [48, 180],
          [6, 180],
          [-2, -152],
          [-12, -154],
          [-15, -172],
          [-48, -172],
          [-55, 180],
          [-84, 180],
        ]
          .map(([la, lo]) => projectFlatMap('pacific-idl', la, lo))
          .filter((p): p is [number, number] => Boolean(p));
        const d = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
        const bering = projectFlatMap('pacific-idl', 66, -169) || [360, 26];
        const kiribati = projectFlatMap('pacific-idl', -2, -152) || [392, 92];
        return (
          <>
            <path d={d} fill="none" stroke={C.red} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x={bering[0] - 42} y={bering[1] + 4} textAnchor="end" fontSize="12.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
              Bering Strait bend
            </text>
            <text x={kiribati[0] + 10} y={kiribati[1] + 24} fontSize="12.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
              Kiribati / Tonga bend (1 date!)
            </text>
          </>
        );
      })()}

      {/* Asia side (West of IDL = E Hemisphere) */}
      <rect x="14" y="96" width="206" height="64" rx="6" fill="#FFFFFF" fillOpacity="0.93" stroke={C.green} strokeWidth="1.8" />
      <text x="117" y="117" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        Asia / NZ (West of IDL)
      </text>
      <text x="117" y="135" textAnchor="middle" fontSize="12.5" fill={C.ink} fontFamily="var(--font-pen)">
        Eastern Hemisphere · Tuesday
      </text>
      <text x="117" y="151" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.green} fontFamily="var(--font-pen)">
        First to greet the New Day!
      </text>

      {/* Americas side (East of IDL = W Hemisphere) */}
      <rect x="442" y="12" width="206" height="64" rx="6" fill="#FFFFFF" fillOpacity="0.93" stroke={C.blue} strokeWidth="1.8" />
      <text x="545" y="33" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Americas (East of IDL)
      </text>
      <text x="545" y="51" textAnchor="middle" fontSize="12.5" fill={C.ink} fontFamily="var(--font-pen)">
        Western Hemisphere · Monday
      </text>
      <text x="545" y="67" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.blue} fontFamily="var(--font-pen)">
        1 Calendar Day Behind Asia
      </text>
    </g>

    {/* Crossing Rule Cards on Bottom Right */}
    <g transform="translate(778, 424)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="465" height="78" rx="7" fill={C.greenFill} stroke={C.green} strokeWidth="2" />
      <text x="16" y="26" fontSize="16" fontWeight="700" fill={C.greenDark}>
        Crossing WESTWARDS (USA → Asia): ADD +1 DAY
      </text>
      <text x="16" y="50" fontSize="14" fill={C.ink}>
        Monday skips straight to Tuesday (lose a calendar day!)
      </text>

      <rect x="0" y="92" width="465" height="78" rx="7" fill={C.blueFill} stroke={C.blue} strokeWidth="2" />
      <text x="16" y="118" fontSize="16" fontWeight="700" fill={C.blueDark}>
        Crossing EASTWARDS (Asia → USA): SUBTRACT −1 DAY
      </text>
      <text x="16" y="142" fontSize="14" fill={C.ink}>
        Tuesday repeats Monday (gain an extra calendar day!)
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Memorize: 15° longitude = 1 hour · 1° longitude = 4 minutes · 7°30′ = 30 minutes.',
        'Global standard time zones are normally chosen in multiples of 15° or 7°30′ (like IST 82°30′ E).',
        'IDL zigzags over Pacific ocean water so island nations never split a single country across two dates.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 1.2 SEC 3/4: INDIA LOCATION, EXTENT, IST (82°30' E) & TWO-TIME-ZONE DEBATE
 * ============================================================================ */
export const DiagramIndiaLocationIst: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="India’s Geographic Extent, IST Meridian (82°30′ E) & Chaibagan Debate"
      mode="double-underline"
      accentColor={C.red}
    />

    <line x1="650" y1="80" x2="650" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: Official India Map with Exact Coordinates */}
    <PenSection x={36} y={96} num="1" title="India’s Latitudinal & Longitudinal Box" underlineColor={C.blue} />

    <g transform="translate(148, 134) scale(0.56)">
      <IndiaSvgMap
        fill="url(#land-green)"
        highlightStates={IST_STATES}
        stroke={C.ink}
        strokeWidth={2.5}
        stateStrokeWidth={1}
        showIstLine
        showTropicLine
      />
      {/* 3,214 km N-S line */}
      <line
        x1={INDIA_ANCHORS.indiraCol.x}
        y1={INDIA_ANCHORS.indiraCol.y}
        x2={INDIA_ANCHORS.kanyakumari.x}
        y2={INDIA_ANCHORS.kanyakumari.y}
        stroke={C.blueDark}
        strokeWidth="2.6"
        strokeDasharray="9 6"
      />
      {/* 2,933 km W-E line */}
      <line
        x1={INDIA_ANCHORS.guharMoti.x}
        y1={INDIA_ANCHORS.guharMoti.y}
        x2={INDIA_ANCHORS.kibithu.x}
        y2={INDIA_ANCHORS.kibithu.y}
        stroke={C.amberDark}
        strokeWidth="2.6"
        strokeDasharray="9 6"
      />
      <circle cx={INDIA_ANCHORS.indiraCol.x} cy={INDIA_ANCHORS.indiraCol.y} r="6.5" fill={C.blueDark} />
      <circle cx={INDIA_ANCHORS.kanyakumari.x} cy={INDIA_ANCHORS.kanyakumari.y} r="6.5" fill={C.blueDark} />
      <circle cx={INDIA_ANCHORS.indiraPoint.x} cy={INDIA_ANCHORS.indiraPoint.y} r="6.5" fill={C.purpleDark} />
      <circle cx={INDIA_ANCHORS.guharMoti.x} cy={INDIA_ANCHORS.guharMoti.y} r="6.5" fill={C.amberDark} />
      <circle cx={INDIA_ANCHORS.kibithu.x} cy={INDIA_ANCHORS.kibithu.y} r="6.5" fill={C.amberDark} />
      <circle cx={INDIA_ANCHORS.mirzapur.x} cy={INDIA_ANCHORS.mirzapur.y} r="7.5" fill={C.redDark} stroke="#FFFFFF" strokeWidth="2" />
    </g>

    {/* Crisp Coordinate Labels around India Map */}
    <g fontFamily="var(--font-pen)">
      <text x={148 + INDIA_ANCHORS.indiraCol.x * 0.56} y="124" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark}>
        37°6′ N (Indira Col, Ladakh)
      </text>
      <text x="315" y="544" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark}>
        8°4′ N Kanyakumari · Indira Pt 6°45′ N
      </text>
      <text x="140" y={134 + INDIA_ANCHORS.guharMoti.y * 0.56 - 4} textAnchor="end" fontSize="14.5" fontWeight="700" fill={C.amberDark}>
        68°7′ E
      </text>
      <text x="140" y={134 + INDIA_ANCHORS.guharMoti.y * 0.56 + 14} textAnchor="end" fontSize="13" fill={C.inkSoft}>
        Guhar Moti (GJ)
      </text>
      <text x="498" y={134 + INDIA_ANCHORS.kibithu.y * 0.56 - 2} fontSize="14.5" fontWeight="700" fill={C.amberDark}>
        97°25′ E
      </text>
      <text x="498" y={134 + INDIA_ANCHORS.kibithu.y * 0.56 + 16} fontSize="13" fill={C.inkSoft}>
        Kibithu (AR)
      </text>

      <text x={148 + INDIA_ANCHORS.mirzapur.x * 0.56 + 12} y={134 + INDIA_ANCHORS.mirzapur.y * 0.56 - 8} fontSize="14" fontWeight="700" fill={C.redDark}>
        82°30′ E (IST)
      </text>
      <text x={148 + INDIA_ANCHORS.mirzapur.x * 0.56 + 12} y={134 + INDIA_ANCHORS.mirzapur.y * 0.56 + 10} fontSize="12.5" fill={C.ink}>
        Mirzapur (UP)
      </text>

      <text x="68" y="578" fontSize="14.5" fontWeight="700" fill={C.ink}>
        N–S: 3,214 km · W–E: 2,933 km · 3.28M sq km (2.4% World · 7th Largest)
      </text>
    </g>

    {/* Right: IST 5 States + 2-Hour Gap + Two-Time-Zone Debate */}
    <PenSection x={678} y={96} num="2" title="IST 82°30′ E States & Two-Hour Sunrise Gap" underlineColor={C.red} />

    <g transform="translate(682, 124)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="562" height="106" rx="7" fill={C.redFill} stroke={C.red} strokeWidth="1.8" />
      <text x="16" y="26" fontSize="16" fontWeight="700" fill={C.redDark}>
        5 Indian States Crossed by IST (82°30′ E = GMT + 5h 30m):
      </text>
      <text x="16" y="52" fontSize="15.5" fontWeight="700" fill={C.ink}>
        1. Uttar Pradesh · 2. Madhya Pradesh · 3. Chhattisgarh · 4. Odisha · 5. Andhra Pradesh
      </text>
      <text x="16" y="78" fontSize="13.5" fill={C.redDark}>
        ✗ PYQ Trap: IST does NOT pass through Delhi (77.2° E), Telangana or Jharkhand!
      </text>
      <text x="16" y="96" fontSize="13" fill={C.inkSoft}>
        Delhi (~77.2° E) &amp; Bengaluru (~77.6° E) lie on nearly the same longitude (UPSC 2018).
      </text>
    </g>

    {/* 29° Sunrise Gap Graphic */}
    <g transform="translate(682, 250)" fontFamily="var(--font-pen)">
      <text x="0" y="16" fontSize="16" fontWeight="700" fill={C.blueDark}>
        Why Arunachal Sun Rises ~2 Hours Before Gujarat:
      </text>
      <line x1="25" y1="68" x2="535" y2="68" stroke={C.blue} strokeWidth="3" />
      <circle cx="45" cy="68" r="8" fill={C.amber} />
      <circle cx="280" cy="68" r="9" fill={C.red} />
      <circle cx="515" cy="68" r="8" fill={C.green} />
      <text x="45" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.amberDark}>68°7′ E (GJ)</text>
      <text x="45" y="92" textAnchor="middle" fontSize="13" fill={C.inkSoft}>~1h after IST</text>
      <text x="280" y="48" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark}>82°30′ E (IST)</text>
      <text x="280" y="92" textAnchor="middle" fontSize="13" fill={C.redDark}>Official CSIR-NPL Clock</text>
      <text x="515" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.greenDark}>97°25′ E (AR)</text>
      <text x="515" y="92" textAnchor="middle" fontSize="13" fill={C.inkSoft}>~1h before IST</text>
      <text x="280" y="118" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink}>
        29° span × 4 min = 116 minutes (~2 hours solar difference)
      </text>
    </g>

    {/* Two Time Zones Mains Box */}
    <g transform="translate(682, 392)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="272" height="196" rx="7" fill={C.greenFill} stroke={C.green} strokeWidth="1.8" />
      <text x="14" y="26" fontSize="15.5" fontWeight="700" fill={C.greenDark}>
        Case FOR North-East Zone:
      </text>
      <text x="14" y="52" fontSize="13.5" fill={C.ink}>• Dawn ~4 AM in Assam, dusk ~4 PM</text>
      <text x="14" y="74" fontSize="13.5" fill={C.ink}>• Chaibagan Time (+1h) used in</text>
      <text x="24" y="92" fontSize="13.5" fill={C.ink}>Assam tea estates</text>
      <text x="14" y="114" fontSize="13.5" fill={C.ink}>• CSIR-NPL proposed +6:30 NE</text>
      <text x="24" y="132" fontSize="13.5" fill={C.ink}>zone along 89°52′ E border</text>
      <text x="14" y="156" fontSize="13.5" fill={C.greenDark} fontWeight="700">• Saves ~2.7B kWh electricity/yr</text>

      <rect x="290" y="0" width="272" height="196" rx="7" fill={C.amberFill} stroke={C.amber} strokeWidth="1.8" />
      <text x="304" y="26" fontSize="15.5" fontWeight="700" fill={C.amberDark}>
        Risks (Why Govt Kept 1 IST):
      </text>
      <text x="304" y="52" fontSize="13.5" fill={C.ink}>• Railway signalling &amp; collision</text>
      <text x="314" y="70" fontSize="13.5" fill={C.ink}>risks at time-border crossover</text>
      <text x="304" y="92" fontSize="13.5" fill={C.ink}>• Flight, banking &amp; stock market</text>
      <text x="314" y="110" fontSize="13.5" fill={C.ink}>synchronisation hurdles</text>
      <text x="304" y="134" fontSize="13.5" fill={C.amberDark} fontWeight="700">• Better fix: Flexi 8 AM–4 PM</text>
      <text x="314" y="152" fontSize="13.5" fill={C.amberDark}>office hours in NE states!</text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'IST (82°30′ E, GMT+5:30) crosses 5 states (UP, MP, CG, Odisha, AP) & meets Tropic of Cancer in Chhattisgarh.',
        '29° East–West span (~2h solar gap) pushes N-S span (3,214 km) slightly longer than E-W (2,933 km).',
        'CSIR-NPL New Delhi maintains India’s atomic clock standard for IST.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 1.2 SEC 6/7: MAP SCALES (STATEMENT, RF, GRAPHIC) & MAP PROJECTIONS
 * ============================================================================ */
export const DiagramMapScalesProjections: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Map Scales (Large vs. Small) & Three Map Projections"
      mode="double-underline"
      accentColor={C.purple}
    />

    <line x1="36" y1="362" x2="1244" y2="362" stroke={C.ink} strokeWidth="1.8" />

    {/* Top Half: Map Scale Types & Large vs Small Scale */}
    <PenSection x={40} y={96} num="1" title="3 Ways to Show Scale + Large Scale vs Small Scale Rule" underlineColor={C.blue} />

    {/* 3 Scale Cards */}
    <g transform="translate(42, 120)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="235" height="106" rx="6" fill={C.blueFill} stroke={C.blue} strokeWidth="1.8" />
      <text x="117" y="25" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.blueDark}>1. Statement Scale</text>
      <text x="117" y="52" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink}>&quot;1 cm = 10 km&quot;</text>
      <text x="117" y="76" textAnchor="middle" fontSize="13" fill={C.inkSoft}>Easy words; breaks if map</text>
      <text x="117" y="94" textAnchor="middle" fontSize="13" fill={C.inkSoft}>is zoomed or printed bigger!</text>

      <rect x="255" y="0" width="250" height="106" rx="6" fill={C.greenFill} stroke={C.green} strokeWidth="1.8" />
      <text x="380" y="25" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.greenDark}>2. Representative Fraction</text>
      <text x="380" y="52" textAnchor="middle" fontSize="16.5" fontWeight="700" fill={C.ink}>1 : 50,000 (Unit-free!)</text>
      <text x="380" y="76" textAnchor="middle" fontSize="13" fill={C.inkSoft}>1 cm = 50,000 cm (0.5 km)</text>
      <text x="380" y="94" textAnchor="middle" fontSize="13" fill={C.inkSoft}>Same meaning globally</text>

      <rect x="525" y="0" width="245" height="106" rx="6" fill={C.amberFill} stroke={C.amber} strokeWidth="1.8" />
      <text x="647" y="25" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.amberDark}>3. Graphic Bar Scale</text>
      {/* Drawn alternating black/white ruler bar */}
      <rect x="556" y="42" width="46" height="12" fill={C.ink} stroke={C.ink} strokeWidth="1.2" />
      <rect x="602" y="42" width="46" height="12" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.2" />
      <rect x="648" y="42" width="46" height="12" fill={C.ink} stroke={C.ink} strokeWidth="1.2" />
      <rect x="694" y="42" width="46" height="12" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.2" />
      <text x="647" y="74" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink}>0      1      2      3      4 km</text>
      <text x="647" y="94" textAnchor="middle" fontSize="13" fill={C.inkSoft}>Stays true even when zoomed!</text>
    </g>

    {/* Large Scale vs Small Scale Comparison Box */}
    <g transform="translate(836, 114)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="405" height="226" rx="7" fill="#FFFFFF" stroke={C.red} strokeWidth="2" />
      <text x="202" y="26" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.redDark} textDecoration="underline">
        Prelims Trap: Large vs Small Scale
      </text>
      <text x="16" y="54" fontSize="15" fontWeight="700" fill={C.greenDark}>
        LARGE SCALE (e.g. 1 : 5,000 / 1:50k)
      </text>
      <text x="24" y="74" fontSize="13.5" fill={C.ink}>
        • Fraction 1/5,000 is BIGGER → Shows small area
      </text>
      <text x="24" y="92" fontSize="13.5" fill={C.ink}>
        • High detail (roads, plots, cadastral &amp; topo maps)
      </text>
      <line x1="16" y1="112" x2="389" y2="112" stroke={C.paperRule} strokeWidth="1.4" />
      <text x="16" y="138" fontSize="15" fontWeight="700" fill={C.blueDark}>
        SMALL SCALE (e.g. 1 : 1,00,00,000)
      </text>
      <text x="24" y="158" fontSize="13.5" fill={C.ink}>
        • Fraction is TINY → Shows huge area (Continent/World)
      </text>
      <text x="24" y="176" fontSize="13.5" fill={C.ink}>
        • Low detail (Atlas wall maps; countries look tiny)
      </text>
      <text x="202" y="210" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark}>
        Tip: Check the math value of the fraction 1/N!
      </text>
    </g>

    <text x="420" y="292" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
      Survey of India Topographic Sheets: 1:50,000 (1 cm = 500 m) &amp; 1:25,000 · Cadastral (Village Plots): 1:4,000
    </text>

    {/* Bottom Half: 3 Map Projections */}
    <PenSection x={40} y={394} num="2" title="Flattening a Curved Globe Onto Paper (3 Projections)" underlineColor={C.purple} />

    {/* 1. Cylindrical (Mercator) */}
    <g transform="translate(80, 418)">
      <defs>
        <clipPath id="proj-mercator-clip">
          <rect x="60" y="12" width="190" height="130" rx="6" />
        </clipPath>
      </defs>
      <rect x="60" y="12" width="190" height="130" rx="6" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="2" />
      <g transform="translate(60, 10)" clipPath="url(#proj-mercator-clip)">
        {(() => {
          const m = flatMapPath('mercator-sample') as {
            gratPath: string;
            landPath: string;
            greenlandPath: string;
            africaPath: string;
          };
          return (
            <g transform="translate(0, 0)">
              <path d={m.gratPath} fill="none" stroke="#64748B" strokeWidth="0.6" opacity="0.45" />
              <path d={m.landPath} fill={C.greenFill} stroke={C.ink} strokeWidth="0.7" />
              <path d={m.greenlandPath} fill={C.redFill} stroke={C.redDark} strokeWidth="1" />
              <path d={m.africaPath} fill={C.amberFill} stroke={C.amberDark} strokeWidth="1" />
            </g>
          );
        })()}
      </g>
      <text x="155" y="164" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        1) Cylindrical (Mercator)
      </text>
      <text x="155" y="184" textAnchor="middle" fontSize="13" fill={C.ink} fontFamily="var(--font-pen)">
        True directions (shipping/navigation)
      </text>
      <text x="155" y="202" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Trap: Bloats Greenland ≈ Africa!
      </text>
    </g>

    {/* 2. Conical */}
    <g transform="translate(500, 418)">
      <defs>
        <clipPath id="proj-conic-clip">
          <polygon points="125,8 25,138 225,138" />
        </clipPath>
      </defs>
      <polygon points="125,8 25,138 225,138" fill="url(#ocean-wash)" stroke={C.green} strokeWidth="2" />
      <g transform="translate(10, 12)" clipPath="url(#proj-conic-clip)">
        <path d={flatMapPath('conic-sample').gratPath} fill="none" stroke="#64748B" strokeWidth="0.75" opacity="0.6" />
        <path d={flatMapPath('conic-sample').landPath} fill={C.greenFill} stroke={C.greenDark} strokeWidth="0.9" />
      </g>
      <polygon points="125,8 25,138 225,138" fill="none" stroke={C.green} strokeWidth="2" />
      <text x="125" y="164" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        2) Conical Projection
      </text>
      <text x="125" y="184" textAnchor="middle" fontSize="13" fill={C.ink} fontFamily="var(--font-pen)">
        Paper cone sits over mid-latitudes
      </text>
      <text x="125" y="202" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        Best for temperate countries &amp; railways
      </text>
    </g>

    {/* 3. Azimuthal / Planar */}
    <g transform="translate(920, 418)">
      <defs>
        <clipPath id="proj-azimuthal-clip">
          <circle cx="125" cy="76" r="64" />
        </clipPath>
      </defs>
      <circle cx="125" cy="76" r="64" fill="url(#ocean-wash)" stroke={C.purple} strokeWidth="2" />
      <g transform="translate(15, 14)" clipPath="url(#proj-azimuthal-clip)">
        <path d={flatMapPath('azimuthal-polar').gratPath} fill="none" stroke="#64748B" strokeWidth="0.65" opacity="0.55" />
        <path d={flatMapPath('azimuthal-polar').landPath} fill={C.purpleFill} stroke={C.purpleDark} strokeWidth="0.9" />
      </g>
      <circle cx="125" cy="76" r="64" fill="none" stroke={C.purple} strokeWidth="2" />
      <circle cx="125" cy="76" r="3" fill={C.red} />
      <path d="M 94 98 Q 125 60 162 84" fill="none" stroke={C.red} strokeWidth="2" strokeDasharray="4 3" />
      <text x="125" y="164" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        3) Planar / Azimuthal (North Pole)
      </text>
      <text x="125" y="184" textAnchor="middle" fontSize="13" fill={C.ink} fontFamily="var(--font-pen)">
        Flat sheet touches North/South Pole
      </text>
      <text x="125" y="202" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        Best for Arctic/Antarctic air routes
      </text>
    </g>

    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={666}
      bullets={[
        'No flat map preserves ALL 4 properties (Shape, Area, Distance, Direction) at once.',
        'Large-scale maps (1:4,000) zoom into villages with rich detail; small-scale atlas maps cover continents.',
        'Equal-area projections (e.g. Peters/Mollweide) show Africa accurately ~14× larger than Greenland.',
      ]}
    />
  </svg>
);
