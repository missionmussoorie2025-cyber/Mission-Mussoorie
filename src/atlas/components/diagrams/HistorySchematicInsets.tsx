import React from 'react';
import { PEN_PALETTE as C } from '../../data/diagrams';
import {
  INDIA_VIEWBOX_H,
  INDIA_VIEWBOX_W,
  IndiaSvgMap,
  projectIndia,
} from './OutsourcedMaps';

export interface MapPin {
  name: string;
  sub?: string;
  lat: number;
  lon: number;
  color?: string;
  dx?: number;
  dy?: number;
  align?: 'start' | 'middle' | 'end';
}

export interface MapRoute {
  from: [number, number];
  to: [number, number];
  color?: string;
  dashed?: boolean;
}

interface IndiaMapInsetProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle?: string;
  highlightStates?: Record<string, { fill: string; stroke?: string }>;
  pins: MapPin[];
  routes?: MapRoute[];
  note?: string;
}

/**
 * Reusable sub-pixel accurate India historical map inset using @svg-maps/india
 */
export const IndiaHistoricalMapInset: React.FC<IndiaMapInsetProps> = ({
  x,
  y,
  w,
  h,
  title,
  subtitle,
  highlightStates,
  pins,
  routes = [],
  note,
}) => {
  const topPad = subtitle ? 48 : 34;
  const botPad = note ? 28 : 12;
  const availH = h - topPad - botPad;
  const scale = availH / INDIA_VIEWBOX_H;
  const mapW = INDIA_VIEWBOX_W * scale;
  const mx = x + (w - mapW) / 2 + 12;
  const my = y + topPad;

  const toCanvas = (lat: number, lon: number) => {
    const p = projectIndia(lat, lon);
    return { cx: mx + p.x * scale, cy: my + p.y * scale };
  };

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill="#FFFFFF"
        stroke={C.ink}
        strokeWidth="1.8"
      />
      <text
        x={x + w / 2}
        y={y + 22}
        textAnchor="middle"
        fontSize="15.5"
        fontWeight="700"
        fill={C.ink}
        fontFamily="var(--font-pen)"
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={x + w / 2}
          y={y + 40}
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill={C.inkSoft}
          fontFamily="var(--font-pen)"
        >
          {subtitle}
        </text>
      )}

      {/* Accurate India Map */}
      <g transform={`translate(${mx.toFixed(1)}, ${my.toFixed(1)}) scale(${scale.toFixed(4)})`}>
        <IndiaSvgMap
          fill="#F5EFE4"
          stroke="#475569"
          strokeWidth={1.3}
          stateStroke="#CBD5E1"
          stateStrokeWidth={0.7}
          highlightStates={highlightStates}
        />
      </g>

      {/* Directional Routes */}
      {routes.map((rt, idx) => {
        const a = toCanvas(rt.from[0], rt.from[1]);
        const b = toCanvas(rt.to[0], rt.to[1]);
        const mxp = (a.cx + b.cx) / 2;
        const myp = (a.cy + b.cy) / 2 - 14;
        return (
          <path
            key={idx}
            d={`M ${a.cx.toFixed(1)} ${a.cy.toFixed(1)} Q ${mxp.toFixed(1)} ${myp.toFixed(1)} ${b.cx.toFixed(1)} ${b.cy.toFixed(1)}`}
            fill="none"
            stroke={rt.color || C.red}
            strokeWidth="2.4"
            strokeDasharray={rt.dashed ? '5 4' : undefined}
            markerEnd="url(#arrow-red)"
          />
        );
      })}

      {/* Historical Site Pins */}
      {pins.map((pin) => {
        const { cx, cy } = toCanvas(pin.lat, pin.lon);
        const lx = cx + (pin.dx ?? 8);
        const ly = cy + (pin.dy ?? -4);
        const pColor = pin.color || C.blueDark;
        return (
          <g key={pin.name}>
            <circle
              cx={cx}
              cy={cy}
              r={5.2}
              fill={pColor}
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />
            <text
              x={lx}
              y={ly}
              textAnchor={pin.align || 'start'}
              fontSize="12.5"
              fontWeight="700"
              fill={C.ink}
              fontFamily="var(--font-pen)"
            >
              {pin.name}
            </text>
            {pin.sub && (
              <text
                x={lx}
                y={ly + 13}
                textAnchor={pin.align || 'start'}
                fontSize="10.5"
                fontWeight="600"
                fill={pColor}
                fontFamily="var(--font-pen)"
              >
                {pin.sub}
              </text>
            )}
          </g>
        );
      })}

      {note && (
        <text
          x={x + w / 2}
          y={y + h - 10}
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="600"
          fill={C.inkSoft}
          fontFamily="var(--font-pen)"
        >
          {note}
        </text>
      )}
    </g>
  );
};

/**
 * Ancient 1.3: Stratigraphy Soil Layers Cross-Section
 */
