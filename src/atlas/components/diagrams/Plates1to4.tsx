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
 * PLATE 01: SOLAR SYSTEM, ASTEROIDS, COMETS & CONSTELLATIONS (Ref #1 Style)
 * ============================================================================ */
export const Plate01SolarSystem: React.FC = () => (
  <svg viewBox="0 0 1280 740" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={740} />
    <PenTitle
      y={42}
      title="The Solar System, Asteroid Belt, Comets & Stars"
      mode="double-underline"
      accentColor={C.blue}
    />

    {/* Vertical Ink Divider separating Main Solar System (Left) & Moon/Day-Night/Comet (Right) */}
    <line x1="910" y1="82" x2="910" y2="625" stroke={C.ink} strokeWidth="2" strokeLinecap="round" />

    {/* Left Area Header */}
    <PenSection x={40} y={96} num="1" title="Solar System Orbits & Goldilocks Zone" underlineColor={C.amber} />

    {/* Glowing Yellow Sun with Spiky Rays on Left */}
    <g transform="translate(88, 300)">
      {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((deg) => (
        <polygon
          key={deg}
          points="-9,-82 0,-106 9,-82"
          fill="#FDE047"
          stroke={C.ink}
          strokeWidth="1.4"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="84" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="2.2" />
      <text x="8" y="-4" textAnchor="middle" fontSize="22" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        SUN
      </text>
      <text x="8" y="18" textAnchor="middle" fontSize="14" fill={C.redDark} fontFamily="var(--font-pen)">
        (Center Star)
      </text>
    </g>
    <text x="195" y="140" fontSize="14.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
      ~150 Million km (1 AU) · Sunlight takes &gt;8 min
    </text>

    {/* Goldilocks Highlight Band */}
    <rect x="330" y="160" width="76" height="270" rx="14" fill={C.greenFill} opacity="0.65" stroke={C.green} strokeWidth="1.4" strokeDasharray="5 4" />
    <text x="368" y="182" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
      Goldilocks
    </text>
    <text x="368" y="198" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.green} fontFamily="var(--font-pen)">
      Liquid H₂O
    </text>

    {/* Curved Blue Pen Revolution Arrows Top & Bottom (Directly inspired by Ref #1!) */}
    {[
      { x: 226, y: 292, r: 9, name: 'Mercury', tag: 'Closest', color: '#D6D3D1', stroke: C.ink },
      { x: 288, y: 292, r: 14, name: 'Venus', tag: 'E→W spin', color: '#FB923C', stroke: C.red },
      { x: 368, y: 292, r: 19, name: 'Earth', tag: '3rd · Life', color: '#38BDF8', stroke: C.blue },
      { x: 446, y: 292, r: 12, name: 'Mars', tag: 'Red Planet', color: '#EF4444', stroke: C.red },
      { x: 575, y: 292, r: 34, name: 'Jupiter', tag: 'Largest Gas', color: '#D6B48F', stroke: C.brown },
      { x: 678, y: 292, r: 24, name: 'Saturn', tag: 'Rings', color: '#FDE047', stroke: C.amber },
      { x: 774, y: 292, r: 18, name: 'Uranus', tag: 'Ice Giant', color: '#A5F3FC', stroke: C.teal },
      { x: 850, y: 292, r: 17, name: 'Neptune', tag: 'Farthest', color: '#2563EB', stroke: C.blueDark },
    ].map((p, idx) => (
      <g key={p.name}>
        {/* Curved top orbit arc arrow */}
        <path
          d={`M ${175 + idx * 14} 195 Q ${p.x - 10} 218 ${p.x} ${p.y - p.r - 12}`}
          fill="none"
          stroke={C.blueDark}
          strokeWidth="1.6"
          markerEnd="url(#arrow-blue)"
        />
        {/* Curved bottom return arc arrow */}
        <path
          d={`M ${175 + idx * 14} 398 Q ${p.x - 8} 375 ${p.x} ${p.y + p.r + 36}`}
          fill="none"
          stroke={C.blueDark}
          strokeWidth="1.6"
          markerEnd="url(#arrow-blue)"
        />
        {/* Planet body */}
        {p.name === 'Saturn' ? (
          <g transform={`translate(${p.x}, ${p.y})`}>
            <ellipse cx="0" cy="0" rx="42" ry="10" transform="rotate(-18)" fill="none" stroke="#CA8A04" strokeWidth="5" />
            <circle cx="0" cy="0" r={p.r} fill={p.color} stroke={C.ink} strokeWidth="1.9" />
            <ellipse cx="0" cy="0" rx="42" ry="10" transform="rotate(-18)" fill="none" stroke={C.ink} strokeWidth="1.4" />
          </g>
        ) : p.name === 'Earth' ? (
          <g>
            <circle cx={p.x} cy={p.y} r={p.r} fill="#38BDF8" stroke={C.ink} strokeWidth="2" />
            <path d={`M ${p.x - 10} ${p.y - 6} Q ${p.x} ${p.y - 12} ${p.x + 8} ${p.y - 2} Q ${p.x + 2} ${p.y + 10} ${p.x - 9} ${p.y + 6} Z`} fill="#4ADE80" stroke={C.ink} strokeWidth="1" />
            <circle cx={p.x + 19} cy={p.y + 16} r="5.5" fill="#94A3B8" stroke={C.ink} strokeWidth="1.3" />
          </g>
        ) : p.name === 'Jupiter' ? (
          <g>
            <circle cx={p.x} cy={p.y} r={p.r} fill={p.color} stroke={C.ink} strokeWidth="2" />
            <path d={`M ${p.x - 31} ${p.y - 10} H ${p.x + 31} M ${p.x - 33} ${p.y + 2} H ${p.x + 33} M ${p.x - 28} ${p.y + 13} H ${p.x + 28}`} stroke={C.brown} strokeWidth="3.5" opacity="0.55" />
          </g>
        ) : p.name === 'Venus' ? (
          <g>
            <circle cx={p.x} cy={p.y} r={p.r} fill={p.color} stroke={C.ink} strokeWidth="1.9" />
            <path d={`M ${p.x + 10} ${p.y - 20} A 14 14 0 0 0 ${p.x - 10} ${p.y - 20}`} fill="none" stroke={C.red} strokeWidth="1.8" markerEnd="url(#arrow-red)" />
          </g>
        ) : (
          <circle cx={p.x} cy={p.y} r={p.r} fill={p.color} stroke={C.ink} strokeWidth="1.9" />
        )}
        <text x={p.x} y={p.y + p.r + 18} textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
          {p.name}
        </text>
        <text x={p.x} y={p.y + p.r + 33} textAnchor="middle" fontSize="12" fontWeight="600" fill={p.stroke} fontFamily="var(--font-pen)">
          {p.tag}
        </text>
      </g>
    ))}

    {/* Rocky Asteroid Belt between Mars & Jupiter */}
    <g>
      <path d="M 498 188 L 498 398" stroke={C.brown} strokeWidth="16" opacity="0.22" strokeLinecap="round" />
      {[
        [498, 215], [492, 245], [504, 275], [495, 305], [503, 338], [496, 368],
      ].map(([ax, ay], i) => (
        <polygon
          key={i}
          points={`${ax - 5},${ay - 2} ${ax + 1},${ay - 6} ${ax + 6},${ay} ${ax + 2},${ay + 5} ${ax - 4},${ay + 4}`}
          fill={C.brownShade}
          stroke={C.ink}
          strokeWidth="1.2"
        />
      ))}
      <text x="502" y="172" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
        Asteroid Belt
      </text>
      <text x="502" y="186" textAnchor="middle" fontSize="11.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
        (Mars–Jupiter)
      </text>
    </g>

    {/* Bottom Left: Stars & Constellation + Comet Anatomy */}
    <line x1="34" y1="448" x2="886" y2="448" stroke={C.paperRule} strokeWidth="1.6" />
    <PenSection x={40} y={480} num="2" title="Stars, Saptarishi Constellation & Comets" underlineColor={C.purple} />

    {/* Saptarishi Big Dipper */}
    <g transform="translate(54, 495)">
      {[
        [20, 48], [62, 34], [98, 52], [136, 40], [182, 32], [218, 62], [174, 72],
      ].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r="4.5" fill="#FACC15" stroke={C.ink} strokeWidth="1.4" />
      ))}
      <polyline
        points="20,48 62,34 98,52 136,40 182,32 218,62 174,72 136,40"
        fill="none"
        stroke={C.ink}
        strokeWidth="1.7"
      />
      {/* Pointer stars to Polaris */}
      <line x1="182" y1="32" x2="182" y2="4" stroke={C.blue} strokeWidth="1.6" strokeDasharray="3 3" markerEnd="url(#arrow-blue)" />
      <polygon points="182,-12 185,-4 193,-4 187,1 189,9 182,4 175,9 177,1 171,-4 179,-4" fill="#FDE047" stroke={C.ink} strokeWidth="1.2" />
      <text x="198" y="4" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Polaris (North Star)
      </text>
      <text x="115" y="102" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Ursa Major / Saptarishi Constellation
      </text>
    </g>

    {/* Comet Illustration */}
    <g transform="translate(470, 515)">
      {/* Tail pointing AWAY from Sun */}
      <path d="M 38 30 L 210 6 L 195 54 Z" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.4" strokeDasharray="4 3" />
      <path d="M 38 30 L 185 38" stroke={C.red} strokeWidth="2" markerEnd="url(#arrow-red)" />
      <circle cx="34" cy="30" r="14" fill="#BAE6FD" stroke={C.ink} strokeWidth="1.8" />
      <circle cx="34" cy="30" r="7" fill="#475569" stroke={C.ink} strokeWidth="1.4" />
      <text x="34" y="64" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Icy Nucleus + Coma
      </text>
      <text x="155" y="4" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Tail ALWAYS points AWAY from Sun!
      </text>
      <text x="155" y="72" textAnchor="middle" fontSize="12.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
        From Kuiper Belt &amp; Oort Cloud (UPSC 2011 Q86)
      </text>
    </g>

    {/* Right Panel: Moon Orbit + Day & Night Sphere + Legend */}
    <g transform="translate(936, 90)">
      {/* Moon revolves around Earth */}
      <ellipse cx="162" cy="112" rx="92" ry="64" fill="none" stroke={C.blueDark} strokeWidth="2" />
      <path d="M 244 82 L 254 98" fill="none" stroke={C.blueDark} strokeWidth="2" markerEnd="url(#arrow-blue)" />
      <WorldGlobe cx={162} cy={112} r={34} rotateLon={-76} rotateLat={-18} showGraticule={false} clipId="p1-moon-earth" />
      <circle cx="242" cy="64" r="14" fill="#E5E7EB" stroke={C.ink} strokeWidth="1.8" />
      <text x="275" y="60" fontSize="15" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Moon
      </text>
      <text x="162" y="164" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Earth
      </text>
      <text x="162" y="204" textAnchor="middle" fontSize="17" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Moon revolves around Earth
      </text>
    </g>

    {/* Day & Night Globe */}
    <g transform="translate(936, 330)">
      <line x1="162" y1="10" x2="162" y2="146" stroke={C.ink} strokeWidth="2" />
      <WorldGlobe cx={162} cy={78} r={48} rotateLon={-74} rotateLat={-15} showGraticule={false} nightSide="right" clipId="p1-daynight-earth" />
      <circle cx="182" cy="56" r="1.8" fill="#FEF08A" />
      <circle cx="195" cy="78" r="1.8" fill="#FEF08A" />
      <circle cx="178" cy="100" r="1.8" fill="#FEF08A" />
      <text x="90" y="82" textAnchor="end" fontSize="14" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        DAY
      </text>
      <text x="234" y="82" fontSize="14" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        NIGHT
      </text>
      <text x="162" y="168" textAnchor="middle" fontSize="17" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Rotation causes Day &amp; Night
      </text>
    </g>

    {/* Colour Key Box */}
    <PenLegend
      x={944}
      y={520}
      w={298}
      title="Key Distinction"
      items={[
        { color: C.green, label: 'Terrestrial (4): Dense, Rocky' },
        { color: C.blue, label: 'Jovian (4): Gas / Ice Giants' },
        { color: C.red, label: 'Venus rotates East → West' },
      ]}
    />

    {/* Bottom Handwritten Bullet Summary */}
    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={664}
      bullets={[
        'Sun holds 99.8% solar mass; Earth lies ~150M km away in the liquid-water Goldilocks Zone.',
        'Rocky Asteroids orbit Mars–Jupiter; icy Comets grow glowing tails away from Sun.',
        'Earth spins West→East (day/night) while revolving around the Sun (annual cycle).',
      ]}
    />
  </svg>
);

/* ============================================================================
 * PLATE 02: SHAPE & SIZE OF THE EARTH (OBLATE GEOID & CURVATURE PROOFS)
 * ============================================================================ */
export const Plate02GeoidShape: React.FC = () => (
  <svg viewBox="0 0 1280 740" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={740} />
    <PenTitle
      y={42}
      title="Shape & Size of Earth: Oblate Geoid & Spherical Proofs"
      mode="double-underline"
      accentColor={C.blue}
    />

    <line x1="720" y1="80" x2="720" y2="625" stroke={C.ink} strokeWidth="2" />

    {/* Left Side: Oblate Geoid Diagram */}
    <PenSection x={40} y={96} num="1" title="Oblate Spheroid (Equatorial Bulge vs Polar Flattening)" underlineColor={C.blue} />

    {/* True Sphere dashed comparison */}
    <circle cx="360" cy="340" r="185" fill="none" stroke={C.red} strokeWidth="2" strokeDasharray="7 5" />
    <text x="546" y="198" fontSize="13.5" fontWeight="700" fill={C.red} fontFamily="var(--font-pen)">
      Perfect Sphere (Dashed)
    </text>

    {/* Oblate Earth with real squished World Continents */}
    <g transform="translate(360, 340) scale(1, 0.839) translate(-360, -340)">
      <WorldGlobe cx={360} cy={340} r={205} rotateLon={-76} rotateLat={-14} clipId="p2-geoid-globe" />
    </g>

    {/* Polar Diameter Line & Label */}
    <line x1="360" y1="142" x2="360" y2="538" stroke={C.ink} strokeWidth="2" strokeDasharray="5 4" />
    <text x="360" y="132" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
      North Pole · Polar Diameter: 12,714 km (r = 6,357 km)
    </text>
    <text x="360" y="556" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
      Higher Gravity (g) at Poles — Closer to Center!
    </text>

    {/* Equatorial Diameter Line & Centrifugal Arrows */}
    <line x1="155" y1="340" x2="565" y2="340" stroke={C.amberDark} strokeWidth="2.4" />
    <PenArrow x1={155} y1={340} x2={92} y2={340} color={C.red} width={2.8} marker="red" />
    <PenArrow x1={565} y1={340} x2={628} y2={340} color={C.red} width={2.8} marker="red" />

    <text x="360" y="330" textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
      Equatorial Diameter: 12,756 km (Δ = +43 km wider!)
    </text>
    <text x="86" y="316" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      Centrifugal Push
    </text>
    <text x="86" y="366" textAnchor="middle" fontSize="13" fill={C.inkSoft} fontFamily="var(--font-pen)">
      v = 1,670 km/h
    </text>
    <text x="634" y="316" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      Bulges Outward
    </text>

    {/* Geoid note */}
    <text x="44" y="600" fontSize="15" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
      Geoid Undulation: Indian Ocean Geoid Low (-106 m south of Sri Lanka) due to gravity variation
    </text>

    {/* Right Side: 3 Empirical Proofs of Earth's Curvature */}
    <PenSection x={748} y={96} num="2" title="Proofs of Spherical Curvature" underlineColor={C.green} />

    {/* Proof A: Ship hull disappearing */}
    <g transform="translate(748, 126)">
      <text x="0" y="16" fontSize="16" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        A) Ship Disappearing Hull-First Over Horizon
      </text>
      <path d="M 15 112 Q 240 52 465 112 L 465 130 L 15 130 Z" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="2" />
      {/* Observer */}
      <circle cx="42" cy="84" r="7" fill={C.ink} />
      <line x1="42" y1="91" x2="42" y2="108" stroke={C.ink} strokeWidth="2.4" />
      <line x1="48" y1="84" x2="388" y2="54" stroke={C.red} strokeWidth="1.6" strokeDasharray="5 3" />
      {/* Ship 1 close */}
      <polygon points="150,84 190,84 184,96 156,96" fill={C.brownShade} stroke={C.ink} strokeWidth="1.5" />
      <line x1="170" y1="84" x2="170" y2="62" stroke={C.ink} strokeWidth="1.8" />
      <polygon points="170,62 186,74 170,78" fill={C.amberFill} stroke={C.ink} strokeWidth="1.2" />
      {/* Ship 2 far (only mast visible) */}
      <line x1="365" y1="88" x2="365" y2="58" stroke={C.ink} strokeWidth="2" />
      <polygon points="365,58 383,70 365,75" fill={C.redFill} stroke={C.red} strokeWidth="1.3" />
      <text x="365" y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Hull hidden below curve; mast last!
      </text>
    </g>

    {/* Proof B: Round shadow during Lunar Eclipse */}
    <g transform="translate(748, 290)">
      <text x="0" y="16" fontSize="16" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        B) Curved Earth Shadow on Moon (Lunar Eclipse)
      </text>
      <circle cx="62" cy="78" r="24" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="1.8" />
      <WorldGlobe cx={210} cy={78} r={28} rotateLon={-76} rotateLat={-15} showGraticule={false} clipId="p2-eclipse-earth" />
      <path d="M 228 56 L 415 70 L 415 86 L 228 100 Z" fill="#1E293B" opacity="0.22" />
      <circle cx="385" cy="78" r="22" fill="#FCA5A5" stroke={C.ink} strokeWidth="1.8" />
      <path d="M 380 56 A 24 24 0 0 0 380 100 A 18 24 0 0 1 380 56" fill="#334155" opacity="0.65" />
      <text x="385" y="120" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Always circular arc!
      </text>
    </g>

    {/* Proof C: Pole Star altitude + Dimensions summary */}
    <g transform="translate(748, 444)">
      <text x="0" y="16" fontSize="16" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        C) Horizon Curve, Pole Star &amp; Earth Size Facts
      </text>
      <text x="10" y="46" fontSize="14.5" fill={C.ink} fontFamily="var(--font-pen)">
        • Equatorial Circumference: <tspan fill={C.blueDark} fontWeight="700">40,075 km</tspan>
      </text>
      <text x="10" y="70" fontSize="14.5" fill={C.ink} fontFamily="var(--font-pen)">
        • Meridional Circumference: <tspan fill={C.greenDark} fontWeight="700">40,008 km</tspan>
      </text>
      <text x="10" y="94" fontSize="14.5" fill={C.ink} fontFamily="var(--font-pen)">
        • Pole Star angle = Observer&apos;s Latitude (rises Poleward)
      </text>
      <text x="10" y="118" fontSize="14.5" fill={C.ink} fontFamily="var(--font-pen)">
        • Higher altitude → wider circular horizon (Bedford Canal)
      </text>
      <text x="10" y="142" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        • Mean Density: 5.51 g/cm³ (Highest among all 8 planets!)
      </text>
    </g>

    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={664}
      bullets={[
        'Rapid spin produces outward centrifugal force at Equator (1,670 km/h), flattening the Poles.',
        'Equatorial diameter (12,756 km) exceeds Polar diameter (12,714 km) by ~43 km.',
        'True physical shape = Geoid (mean sea-level equipotential surface shaped by gravity).',
      ]}
    />
  </svg>
);

