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
import { INDIA_ANCHORS, IndiaSvgMap } from './OutsourcedMaps';

const LADAKH_HIGHLIGHT: Record<string, { fill: string; stroke?: string }> = {
  jk: { fill: '#DBEAFE', stroke: '#1D4ED8' },
  hp: { fill: '#DCFCE7', stroke: '#15803D' },
  ut: { fill: '#DCFCE7', stroke: '#15803D' },
};

const COAST_LAGOON_HIGHLIGHT: Record<string, { fill: string; stroke?: string }> = {
  kl: { fill: '#BAE6FD', stroke: '#0369A1' },
  or: { fill: '#BAE6FD', stroke: '#0369A1' },
  ap: { fill: '#FDE68A', stroke: '#B45309' },
  tn: { fill: '#FDE68A', stroke: '#B45309' },
};

const KARST_STATES: Record<string, { fill: string; stroke?: string }> = {
  ml: { fill: '#E9D5FF', stroke: '#7E22CE' },
  ct: { fill: '#FDE68A', stroke: '#B45309' },
  ap: { fill: '#DBEAFE', stroke: '#1D4ED8' },
  an: { fill: '#DCFCE7', stroke: '#15803D' },
};

/* ============================================================================
 * 2.3 SEC 2: THE ROCK CYCLE & METAMORPHIC CONVERSIONS
 * ============================================================================ */
export const DiagramRockCycle: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="The Rock Cycle & Classic Metamorphic Transformations"
      mode="double-underline"
      accentColor={C.brown}
    />

    <line x1="765" y1="80" x2="765" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: Circular/Diamond Pen Rock Cycle */}
    <PenSection x={36} y={96} num="1" title="Continuous Rock Transformation (No Fixed Start or End!)" underlineColor={C.red} />

    {/* Top Node: Molten Magma */}
    <g transform="translate(270, 120)">
      <rect x="0" y="0" width="240" height="72" rx="10" fill={C.redFill} stroke={C.red} strokeWidth="2.4" />
      <text x="120" y="28" textAnchor="middle" fontSize="18" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        MOLTEN MAGMA / LAVA
      </text>
      <text x="120" y="52" textAnchor="middle" fontSize="13.5" fill={C.ink} fontFamily="var(--font-pen)">
        Melted crustal slabs &amp; mantle rock
      </text>
    </g>

    {/* Right Node: Igneous */}
    <g transform="translate(515, 290)">
      <rect x="0" y="0" width="225" height="96" rx="10" fill={C.amberFill} stroke={C.amberDark} strokeWidth="2.4" />
      <text x="112" y="28" textAnchor="middle" fontSize="18" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        IGNEOUS ROCKS
      </text>
      <text x="112" y="50" textAnchor="middle" fontSize="13.5" fill={C.ink} fontFamily="var(--font-pen)">
        Primary · Crystalline · NO Fossils
      </text>
      <text x="112" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
        Granite (Deep) · Basalt (Surface)
      </text>
    </g>

    {/* Bottom Node: Sedimentary */}
    <g transform="translate(260, 488)">
      <rect x="0" y="0" width="260" height="96" rx="10" fill={C.greenFill} stroke={C.green} strokeWidth="2.4" />
      <text x="130" y="28" textAnchor="middle" fontSize="18" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        SEDIMENTARY ROCKS
      </text>
      <text x="130" y="50" textAnchor="middle" fontSize="13.5" fill={C.ink} fontFamily="var(--font-pen)">
        Layered strata · Fossils, Coal &amp; Oil
      </text>
      <text x="130" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        Sandstone · Limestone · Shale · Coal
      </text>
    </g>

    {/* Left Node: Metamorphic */}
    <g transform="translate(38, 290)">
      <rect x="0" y="0" width="225" height="96" rx="10" fill={C.purpleFill} stroke={C.purple} strokeWidth="2.4" />
      <text x="112" y="28" textAnchor="middle" fontSize="18" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        METAMORPHIC ROCKS
      </text>
      <text x="112" y="50" textAnchor="middle" fontSize="13.5" fill={C.ink} fontFamily="var(--font-pen)">
        Recrystallised by Heat &amp; Pressure
      </text>
      <text x="112" y="70" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        Marble · Slate · Quartzite · Gneiss
      </text>
    </g>

    {/* Outer Clockwise Arrows */}
    <path d="M 515 155 Q 625 178 625 282" fill="none" stroke={C.red} strokeWidth="2.6" markerEnd="url(#arrow-red)" />
    <text x="645" y="212" fontSize="14" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      Cooling &amp; Freezing
    </text>

    <path d="M 625 390 Q 625 510 526 534" fill="none" stroke={C.green} strokeWidth="2.6" markerEnd="url(#arrow-green)" />
    <text x="615" y="454" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
      Weathering, Deposit
    </text>
    <text x="615" y="472" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
      &amp; Lithification
    </text>

    <path d="M 255 534 Q 145 510 145 392" fill="none" stroke={C.purple} strokeWidth="2.6" markerEnd="url(#arrow-purple)" />
    <text x="145" y="462" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
      Deep Heat &amp; Pressure
    </text>

    <path d="M 145 284 Q 145 178 264 155" fill="none" stroke={C.red} strokeWidth="2.6" markerEnd="url(#arrow-red)" />
    <text x="145" y="212" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      Subduction Melting
    </text>

    {/* Internal Cross Shortcut Arrows */}
    <PenArrow x1={508} y1={338} x2={272} y2={338} color={C.purple} width={2.2} dashed marker="purple" />
    <text x="390" y="328" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
      Heat &amp; Pressure (Direct: Granite → Gneiss!)
    </text>
    <PenArrow x1={390} y1={482} x2={390} y2={200} color={C.red} width={2} dashed marker="red" />
    <text x="398" y="418" fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
      Direct Re-melt
    </text>

    {/* Right Panel: Metamorphic Conversion Table + Indian Rock Systems */}
    <PenSection x={792} y={96} num="2" title="Parent Rock → Metamorphic Pairs" underlineColor={C.purple} />

    <g transform="translate(796, 128)" fontFamily="var(--font-pen)">
      {[
        { p: 'Limestone (Sed.)', m: 'MARBLE (Makrana, RJ)', c: C.blueFill },
        { p: 'Shale / Clay (Sed.)', m: 'SLATE → Phyllite → Schist', c: C.greenFill },
        { p: 'Sandstone (Sed.)', m: 'QUARTZITE (Very Hard!)', c: C.amberFill },
        { p: 'Granite (Igneous)', m: 'GNEISS (Banded stripes)', c: C.purpleFill },
        { p: 'Coal / Peat (Sed.)', m: 'GRAPHITE / DIAMOND', c: C.redFill },
      ].map((r, i) => (
        <g key={r.p} transform={`translate(0, ${i * 54})`}>
          <rect x="0" y="0" width="445" height="44" rx="6" fill={r.c} stroke={C.ink} strokeWidth="1.6" />
          <text x="14" y="27" fontSize="14.5" fontWeight="700" fill={C.ink}>
            {r.p}
          </text>
          <PenArrow x1={182} y1={22} x2={225} y2={22} color={C.ink} width={2.2} marker="ink" />
          <text x="234" y="27" fontSize="15" fontWeight="700" fill={C.purpleDark}>
            {r.m}
          </text>
        </g>
      ))}

      {/* Indian Geology Summary Box */}
      <rect x="0" y="286" width="445" height="172" rx="7" fill="#FFFFFF" stroke={C.brown} strokeWidth="1.9" />
      <text x="14" y="312" fontSize="15.5" fontWeight="700" fill={C.brown} textDecoration="underline">
        Where Found in India (GS-I Link):
      </text>
      <text x="14" y="338" fontSize="13.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.purpleDark}>Archaean &amp; Dharwar:</tspan> Oldest Gneiss + Iron/Gold ores
      </text>
      <text x="14" y="362" fontSize="13.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.greenDark}>Vindhyan Sandstone:</tspan> Red Fort, Sanchi Stupa, Panna diamonds
      </text>
      <text x="14" y="386" fontSize="13.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.ink}>Gondwana Strata:</tspan> 98% of India’s bituminous Coal!
      </text>
      <text x="14" y="410" fontSize="13.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.redDark}>Deccan Basalt:</tspan> Cretaceous fissure lava → Regur soil
      </text>
      <text x="14" y="438" fontSize="13" fontWeight="700" fill={C.blueDark}>
        UPSC 2024 Q7 Trap: Pyroclastic debris IS a major igneous/volcanic source!
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Igneous rocks are primary crystalline rocks without fossils; Sedimentary strata hold fossils, coal & petroleum.',
        'Lithification turns loose river/sea mud into rock via compaction and silica/calcite cementation.',
        'Any rock (Igneous, Sedimentary, or older Metamorphic) can transform into another via heat, erosion, or melting.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.3 SEC 3/4: WEATHERING (OXIDATION VS REDUCTION) & POROUS VS PERMEABLE ROCKS
 * ============================================================================ */