export const StratigraphyInset: React.FC<{ x: number; y: number; w: number; h: number }> = ({
  x,
  y,
  w,
  h,
}) => {
  const strata = [
    { label: 'Layer 1 · Surface / Historic Brick', age: 'c. 300 CE – Modern', fill: '#E7D3BC' },
    { label: 'Layer 2 · NBPW & Mauryan Ash', age: 'c. 600 – 200 BCE', fill: '#D6C7B2' },
    { label: 'Layer 3 · PGW & Iron Horizon', age: 'c. 1100 – 600 BCE', fill: '#CBD5E1' },
    { label: 'Layer 4 · Harappan / Chalcolithic', age: 'c. 2600 – 1500 BCE', fill: '#E2B478' },
    { label: 'Layer 5 · Neolithic / Virgin Soil', age: 'Pre-3000 BCE (Oldest)', fill: '#C8A882' },
  ];
  const rowH = (h - 68) / strata.length;

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Principle of Stratigraphy (Deeper Layer = Older)
      </text>
      <text x={x + w / 2} y={y + 42} textAnchor="middle" fontSize="12" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
        Vertical excavation reveals sequence; horizontal reveals town layout
      </text>
      {strata.map((st, idx) => {
        const sy = y + 54 + idx * rowH;
        return (
          <g key={st.label}>
            <rect x={x + 16} y={sy + 2} width={w - 32} height={rowH - 8} rx="5" fill={st.fill} stroke={C.brown} strokeWidth="1.3" />
            <text x={x + 28} y={sy + rowH / 2 + 2} fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
              {st.label}
            </text>
            <text x={x + w - 28} y={sy + rowH / 2 + 2} textAnchor="end" fontSize="12.5" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
              {st.age}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/**
 * Ancient 3.1: Harappan India Map + Citadel vs Lower Town Plan
 */
export const HarappanSiteAndPlanInset: React.FC<{ x: number; y: number; w: number; h: number }> = ({
  x,
  y,
  w,
  h,
}) => {
  const mapW = 390;
  const planX = x + mapW + 16;
  const planW = w - mapW - 16;

  return (
    <g>
      <IndiaHistoricalMapInset
        x={x}
        y={y}
        w={mapW}
        h={h}
        title="Key Harappan Sites"
        highlightStates={{
          pb: { fill: '#FEF3C7', stroke: C.amber },
          hr: { fill: '#FEF3C7', stroke: C.amber },
          rj: { fill: '#FDE68A', stroke: C.amber },
          gj: { fill: '#FDE68A', stroke: C.amber },
        }}
        pins={[
          { name: 'Harappa', lat: 30.63, lon: 72.87, color: C.redDark, dx: 7, dy: -2 },
          { name: 'Mohenjodaro', lat: 27.32, lon: 68.14, color: C.redDark, dx: 7, dy: 4 },
          { name: 'Rakhigarhi', lat: 29.28, lon: 76.11, color: C.blueDark, dx: 7, dy: -2 },
          { name: 'Kalibangan', lat: 29.47, lon: 74.13, color: C.blueDark, dx: -7, dy: 12, align: 'end' },
          { name: 'Dholavira', lat: 23.89, lon: 70.21, color: C.greenDark, dx: -6, dy: -3, align: 'end' },
          { name: 'Lothal', lat: 22.52, lon: 72.25, color: C.greenDark, dx: 7, dy: 6 },
        ]}
      />

      <rect x={planX} y={y} width={planW} height={h} rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
      <text x={planX + planW / 2} y={y + 22} textAnchor="middle" fontSize="15" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Harappan Bipartite Plan (Citadel West · Lower Town East)
      </text>

      {/* West: Citadel */}
      <rect x={planX + 20} y={y + 38} width={planW * 0.34} height={h - 68} rx="8" fill="#FEF3C7" stroke={C.amber} strokeWidth="2" />
      <text x={planX + 20 + (planW * 0.34) / 2} y={y + 58} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        WEST · CITADEL (Raised)
      </text>
      <rect x={planX + 34} y={y + 72} width={planW * 0.34 - 28} height={42} rx="5" fill="#DBEAFE" stroke={C.blue} strokeWidth="1.5" />
      <text x={planX + 20 + (planW * 0.34) / 2} y={y + 97} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Great Bath (Bitumen)
      </text>
      <rect x={planX + 34} y={y + 124} width={planW * 0.34 - 28} height={42} rx="5" fill="#FDE68A" stroke={C.brown} strokeWidth="1.4" />
      <text x={planX + 20 + (planW * 0.34) / 2} y={y + 149} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
        Granary &amp; Pillared Hall
      </text>

      {/* East: Lower Town */}
      <rect x={planX + planW * 0.40} y={y + 34} width={planW * 0.56} height={h - 64} rx="8" fill="#F0FDF4" stroke={C.green} strokeWidth="2" />
      <text x={planX + planW * 0.40 + (planW * 0.56) / 2} y={y + 54} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        EAST · LOWER TOWN (90° Grid Streets)
      </text>
      {[0, 1, 2].map((col) =>
        [0, 1].map((row) => (
          <rect
            key={`${col}-${row}`}
            x={planX + planW * 0.43 + col * ((planW * 0.50) / 3)}
            y={y + 68 + row * 56}
            width={(planW * 0.50) / 3 - 12}
            height={42}
            rx="3"
            fill="#FFFFFF"
            stroke={C.inkSoft}
            strokeWidth="1.2"
          />
        )),
      )}
      <text x={planX + planW / 2} y={y + h - 10} textAnchor="middle" fontSize="12" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
        Standardized 1:2:4 Baked Bricks · Covered Street Drains · Dholavira had 3 divisions
      </text>
    </g>
  );
};

/**
 * Ancient 8.3: Ashokan Monolithic Chunar Sandstone Pillar Anatomy
 */
export const AshokanPillarInset: React.FC<{ x: number; y: number; w: number; h: number }> = ({
  x,
  y,
  w,
  h,
}) => {
  const cx = x + 150;
  const bot = y + h - 32;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Mauryan Monolithic Pillar Anatomy (Chunar Sandstone)
      </text>

      {/* Ground */}
      <line x1={x + 40} y1={bot} x2={x + 260} y2={bot} stroke={C.ink} strokeWidth="2.5" />
      {/* Tapering Shaft */}
      <polygon points={`${cx - 28},${bot} ${cx - 18},${y + 175} ${cx + 18},${y + 175} ${cx + 28},${bot}`} fill="#F5E6D3" stroke={C.brown} strokeWidth="2" />
      {/* Inverted Bell Lotus Capital */}
      <path d={`M ${cx - 20} ${y + 175} Q ${cx - 42} ${y + 155} ${cx - 32} ${y + 132} L ${cx + 32} ${y + 132} Q ${cx + 42} ${y + 155} ${cx + 20} ${y + 175} Z`} fill="#FDE68A" stroke={C.amberDark} strokeWidth="2" />
      {/* Abacus */}
      <rect x={cx - 34} y={y + 110} width={68} height={22} rx="4" fill="#DBEAFE" stroke={C.blue} strokeWidth="1.8" />
      {/* Animal Capital */}
      <path d={`M ${cx - 26} ${y + 110} Q ${cx - 22} ${y + 68} ${cx} ${y + 66} Q ${cx + 22} ${y + 68} ${cx + 26} ${y + 110} Z`} fill="#FEE2E2" stroke={C.redDark} strokeWidth="2" />
      <text x={cx} y={y + 94} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Lions
      </text>

      {/* Callouts right */}
      {[
        { py: y + 86, title: '1. Crowning Animal Capital', desc: '4 back-to-back lions (Sarnath), single lion (Vaishali), or bull (Rampurva).' },
        { py: y + 121, title: '2. Circular / Rectangular Abacus', desc: 'Carved with Dharmachakra (24-spoke wheel) & 4 animals (Sarnath).' },
        { py: y + 152, title: '3. Inverted Bell / Persepolitan Lotus', desc: 'Fluted drooping petals supporting the abacus.' },
        { py: y + 250, title: '4. Single Monolithic Shaft (No Joints)', desc: 'Quarried at Chunar (UP); Mauryan mirror-like polish; unlike Persian fluted drums.' },
        { py: bot - 20, title: '5. Unpolished Foundation Socket', desc: 'Set directly into pit or stone slab without stepped temple base.' },
      ].map((c) => (
        <g key={c.title}>
          <line x1={cx + 38} y1={c.py} x2={cx + 95} y2={c.py} stroke={C.inkSoft} strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx={cx + 38} cy={c.py} r={3} fill={C.red} />
          <text x={cx + 102} y={c.py - 2} fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            {c.title}
          </text>
          <text x={cx + 102} y={c.py + 16} fontSize="12" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            {c.desc}
          </text>
        </g>
      ))}
    </g>
  );
};

/**
 * Ancient 16.1: Fixed Great Stupa Cross-Section Elevation (zero overflow!)
 */
export const StupaInset: React.FC<{ x: number; y: number; w: number; h: number }> = ({
  x,
  y,
  w,
  h,
}) => {
  const cx = x + w / 2;
  const baseY = y + h - 42;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
      <text x={cx} y={y + 24} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Great Stupa Architectural Elevation (Sanchi / Bharhut)
      </text>
      <line x1={x + 28} y1={baseY} x2={x + w - 28} y2={baseY} stroke={C.ink} strokeWidth="2.5" />

      {/* Medhi */}
      <rect x={cx - 170} y={baseY - 40} width={340} height={40} rx="3" fill="#FDE68A" stroke={C.brown} strokeWidth="1.8" />
      <text x={cx} y={baseY - 15} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
        MEDHI (Raised Drum &amp; Upper Circumambulation)
      </text>

      {/* Anda Dome */}
      <path d={`M ${cx - 140} ${baseY - 40} A 140 140 0 0 1 ${cx + 140} ${baseY - 40} Z`} fill="#F5E6D3" stroke={C.brown} strokeWidth="2.2" />
      <text x={cx} y={baseY - 98} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        ANDA (Hemispherical Solid Dome)
      </text>

      {/* Relic box */}
      <rect x={cx - 28} y={baseY - 72} width={56} height={24} rx="3" fill="#FEE2E2" stroke={C.red} strokeWidth="1.4" strokeDasharray="3 2" />
      <text x={cx} y={baseY - 56} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Relics
      </text>

      {/* Harmika */}
      <rect x={cx - 32} y={baseY - 208} width={64} height={28} rx="2" fill="#EFF6FF" stroke={C.blue} strokeWidth="2" />
      <text x={cx + 42} y={baseY - 190} fontSize="13" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        ← HARMIKA (Sacred Balcony)
      </text>

      {/* Yashti & Triple Chhatra */}
      <line x1={cx} y1={baseY - 208} x2={cx} y2={baseY - 275} stroke={C.ink} strokeWidth="3.2" />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={cx} cy={baseY - 242 - i * 13} rx={26 - i * 5} ry={4} fill={C.amberFill} stroke={C.amberDark} strokeWidth="1.6" />
      ))}
      <text x={cx + 38} y={baseY - 255} fontSize="13" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        ← YASHTI &amp; CHHATRA (3 Jewels)
      </text>

      {/* Vedika & Torana cleanly inside box */}
      <rect x={cx - 205} y={baseY - 56} width={16} height={56} fill="#DBEAFE" stroke={C.blue} strokeWidth="1.5" />
      <rect x={cx + 189} y={baseY - 56} width={16} height={56} fill="#DBEAFE" stroke={C.blue} strokeWidth="1.5" />
      <text x={cx - 196} y={baseY - 68} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        VEDIKA &amp; TORANA
      </text>
      <text x={cx + 196} y={baseY - 68} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        GATEWAY
      </text>
      <text x={cx} y={baseY + 22} textAnchor="middle" fontSize="13" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
        Ground Pradakshinapatha (Clockwise Circumambulation Path)
      </text>
    </g>
  );
};