/* ============================================================================
 * PLATE 03: ROTATION, CIRCLE OF ILLUMINATION & SIDEREAL VS SOLAR DAY
 * ============================================================================ */
export const Plate03RotationSidereal: React.FC = () => (
  <svg viewBox="0 0 1280 740" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={740} />
    <PenTitle
      y={42}
      title="Earth’s Rotation, Circle of Illumination & Sidereal vs. Solar Day"
      mode="double-underline"
      accentColor={C.blue}
    />

    <line x1="650" y1="80" x2="650" y2="625" stroke={C.ink} strokeWidth="2" />

    {/* Left: West-to-East Rotation & Latitude Linear Speed */}
    <PenSection x={40} y={96} num="1" title="West-to-East Spin & Linear Velocity" underlineColor={C.blue} />

    {/* Incoming Sun rays from Left */}
    {[195, 250, 305, 360, 415].map((ry) => (
      <PenArrow key={ry} x1={46} y1={ry} x2={155} y2={ry} color={C.amber} width={2.2} marker="amber" />
    ))}
    <text x="86" y="176" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
      Sunlight Rays
    </text>

    {/* Earth Sphere */}
    <WorldGlobe cx={345} cy={305} r={150} rotateLon={-76} rotateLat={-14} tiltDeg={23.5} showGraticule={false} nightSide="right" clipId="p3-rot-globe" />
    {/* Circle of illumination vertical red line */}
    <line x1="345" y1="142" x2="345" y2="468" stroke={C.red} strokeWidth="3" />
    <text x="345" y="130" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      Circle of Illumination (50% Lit Always)
    </text>

    {/* Axis tilted 23.5 inside */}
    <line x1="292" y1="158" x2="398" y2="452" stroke={C.ink} strokeWidth="2.2" strokeDasharray="5 3" />
    <text x="278" y="152" fontSize="14" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
      N (Polaris)
    </text>

    {/* West -> East rotation curved arrow */}
    <path d="M 240 315 Q 345 348 450 315" fill="none" stroke={C.greenDark} strokeWidth="3" markerEnd="url(#arrow-green)" />
    <text x="345" y="366" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
      Spins West → East (Sun rises in East!)
    </text>

    {/* Speed by Latitude Table */}
    <g transform="translate(56, 488)">
      <text x="0" y="14" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)" textDecoration="underline">
        Rotational Speed V = 1670 × cos(lat):
      </text>
      <text x="0" y="42" fontSize="14.5" fill={C.ink} fontFamily="var(--font-pen)">
        • <tspan fontWeight="700" fill={C.redDark}>Equator (0°):</tspan> ~1,670 km/h (Maximum)
      </text>
      <text x="0" y="66" fontSize="14.5" fill={C.ink} fontFamily="var(--font-pen)">
        • <tspan fontWeight="700" fill={C.blueDark}>60° Latitude:</tspan> ~835 km/h (Half speed)
      </text>
      <text x="0" y="90" fontSize="14.5" fill={C.ink} fontFamily="var(--font-pen)">
        • <tspan fontWeight="700" fill={C.greenDark}>Poles (90°):</tspan> 0 km/h (Stationary point)
      </text>
      <text x="320" y="42" fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        15° turn = 1 Hour
      </text>
      <text x="320" y="66" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        1° turn = 4 Minutes
      </text>
    </g>

    {/* Right Side: Sidereal Day vs Solar Day */}
    <PenSection x={678} y={96} num="2" title="Sidereal Day (23h 56m) vs Solar Day (24h)" underlineColor={C.red} />

    {/* Distant star rays on far right */}
    <text x="1220" y="146" textAnchor="end" fontSize="14.5" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
      ★ To Distant Fixed Star
    </text>
    <line x1="775" y1="210" x2="1210" y2="210" stroke={C.purple} strokeWidth="1.5" strokeDasharray="5 4" />
    <line x1="775" y1="415" x2="1210" y2="415" stroke={C.purple} strokeWidth="1.5" strokeDasharray="5 4" />

    {/* Sun at Bottom Left of right panel */}
    <circle cx="775" cy="510" r="46" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="2.2" />
    <text x="775" y="516" textAnchor="middle" fontSize="17" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
      SUN
    </text>

    {/* Earth Orbit Arc */}
    <path d="M 730 225 Q 920 265 1030 435" fill="none" stroke={C.blue} strokeWidth="2.2" strokeDasharray="6 4" markerEnd="url(#arrow-blue)" />

    {/* Day 1 Earth (Top) */}
    <g transform="translate(775, 232)">
      <WorldGlobe cx={0} cy={0} r={42} rotateLon={-76} rotateLat={-15} showGraticule={false} clipId="p3-day1-globe" />
      <line x1="0" y1="0" x2="0" y2="42" stroke={C.red} strokeWidth="3" />
      <circle cx="0" cy="42" r="4.5" fill={C.red} />
      <text x="-52" y="4" textAnchor="end" fontSize="14.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Day 1 Noon
      </text>
    </g>

    {/* Day 2 Earth (Moved forward along orbit by ~1 deg) */}
    <g transform="translate(970, 392)">
      <WorldGlobe cx={0} cy={0} r={42} rotateLon={-76} rotateLat={-15} showGraticule={false} clipId="p3-day2-globe" />
      {/* Parallel Star line (vertical = 360° Sidereal) */}
      <line x1="0" y1="0" x2="0" y2="42" stroke={C.purple} strokeWidth="2.8" />
      {/* Line pointing to Sun = Solar Noon (+1° extra turn!) */}
      <line x1="0" y1="0" x2="-34" y2="25" stroke={C.red} strokeWidth="3" />
      <path d="M 0 32 A 32 32 0 0 1 -24 19" fill="none" stroke={C.red} strokeWidth="2.4" markerEnd="url(#arrow-red)" />
    </g>

    {/* Dotted line Day 2 -> Sun */}
    <line x1="818" y1="485" x2="942" y2="410" stroke={C.amber} strokeWidth="2" strokeDasharray="4 3" />

    <text x="1028" y="346" fontSize="15" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
      1. Sidereal Day = 23h 56m 4s
    </text>
    <text x="1028" y="366" fontSize="13.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
      (360° exact spin relative to stars)
    </text>

    <text x="1028" y="410" fontSize="15" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      2. Solar Day = 24h 00m
    </text>
    <text x="1028" y="430" fontSize="13.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
      (+1° extra spin = +3m 56s to face Sun!)
    </text>

    <PenLegend
      x={860}
      y={500}
      w={380}
      title="Why Does Day Length Slowly Increase?"
      items={[
        { color: C.blue, label: 'Lunar tidal friction slows spin (+2 ms / century)' },
        { color: C.green, label: 'Polar ice melt redistributes mass equatorward' },
      ]}
    />

    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={664}
      bullets={[
        'Because Earth spins West→East, eastern longitudes greet sunrise earlier (1° = 4 min).',
        'Earth revolves ~1° per day around Sun, forcing +4 min extra rotation for Solar Noon.',
        'The Circle of Illumination stays fixed facing the Sun while Earth rotates beneath it.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * PLATE 04: CORIOLIS FORCE, WINDS, CYCLONES & TIDES
 * ============================================================================ */
export const Plate04CoriolisWinds: React.FC = () => (
  <svg viewBox="0 0 1280 740" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={740} />
    <PenTitle
      y={42}
      title="Effects of Rotation: Coriolis Force, Winds, Cyclones & Tides"
      mode="double-underline"
      accentColor={C.red}
    />

    <line x1="650" y1="80" x2="650" y2="625" stroke={C.ink} strokeWidth="2" />

    {/* Left: Coriolis Globe */}
    <PenSection x={40} y={96} num="1" title="Ferrel’s Law & Global Wind Deflection" underlineColor={C.blue} />

    <WorldGlobe cx={325} cy={340} r={196} rotateLon={-62} rotateLat={-10} clipId="p4-coriolis-globe" />
    {/* Latitude bands */}
    <line x1="129" y1="340" x2="521" y2="340" stroke={C.red} strokeWidth="3" />
    <path d="M 155 245 Q 325 262 495 245" fill="none" stroke={C.inkSoft} strokeWidth="1.4" strokeDasharray="5 4" />
    <path d="M 155 435 Q 325 452 495 435" fill="none" stroke={C.inkSoft} strokeWidth="1.4" strokeDasharray="5 4" />

    {/* Equator Zero Coriolis Pill Note */}
    <rect x="200" y="324" width="250" height="30" rx="5" fill="#FFFFFF" stroke={C.red} strokeWidth="1.8" />
    <text x="325" y="344" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      Equator (0°): Coriolis = 0 (NO Cyclones!)
    </text>

    {/* Northern Hemisphere RIGHT deflection curved arrows */}
    <path d="M 275 215 Q 245 260 202 292" fill="none" stroke={C.blueDark} strokeWidth="2.8" markerEnd="url(#arrow-blue)" />
    <path d="M 385 215 Q 355 260 312 292" fill="none" stroke={C.blueDark} strokeWidth="2.8" markerEnd="url(#arrow-blue)" />
    <path d="M 245 202 Q 290 175 352 178" fill="none" stroke={C.greenDark} strokeWidth="2.6" markerEnd="url(#arrow-green)" />
    <text x="325" y="164" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
      Westerlies (SW → NE)
    </text>
    <text x="430" y="232" fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
      N. Hem: RIGHT Turn
    </text>

    {/* Southern Hemisphere LEFT deflection curved arrows */}
    <path d="M 275 465 Q 245 420 202 388" fill="none" stroke={C.red} strokeWidth="2.8" markerEnd="url(#arrow-red)" />
    <path d="M 385 465 Q 355 420 312 388" fill="none" stroke={C.red} strokeWidth="2.8" markerEnd="url(#arrow-red)" />
    <text x="430" y="446" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      S. Hem: LEFT Turn
    </text>

    <text x="325" y="562" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
      Formula: Coriolis Force F = 2 m Ω v sin(φ)
    </text>
    <text x="325" y="586" textAnchor="middle" fontSize="14" fill={C.blueDark} fontFamily="var(--font-pen)">
      Rises with Wind Speed (v) &amp; Latitude (φ) · Zero at 0°, Max at Poles (90°)
    </text>

    {/* Right Top: Cyclones vs Anticyclones */}
    <PenSection x={682} y={96} num="2" title="Cyclones & Ocean Gyres (UPSC 2024 Q14)" underlineColor={C.red} />

    {/* N Hemisphere Cyclone (Anticlockwise) */}
    <g transform="translate(808, 224)">
      <circle cx="0" cy="0" r="64" fill={C.redFill} opacity="0.55" stroke={C.red} strokeWidth="1.8" strokeDasharray="4 3" />
      <circle cx="0" cy="0" r="18" fill="#FFFFFF" stroke={C.redDark} strokeWidth="2" />
      <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        LOW
      </text>
      <path d="M 52 -24 Q 20 -55 -28 -36" fill="none" stroke={C.blueDark} strokeWidth="2.4" markerEnd="url(#arrow-blue)" />
      <path d="M -52 24 Q -20 55 28 36" fill="none" stroke={C.blueDark} strokeWidth="2.4" markerEnd="url(#arrow-blue)" />
      <text x="0" y="88" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        N. Hem Cyclone: Anticlockwise
      </text>
      <text x="0" y="106" textAnchor="middle" fontSize="12.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
        (Inward spiral; High = Clockwise)
      </text>
    </g>

    {/* S Hemisphere Cyclone (Clockwise) */}
    <g transform="translate(1108, 224)">
      <circle cx="0" cy="0" r="64" fill={C.blueFill} opacity="0.6" stroke={C.blue} strokeWidth="1.8" strokeDasharray="4 3" />
      <circle cx="0" cy="0" r="18" fill="#FFFFFF" stroke={C.blueDark} strokeWidth="2" />
      <text x="0" y="5" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        LOW
      </text>
      <path d="M -52 -24 Q -20 -55 28 -36" fill="none" stroke={C.red} strokeWidth="2.4" markerEnd="url(#arrow-red)" />
      <path d="M 52 24 Q 20 55 -28 36" fill="none" stroke={C.red} strokeWidth="2.4" markerEnd="url(#arrow-red)" />
      <text x="0" y="88" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        S. Hem Cyclone: Clockwise
      </text>
      <text x="0" y="106" textAnchor="middle" fontSize="12.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
        (Ocean Gyres turn same loop)
      </text>
    </g>

    {/* Right Bottom: Tidal Bulges */}
    <line x1="674" y1="362" x2="1244" y2="362" stroke={C.paperRule} strokeWidth="1.6" />
    <PenSection x={682} y={396} num="3" title="Tidal Bulges & Daily High/Low Tides" underlineColor={C.teal} />

    <g transform="translate(930, 504)">
      {/* Elongated Tidal Water Envelope */}
      <ellipse cx="0" cy="0" rx="146" ry="72" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="2" />
      <WorldGlobe cx={0} cy={0} r={52} rotateLon={-76} rotateLat={-14} showGraticule={false} clipId="p4-tidal-globe" />
      <rect x="-28" y="-12" width="56" height="24" rx="4" fill="#FFFFFF" opacity="0.88" stroke={C.ink} strokeWidth="1" />
      <text x="0" y="5" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Earth
      </text>
      <text x="-112" y="-36" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Centrifugal Bulge
      </text>
      <text x="108" y="-36" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Lunar Pull Bulge
      </text>
      <text x="0" y="-82" textAnchor="middle" fontSize="13" fill={C.inkSoft} fontFamily="var(--font-pen)">
        Low Tide
      </text>

      {/* Moon on Right */}
      <circle cx="240" cy="0" r="24" fill="url(#moon-soft)" stroke={C.ink} strokeWidth="2" />
      <text x="240" y="42" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Moon
      </text>
      <PenArrow x1={152} y1={0} x2={208} y2={0} color={C.red} width={2.4} marker="red" />
    </g>

    <line x1="28" y1="636" x2="1252" y2="636" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={664}
      bullets={[
        'Coriolis force turns moving air/water RIGHT in Northern Hemisphere and LEFT in Southern.',
        'At 0° Equator Coriolis = 0, preventing tropical cyclones; it peaks at Poles and with high speed.',
        'Rotation sweeps coasts past two tidal bulges daily (~12h 26m apart).',
      ]}
    />
  </svg>
);