export const DiagramWeatheringPorosity: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Weathering (Physical vs. Chemical) & Porosity vs. Permeability"
      mode="double-underline"
      accentColor={C.green}
    />

    <line x1="36" y1="366" x2="1244" y2="366" stroke={C.ink} strokeWidth="1.8" />

    {/* Top Half: Weathering Types */}
    <PenSection x={38} y={96} num="1" title="In-Situ Rock Breakdown: Physical vs. Chemical Weathering" underlineColor={C.amber} />

    {/* 1. Exfoliation Onion Dome */}
    <g transform="translate(52, 128)">
      <path d="M 15 110 Q 105 18 195 110 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <path d="M 35 110 Q 105 34 175 110" fill="none" stroke={C.ink} strokeWidth="1.6" strokeDasharray="5 3" />
      <path d="M 55 110 Q 105 52 155 110" fill="none" stroke={C.ink} strokeWidth="1.6" strokeDasharray="5 3" />
      {/* Desert Sun heat */}
      <circle cx="178" cy="24" r="14" fill="url(#sun-glow)" stroke={C.ink} strokeWidth="1.5" />
      <text x="105" y="138" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        Exfoliation (Onion Peeling)
      </text>
      <text x="105" y="158" textAnchor="middle" fontSize="13" fill={C.ink} fontFamily="var(--font-pen)">
        Hot desert day/night expansion
      </text>
      <text x="105" y="176" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
        Ex: Granitic Domes (Kalyandurg)
      </text>
    </g>

    {/* 2. Frost Wedging */}
    <g transform="translate(310, 128)">
      <polygon points="15,110 15,28 85,28 96,95 112,28 185,28 185,110" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      {/* Ice wedge inside crack */}
      <polygon points="85,28 112,28 96,95" fill={C.blueFill} stroke={C.blue} strokeWidth="1.8" />
      <PenArrow x1={82} y1={52} x2={52} y2={52} color={C.blue} width={2.2} marker="blue" />
      <PenArrow x1={116} y1={52} x2={146} y2={52} color={C.blue} width={2.2} marker="blue" />
      <text x="100" y="138" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Frost Wedging (+9% Volume!)
      </text>
      <text x="100" y="158" textAnchor="middle" fontSize="13" fill={C.ink} fontFamily="var(--font-pen)">
        Water freezes in Himalayan cracks
      </text>
      <text x="100" y="176" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Builds Angular Talus / Scree cones
      </text>
    </g>

    {/* 3. Chemical: Carbonation & Rain */}
    <g transform="translate(570, 128)">
      {/* Rain Cloud + Acid Drops */}
      <path d="M 55 34 Q 45 14 75 12 Q 95 0 115 16 Q 138 14 138 34 Z" fill="#CBD5E1" stroke={C.ink} strokeWidth="1.8" />
      <text x="96" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Rain + CO₂ = H₂CO₃
      </text>
      <line x1="72" y1="42" x2="66" y2="62" stroke={C.blue} strokeWidth="2" />
      <line x1="100" y1="42" x2="94" y2="62" stroke={C.blue} strokeWidth="2" />
      <line x1="126" y1="42" x2="120" y2="62" stroke={C.blue} strokeWidth="2" />
      <rect x="25" y="68" width="145" height="44" fill="#F1F5F9" stroke={C.ink} strokeWidth="2" />
      <circle cx="96" cy="88" r="10" fill="#FFFFFF" stroke={C.blue} strokeWidth="1.6" strokeDasharray="3 2" />
      <text x="98" y="138" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        Carbonation (Dissolves CaCO₃)
      </text>
      <text x="98" y="158" textAnchor="middle" fontSize="13" fill={C.ink} fontFamily="var(--font-pen)">
        UPSC 2021 Q64: Rainwater carries
      </text>
      <text x="98" y="176" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        dissolved CO₂ &amp; O₂!
      </text>
    </g>

    {/* 4. Oxidation vs Reduction Colour Rule */}
    <g transform="translate(836, 128)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="405" height="176" rx="7" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
      <text x="202" y="24" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.redDark} textDecoration="underline">
        Iron Colour Rule (Oxidation vs Reduction)
      </text>
      <rect x="14" y="40" width="178" height="118" rx="6" fill={C.redFill} stroke={C.red} strokeWidth="1.8" />
      <text x="103" y="64" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark}>OXIDATION (+O₂)</text>
      <text x="103" y="88" textAnchor="middle" fontSize="13">Above water table</text>
      <text x="103" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark}>RED / RUST BROWN</text>
      <text x="103" y="136" textAnchor="middle" fontSize="12.5">Ex: Laterite &amp; Red Soils</text>

      <rect x="212" y="40" width="178" height="118" rx="6" fill={C.greenFill} stroke={C.teal} strokeWidth="1.8" />
      <text x="301" y="64" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.teal}>REDUCTION (No O₂)</text>
      <text x="301" y="88" textAnchor="middle" fontSize="13">Waterlogged / Below table</text>
      <text x="301" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.teal}>GREENISH / BLUISH GREY</text>
      <text x="301" y="136" textAnchor="middle" fontSize="12.5">Gleying in boggy soils</text>
    </g>

    {/* Bottom Half: Porous vs Permeable Rocks (UPSC 2025 Q28!) */}
    <PenSection x={38} y={398} num="2" title="Porous ≠ Permeable Trap (UPSC Prelims 2025 Q28)" underlineColor={C.blue} />

    {/* Chalk / Sandstone (Porous AND Permeable) */}
    <g transform="translate(52, 424)">
      <rect x="0" y="18" width="350" height="115" rx="8" fill={C.blueFill} opacity="0.55" stroke={C.blue} strokeWidth="2.2" />
      {/* Large connected sand grains & blue water channels */}
      {[38, 95, 152, 209, 266, 316].map((gx) => (
        <React.Fragment key={gx}>
          <circle cx={gx} cy={54} r="18" fill={C.amberFill} stroke={C.ink} strokeWidth="1.5" />
          <circle cx={gx - 12} cy={98} r="18" fill={C.amberFill} stroke={C.ink} strokeWidth="1.5" />
        </React.Fragment>
      ))}
      <PenArrow x1={65} y1={10} x2={65} y2={145} color={C.blueDark} width={3} marker="blue" />
      <PenArrow x1={180} y1={10} x2={180} y2={145} color={C.blueDark} width={3} marker="blue" />
      <PenArrow x1={290} y1={10} x2={290} y2={145} color={C.blueDark} width={3} marker="blue" />
      <text x="175" y="164" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        A) Sandstone / Chalk: POROUS + PERMEABLE (Good Aquifer!)
      </text>
    </g>

    {/* Clay (Porous yet Impermeable!) */}
    <g transform="translate(465, 424)">
      <rect x="0" y="18" width="350" height="115" rx="8" fill={C.brownFill} stroke={C.brown} strokeWidth="2.2" />
      {/* Tiny packed clay platelets trapping water */}
      {[28, 72, 116, 160, 204, 248, 292, 326].map((cx) => (
        <React.Fragment key={cx}>
          <rect x={cx - 14} y={40} width="28" height="9" rx="2" fill={C.brownShade} stroke={C.ink} strokeWidth="1" />
          <rect x={cx - 10} y={66} width="28" height="9" rx="2" fill={C.brownShade} stroke={C.ink} strokeWidth="1" />
          <rect x={cx - 14} y={92} width="28" height="9" rx="2" fill={C.brownShade} stroke={C.ink} strokeWidth="1" />
        </React.Fragment>
      ))}
      {/* Water blocked on top */}
      <path d="M 105 4 L 105 16 M 175 4 L 175 16 M 245 4 L 245 16" stroke={C.red} strokeWidth="3" />
      <line x1="90" y1="16" x2="260" y2="16" stroke={C.red} strokeWidth="3" />
      <text x="175" y="164" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        B) Clay: HIGHLY POROUS (~45%), yet IMPERMEABLE!
      </text>
    </g>

    {/* Right-side UPSC 2025 Q28 Explanation */}
    <g transform="translate(854, 424)" fontFamily="var(--font-pen)">
      <rect x="0" y="14" width="388" height="156" rx="7" fill={C.redFill} stroke={C.red} strokeWidth="2" />
      <text x="16" y="42" fontSize="15.5" fontWeight="700" fill={C.redDark}>
        UPSC Prelims 2025 Q28 Trap Resolved:
      </text>
      <text x="16" y="68" fontSize="14" fill={C.ink}>
        ✓ Statement I: <tspan fontWeight="700" fill={C.greenDark}>Chalk IS permeable</tspan> (transmits water!)
      </text>
      <text x="16" y="92" fontSize="14" fill={C.ink}>
        ✗ Statement II: Saying &quot;Clay is NOT porous&quot; is <tspan fontWeight="700" fill={C.redDark}>FALSE!</tspan>
      </text>
      <text x="16" y="116" fontSize="13.5" fill={C.inkSoft}>
        Clay is FULL of microscopic pores that hold water tightly
      </text>
      <text x="16" y="136" fontSize="13.5" fill={C.inkSoft}>
        via surface tension — blocking flow (Aquiclude)!
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Weathering happens in place (no transport); Erosion adds moving water, wind, ice, or waves.',
        'Basalt chemical weathering across Deccan Traps produced fertile clay-rich Black Cotton Soil (Regur).',
        'Porosity = % of empty pores; Permeability = how easily water flows between connected pores.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.3 SEC 5: WORK OF RIVERS (UPPER, MIDDLE, LOWER COURSE + DELTAS VS ESTUARIES)
 * ============================================================================ */