/**
 * Ancient 16.2: Fixed Hindu Temple Elevation (zero overflow!)
 */
export const TempleInset: React.FC<{ x: number; y: number; w: number; h: number }> = ({
  x,
  y,
  w,
  h,
}) => {
  const baseY = y + h - 42;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Hindu Temple Elevation (Entry → Hall → Sanctum → Tower)
      </text>

      {/* Jagati */}
      <rect x={x + 28} y={baseY - 24} width={w - 56} height={24} rx="2" fill="#E7D3BC" stroke={C.brown} strokeWidth="1.6" />
      <text x={x + w / 2} y={baseY + 18} textAnchor="middle" fontSize="13" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
        JAGATI / ADHISHTHANA (Raised Plinth)
      </text>

      {/* Mandapa */}
      <rect x={x + 54} y={baseY - 115} width={145} height={91} fill="#F0FDF4" stroke={C.green} strokeWidth="2" />
      <polygon points={`${x + 48},${baseY - 115} ${x + 126},${baseY - 165} ${x + 205},${baseY - 115}`} fill="#DCFCE7" stroke={C.green} strokeWidth="2" />
      <text x={x + 126} y={baseY - 68} textAnchor="middle" fontSize="14" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        MANDAPA
      </text>
      <text x={x + 126} y={baseY - 48} textAnchor="middle" fontSize="12" fill={C.inkSoft} fontFamily="var(--font-pen)">
        Pillared Hall
      </text>

      {/* Antarala */}
      <rect x={x + 199} y={baseY - 98} width={64} height={74} fill="#EFF6FF" stroke={C.blue} strokeWidth="2" />
      <text x={x + 231} y={baseY - 56} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Antarala
      </text>

      {/* Garbhagriha */}
      <rect x={x + 263} y={baseY - 130} width={145} height={106} fill="#FEF3C7" stroke={C.amber} strokeWidth="2.2" />
      <text x={x + 335} y={baseY - 72} textAnchor="middle" fontSize="14" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        GARBHAGRIHA
      </text>
      <text x={x + 335} y={baseY - 52} textAnchor="middle" fontSize="12" fill={C.ink} fontFamily="var(--font-pen)">
        Sanctum (Main Deity)
      </text>

      {/* Curvilinear Shikhara */}
      <path d={`M ${x + 263} ${baseY - 130} Q ${x + 282} ${baseY - 220} ${x + 314} ${baseY - 255} L ${x + 356} ${baseY - 255} Q ${x + 388} ${baseY - 220} ${x + 408} ${baseY - 130} Z`} fill="#FDE68A" stroke={C.amberDark} strokeWidth="2.2" />
      <text x={x + 335} y={baseY - 178} textAnchor="middle" fontSize="14" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
        SHIKHARA / VIMANA
      </text>

      {/* Amalaka & Kalasha with safe right margin */}
      <ellipse cx={x + 335} cy={baseY - 264} rx={26} ry={8} fill="#FEE2E2" stroke={C.red} strokeWidth="1.8" />
      <circle cx={x + 335} cy={baseY - 280} r={8} fill={C.redFill} stroke={C.red} strokeWidth="1.6" />
      <text x={x + 370} y={baseY - 268} fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        ← Amalaka &amp; Kalasha
      </text>
    </g>
  );
};

