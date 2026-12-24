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
import { WorldGlobe } from './OutsourcedMaps';

/* ============================================================================
 * PLATE 05: ELLIPTICAL ORBIT, PERIHELION, APHELION & LEAP YEAR
 * ============================================================================ */
export const Plate05OrbitPerihelion: React.FC = () => (
  <svg viewBox="0 0 1280 740" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={740} />
    <PenTitle
      y={42}
      title="Revolution: Elliptical Orbit, Perihelion, Aphelion & Leap Year"
      mode="double-underline"
      accentColor={C.amber}
    />

    <line x1="825" y1="80" x2="825" y2="625" stroke={C.ink} strokeWidth="2" />

    {/* Left: Elliptical Orbit */}
    <PenSection x={40} y={96} num="1" title="Earth’s Elliptical Path (~30 km/s · 365¼ Days)" underlineColor={C.blue} />

    <ellipse cx="420" cy="348" rx="310" ry="185" fill="none" stroke={C.blueDark} strokeWidth="2.4" strokeDasharray="8 5" />
    {/* CCW Revolution Arrows */}
    <path d="M 465 165 L 405 162" fill="none" stroke={C.blue} strokeWidth="2.6" markerEnd="url(#arrow-blue)" />
    <path d="M 380 532 L 440 534" fill="none" stroke={C.blue} strokeWidth="2.6" markerEnd="url(#arrow-blue)" />

    {/* Major Axis line */}
    <line x1="110" y1="348" x2="730" y2="348" stroke={C.inkMuted} strokeWidth="1.4" strokeDasharray="4 4" />

    {/* Sun at Left Focus (cx=285, cy=348) */}
    <g transform="translate(285, 348)">
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => (
        <line key={d} x1="0" y1="-48" x2="0" y2="-62" stroke={C.amber} strokeWidth="2.2" transform={`rotate(${d})`} strokeLinecap="round" />
      ))}
      <circle cx="0" cy="0" r="46" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="2.2" />
      <text x="0" y="5" textAnchor="middle" fontSize="18" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        SUN
      </text>
      <text x="0" y="22" textAnchor="middle" fontSize="11.5" fill={C.redDark} fontFamily="var(--font-pen)">
        (Focus)
      </text>
    </g>

    {/* Perihelion Earth (Left cx=110, cy=348) */}
    <g transform="translate(110, 348)">
      <WorldGlobe cx={0} cy={0} r={34} rotateLon={-76} rotateLat={-14} tiltDeg={-23.5} showGraticule={false} nightSide="left" clipId="p5-peri-globe" />
      <line x1="-18" y1="-42" x2="18" y2="42" stroke={C.ink} strokeWidth="2.2" />
      <text x="-20" y="-48" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        N
      </text>
      <text x="20" y="56" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        S
      </text>
    </g>
    <PenArrow x1={150} y1={348} x2={232} y2={348} color={C.red} width={2.2} marker="red" />
    <text x="192" y="338" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      ~147M km
    </text>

    <text x="148" y="438" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      PERIHELION (~3 Jan)
    </text>
    <text x="148" y="458" textAnchor="middle" fontSize="13.5" fill={C.ink} fontFamily="var(--font-pen)">
      Closest to Sun · Fast orbital speed
    </text>
    <text x="148" y="476" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
      N. Pole tilts AWAY → N. WINTER!
    </text>

    {/* Aphelion Earth (Right cx=730, cy=348) */}
    <g transform="translate(730, 348)">
      <WorldGlobe cx={0} cy={0} r={34} rotateLon={-76} rotateLat={-14} tiltDeg={-23.5} showGraticule={false} nightSide="right" clipId="p5-aph-globe" />
      <line x1="-18" y1="-42" x2="18" y2="42" stroke={C.ink} strokeWidth="2.2" />
      <text x="-20" y="-48" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        N
      </text>
      <text x="20" y="56" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        S
      </text>
    </g>
    <PenArrow x1={690} y1={348} x2={344} y2={348} color={C.blue} width={2.2} marker="blue" />
    <text x="520" y="338" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
      ~152M km (Farthest)
    </text>

    <text x="688" y="438" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
      APHELION (~4 July)
    </text>
    <text x="688" y="458" textAnchor="middle" fontSize="13.5" fill={C.ink} fontFamily="var(--font-pen)">
      Farthest from Sun · Slightly slower
    </text>
    <text x="688" y="476" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      N. Pole tilts TOWARD → N. SUMMER!
    </text>

    <text x="420" y="592" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.inkSoft} fontFamily="var(--font-pen)">
      Note: Eccentricity is exaggerated — distance varies only ~3.3% (147M vs 152M km).
    </text>

    {/* Right Top: Distance Does NOT Cause Seasons */}
    <PenSection x={852} y={96} num="2" title="Distance Trap ≠ Seasons" underlineColor={C.red} />

    <g transform="translate(852, 130)">
      <text x="0" y="16" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Perihelion (Jan 3): 147M km
      </text>
      <rect x="0" y="26" width="290" height="22" rx="4" fill={C.redFill} stroke={C.red} strokeWidth="1.6" />
      <text x="145" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Closest (+7% Solar Heat), yet N. Winter!
      </text>

      <text x="0" y="76" fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Aphelion (Jul 4): 152M km
      </text>
      <rect x="0" y="86" width="305" height="22" rx="4" fill={C.blueFill} stroke={C.blue} strokeWidth="1.6" />
      <text x="152" y="102" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Farthest, yet N. Summer!
      </text>

      <text x="0" y="138" fontSize="14.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        ✓ Real Cause: 23.5° Axial Tilt + Revolution!
      </text>
    </g>

    {/* Right Bottom: 4-Year Leap Cycle Wheel */}
    <line x1="846" y1="305" x2="1244" y2="305" stroke={C.paperRule} strokeWidth="1.6" />
    <PenSection x={852} y={338} num="3" title="365¼ Days → Leap Year Cycle" underlineColor={C.green} />

    <g transform="translate(852, 368)">
      {[
        { y: 'Year 1', d: '365 d + 6h', c: C.blueFill, s: C.blue },
        { y: 'Year 2', d: '365 d + 6h', c: C.blueFill, s: C.blue },
        { y: 'Year 3', d: '365 d + 6h', c: C.blueFill, s: C.blue },
        { y: 'Year 4', d: '365 + 24h = 366', c: C.greenFill, s: C.green },
      ].map((yr, i) => (
        <g key={yr.y} transform={`translate(${i * 96}, 0)`}>
          <rect x="0" y="0" width="88" height="68" rx="6" fill={yr.c} stroke={yr.s} strokeWidth="1.8" />
          <text x="44" y="25" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            {yr.y}
          </text>
          <text x="44" y="48" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={yr.s} fontFamily="var(--font-pen)">
            {yr.d}
          </text>
        </g>
      ))}
      <PenArrow x1={190} y1={80} x2={190} y2={112} color={C.green} width={2.4} marker="green" />
      <rect x="16" y="118" width="352" height="66" rx="6" fill="#FFFFFF" stroke={C.green} strokeWidth="1.8" />
      <text x="192" y="142" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        4 × 6 hours = +24h → 29 February (Leap Year)
      </text>
      <text x="192" y="166" textAnchor="middle" fontSize="13.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
        (Century rule: 1900 skipped; 2000 &amp; 2400 divisible by 400!)
      </text>
    </g>

    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={664}
      bullets={[
        'Perihelion (~3 Jan, 147M km) falls in N. Winter; Aphelion (~4 July, 152M km) falls in N. Summer.',
        'Kepler’s 2nd Law: Earth sweeps faster near Sun, making N. Winter ~7 days shorter than S. Winter.',
        'Extra ~5h 48m 46s each year adds +1 calendar day every 4 years (29 Feb), minus non-400 centuries.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * PLATE 06: 23.5° AXIAL TILT, AXIS PARALLELISM & SEASONS CYCLE
 * ============================================================================ */
export const Plate06TiltSeasons: React.FC = () => (
  <svg viewBox="0 0 1280 740" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={740} />
    <PenTitle
      y={42}
      title="23.5° Axial Tilt, Axis Parallelism & Cycle of Four Seasons"
      mode="double-underline"
      accentColor={C.green}
    />

    <line x1="875" y1="80" x2="875" y2="625" stroke={C.ink} strokeWidth="2" />

    {/* Left: Heliocentric 4-Position Season Orbit */}
    <PenSection x={40} y={96} num="1" title="Constant 23.5° Tilt Pointing at Polaris Throughout Orbit" underlineColor={C.blue} />

    <ellipse cx="445" cy="360" rx="285" ry="175" fill="none" stroke={C.blue} strokeWidth="2.2" strokeDasharray="7 5" />
    <path d="M 320 202 L 265 222" fill="none" stroke={C.blueDark} strokeWidth="2.4" markerEnd="url(#arrow-blue)" />
    <path d="M 575 516 L 630 496" fill="none" stroke={C.blueDark} strokeWidth="2.4" markerEnd="url(#arrow-blue)" />

    {/* Center Sun */}
    <circle cx="445" cy="360" r="46" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="2.2" />
    <text x="445" y="366" textAnchor="middle" fontSize="18" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
      SUN
    </text>

    {/* 1. Summer Solstice (21 June — Left) */}
    <g transform="translate(160, 360)">
      <WorldGlobe cx={0} cy={0} r={40} rotateLon={-76} rotateLat={-14} tiltDeg={-23.5} showGraticule={false} nightSide="left" clipId="p6-sum-globe" />
      {/* Axis tilted +23.5 top leaning RIGHT toward Sun */}
      <line x1="18" y1="-48" x2="-18" y2="48" stroke={C.red} strokeWidth="2.4" />
      {/* Equator & Cancer */}
      <line x1="-35" y1="-15" x2="35" y2="15" stroke={C.greenDark} strokeWidth="1.8" />
      <circle cx="38" cy="-14" r="4" fill={C.red} />
    </g>
    <text x="155" y="432" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      21 JUNE (Summer Solstice)
    </text>
    <text x="155" y="452" textAnchor="middle" fontSize="13.5" fill={C.ink} fontFamily="var(--font-pen)">
      Sun overhead: 23.5° N (Cancer)
    </text>
    <text x="155" y="470" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
      N. Summer · Longest Day!
    </text>

    {/* 2. Winter Solstice (22 Dec — Right) */}
    <g transform="translate(730, 360)">
      <WorldGlobe cx={0} cy={0} r={40} rotateLon={-76} rotateLat={-14} tiltDeg={-23.5} showGraticule={false} nightSide="right" clipId="p6-win-globe" />
      {/* Parallel Axis leaning RIGHT (AWAY from Sun on left) */}
      <line x1="18" y1="-48" x2="-18" y2="48" stroke={C.red} strokeWidth="2.4" />
      <line x1="-35" y1="-15" x2="35" y2="15" stroke={C.greenDark} strokeWidth="1.8" />
      <circle cx="-38" cy="14" r="4" fill={C.red} />
    </g>
    <text x="730" y="432" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
      22 DEC (Winter Solstice)
    </text>
    <text x="730" y="452" textAnchor="middle" fontSize="13.5" fill={C.ink} fontFamily="var(--font-pen)">
      Sun overhead: 23.5° S (Capricorn)
    </text>
    <text x="730" y="470" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      N. Winter · S. Summer!
    </text>

    {/* 3. Vernal Equinox (21 March — Top) */}
    <g transform="translate(445, 185)">
      <WorldGlobe cx={0} cy={0} r={34} rotateLon={-76} rotateLat={-14} tiltDeg={-23.5} showGraticule={false} clipId="p6-ver-globe" />
      <line x1="15" y1="-40" x2="-15" y2="40" stroke={C.red} strokeWidth="2.2" />
      <line x1="-32" y1="-12" x2="32" y2="12" stroke={C.greenDark} strokeWidth="1.6" />
    </g>
    <text x="580" y="160" fontSize="15.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
      21 MARCH (Vernal Equinox)
    </text>
    <text x="580" y="180" fontSize="13" fill={C.inkSoft} fontFamily="var(--font-pen)">
      Sun overhead at 0° Equator · 12h/12h
    </text>

    {/* 4. Autumnal Equinox (23 Sept — Bottom) */}
    <g transform="translate(445, 535)">
      <WorldGlobe cx={0} cy={0} r={34} rotateLon={-76} rotateLat={-14} tiltDeg={-23.5} showGraticule={false} clipId="p6-aut-globe" />
      <line x1="15" y1="-40" x2="-15" y2="40" stroke={C.red} strokeWidth="2.2" />
      <line x1="-32" y1="-12" x2="32" y2="12" stroke={C.greenDark} strokeWidth="1.6" />
    </g>
    <text x="445" y="600" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
      23 SEPTEMBER (Autumnal Equinox) · Sun overhead at 0° Equator (12h/12h)
    </text>

    {/* Right Top: Direct vs Oblique Rays Diagram */}
    <PenSection x={896} y={96} num="2" title="Why Angle of Rays Controls Heat" underlineColor={C.red} />

    <g transform="translate(896, 130)">
      {/* Vertical Direct Beam */}
      <text x="165" y="16" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        A) Direct (90° Vertical Rays)
      </text>
      <polygon points="135,28 195,28 195,120 135,120" fill="#FEF08A" opacity="0.65" stroke={C.amber} strokeWidth="1.8" />
      <line x1="35" y1="120" x2="330" y2="120" stroke={C.greenDark} strokeWidth="3" />
      <rect x="135" y="114" width="60" height="10" fill={C.red} />
      <text x="165" y="144" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Small area + Short air path = INTENSE HEAT!
      </text>

      {/* Oblique Beam */}
      <text x="165" y="184" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        B) Oblique (Low-Angle Polar Rays)
      </text>
      <polygon points="50,196 110,196 290,284 135,284" fill="#DBEAFE" opacity="0.7" stroke={C.blue} strokeWidth="1.8" />
      <line x1="35" y1="284" x2="330" y2="284" stroke={C.greenDark} strokeWidth="3" />
      <rect x="135" y="278" width="155" height="10" fill={C.blue} />
      <text x="180" y="308" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Wide spread + Long air scattering = COOL!
      </text>
    </g>

    {/* Tilt Geometry Sketch Bottom Right */}
    <line x1="894" y1="458" x2="1250" y2="458" stroke={C.paperRule} strokeWidth="1.6" />
    <g transform="translate(912, 476)">
      <text x="0" y="16" fontSize="15.5" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)" textDecoration="underline">
        Tilt Angle Facts (Prelims Trap!):
      </text>
      <text x="0" y="44" fontSize="14.5" fill={C.ink} fontFamily="var(--font-pen)">
        • <tspan fontWeight="700" fill={C.redDark}>23.5°</tspan> from vertical perpendicular line
      </text>
      <text x="0" y="68" fontSize="14.5" fill={C.ink} fontFamily="var(--font-pen)">
        • <tspan fontWeight="700" fill={C.blueDark}>66.5°</tspan> from orbital ecliptic plane
      </text>
      <text x="0" y="92" fontSize="14.5" fill={C.ink} fontFamily="var(--font-pen)">
        • Axis always parallel (points toward Polaris)
      </text>
      <text x="0" y="116" fontSize="14.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        • Drives seasonal ITCZ &amp; Indian Monsoon!
      </text>
    </g>

    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={664}
      bullets={[
        'Axial tilt (23.5°) + Axis Parallelism + Revolution together produce opposite seasons across hemispheres.',
        'Direct vertical rays heat small surface patches intensely; oblique rays scatter over wide zones.',
        'At 0° tilt there would be zero seasons; at greater tilt seasons would become far more extreme.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * PLATE 07: LATITUDINAL DAYLIGHT GRADIENT, MIDNIGHT SUN & TWILIGHT
 * ============================================================================ */
export const Plate07DayLength: React.FC = () => (
  <svg viewBox="0 0 1280 740" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={740} />
    <PenTitle
      y={42}
      title="Latitudinal Daylight Gradient, Midnight Sun & Polar Twilight"
      mode="double-underline"
      accentColor={C.blue}
    />

    <line x1="780" y1="80" x2="780" y2="625" stroke={C.ink} strokeWidth="2" />

    {/* Left: 21 June Tilted Globe Illumination */}
    <PenSection x={40} y={96} num="1" title="21 June Sunlight Geometry (Subsolar at 23.5° N)" underlineColor={C.amber} />

    {/* Sun Rays from Left */}
    {[175, 235, 295, 355, 415, 475, 535].map((ry) => (
      <PenArrow key={ry} x1={42} y1={ry} x2={178} y2={ry} color={C.amber} width={2.4} marker="amber" />
    ))}
    <text x="98" y="156" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
      Summer Sunlight →
    </text>

    {/* Tilted Globe Centered at (410, 355), r=185 */}
    <g transform="translate(410, 355)">
      <WorldGlobe cx={0} cy={0} r={185} rotateLon={-76} rotateLat={-15} tiltDeg={-23.5} showGraticule={false} nightSide="right" clipId="p7-solstice-globe" />
      <line x1="0" y1="-205" x2="0" y2="205" stroke={C.red} strokeWidth="3" />
      <text x="0" y="-212" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Circle of Illumination
      </text>

      {/* Tilted Rotational Axis (-23.5° top leans LEFT toward Sun on left!) */}
      <line x1="-82" y1="-190" x2="82" y2="190" stroke={C.ink} strokeWidth="2.2" strokeDasharray="5 3" />
      <text x="-88" y="-196" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        N (90° N)
      </text>
      <text x="88" y="206" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        S (90° S)
      </text>

      {/* Latitude Parallels tilted by +23.5 deg around center */}
      <g transform="rotate(23.5)">
        {/* Arctic Circle 66.5°N */}
        <line x1="-74" y1="-169" x2="74" y2="-169" stroke={C.greenDark} strokeWidth="2.6" />
        {/* Tropic of Cancer 23.5°N */}
        <line x1="-170" y1="-74" x2="170" y2="-74" stroke={C.red} strokeWidth="2.4" />
        {/* Equator 0° */}
        <line x1="-185" y1="0" x2="185" y2="0" stroke={C.amberDark} strokeWidth="2.8" />
        {/* Tropic of Capricorn 23.5°S */}
        <line x1="-170" y1="74" x2="170" y2="74" stroke={C.blueDark} strokeWidth="2.2" />
        {/* Antarctic Circle 66.5°S */}
        <line x1="-74" y1="169" x2="74" y2="169" stroke={C.purpleDark} strokeWidth="2.6" />
      </g>
    </g>

    {/* Right-of-globe clean labels */}
    <g fontFamily="var(--font-pen)">
      <text x="615" y="198" fontSize="15" fontWeight="700" fill={C.greenDark}>
        Arctic Circle (66.5° N): 24h SUN!
      </text>
      <text x="615" y="216" fontSize="12.5" fill={C.inkSoft}>
        (Entire circle stays in lit left half)
      </text>

      <text x="615" y="280" fontSize="15" fontWeight="700" fill={C.redDark}>
        Cancer (23.5° N): ~13.5h Day
      </text>
      <text x="615" y="298" fontSize="12.5" fill={C.inkSoft}>
        (Direct rays overhead · UPSC 2024 Q15)
      </text>

      <text x="615" y="362" fontSize="15" fontWeight="700" fill={C.amberDark}>
        Equator (0°): 12h Day ALWAYS!
      </text>
      <text x="615" y="380" fontSize="12.5" fill={C.inkSoft}>
        (Cut strictly 50/50 every day of year)
      </text>

      <text x="615" y="445" fontSize="15" fontWeight="700" fill={C.blueDark}>
        Capricorn (23.5° S): ~10.5h Day
      </text>

      <text x="615" y="520" fontSize="15" fontWeight="700" fill={C.purpleDark}>
        Antarctic Circle: 24h DARKNESS!
      </text>
    </g>

    {/* Right Column: Twilight Duration Contrast */}
    <PenSection x={806} y={96} num="2" title="Why Polar Twilight Lasts Longer" underlineColor={C.purple} />

    {/* Equator Steep Sunset */}
    <g transform="translate(814, 134)">
      <text x="0" y="14" fontSize="15.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        A) Equator (0°): Brief Twilight (~20 min)
      </text>
      <line x1="15" y1="95" x2="410" y2="95" stroke={C.greenDark} strokeWidth="2.8" />
      <rect x="15" y="95" width="395" height="44" fill={C.purpleFill} opacity="0.4" />
      <line x1="15" y1="139" x2="410" y2="139" stroke={C.purple} strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="415" y="99" fontSize="12.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        Horizon
      </text>
      <text x="415" y="142" fontSize="12" fill={C.purpleDark} fontFamily="var(--font-pen)">
        −18° Air
      </text>
      {/* Vertical Sun Drop */}
      <circle cx="195" cy="48" r="14" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="1.8" />
      <PenArrow x1={195} y1={65} x2={195} y2={135} color={C.red} width={2.8} marker="red" />
      <text x="218" y="84" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Drops Straight Down (90°) → Fast Night!
      </text>
    </g>

    {/* High Latitude Slant Sunset */}
    <g transform="translate(814, 304)">
      <text x="0" y="14" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        B) High Latitudes (60°+): Hours of Twilight
      </text>
      <line x1="15" y1="95" x2="410" y2="95" stroke={C.greenDark} strokeWidth="2.8" />
      <rect x="15" y="95" width="395" height="44" fill={C.amberFill} opacity="0.45" />
      <line x1="15" y1="139" x2="410" y2="139" stroke={C.purple} strokeWidth="1.6" strokeDasharray="4 3" />
      {/* Slanted long Sun Path */}
      <circle cx="65" cy="54" r="14" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="1.8" />
      <PenArrow x1={82} y1={64} x2={345} y2={136} color={C.blue} width={2.8} marker="blue" />
      <text x="215" y="78" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Slant Angle → Glides slowly through sky glow!
      </text>
    </g>

    <PenLegend
      x={814}
      y={476}
      w={430}
      title="Daylight Duration Summary"
      items={[
        { color: C.amber, label: '0° Equator: 12h day all year round' },
        { color: C.green, label: '66.5° Circles: 24h daylight on Summer Solstice' },
        { color: C.blue, label: '90° Poles: 6 months daylight / 6 months dark' },
      ]}
    />

    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={664}
      bullets={[
        'On 21 June, every latitude North of Equator receives >12h sunlight (Tropic of Cancer & Arctic Circle).',
        '66.5° Circle = 90° minus 23.5° axial tilt — the exact boundary of Midnight Sun & Polar Night.',
        'Atmospheric light scattering while Sun sits 0°–18° below horizon creates twilight.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * PLATE 08: MOON ORBIT (5° TILT), ECLIPSES, TIDES, OPTICS & 6 EARTH FORCES
 * ============================================================================ */
export const Plate08MoonEclipses: React.FC = () => (
  <svg viewBox="0 0 1280 740" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={740} />
    <PenTitle
      y={42}
      title="Lunar Orbit (5.1° Tilt), Eclipses, Tides & Atmospheric Optics"
      mode="double-underline"
      accentColor={C.purple}
    />

    <line x1="720" y1="80" x2="720" y2="625" stroke={C.ink} strokeWidth="2" />

    {/* Left: Solar vs Lunar Eclipse Alignment + 5.1° Orbit */}
    <PenSection x={40} y={96} num="1" title="Why Eclipses Only Happen at Nodes (5.14° Tilt)" underlineColor={C.purple} />

    {/* Solar Eclipse (Top Left) */}
    <g transform="translate(46, 128)">
      <text x="0" y="14" fontSize="15.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        A) SOLAR ECLIPSE (New Moon Syzygy: Sun — Moon — Earth)
      </text>
      <circle cx="52" cy="78" r="34" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="2" />
      <text x="52" y="128" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Sun
      </text>
      {/* Umbra cone */}
      <polygon points="84,54 395,78 84,102" fill="#1E293B" opacity="0.24" />
      <circle cx="242" cy="78" r="14" fill="url(#moon-soft)" stroke={C.ink} strokeWidth="2" />
      <text x="242" y="128" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        New Moon
      </text>
      <WorldGlobe cx={430} cy={78} r={34} rotateLon={-76} rotateLat={-15} showGraticule={false} clipId="p8-solar-earth" />
      <circle cx="397" cy="78" r="5" fill={C.red} />
      <text x="430" y="128" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Earth (Narrow Umbra)
      </text>
      <text x="505" y="72" fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        • Total (Umbra)
      </text>
      <text x="505" y="90" fontSize="13" fill={C.inkSoft} fontFamily="var(--font-pen)">
        • Annular Ring (Apogee)
      </text>
    </g>

    {/* Lunar Eclipse (Middle Left) */}
    <g transform="translate(46, 286)">
      <text x="0" y="14" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        B) LUNAR ECLIPSE (Full Moon Syzygy: Sun — Earth — Moon)
      </text>
      <circle cx="52" cy="78" r="34" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="2" />
      <polygon points="84,46 475,66 475,90 84,110" fill="#1E293B" opacity="0.2" />
      <WorldGlobe cx={255} cy={78} r={36} rotateLon={-76} rotateLat={-15} showGraticule={false} clipId="p8-lunar-earth" />
      <text x="255" y="130" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Earth (Huge Shadow)
      </text>
      <circle cx="432" cy="78" r="18" fill="#EF4444" stroke={C.ink} strokeWidth="2" />
      <text x="432" y="114" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Blood Moon!
      </text>
      <text x="466" y="72" fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Rayleigh scattering bends
      </text>
      <text x="466" y="90" fontSize="13" fill={C.inkSoft} fontFamily="var(--font-pen)">
        red rays onto Moon (~100m)
      </text>
    </g>

    {/* 5.1° Tilted Moon Orbit Sketch (Bottom Left) */}
    <line x1="36" y1="436" x2="695" y2="436" stroke={C.paperRule} strokeWidth="1.6" />
    <g transform="translate(46, 456)">
      <text x="0" y="14" fontSize="15.5" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        C) 5.14° Moon Orbit Tilt Prevents Monthly Eclipses
      </text>
      <line x1="30" y1="86" x2="540" y2="86" stroke={C.amber} strokeWidth="2.4" strokeDasharray="6 4" />
      <text x="550" y="90" fontSize="13" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        Ecliptic Plane
      </text>
      <line x1="70" y1="126" x2="495" y2="46" stroke={C.purple} strokeWidth="2.4" />
      <WorldGlobe cx={285} cy={86} r={24} rotateLon={-76} rotateLat={-15} showGraticule={false} clipId="p8-tilt-earth" />
      <circle cx="115" cy="117" r="10" fill="url(#moon-soft)" stroke={C.ink} strokeWidth="1.6" />
      <circle cx="455" cy="54" r="10" fill="url(#moon-soft)" stroke={C.ink} strokeWidth="1.6" />
      <text x="415" y="114" fontSize="13" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        5.14° Tilt · 27.3d Sidereal / 29.5d Synodic
      </text>
    </g>

    {/* Right Top: Spring vs Neap Tides */}
    <PenSection x={748} y={96} num="2" title="Spring vs. Neap Tides" underlineColor={C.blue} />

    <g transform="translate(748, 128)" fontFamily="var(--font-pen)">
      <text x="0" y="14" fontSize="15" fontWeight="700" fill={C.blueDark}>
        Spring Tide (Syzygy 0° / 180° — Highest Range)
      </text>
      <circle cx="42" cy="48" r="18" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="1.6" />
      <ellipse cx="185" cy="48" rx="44" ry="22" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.8" />
      <circle cx="185" cy="48" r="15" fill="url(#land-green)" stroke={C.ink} strokeWidth="1.6" />
      <circle cx="268" cy="48" r="10" fill="url(#moon-soft)" stroke={C.ink} strokeWidth="1.6" />
      <text x="295" y="52" fontSize="13" fill={C.blueDark} fontWeight="700">
        Sun + Moon pull aligned (+20%)
      </text>

      <text x="0" y="102" fontSize="15" fontWeight="700" fill={C.teal}>
        Neap Tide (Quadrature 90° — Lowest Range)
      </text>
      <circle cx="42" cy="150" r="18" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="1.6" />
      <circle cx="185" cy="150" r="24" fill="url(#ocean-wash)" stroke={C.teal} strokeWidth="1.8" />
      <circle cx="185" cy="150" r="15" fill="url(#land-green)" stroke={C.ink} strokeWidth="1.6" />
      <circle cx="185" cy="108" r="9" fill="url(#moon-soft)" stroke={C.ink} strokeWidth="1.6" />
      <text x="225" y="154" fontSize="13" fill={C.teal} fontWeight="700">
        90° pulls cancel (−20% range)
      </text>
    </g>

    {/* Right Bottom: Atmospheric Optics (UPSC 2013 Q89) */}
    <line x1="744" y1="336" x2="1244" y2="336" stroke={C.paperRule} strokeWidth="1.6" />
    <PenSection x={748} y={370} num="3" title="Sky Optics (UPSC Prelims 2013 Q89)" underlineColor={C.red} />

    <g transform="translate(748, 396)" fontFamily="var(--font-pen)">
      <text x="0" y="18" fontSize="14.5" fill={C.ink}>
        ✓ <tspan fontWeight="700" fill={C.redDark}>Red Sunrise/Sunset:</tspan> Rayleigh scattering (blue lost)
      </text>
      <text x="0" y="44" fontSize="14.5" fill={C.ink}>
        ✓ <tspan fontWeight="700" fill={C.blueDark}>Oval Sun at Dawn/Dusk:</tspan> Atmospheric refraction
      </text>
      <text x="0" y="70" fontSize="14.5" fill={C.ink}>
        ✓ <tspan fontWeight="700" fill={C.purpleDark}>Twinkling Stars:</tspan> Turbulent air density shifts
      </text>
      <text x="0" y="96" fontSize="14.5" fontWeight="700" fill={C.greenDark}>
        ✗ Optical Illusion Trap: Sun is NOT physically larger at horizon!
      </text>
      <text x="0" y="122" fontSize="14" fill={C.inkSoft}>
        (Only brightness, redness &amp; apparent size are atmospheric!)
      </text>
      <text x="0" y="156" fontSize="14.5" fontWeight="700" fill={C.amberDark}>
        Also: Moon has synchronous lock (27.3d spin = orbit → same face!)
      </text>
    </g>

    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={664}
      bullets={[
        'Moon’s 5.14° tilted orbit means eclipses happen only when Full/New Moon hits orbital nodes.',
        'Spring Tides occur at Syzygy (New/Full Moon); Neap Tides occur at 90° Quadrature.',
        'Atmospheric refraction & Rayleigh scattering explain red dusk, oval Sun, and Blood Moon.',
      ]}
    />
  </svg>
);