export const DiagramErosionAgents: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Work of Rivers: Upper, Middle & Lower Course + Deltas vs. Estuaries"
      mode="double-underline"
      accentColor={C.blue}
    />

    {/* Vertical dividers for 3 River Stages */}
    <line x1="420" y1="88" x2="420" y2="418" stroke={C.ink} strokeWidth="1.6" strokeDasharray="5 4" />
    <line x1="850" y1="88" x2="850" y2="418" stroke={C.ink} strokeWidth="1.6" strokeDasharray="5 4" />
    <line x1="24" y1="422" x2="1256" y2="422" stroke={C.ink} strokeWidth="1.8" />

    {/* 1. UPPER COURSE (Youth) */}
    <PenSection x={36} y={96} num="1" title="Upper Course (Vertical Cutting)" underlineColor={C.red} />
    <g transform="translate(46, 126)">
      {/* Steep V-shaped Valley + Waterfall */}
      <polygon points="20,40 135,175 170,175 285,40 335,40 335,190 20,190" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <polygon points="135,175 152,155 170,175" fill={C.blue} stroke={C.blueDark} strokeWidth="1.5" />
      {/* Mini Waterfall Step */}
      <path d="M 152 104 L 152 155" stroke={C.blue} strokeWidth="4" strokeDasharray="4 2" />
      <text x="152" y="138" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Steep V-Valley
      </text>
      <g fontFamily="var(--font-pen)" transform="translate(10, 206)">
        <text x="0" y="16" fontSize="15" fontWeight="700" fill={C.redDark}>Fast slope → Downward erosion!</text>
        <text x="0" y="40" fontSize="13.5" fill={C.ink}>• Gorges &amp; Canyons (Indus, Brahmaputra)</text>
        <text x="0" y="62" fontSize="13.5" fill={C.ink}>• Waterfalls (Jog, Dudhsagar), Potholes</text>
        <text x="0" y="84" fontSize="13.5" fontWeight="700" fill={C.amberDark}>• Alluvial Fans at foothill slope drop</text>
      </g>
    </g>

    {/* 2. MIDDLE COURSE (Maturity) */}
    <PenSection x={442} y={96} num="2" title="Middle Course (Meanders & Ox-Bow)" underlineColor={C.blue} />
    <g transform="translate(454, 126)">
      {/* Floodplain */}
      <rect x="10" y="20" width="372" height="165" rx="8" fill={C.greenFill} opacity="0.55" stroke={C.green} strokeWidth="1.8" />
      {/* Winding River Meander */}
      <path d="M 20 110 C 85 25, 135 180, 195 95 C 255 10, 295 165, 370 100" fill="none" stroke={C.blue} strokeWidth="14" strokeLinecap="round" />
      <path d="M 20 110 C 85 25, 135 180, 195 95 C 255 10, 295 165, 370 100" fill="none" stroke="#93C5FD" strokeWidth="8" strokeLinecap="round" />
      {/* Cutoff Ox-bow Lake */}
      <path d="M 155 44 Q 185 16 218 46" fill="none" stroke={C.blueDark} strokeWidth="10" strokeLinecap="round" />
      <text x="186" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Ox-bow Cutoff (Kanwar Lake!)
      </text>

      <g fontFamily="var(--font-pen)" transform="translate(10, 206)">
        <text x="0" y="16" fontSize="15" fontWeight="700" fill={C.blueDark}>Sideways erosion widens valley!</text>
        <text x="0" y="40" fontSize="13.5" fill={C.ink}>• Outer cut-bank erodes; inner point bar builds</text>
        <text x="0" y="62" fontSize="13.5" fill={C.ink}>• Floodplains &amp; raised Natural Levees</text>
        <text x="0" y="84" fontSize="13.5" fontWeight="700" fill={C.greenDark}>• Ex: Ganga &amp; Kosi plains (Bihar)</text>
      </g>
    </g>

    {/* 3. LOWER COURSE (Old Age & Delta) */}
    <PenSection x={872} y={96} num="3" title="Lower Course (Braided Channels & Delta)" underlineColor={C.green} />
    <g transform="translate(882, 126)">
      <rect x="10" y="20" width="352" height="165" rx="8" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.8" />
      {/* Triangular Green Silt Delta Fan */}
      <polygon points="10,48 185,48 295,112 215,172 10,172" fill={C.greenFill} stroke={C.greenDark} strokeWidth="2" />
      {/* Distributaries fanning into Bay of Bengal */}
      <path d="M 18 106 L 130 106 L 265 82 M 130 106 L 285 114 M 130 106 L 235 152 M 130 106 L 195 62" fill="none" stroke={C.blue} strokeWidth="3.5" strokeLinecap="round" />
      <text x="295" y="152" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Sea (Gentle Tides)
      </text>
      <text x="112" y="82" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        Sundarbans Delta
      </text>

      <g fontFamily="var(--font-pen)" transform="translate(10, 206)">
        <text x="0" y="16" fontSize="15" fontWeight="700" fill={C.greenDark}>Gentle slope drops heavy silt load!</text>
        <text x="0" y="40" fontSize="13.5" fill={C.ink}>• Distributaries split across fertile delta</text>
        <text x="0" y="62" fontSize="13.5" fill={C.ink}>• Arcuate (Ganga), Bird’s-foot (Mississippi)</text>
        <text x="0" y="84" fontSize="13.5" fontWeight="700" fill={C.greenDark}>• Largest on Earth: Ganga–Brahmaputra!</text>
      </g>
    </g>

    {/* Bottom Half: East Deltas vs West Estuaries Comparison */}
    <PenSection x={38} y={454} num="4" title="India’s Contrast: East-Flowing Deltas vs. West-Flowing Estuaries" underlineColor={C.purple} />

    <g transform="translate(46, 480)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="582" height="122" rx="7" fill={C.greenFill} stroke={C.green} strokeWidth="1.9" />
      <text x="16" y="26" fontSize="16" fontWeight="700" fill={C.greenDark}>
        East-Flowing Peninsular Rivers → FORM DELTAS (Bay of Bengal)
      </text>
      <text x="16" y="52" fontSize="14" fill={C.ink}>
        • <tspan fontWeight="700">Mahanadi, Godavari, Krishna, Kaveri</tspan> flow long gentle slopes eastward
      </text>
      <text x="16" y="76" fontSize="14" fill={C.ink}>
        • Wide gentle Eastern coastal plain slows speed → drops massive alluvial silt fans
      </text>
      <text x="16" y="102" fontSize="13.5" fontWeight="700" fill={C.greenDark}>
        • Shallow continental shelf preserves fertile rice-bowl deltas!
      </text>

      <rect x="612" y="0" width="582" height="122" rx="7" fill={C.blueFill} stroke={C.blue} strokeWidth="1.9" />
      <text x="628" y="26" fontSize="16" fontWeight="700" fill={C.blueDark}>
        West-Flowing Rivers → FORM ESTUARIES (Arabian Sea)
      </text>
      <text x="628" y="52" fontSize="14" fill={C.ink}>
        • <tspan fontWeight="700">Narmada &amp; Tapi</tspan> flow fast through hard rift valleys with scant silt
      </text>
      <text x="628" y="76" fontSize="14" fill={C.ink}>
        • <tspan fontWeight="700">Mandovi, Zuari, Periyar</tspan> plunge steeply off Western Ghats
      </text>
      <text x="628" y="102" fontSize="13.5" fontWeight="700" fill={C.redDark}>
        • Strong Arabian tides flush sediment away → Deep Funnel Estuaries!
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'UPSC 2013/2021 River Check: Himalayan youthful rivers are still actively uplifting and cutting deep gorges.',
        'Kanwar Lake (Begusarai, Bihar) is Asia’s largest freshwater ox-bow lake formed by the Burhi Gandak.',
        'Alluvial Fans form on land at mountain foothills; Deltas form where rivers enter calm standing seas.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.3 SEC 6/9: GLACIERS (ALPINE + SIACHEN), MASS MOVEMENT & DAVIS CYCLE
 * ============================================================================ */