/**
 * Medieval 11.4: Persian Wheel (Saqiya / Araghatta) Mechanical Diagram
 */
export const PersianWheelInset: React.FC<{ x: number; y: number; w: number; h: number }> = ({
  x,
  y,
  w,
  h,
}) => {
  const cy = y + h / 2 + 20;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Persian Wheel (Saqiya): Gear-Driven Irrigation Lift
      </text>

      {/* Well water shaft */}
      <rect x={x + 340} y={y + 225} width={160} height={190} rx="6" fill="#DBEAFE" stroke={C.blue} strokeWidth="2" />
      <text x={x + 420} y={y + 395} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        Well Water
      </text>

      {/* Vertical Wheel with Pots */}
      <circle cx={x + 420} cy={y + 165} r={82} fill="none" stroke={C.brown} strokeWidth="4" />
      <circle cx={x + 420} cy={y + 165} r={14} fill={C.amberFill} stroke={C.brown} strokeWidth="2" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const px = x + 420 + Math.cos(rad) * 82;
        const py = y + 165 + Math.sin(rad) * 82;
        return (
          <g key={deg}>
            <line x1={x + 420} y1={y + 165} x2={px} y2={py} stroke={C.brown} strokeWidth="1.6" />
            <rect x={px - 7} y={py - 6} width={14} height={12} rx="3" fill={C.amberFill} stroke={C.amberDark} strokeWidth="1.5" />
          </g>
        );
      })}
      <text x={x + 420} y={y + 66} textAnchor="middle" fontSize="13" fontWeight="700" fill={C.brown} fontFamily="var(--font-pen)">
        Vertical Wheel + Pot Garland (Mala)
      </text>

      {/* Horizontal Drive Shaft + Pin-Drum Gear */}
      <line x1={x + 150} y1={y + 165} x2={x + 420} y2={y + 165} stroke={C.ink} strokeWidth="5" />
      <ellipse cx={x + 150} cy={y + 165} rx={48} ry={18} fill="#FEF3C7" stroke={C.amberDark} strokeWidth="2" />
      <line x1={x + 150} y1={y + 90} x2={x + 150} y2={y + 245} stroke={C.ink} strokeWidth="4" />
      <text x={x + 150} y={y + 76} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        1. Oxen Turn Horizontal Wheel
      </text>
      <text x={x + 150} y={y + 266} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
        Pin-Drum Gearing Converts Horizontal → Vertical Motion
      </text>

      {/* Trough & Channel */}
      <rect x={x + 480} y={y + 185} width={110} height={22} rx="3" fill="#93C5FD" stroke={C.blueDark} strokeWidth="1.6" />
      <text x={x + 535} y={y + 174} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
        3. Channel
      </text>
      <rect x={x + 36} y={cy + 145} width={270} height={44} rx="8" fill="#DCFCE7" stroke={C.green} strokeWidth="1.8" />
      <text x={x + 171} y={cy + 172} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">
        4. Deep-Well Continuous Irrigation
      </text>
    </g>
  );
};