export const DiagramGlaciersMassMovement: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Glacial Landforms (Siachen), Mass Movement & Davis Cycle"
      mode="double-underline"
      accentColor={C.blue}
    />

    <line x1="650" y1="80" x2="650" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: Alpine Glacial Erosional & Depositional Features */}
    <PenSection x={36} y={96} num="1" title="Alpine Glacial Carving & Drift Deposits" underlineColor={C.blue} />

    <g transform="translate(46, 126)">
      {/* Mountain Peaks + Horn + Arête + Cirques + U-shaped Valley */}
      <polygon points="35,175 110,45 165,110 250,24 330,115 395,55 485,175 565,175 565,245 35,245" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      {/* Glacial Ice Tongue filling U-valley */}
      <path d="M 195 110 Q 250 148 310 115 L 445 205 L 405 240 L 145 240 L 170 155 Z" fill="#E0F2FE" stroke={C.blue} strokeWidth="2" />
      {/* Tarn lake in cirque */}
      <ellipse cx="148" cy="148" rx="22" ry="9" fill={C.blueShade} stroke={C.blueDark} strokeWidth="1.6" />
      {/* Terminal Moraine ridge */}
      <path d="M 412 240 Q 445 210 482 240 Z" fill={C.brownShade} stroke={C.ink} strokeWidth="1.8" />

      <g fontFamily="var(--font-pen)">
        <text x="250" y="16" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark}>Horn (Matterhorn!)</text>
        <text x="378" y="42" fontSize="13.5" fontWeight="700" fill={C.brown}>Arête (Knife Ridge)</text>
        <text x="82" y="108" textAnchor="end" fontSize="13.5" fontWeight="700" fill={C.blueDark}>Cirque + Tarn</text>
        <text x="285" y="196" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark}>U-Shaped Trough Valley</text>
        <text x="488" y="218" fontSize="13.5" fontWeight="700" fill={C.brown}>Terminal Moraine</text>
      </g>
    </g>

    {/* Depositional Checklist + Siachen PYQ Box */}
    <g transform="translate(46, 392)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="576" height="96" rx="7" fill={C.blueFill} stroke={C.blue} strokeWidth="1.8" />
      <text x="14" y="24" fontSize="15" fontWeight="700" fill={C.blueDark}>
        Glacial Depositional Landforms (Unsorted Till vs Meltwater):
      </text>
      <text x="14" y="48" fontSize="13.5" fill={C.ink}>
        • <tspan fontWeight="700">Moraines</tspan> (Lateral, Medial, Terminal) · <tspan fontWeight="700">Drumlins</tspan> (Inverted spoons)
      </text>
      <text x="14" y="72" fontSize="13.5" fill={C.ink}>
        • <tspan fontWeight="700">Eskers</tspan> (Winding gravel ridges) · <tspan fontWeight="700">Fjords</tspan> (Drowned glacial valleys: Norway!)
      </text>

      <rect x="0" y="108" width="576" height="98" rx="7" fill={C.greenFill} stroke={C.green} strokeWidth="1.8" />
      <text x="14" y="130" fontSize="14.5" fontWeight="700" fill={C.greenDark}>
        UPSC 2020 Q96: Siachen Glacier Location!
      </text>
      <text x="14" y="154" fontSize="13.5" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.redDark}>Siachen lies NORTH of Nubra Valley</tspan>
      </text>
      <text x="24" y="172" fontSize="12.5" fill={C.ink}>
        (E. Karakoram · Nubra → Shyok → Indus)
      </text>
      <text x="14" y="194" fontSize="12.5" fill={C.inkSoft}>
        • Also: Gangotri Glacier feeds Bhagirathi
      </text>

      {/* Zoomed Official Northern India (Ladakh / Siachen) Inset */}
      <defs>
        <clipPath id="siachen-inset-clip">
          <rect x="394" y="113" width="174" height="88" rx="5" />
        </clipPath>
      </defs>
      <rect x="394" y="113" width="174" height="88" rx="5" fill="#FFFFFF" stroke={C.blueDark} strokeWidth="1.4" />
      <g clipPath="url(#siachen-inset-clip)">
        <g transform="translate(362, 115) scale(0.55)">
          <IndiaSvgMap fill="#F8FAFC" highlightStates={LADAKH_HIGHLIGHT} stroke={C.ink} strokeWidth={2.4} stateStrokeWidth={1} />
          <circle cx={INDIA_ANCHORS.siachen.x} cy={INDIA_ANCHORS.siachen.y} r="7.5" fill={C.red} stroke="#FFFFFF" strokeWidth="1.8" />
          <text x={INDIA_ANCHORS.siachen.x + 12} y={INDIA_ANCHORS.siachen.y + 5} fontSize="21" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
            Siachen (N)
          </text>
          <circle cx={INDIA_ANCHORS.nubra.x} cy={INDIA_ANCHORS.nubra.y} r="6.5" fill={C.blueDark} stroke="#FFFFFF" strokeWidth="1.6" />
          <text x={INDIA_ANCHORS.nubra.x + 12} y={INDIA_ANCHORS.nubra.y + 8} fontSize="20" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            Nubra
          </text>
          <circle cx={INDIA_ANCHORS.leh.x} cy={INDIA_ANCHORS.leh.y} r="5.5" fill={C.ink} />
          <text x={INDIA_ANCHORS.leh.x - 10} y={INDIA_ANCHORS.leh.y + 12} textAnchor="end" fontSize="18" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            Leh
          </text>
          <circle cx={INDIA_ANCHORS.gangotri.x} cy={INDIA_ANCHORS.gangotri.y} r="6" fill={C.greenDark} />
          <text x={INDIA_ANCHORS.gangotri.x + 10} y={INDIA_ANCHORS.gangotri.y + 4} fontSize="18" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
            Gangotri
          </text>
        </g>
      </g>
      <rect x="394" y="113" width="174" height="88" rx="5" fill="none" stroke={C.blueDark} strokeWidth="1.4" />
    </g>

    {/* Right Top: Mass Movement (Gravity Only!) */}
    <PenSection x={678} y={96} num="2" title="Mass Movement: Gravity Pulls Downslope (No Carrier!)" underlineColor={C.red} />

    <g transform="translate(682, 128)" fontFamily="var(--font-pen)">
      {/* Slope Sketch showing Creep vs Slump/Landslide */}
      <path d="M 15 150 Q 120 38 250 150 L 15 150 Z" fill="url(#rock-brown)" opacity="0.65" stroke={C.ink} strokeWidth="2" />
      {/* Curved fence / bent tree = Soil Creep */}
      <path d="M 55 104 Q 65 92 60 72" fill="none" stroke={C.greenDark} strokeWidth="3" />
      <circle cx="60" cy="66" r="10" fill={C.greenFill} stroke={C.greenDark} strokeWidth="1.6" />
      <text x="20" y="42" fontSize="13.5" fontWeight="700" fill={C.greenDark}>Slow Soil Creep</text>
      {/* Rapid Landslide arrow */}
      <PenArrow x1={135} y1={52} x2={220} y2={132} color={C.red} width={3} marker="red" />
      <text x="235" y="72" fontSize="14" fontWeight="700" fill={C.redDark}>Rapid Landslide / Mudflow</text>
      <text x="235" y="94" fontSize="13" fill={C.ink}>Triggered by heavy monsoon rain,</text>
      <text x="235" y="112" fontSize="13" fill={C.ink}>road-cuts &amp; earthquakes (Joshimath /</text>
      <text x="235" y="130" fontSize="13" fontWeight="700" fill={C.redDark}>2024 Wayanad landslide!)</text>
    </g>

    {/* Right Bottom: Davis Cycle of Erosion */}
    <line x1="674" y1="320" x2="1248" y2="320" stroke={C.paperRule} strokeWidth="1.6" />
    <PenSection x={678} y={354} num="3" title="Davis Cycle of Erosion: Youth → Maturity → Old (Peneplain)" underlineColor={C.purple} />

    <g transform="translate(686, 384)">
      {/* 3 Terrain Elevation Profiles */}
      {/* Youth */}
      <path d="M 10 120 L 42 42 L 64 110 L 96 34 L 122 115 L 154 50 L 175 120" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <text x="92" y="148" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">1. YOUTH</text>
      <text x="92" y="168" textAnchor="middle" fontSize="12.5" fill={C.ink} fontFamily="var(--font-pen)">Steep V-valleys</text>
      <text x="92" y="186" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">(Himalayas)</text>

      <PenArrow x1={180} y1={85} x2={206} y2={85} color={C.ink} width={2.2} marker="ink" />

      {/* Maturity */}
      <path d="M 212 120 Q 245 64 280 96 Q 315 56 355 120" fill={C.amberFill} stroke={C.ink} strokeWidth="2.2" />
      <text x="285" y="148" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">2. MATURE</text>
      <text x="285" y="168" textAnchor="middle" fontSize="12.5" fill={C.ink} fontFamily="var(--font-pen)">Wide meanders</text>
      <text x="285" y="186" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">(Appalachians)</text>

      <PenArrow x1={364} y1={85} x2={390} y2={85} color={C.ink} width={2.2} marker="ink" />

      {/* Old Age Peneplain + Monadnock */}
      <path d="M 396 120 L 448 112 Q 465 92 482 112 L 555 118" fill={C.greenFill} stroke={C.ink} strokeWidth="2.2" />
      <text x="475" y="84" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">Monadnock hill</text>
      <text x="475" y="148" textAnchor="middle" fontSize="15" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">3. OLD (Peneplain)</text>
      <text x="475" y="168" textAnchor="middle" fontSize="12.5" fill={C.ink} fontFamily="var(--font-pen)">Flat near base level</text>
      <text x="475" y="186" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">(Aravalli Hills)</text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Rivers cut V-shaped valleys; Glaciers carve steep flat-bottomed U-shaped troughs & Hanging Valleys.',
        'Mass movement needs NO agent (no river/wind/ice) — gravity pulls saturated soil/rock directly down.',
        'Rejuvenation (tectonic uplift) restarts erosion on old plains, leaving incised meanders & river terraces.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.4 SEC 2: AEOLIAN WIND & DESERT LANDFORMS (BARCHAN VS PARABOLIC)
 * ============================================================================ */
export const DiagramDesertAeolianLandforms: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Wind & Desert (Aeolian) Landforms: Saltation & Dune Types"
      mode="double-underline"
      accentColor={C.amber}
    />

    <line x1="620" y1="80" x2="620" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: Wind Erosional Landforms (Saltation + Mushroom + Yardang/Zeugen) */}
    <PenSection x={36} y={96} num="1" title="Erosional Desert Forms (Saltation Sandblast ≤1 m)" underlineColor={C.amber} />

    {/* Mushroom Rock (Gara) */}
    <g transform="translate(52, 130)">
      <path d="M 45 78 Q 25 32 105 26 Q 185 32 165 78 Q 130 88 124 148 L 86 148 Q 80 88 45 78 Z" fill="url(#sand-pencil)" stroke={C.ink} strokeWidth="2.2" />
      <line x1="15" y1="148" x2="215" y2="148" stroke={C.brown} strokeWidth="2.4" />
      {/* Low flying bouncing sand grains */}
      <PenArrow x1={16} y1={128} x2={78} y2={128} color={C.red} width={2.4} marker="red" />
      <PenArrow x1={16} y1={108} x2={72} y2={108} color={C.red} width={2.4} marker="red" />
      <text x="110" y="172" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        Mushroom Rock (Gara)
      </text>
      <text x="110" y="190" textAnchor="middle" fontSize="12.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
        Sand bounces low (&lt;1m) undercutting base
      </text>
    </g>

    {/* Yardang vs Zeugen */}
    <g transform="translate(305, 130)" fontFamily="var(--font-pen)">
      <path d="M 20 82 L 50 42 L 105 42 L 130 82 L 160 46 L 215 46 L 245 82 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2" />
      <line x1="10" y1="82" x2="260" y2="82" stroke={C.ink} strokeWidth="2" />
      <text x="135" y="106" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.brown}>
        Yardangs (Vertical alternating bands)
      </text>
      <text x="135" y="126" textAnchor="middle" fontSize="12.5" fill={C.inkSoft}>
        vs. Zeugen (Horizontal hard cap over soft rock)
      </text>
      <text x="135" y="156" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.blueDark}>
        Desert Pavement (Reg/Hamada) + Inselberg (Uluru)
      </text>
    </g>

    {/* Playa + Bajada + Loess */}
    <g transform="translate(46, 368)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="546" height="225" rx="7" fill={C.amberFill} opacity="0.45" stroke={C.amber} strokeWidth="1.8" />
      <text x="16" y="26" fontSize="15.5" fontWeight="700" fill={C.amberDark} textDecoration="underline">
        Why Subtropical Deserts Sit at 20°–30° Western Margins:
      </text>
      <text x="16" y="52" fontSize="14" fill={C.ink}>
        1. <tspan fontWeight="700" fill={C.redDark}>Sinking Subtropical High Pressure:</tspan> Dry descending air kills rain clouds
      </text>
      <text x="16" y="76" fontSize="14" fill={C.ink}>
        2. <tspan fontWeight="700" fill={C.blueDark}>Offshore Trade Winds:</tspan> Blow E→W leaving western coasts dry (Thar, Sahara!)
      </text>
      <text x="16" y="100" fontSize="14" fill={C.ink}>
        3. <tspan fontWeight="700" fill={C.blueDark}>Cold Ocean Currents:</tspan> Benguela (Namib) &amp; Humboldt (Atacama) chill moist air
      </text>
      <line x1="16" y1="118" x2="530" y2="118" stroke={C.paperRule} strokeWidth="1.4" />
      <text x="16" y="144" fontSize="14" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.brown}>Playa Lake:</tspan> Temporary salty basin (Sambhar Lake, Rajasthan)
      </text>
      <text x="16" y="168" fontSize="14" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.brown}>Loess:</tspan> Fine wind-blown silt blanket (China’s Yellow Loess Plateau!)
      </text>
      <text x="16" y="192" fontSize="14" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.brown}>Pediment / Bajada:</tspan> Gentle rock slope → apron of merged alluvial fans
      </text>
    </g>

    {/* Right: Sand Dune Orientation Top-Down Gallery */}
    <PenSection x={648} y={96} num="2" title="Sand Dunes: Wind Arrow vs. Horn Direction (Prelims Trap!)" underlineColor={C.red} />

    {/* 1. Barchan */}
    <g transform="translate(658, 128)">
      <PenArrow x1={18} y1={62} x2={92} y2={62} color={C.blue} width={2.8} marker="blue" />
      <text x="52" y="48" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">WIND →</text>
      {/* Crescent with horns pointing RIGHT (DOWNWIND!) */}
      <path d="M 122 62 Q 158 14 235 20 Q 178 46 178 62 Q 178 78 235 104 Q 158 110 122 62 Z" fill="url(#sand-pencil)" stroke={C.ink} strokeWidth="2.2" />
      <text x="305" y="42" fontSize="16" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        1. BARCHAN (Crescent)
      </text>
      <text x="305" y="64" fontSize="14" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        • Horns point DOWNWIND (with wind!)
      </text>
      <text x="305" y="86" fontSize="13.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
        • Bare sand · Scarce supply · Thar Desert
      </text>
    </g>

    {/* 2. Parabolic */}
    <g transform="translate(658, 256)">
      <PenArrow x1={18} y1={62} x2={92} y2={62} color={C.blue} width={2.8} marker="blue" />
      <text x="52" y="48" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">WIND →</text>
      {/* Reversed crescent with vegetated tips anchored UPWIND! */}
      <path d="M 232 62 Q 196 14 118 20 Q 174 46 174 62 Q 174 78 118 104 Q 196 110 232 62 Z" fill="url(#land-green)" stroke={C.greenDark} strokeWidth="2.2" />
      <circle cx="118" cy="20" r="6" fill={C.green} />
      <circle cx="118" cy="104" r="6" fill={C.green} />
      <text x="305" y="42" fontSize="16" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        2. PARABOLIC (Blowout)
      </text>
      <text x="305" y="64" fontSize="14" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        • Horns pinned by shrubs → point UPWIND!
      </text>
      <text x="305" y="86" fontSize="13.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
        • Semi-arid margins &amp; sandy coasts
      </text>
    </g>

    {/* 3. Seif / Transverse / Star Summary */}
    <line x1="646" y1="388" x2="1244" y2="388" stroke={C.paperRule} strokeWidth="1.6" />
    <g transform="translate(658, 404)" fontFamily="var(--font-pen)">
      {/* Seif ridge */}
      <path d="M 20 38 L 210 38" stroke={C.amberDark} strokeWidth="7" strokeLinecap="round" />
      <PenArrow x1={25} y1={14} x2={75} y2={28} color={C.blue} width={1.8} marker="blue" />
      <PenArrow x1={25} y1={62} x2={75} y2={48} color={C.blue} width={1.8} marker="blue" />
      <text x="235" y="34" fontSize="15.5" fontWeight="700" fill={C.amberDark}>
        3. Seif / Longitudinal: Long sword parallel to wind
      </text>
      <text x="235" y="54" fontSize="13" fill={C.inkSoft}>
        (One-winged barchan shaped by 2 cross-winds)
      </text>

      {/* Transverse wave ridges */}
      <path d="M 38 88 L 38 142 M 92 88 L 92 142 M 146 88 L 146 142" stroke={C.brown} strokeWidth="6" strokeLinecap="round" />
      <PenArrow x1={165} y1={115} x2={212} y2={115} color={C.blue} width={2.2} marker="blue" />
      <text x="235" y="106" fontSize="15.5" fontWeight="700" fill={C.brown}>
        4. Transverse Dunes: Perpendicular sand waves
      </text>
      <text x="235" y="126" fontSize="13" fill={C.inkSoft}>
        (Abundant sand supply across desert seas)
      </text>

      {/* Star Dune */}
      <polygon points="115,156 125,176 148,176 130,188 136,208 115,196 94,208 100,188 82,176 105,176" fill={C.amberFill} stroke={C.red} strokeWidth="2" />
      <text x="235" y="176" fontSize="15.5" fontWeight="700" fill={C.redDark}>
        5. Star Dunes: Shifting multidirectional winds!
      </text>
      <text x="235" y="196" fontSize="13" fill={C.inkSoft}>
        (Pyramidal multi-armed desert giants)
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Wind abrades rocks fastest within 1 metre of the ground (saltation), carving narrow-stemmed Mushroom Rocks.',
        'Key Dune Contrast: Barchan tips point DOWNWIND; Vegetated Parabolic tips stay anchored UPWIND.',
        'Desertification control (UNCCD / Aravalli Green Wall) traps shifting sand dunes using native vegetation.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.4 SEC 3: COASTAL WAVE EROSION, LONGSHORE DRIFT & INDIAN LAGOONS
 * ============================================================================ */