/**
 * Medieval 13.1: Sultanate Trabeate vs Arcuate True Arch & Dome Schematic
 */
export const SultanateArchInset: React.FC<{ x: number; y: number; w: number; h: number }> = ({
  x,
  y,
  w,
  h,
}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
    <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
      Trabeate (Lintel) vs. Indo-Islamic Arcuate (True Arch &amp; Dome)
    </text>

    {/* Left: Trabeate */}
    <rect x={x + 28} y={y + 44} width={w / 2 - 44} height={h - 68} rx="8" fill="#FFFBEB" stroke={C.amber} strokeWidth="1.8" />
    <text x={x + 28 + (w / 2 - 44) / 2} y={y + 68} textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
      TRABEATE (Horizontal Beam)
    </text>
    <rect x={x + 70} y={y + 100} width={w / 2 - 128} height={24} fill="#FDE68A" stroke={C.brown} strokeWidth="2" />
    <rect x={x + 80} y={y + 124} width={22} height={140} fill="#E7D3BC" stroke={C.brown} strokeWidth="1.6" />
    <rect x={x + w / 2 - 118} y={y + 124} width={22} height={140} fill="#E7D3BC" stroke={C.brown} strokeWidth="1.6" />
    <text x={x + 28 + (w / 2 - 44) / 2} y={y + h - 42} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
      Pillars + Horizontal Lintels + Shikhara Towers
    </text>

    {/* Right: True Arch & Dome */}
    <rect x={x + w / 2 + 16} y={y + 44} width={w / 2 - 44} height={h - 68} rx="8" fill="#EFF6FF" stroke={C.blue} strokeWidth="1.8" />
    <text x={x + w / 2 + 16 + (w / 2 - 44) / 2} y={y + 68} textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
      ARCUATE (True Arch + Dome)
    </text>
    {/* Dome */}
    <path d={`M ${x + w * 0.62} ${y + 148} A 74 74 0 0 1 ${x + w * 0.88} ${y + 148} Z`} fill="#DBEAFE" stroke={C.blueDark} strokeWidth="2.2" />
    {/* Pointed True Arch */}
    <path d={`M ${x + w * 0.62} ${y + 275} L ${x + w * 0.62} ${y + 205} Q ${x + w * 0.68} ${y + 162} ${x + w * 0.75} ${y + 154} Q ${x + w * 0.82} ${y + 162} ${x + w * 0.88} ${y + 205} L ${x + w * 0.88} ${y + 275}`} fill="#FFFFFF" stroke={C.redDark} strokeWidth="3" />
    {/* Keystone */}
    <polygon points={`${x + w * 0.75 - 10},${y + 148} ${x + w * 0.75 + 10},${y + 148} ${x + w * 0.75 + 6},${y + 164} ${x + w * 0.75 - 6},${y + 164}`} fill={C.red} stroke={C.ink} strokeWidth="1.2" />
    <text x={x + w * 0.75} y={y + h - 42} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
      Keystone + Voussoirs + Lime Mortar + Squinch
    </text>
  </g>
);

/**
 * Medieval 13.2: Mughal Charbagh Paradise Garden & Mausoleum Plan
 */
export const MughalCharbaghInset: React.FC<{ x: number; y: number; w: number; h: number }> = ({
  x,
  y,
  w,
  h,
}) => {
  const gx = x + w / 2;
  const gy = y + h / 2 + 12;
  const sz = Math.min(w - 90, h - 110);

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.8" />
      <text x={gx} y={y + 24} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
        Mughal Charbagh Garden &amp; Mausoleum Layout (Humayun / Taj)
      </text>

      {/* Outer Charbagh square */}
      <rect x={gx - sz / 2} y={gy - sz / 2} width={sz} height={sz} rx="8" fill="#DCFCE7" stroke={C.greenDark} strokeWidth="2.2" />
      {/* 4 Water Channels */}
      <rect x={gx - 12} y={gy - sz / 2} width={24} height={sz} fill="#93C5FD" stroke={C.blue} strokeWidth="1.2" />
      <rect x={gx - sz / 2} y={gy - 12} width={sz} height={24} fill="#93C5FD" stroke={C.blue} strokeWidth="1.2" />

      {/* Central Plinth + Tomb */}
      <rect x={gx - 58} y={gy - 58} width={116} height={116} rx="6" fill="#FEF3C7" stroke={C.amberDark} strokeWidth="2.4" />
      <circle cx={gx} cy={gy} r={34} fill="#FFFFFF" stroke={C.redDark} strokeWidth="2" />
      <text x={gx} y={gy - 4} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Double
      </text>
      <text x={gx} y={gy + 12} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
        Onion Dome
      </text>

      {/* Corner Chhatris / Minarets */}
      {[
        [-48, -48],
        [48, -48],
        [-48, 48],
        [48, 48],
      ].map(([dx, dy], idx) => (
        <circle key={idx} cx={gx + dx} cy={gy + dy} r={7} fill="#DBEAFE" stroke={C.blueDark} strokeWidth="1.5" />
      ))}

      <text x={gx} y={y + h - 14} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
        4 Garden Quadrants · Pishtaq (Tall Iwan) · Pietra Dura (Parchinkari Inlay) · Chhatris
      </text>
    </g>
  );
};

/**
 * Dispatcher: returns optional right-side or bottom visual schematic/map inset for any Ancient/Medieval diagramId
 */