export const DiagramCoastalWaveLandforms: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Coastal Wave Landforms, Longshore Drift & Indian Lagoons"
      mode="double-underline"
      accentColor={C.blue}
    />

    <line x1="36" y1="358" x2="1244" y2="358" stroke={C.ink} strokeWidth="1.8" />

    {/* Top Half: Headland Erosion Progression (Cave -> Arch -> Stack -> Stump) */}
    <PenSection x={38} y={96} num="1" title="Headland Wave Erosion Sequence: Cave → Arch → Stack → Stump" underlineColor={C.blue} />

    <g transform="translate(46, 122)">
      {/* Blue sea baseline */}
      <rect x="0" y="138" width="1188" height="65" rx="6" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.8" />
      <path d="M 10 156 Q 150 144 290 156 T 570 156 T 850 156 T 1170 156" fill="none" stroke={C.blueDark} strokeWidth="1.8" />

      {/* Step 1: Sea Cliff + Wave-cut Notch & Platform */}
      <path d="M 20 142 L 20 34 L 185 34 L 185 112 Q 162 128 185 142 L 245 142 L 245 154 L 20 154 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <text x="102" y="24" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">1. Cliff + Notch</text>
      <text x="218" y="134" fontSize="12" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">Platform</text>

      <PenArrow x1={258} y1={85} x2={290} y2={85} color={C.ink} width={2.2} marker="ink" />

      {/* Step 2: Sea Cave */}
      <path d="M 304 142 L 304 34 L 465 34 L 465 142 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <path d="M 380 142 Q 380 86 420 86 Q 445 86 445 142 Z" fill={C.blueFill} stroke={C.ink} strokeWidth="2" />
      <text x="385" y="24" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">2. Sea Cave</text>

      <PenArrow x1={476} y1={85} x2={508} y2={85} color={C.ink} width={2.2} marker="ink" />

      {/* Step 3: Sea Arch */}
      <path d="M 522 142 L 522 34 L 718 34 L 718 142 L 668 142 Q 668 78 620 78 Q 572 78 572 142 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <text x="620" y="24" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">3. Sea Arch</text>

      <PenArrow x1={730} y1={85} x2={762} y2={85} color={C.ink} width={2.2} marker="ink" />

      {/* Step 4: Sea Stack */}
      <path d="M 776 142 L 776 34 L 838 34 L 838 142 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2" />
      <path d="M 885 142 L 892 38 L 945 38 L 952 142 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2.2" />
      <text x="918" y="24" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">4. Sea Stack</text>

      <PenArrow x1={964} y1={85} x2={996} y2={85} color={C.ink} width={2.2} marker="ink" />

      {/* Step 5: Stump */}
      <path d="M 1010 142 L 1010 34 L 1065 34 L 1065 142 Z" fill="url(#rock-brown)" stroke={C.ink} strokeWidth="2" />
      <path d="M 1110 142 L 1118 114 L 1164 114 L 1172 142 Z" fill={C.brownShade} stroke={C.ink} strokeWidth="2" />
      <text x="1142" y="102" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">5. Stump</text>
    </g>

    {/* Bottom Left: Longshore Drift Zigzag + Spit / Bar / Lagoon / Tombolo */}
    <PenSection x={38} y={392} num="2" title="Longshore Drift (Oblique Swash + Straight Backwash)" underlineColor={C.amber} />

    <g transform="translate(46, 420)">
      {/* Land Beach */}
      <polygon points="10,12 630,12 630,68 420,68 355,104 235,68 10,68" fill={C.amberFill} stroke={C.ink} strokeWidth="2" />
      {/* Sea */}
      <rect x="10" y="68" width="620" height="106" fill="url(#ocean-wash)" opacity="0.7" stroke={C.blue} strokeWidth="1.6" />

      {/* Oblique Swash / Straight Backwash Sawtooth */}
      <polyline points="55,132 105,68 105,132 155,68 155,132 205,68" fill="none" stroke={C.red} strokeWidth="2.4" markerEnd="url(#arrow-red)" />
      <text x="130" y="156" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Longshore Drift Carries Sand →
      </text>

      {/* Spit jutting out + Lagoon */}
      <path d="M 235 68 Q 315 86 385 114 Q 355 124 315 102 Z" fill={C.amberFill} stroke={C.brown} strokeWidth="2" />
      <text x="315" y="142" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">Spit + Lagoon Behind!</text>

      {/* Offshore Island connected by Tombolo */}
      <polygon points="480,148 565,148 550,124 495,124" fill="url(#land-green)" stroke={C.ink} strokeWidth="1.8" />
      <rect x="515" y="68" width="16" height="58" fill={C.amberFill} stroke={C.brown} strokeWidth="1.6" />
      <text x="582" y="106" fontSize="13" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">Tombolo!</text>
    </g>

    {/* Bottom Right: India's Lagoons & East vs West Coast (UPSC 2017 Q58) */}
    <PenSection x={716} y={392} num="3" title="Indian Coastlines & Lagoons (UPSC 2017 Q58)" underlineColor={C.green} />

    <g transform="translate(722, 422)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="332" height="178" rx="7" fill={C.greenFill} stroke={C.green} strokeWidth="1.8" />
      <text x="12" y="24" fontSize="14.5" fontWeight="700" fill={C.greenDark}>
        West Coast vs. East Coast Lagoons:
      </text>
      <text x="12" y="48" fontSize="13" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.blueDark}>West (Submergent):</tspan> Deep ports,
      </text>
      <text x="20" y="66" fontSize="13" fill={C.ink}>
        Kerala Kayals (<tspan fontWeight="700">Vembanad</tspan>)
      </text>
      <text x="12" y="90" fontSize="13" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.greenDark}>East (Emergent):</tspan> Bars &amp; Lagoons
      </text>
      <text x="20" y="108" fontSize="13" fill={C.ink}>
        (<tspan fontWeight="700">Chilika</tspan> OD, Kolleru AP)
      </text>
      <text x="12" y="132" fontSize="13" fontWeight="700" fill={C.redDark}>
        • UPSC 2017 Q58: Pulicat spans ONLY
      </text>
      <text x="20" y="150" fontSize="12.5" fill={C.ink}>
        AP + TN (Sriharikota barrier island)
      </text>
      <text x="12" y="170" fontSize="12" fontWeight="700" fill={C.purpleDark}>
        • Groynes starve drift (33.6% eroding!)
      </text>

      {/* Official Peninsular India Lagoons & Coastline Map Inset */}
      <defs>
        <clipPath id="peninsular-lagoon-clip">
          <rect x="340" y="0" width="184" height="178" rx="7" />
        </clipPath>
      </defs>
      <rect x="340" y="0" width="184" height="178" rx="7" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.8" />
      <g clipPath="url(#peninsular-lagoon-clip)">
        <g transform="translate(328, -126) scale(0.43)">
          <IndiaSvgMap fill="url(#land-green)" highlightStates={COAST_LAGOON_HIGHLIGHT} stroke={C.ink} strokeWidth={2.5} stateStrokeWidth={1} />
          <circle cx={INDIA_ANCHORS.vembanad.x} cy={INDIA_ANCHORS.vembanad.y} r="9" fill={C.blueDark} stroke="#FFFFFF" strokeWidth="2" />
          <text x={INDIA_ANCHORS.vembanad.x - 14} y={INDIA_ANCHORS.vembanad.y + 6} textAnchor="end" fontSize="24" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            Vembanad
          </text>
          <circle cx={INDIA_ANCHORS.pulicat.x} cy={INDIA_ANCHORS.pulicat.y} r="10" fill={C.red} stroke="#FFFFFF" strokeWidth="2.2" />
          <text x={INDIA_ANCHORS.pulicat.x + 14} y={INDIA_ANCHORS.pulicat.y + 8} fontSize="25" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
            Pulicat (AP+TN)
          </text>
          <circle cx={INDIA_ANCHORS.chilika.x} cy={INDIA_ANCHORS.chilika.y} r="9.5" fill={C.greenDark} stroke="#FFFFFF" strokeWidth="2" />
          <text x={INDIA_ANCHORS.chilika.x + 14} y={INDIA_ANCHORS.chilika.y + 12} fontSize="24" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
            Chilika
          </text>
          <circle cx={INDIA_ANCHORS.narmadaMouth.x} cy={INDIA_ANCHORS.narmadaMouth.y} r="7" fill={C.amberDark} />
          <text x={INDIA_ANCHORS.narmadaMouth.x - 10} y={INDIA_ANCHORS.narmadaMouth.y - 10} textAnchor="end" fontSize="21" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
            Estuary
          </text>
        </g>
      </g>
      <rect x="340" y="0" width="184" height="178" rx="7" fill="none" stroke={C.blue} strokeWidth="1.8" />
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Wave energy focuses on projecting Headlands (carving Caves → Arches → Stacks → Stumps) & deposits in Bays.',
        'When a sand Spit grows completely across a bay mouth as a Bar, it encloses a brackish Lagoon.',
        'Rising seas + blocked river silt + breakwaters worsen coastal erosion along India’s 11,098 km shoreline.',
      ]}
    />
  </svg>
);

/* ============================================================================
 * 2.4 SEC 4: GROUNDWATER & KARST CAVE LANDSCAPES (MAWMLUH MEGHALAYAN AGE)
 * ============================================================================ */
export const DiagramKarstLandforms: React.FC = () => (
  <svg viewBox="0 0 1280 720" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <PenDefs />
    <PenPaper width={1280} height={720} />
    <PenTitle
      y={42}
      title="Groundwater & Karst Cave Landscapes (Limestone + CO₂ Dissolution)"
      mode="double-underline"
      accentColor={C.purple}
    />

    <line x1="785" y1="80" x2="785" y2="615" stroke={C.ink} strokeWidth="2" />

    {/* Left: Full Limestone Karst Block Cross-Section */}
    <PenSection x={36} y={96} num="1" title="Surface Dissolution (Sinkholes) & Underground Dripstones" underlineColor={C.blue} />

    <g transform="translate(46, 126)">
      {/* Surface green grass + pitted limestone block */}
      <path d="M 10 95 L 95 95 L 118 135 L 145 95 L 220 95 L 258 148 L 325 148 L 358 95 L 445 95 L 478 82 L 502 95 L 525 80 L 548 95 L 705 95 L 705 450 L 10 450 Z" fill="#F1F5F9" stroke={C.ink} strokeWidth="2.4" />
      {/* Green topsoil rim */}
      <path d="M 10 95 L 95 95 M 145 95 L 220 95 M 358 95 L 445 95 M 548 95 L 705 95" stroke={C.greenDark} strokeWidth="5" />

      {/* Acid Rain Arrow */}
      <PenArrow x1={132} y1={28} x2={132} y2={88} color={C.blue} width={2.4} marker="blue" />
      <text x="132" y="18" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Weak Carbonic Acid Rain (H₂CO₃)
      </text>

      {/* Surface Labels */}
      <text x="132" y="156" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Sinkhole (Swallow Hole)
      </text>
      <text x="292" y="168" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        Doline / Uvala (Merged)
      </text>
      <text x="508" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
        Lapies (Fluted Limestones)
      </text>

      {/* Underground Cavern Chamber */}
      <path d="M 118 220 Q 150 185 360 198 Q 575 185 635 245 Q 675 335 585 375 Q 350 400 135 370 Q 95 310 118 220 Z" fill="#E2E8F0" stroke={C.ink} strokeWidth="2.2" />
      {/* Subterranean Blue River */}
      <path d="M 135 362 Q 360 384 588 362 L 580 380 Q 360 402 140 378 Z" fill="url(#ocean-wash)" stroke={C.blue} strokeWidth="1.6" />
      <PenArrow x1={230} y1={372} x2={465} y2={372} color={C.blueDark} width={2.4} marker="blue" />
      <text x="348" y="408" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Underground River (Reappears at Resurgence Spring!)
      </text>

      {/* Stalactites hanging from Ceiling */}
      <polygon points="215,196 226,272 238,196" fill={C.amberFill} stroke={C.ink} strokeWidth="1.8" />
      <polygon points="278,196 286,254 294,196" fill={C.amberFill} stroke={C.ink} strokeWidth="1.8" />
      <text x="235" y="294" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        StalacTITE (Ceiling!)
      </text>

      {/* Stalagmite rising from Floor */}
      <polygon points="365,365 378,292 392,365" fill={C.brownFill} stroke={C.ink} strokeWidth="1.8" />
      <text x="380" y="280" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        StalagMITE (Floor!)
      </text>

      {/* Joined Column / Pillar */}
      <path d="M 500 202 L 528 202 Q 520 282 528 364 L 500 364 Q 508 282 500 202 Z" fill={C.amberFill} stroke={C.ink} strokeWidth="2" />
      <text x="580" y="278" fontSize="14.5" fontWeight="700" fill={C.purpleDark} fontFamily="var(--font-pen)">
        Joined PILLAR
      </text>
      <text x="580" y="296" fontSize="12.5" fill={C.inkSoft} fontFamily="var(--font-pen)">
        (Column)
      </text>
    </g>

    {/* Right Panel: 4 Conditions + Indian Karst + Climate Record */}
    <PenSection x={812} y={96} num="2" title="4 Conditions & Indian Karst Caves" underlineColor={C.green} />

    <g transform="translate(816, 128)" fontFamily="var(--font-pen)">
      <rect x="0" y="0" width="428" height="146" rx="7" fill={C.blueFill} stroke={C.blue} strokeWidth="1.8" />
      <text x="14" y="26" fontSize="15.5" fontWeight="700" fill={C.blueDark}>
        4 Essential Conditions for Karst:
      </text>
      <text x="14" y="52" fontSize="14" fill={C.ink}>1. Soluble Limestone / Dolomite bedrock near surface</text>
      <text x="14" y="76" fontSize="14" fill={C.ink}>2. Well-jointed &amp; cracked rock (water enters easily)</text>
      <text x="14" y="100" fontSize="14" fill={C.ink}>3. Moderate to high rainfall (weak carbonic acid)</text>
      <text x="14" y="124" fontSize="14" fill={C.ink}>4. Entrenched valleys below so water drains downward</text>

      <rect x="0" y="162" width="428" height="145" rx="7" fill={C.greenFill} stroke={C.green} strokeWidth="1.8" />
      <text x="14" y="188" fontSize="15.5" fontWeight="700" fill={C.greenDark}>
        Famous Karst Caves of India:
      </text>
      <text x="14" y="214" fontSize="14" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.purpleDark}>Meghalaya (Jaintia/Khasi):</tspan> Krem Liat Prah (&gt;30 km longest!)
      </text>
      <text x="14" y="238" fontSize="14" fill={C.ink}>
        • <tspan fontWeight="700" fill={C.redDark}>Mawmluh Cave (Sohra):</tspan> Named the <tspan fontWeight="700">Meghalayan Age</tspan> (4,200 ya)!
      </text>
      <text x="14" y="262" fontSize="14" fill={C.ink}>
        • <tspan fontWeight="700">Borra Caves</tspan> (Araku, AP) · <tspan fontWeight="700">Kotumsar</tspan> (Bastar, CG)
      </text>
      <text x="14" y="286" fontSize="14" fill={C.ink}>
        • <tspan fontWeight="700">Baratang</tspan> (Andamans) · Sahastradhara (Uttarakhand)
      </text>

      <PenLegend
        x={0}
        y={316}
        w={428}
        title="Memory & Aquifer Alert"
        items={[
          { color: C.red, label: 'StalacTITE hangs Tight from Ceiling (T = Top)' },
          { color: C.green, label: 'StalagMITE Might grow up from Ground (G)' },
          { color: C.purple, label: 'Karst pollution spreads rapidly without soil filtering!' },
        ]}
      />

      {/* Official Indian Karst Caves Locator Map */}
      <rect x="0" y="424" width="428" height="156" rx="7" fill="#FFFFFF" stroke={C.purple} strokeWidth="1.7" />
      <g transform="translate(14, 428) scale(0.215)">
        <IndiaSvgMap fill="url(#land-green)" highlightStates={KARST_STATES} stroke={C.ink} strokeWidth={3.4} stateStrokeWidth={1.3} />
        <circle cx={INDIA_ANCHORS.mawmluh.x} cy={INDIA_ANCHORS.mawmluh.y} r="14" fill={C.red} stroke="#FFFFFF" strokeWidth="3" />
        <circle cx={INDIA_ANCHORS.kremLiatPrah.x} cy={INDIA_ANCHORS.kremLiatPrah.y} r="13" fill={C.purpleDark} stroke="#FFFFFF" strokeWidth="3" />
        <circle cx={INDIA_ANCHORS.kotumsar.x} cy={INDIA_ANCHORS.kotumsar.y} r="13" fill={C.amberDark} stroke="#FFFFFF" strokeWidth="3" />
        <circle cx={INDIA_ANCHORS.borra.x} cy={INDIA_ANCHORS.borra.y} r="13" fill={C.blueDark} stroke="#FFFFFF" strokeWidth="3" />
        <circle cx={INDIA_ANCHORS.portBlair.x} cy={INDIA_ANCHORS.portBlair.y} r="12" fill={C.greenDark} stroke="#FFFFFF" strokeWidth="3" />
      </g>
      <text x="170" y="450" fontSize="14.5" fontWeight="700" fill={C.purpleDark} textDecoration="underline">
        Karst Cave Hotspots (India Map):
      </text>
      <text x="170" y="476" fontSize="13" fill={C.redDark} fontWeight="700">
        ● Mawmluh (Meghalaya): 4.2 ka drought
      </text>
      <text x="170" y="498" fontSize="13" fill={C.purpleDark} fontWeight="700">
        ● Krem Liat Prah (Meghalaya): &gt;30 km
      </text>
      <text x="170" y="520" fontSize="13" fill={C.amberDark} fontWeight="700">
        ● Kotumsar (Bastar, Chhattisgarh)
      </text>
      <text x="170" y="542" fontSize="13" fill={C.blueDark} fontWeight="700">
        ● Borra Caves (Araku Valley, AP)
      </text>
      <text x="170" y="564" fontSize="13" fill={C.greenDark} fontWeight="700">
        ● Baratang Limestone (Andamans)
      </text>
    </g>

    <line x1="28" y1="620" x2="1252" y2="620" stroke={C.ink} strokeWidth="1.6" />
    <PenBullets
      x={40}
      y={650}
      bullets={[
        'Scale progression of depressions: Sinkhole (small) → Doline → Uvala → Polje (broad flat karst valley).',
        'A Blind Valley forms when a surface river suddenly plunges underground into a limestone swallow hole.',
        'Mawmluh Cave stalagmite isotopes recorded a global drought ~4,200 years ago, defining our current Meghalayan Age.',
      ]}
    />
  </svg>
);