export function getRightInsetForDiagram(
  id: string,
): ((props: { x: number; y: number; w: number; h: number }) => React.ReactElement) | null {
  switch (id) {
    // Ancient History
    case 'ah-1-3':
      return (p) => <StratigraphyInset {...p} />;
    case 'ah-6-1':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title="16 Mahajanapadas · Key Capitals (c. 600 BCE)"
          subtitle="Monarchies (Gangetic Plains & Malwa) vs. Gana-Sanghas (Foothills)"
          highlightStates={{
            up: { fill: '#DBEAFE', stroke: C.blue },
            br: { fill: '#FEF3C7', stroke: C.amber },
            mp: { fill: '#F0FDF4', stroke: C.green },
          }}
          pins={[
            { name: 'Magadha (Rajgir)', lat: 25.02, lon: 85.42, color: C.redDark, dx: 6, dy: 4 },
            { name: 'Vajji (Vaishali)', lat: 25.99, lon: 85.13, color: C.greenDark, dx: 6, dy: -6 },
            { name: 'Anga (Champa)', lat: 25.25, lon: 86.98, color: C.amberDark, dx: 6, dy: 2 },
            { name: 'Kosala (Shravasti)', lat: 27.51, lon: 82.05, color: C.blueDark, dx: 6, dy: -3 },
            { name: 'Kashi (Varanasi)', lat: 25.32, lon: 83.01, color: C.blueDark, dx: -8, dy: 12, align: 'end' },
            { name: 'Vatsa (Kaushambi)', lat: 25.34, lon: 81.39, color: C.purpleDark, dx: -8, dy: -4, align: 'end' },
            { name: 'Avanti (Ujjain)', lat: 23.18, lon: 75.78, color: C.redDark, dx: -6, dy: 12, align: 'end' },
            { name: 'Gandhara (Taxila)', lat: 33.75, lon: 72.8, color: C.teal, dx: 6, dy: -2 },
          ]}
        />
      );
    case 'ah-7-2':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title="Alexander’s NW India Campaign (327–325 BCE)"
          subtitle="Turned back at the Hyphasis (Beas) before facing the Nandas"
          highlightStates={{
            jk: { fill: '#FEF3C7', stroke: C.amber },
            pb: { fill: '#FEE2E2', stroke: C.red },
          }}
          routes={[
            { from: [34.8, 71.8], to: [33.75, 72.8], color: C.red },
            { from: [33.75, 72.8], to: [32.65, 73.6], color: C.red },
            { from: [32.65, 73.6], to: [31.5, 75.6], color: C.red },
            { from: [31.5, 75.6], to: [25.0, 68.3], color: C.blue, dashed: true },
          ]}
          pins={[
            { name: 'Swat / Massaga', lat: 34.8, lon: 71.8, color: C.redDark, dx: 7, dy: -4 },
            { name: 'Taxila (Ambhi)', lat: 33.75, lon: 72.8, color: C.blueDark, dx: 7, dy: 4 },
            { name: 'Hydaspes (Porus)', lat: 32.65, lon: 73.6, color: C.redDark, dx: 7, dy: 4 },
            { name: 'Beas (Halt 326 BCE)', lat: 31.5, lon: 75.6, color: C.amberDark, dx: 7, dy: 6 },
            { name: 'Patala (Indus Exit)', lat: 25.0, lon: 68.3, color: C.teal, dx: 7, dy: 4 },
          ]}
        />
      );
    case 'ah-8-1':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title="Mauryan Empire & Key Ashokan Edict Sites"
          subtitle="Pan-Indian core from Pataliputra to Karnataka & Odisha"
          highlightStates={{
            br: { fill: '#FEE2E2', stroke: C.red },
            up: { fill: '#FEF3C7', stroke: C.amber },
            or: { fill: '#DCFCE7', stroke: C.green },
            ka: { fill: '#DBEAFE', stroke: C.blue },
            gj: { fill: '#EDE9FE', stroke: C.purple },
          }}
          pins={[
            { name: 'Pataliputra (Capital)', lat: 25.61, lon: 85.14, color: C.redDark, dx: 6, dy: -4 },
            { name: 'Sarnath / Lumbini', lat: 25.38, lon: 83.02, color: C.amberDark, dx: -6, dy: -8, align: 'end' },
            { name: 'Dhauli (Kalinga)', lat: 20.19, lon: 85.84, color: C.greenDark, dx: 6, dy: 4 },
            { name: 'Girnar (Junagadh)', lat: 21.52, lon: 70.47, color: C.purpleDark, dx: 6, dy: 4 },
            { name: 'Maski ("Ashoka" Edict)', lat: 15.95, lon: 76.66, color: C.blueDark, dx: 6, dy: 4 },
            { name: 'Taxila', lat: 33.75, lon: 72.8, color: C.ink, dx: 6, dy: 2 },
          ]}
        />
      );
    case 'ah-8-3':
      return (p) => <AshokanPillarInset {...p} />;
    case 'ah-13-1':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title="Deccan & Southern Kingdoms (6th–10th c. CE)"
          highlightStates={{
            ka: { fill: '#FEF3C7', stroke: C.amber },
            mh: { fill: '#FEE2E2', stroke: C.red },
            tn: { fill: '#DBEAFE', stroke: C.blue },
          }}
          pins={[
            { name: 'Manyakheta (Rashtrakutas)', lat: 17.19, lon: 77.14, color: C.redDark, dx: 6, dy: -4 },
            { name: 'Badami (Chalukyas)', lat: 15.92, lon: 75.68, color: C.amberDark, dx: -8, dy: 4, align: 'end' },
            { name: 'Kanchipuram (Pallavas)', lat: 12.83, lon: 79.7, color: C.blueDark, dx: 6, dy: -4 },
            { name: 'Thanjavur (Cholas)', lat: 10.78, lon: 79.13, color: C.greenDark, dx: 6, dy: 6 },
          ]}
        />
      );
    case 'ah-16-1':
      return (p) => <StupaInset {...p} />;
    case 'ah-16-2':
      return (p) => <TempleInset {...p} />;

    // Medieval History
    case 'mh-1-2':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title="Tripartite Struggle for Kannauj (8th–10th c.)"
          subtitle="Gurjara-Pratiharas, Palas & Rashtrakutas contend for North India’s hub"
          highlightStates={{
            rj: { fill: '#DBEAFE', stroke: C.blue },
            gj: { fill: '#DBEAFE', stroke: C.blue },
            wb: { fill: '#DCFCE7', stroke: C.green },
            br: { fill: '#DCFCE7', stroke: C.green },
            mh: { fill: '#FEE2E2', stroke: C.red },
            ka: { fill: '#FEE2E2', stroke: C.red },
          }}
          routes={[
            { from: [24.8, 73.5], to: [27.05, 79.92], color: C.blue },
            { from: [25.0, 88.1], to: [27.05, 79.92], color: C.green },
            { from: [18.5, 76.5], to: [27.05, 79.92], color: C.red },
          ]}
          pins={[
            { name: 'KANNAUJ (Prize)', lat: 27.05, lon: 79.92, color: C.amberDark, dx: -8, dy: -8, align: 'end' },
            { name: 'Pratiharas (West)', lat: 25.5, lon: 73.5, color: C.blueDark, dx: 6, dy: 8 },
            { name: 'Palas (Bengal/Bihar)', lat: 24.8, lon: 88.1, color: C.greenDark, dx: -6, dy: 12, align: 'end' },
            { name: 'Rashtrakutas (Deccan)', lat: 17.5, lon: 76.8, color: C.redDark, dx: 6, dy: 6 },
          ]}
        />
      );
    case 'mh-4-1':
    case 'mh-4-3':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title="Vijayanagara Core & Contested Raichur Doab"
          highlightStates={{
            ka: { fill: '#FEF3C7', stroke: C.amber },
            ap: { fill: '#FEF3C7', stroke: C.amber },
            tn: { fill: '#FDE68A', stroke: C.amber },
          }}
          pins={[
            { name: 'Raichur Doab', sub: 'Krishna–Tungabhadra', lat: 16.21, lon: 77.35, color: C.redDark, dx: 7, dy: -6 },
            { name: 'Hampi (Vijayanagara)', lat: 15.33, lon: 76.46, color: C.amberDark, dx: -8, dy: 4, align: 'end' },
            { name: 'Penugonda', lat: 14.08, lon: 77.59, color: C.blueDark, dx: 7, dy: 4 },
            { name: 'Chandragiri', lat: 13.59, lon: 79.31, color: C.greenDark, dx: 7, dy: 6 },
          ]}
        />
      );
    case 'mh-5-1':
    case 'mh-5-2':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title="Bahmani Kingdom & 5 Deccan Sultanates"
          highlightStates={{
            mh: { fill: '#FEE2E2', stroke: C.red },
            tg: { fill: '#DBEAFE', stroke: C.blue },
            ka: { fill: '#F0FDF4', stroke: C.green },
          }}
          pins={[
            { name: 'Berar (Ellichpur)', lat: 21.25, lon: 77.51, color: C.purpleDark, dx: 6, dy: -4 },
            { name: 'Ahmadnagar (Nizam Shahi)', lat: 19.09, lon: 74.74, color: C.redDark, dx: -7, dy: -4, align: 'end' },
            { name: 'Bidar (Barid Shahi)', lat: 17.91, lon: 77.52, color: C.amberDark, dx: 6, dy: -8 },
            { name: 'Gulbarga (Early Capital)', lat: 17.33, lon: 76.83, color: C.ink, dx: -7, dy: 4, align: 'end' },
            { name: 'Golconda (Qutb Shahi)', lat: 17.38, lon: 78.4, color: C.blueDark, dx: 7, dy: 8 },
            { name: 'Bijapur (Adil Shahi)', lat: 16.83, lon: 75.71, color: C.greenDark, dx: -7, dy: 10, align: 'end' },
          ]}
        />
      );
    case 'mh-6-1':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title="Rajput Kingdoms & Sultanate of Kashmir"
          highlightStates={{
            rj: { fill: '#FEE2E2', stroke: C.red },
            jk: { fill: '#DBEAFE', stroke: C.blue },
          }}
          pins={[
            { name: 'Kashmir (Zain-ul-Abidin)', lat: 34.08, lon: 74.79, color: C.blueDark, dx: 7, dy: 2 },
            { name: 'Marwar (Jodhpur)', lat: 26.24, lon: 73.02, color: C.amberDark, dx: -6, dy: -4, align: 'end' },
            { name: 'Amber (Jaipur)', lat: 26.98, lon: 75.85, color: C.greenDark, dx: 7, dy: -2 },
            { name: 'Mewar (Chittor)', lat: 24.89, lon: 74.64, color: C.redDark, dx: 7, dy: 6 },
          ]}
        />
      );
    case 'mh-6-2':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title="Eastern & North-Eastern Medieval Kingdoms"
          highlightStates={{
            wb: { fill: '#DCFCE7', stroke: C.green },
            as: { fill: '#DBEAFE', stroke: C.blue },
            or: { fill: '#FEF3C7', stroke: C.amber },
          }}
          pins={[
            { name: 'Ahoms (Garhgaon)', lat: 26.94, lon: 94.75, color: C.blueDark, dx: -8, dy: 12, align: 'end' },
            { name: 'Bengal (Gaur / Pandua)', lat: 24.86, lon: 88.14, color: C.greenDark, dx: -8, dy: -4, align: 'end' },
            { name: 'Gajapatis (Cuttack / Puri)', lat: 20.46, lon: 85.88, color: C.amberDark, dx: 6, dy: 4 },
          ]}
        />
      );
    case 'mh-6-3':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title="Western & Central Sultanates (Gujarat, Malwa, Jaunpur)"
          highlightStates={{
            gj: { fill: '#FEF3C7', stroke: C.amber },
            mp: { fill: '#DCFCE7', stroke: C.green },
            up: { fill: '#DBEAFE', stroke: C.blue },
          }}
          pins={[
            { name: 'Ahmedabad (Gujarat)', lat: 23.02, lon: 72.57, color: C.amberDark, dx: 7, dy: 4 },
            { name: 'Mandu (Malwa)', lat: 22.36, lon: 75.39, color: C.greenDark, dx: 7, dy: 6 },
            { name: 'Jaunpur (Sharqi)', lat: 25.75, lon: 82.68, color: C.blueDark, dx: 7, dy: -2 },
          ]}
        />
      );
    case 'mh-7-1':
    case 'mh-7-5':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title={
            id === 'mh-7-5'
              ? '18th-Century Mughal Successor States'
              : 'Mughal Imperial Core (Panipat → Agra → Fatehpur Sikri)'
          }
          highlightStates={
            id === 'mh-7-5'
              ? {
                  wb: { fill: '#DCFCE7', stroke: C.green },
                  br: { fill: '#DCFCE7', stroke: C.green },
                  up: { fill: '#DBEAFE', stroke: C.blue },
                  tg: { fill: '#FEF3C7', stroke: C.amber },
                }
              : {
                  dl: { fill: '#FEE2E2', stroke: C.red },
                  up: { fill: '#FEF3C7', stroke: C.amber },
                  rj: { fill: '#EDE9FE', stroke: C.purple },
                }
          }
          pins={
            id === 'mh-7-5'
              ? [
                  { name: 'Awadh (Lucknow)', sub: 'Saadat Khan', lat: 26.85, lon: 80.95, color: C.blueDark, dx: -6, dy: -6, align: 'end' },
                  { name: 'Bengal (Murshidabad)', sub: 'Murshid Quli', lat: 24.18, lon: 88.27, color: C.greenDark, dx: -6, dy: 10, align: 'end' },
                  { name: 'Hyderabad (Deccan)', sub: 'Asaf Jah I', lat: 17.38, lon: 78.48, color: C.amberDark, dx: 7, dy: 4 },
                ]
              : [
                  { name: 'Panipat (1526, 1556)', lat: 29.39, lon: 76.97, color: C.redDark, dx: 6, dy: -4 },
                  { name: 'Delhi', lat: 28.65, lon: 77.21, color: C.ink, dx: 6, dy: 4 },
                  { name: 'Agra / Fatehpur Sikri', lat: 27.18, lon: 78.01, color: C.amberDark, dx: 7, dy: 4 },
                  { name: 'Chittor (1568)', lat: 24.89, lon: 74.64, color: C.purpleDark, dx: -6, dy: 6, align: 'end' },
                ]
          }
        />
      );
    case 'mh-8-1':
    case 'mh-8-3':
      return (p) => (
        <IndiaHistoricalMapInset
          {...p}
          title={
            id === 'mh-8-3'
              ? 'Maratha Confederacy & Panipat (1761)'
              : 'Shivaji’s Swarajya Core (Sahyadri Forts)'
          }
          highlightStates={
            id === 'mh-8-3'
              ? {
                  mh: { fill: '#FEF3C7', stroke: C.amber },
                  mp: { fill: '#DBEAFE', stroke: C.blue },
                  gj: { fill: '#DCFCE7', stroke: C.green },
                  hr: { fill: '#FEE2E2', stroke: C.red },
                }
              : {
                  mh: { fill: '#FEF3C7', stroke: C.amber },
                }
          }
          pins={
            id === 'mh-8-3'
              ? [
                  { name: 'Panipat (1761)', lat: 29.39, lon: 76.97, color: C.redDark, dx: 7, dy: -4 },
                  { name: 'Gwalior (Scindia)', lat: 26.22, lon: 78.18, color: C.blueDark, dx: 7, dy: 4 },
                  { name: 'Indore (Holkar)', lat: 22.72, lon: 75.86, color: C.blueDark, dx: -7, dy: -4, align: 'end' },
                  { name: 'Baroda (Gaekwad)', lat: 22.3, lon: 73.18, color: C.greenDark, dx: -7, dy: 8, align: 'end' },
                  { name: 'Nagpur (Bhonsle)', lat: 21.15, lon: 79.09, color: C.amberDark, dx: 7, dy: 4 },
                  { name: 'Pune (Peshwa)', lat: 18.52, lon: 73.85, color: C.redDark, dx: 7, dy: 4 },
                ]
              : [
                  { name: 'Surat (1664, 1670)', lat: 21.17, lon: 72.83, color: C.blueDark, dx: -6, dy: -2, align: 'end' },
                  { name: 'Pune (Lal Mahal)', lat: 18.52, lon: 73.85, color: C.amberDark, dx: 7, dy: -4 },
                  { name: 'Raigad (Capital 1674)', lat: 18.23, lon: 73.44, color: C.redDark, dx: 7, dy: 6 },
                  { name: 'Jinji (Southern Base)', lat: 12.25, lon: 79.42, color: C.greenDark, dx: 7, dy: 4 },
                ]
          }
        />
      );
    case 'mh-11-4':
      return (p) => <PersianWheelInset {...p} />;
    case 'mh-13-1':
      return (p) => <SultanateArchInset {...p} />;
    case 'mh-13-2':
      return (p) => <MughalCharbaghInset {...p} />;
    default:
      return null;
  }
}

export function hasWideBottomInset(id: string): boolean {
  return id === 'ah-3-1';
}

export function renderWideBottomInset(
  id: string,
  props: { x: number; y: number; w: number; h: number },
): React.ReactElement | null {
  if (id === 'ah-3-1') {
    return <HarappanSiteAndPlanInset {...props} />;
  }
  return null;
}
