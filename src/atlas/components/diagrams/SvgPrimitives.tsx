import React from 'react';
import { PEN_PALETTE as C, SOFT_PALETTE as P } from '../../data/diagrams';

/**
 * Shared SVG Definitions:
 * - Hand-drawn pen arrow markers (Ink, Blue, Red, Green, Amber, Brown, Purple)
 * - Coloured-pencil shaded gradients & subtle pencil-grain / cross-hatch textures
 * - Notebook paper subtle dot/grid lines
 */
export const DiagramDefs: React.FC = () => (
  <defs>
    {/* Crisp Gel-Pen Arrow Markers */}
    {[
      { id: 'arrow-ink', color: C.ink },
      { id: 'arrow-sky', color: C.blue },
      { id: 'arrow-blue', color: C.blue },
      { id: 'arrow-sage', color: C.green },
      { id: 'arrow-green', color: C.green },
      { id: 'arrow-amber', color: C.amber },
      { id: 'arrow-coral', color: C.red },
      { id: 'arrow-red', color: C.red },
      { id: 'arrow-brown', color: C.brown },
      { id: 'arrow-lavender', color: C.purple },
      { id: 'arrow-purple', color: C.purple },
    ].map((m) => (
      <marker
        key={m.id}
        id={m.id}
        viewBox="0 0 10 10"
        refX="7.8"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path
          d="M 1.2 1.6 L 8.6 5 L 1.2 8.4"
          fill="none"
          stroke={m.color}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </marker>
    ))}

    {/* Solid Tip Arrow Markers for bold flow directions */}
    {[
      { id: 'tip-blue', color: C.blue },
      { id: 'tip-red', color: C.red },
      { id: 'tip-green', color: C.green },
      { id: 'tip-ink', color: C.ink },
    ].map((m) => (
      <marker
        key={m.id}
        id={m.id}
        viewBox="0 0 10 10"
        refX="7.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={m.color} />
      </marker>
    ))}

    {/* Coloured-Pencil Shaded Sphere Gradients */}
    <radialGradient id="sun-glow" cx="38%" cy="35%" r="65%">
      <stop offset="0%" stopColor="#FEF08A" />
      <stop offset="60%" stopColor="#FACC15" />
      <stop offset="100%" stopColor="#F59E0B" />
    </radialGradient>

    <radialGradient id="earth-soft" cx="35%" cy="32%" r="70%">
      <stop offset="0%" stopColor="#E0F2FE" />
      <stop offset="55%" stopColor="#7DD3FC" />
      <stop offset="100%" stopColor="#38BDF8" />
    </radialGradient>

    <radialGradient id="earth-lit" cx="30%" cy="35%" r="70%">
      <stop offset="0%" stopColor="#F0F9FF" />
      <stop offset="60%" stopColor="#93C5FD" />
      <stop offset="100%" stopColor="#3B82F6" />
    </radialGradient>

    <radialGradient id="moon-soft" cx="35%" cy="32%" r="70%">
      <stop offset="0%" stopColor="#FAF8F5" />
      <stop offset="65%" stopColor="#D6D3D1" />
      <stop offset="100%" stopColor="#A8A29E" />
    </radialGradient>

    <linearGradient id="magma-pencil" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stopColor="#F97316" stopOpacity="0.88" />
      <stop offset="55%" stopColor="#FB923C" stopOpacity="0.72" />
      <stop offset="100%" stopColor="#EF4444" stopOpacity="0.9" />
    </linearGradient>

    <linearGradient id="ocean-depth" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#DBEAFE" />
      <stop offset="45%" stopColor="#60A5FA" />
      <stop offset="100%" stopColor="#1E3A8A" />
    </linearGradient>

    <linearGradient id="ocean-wash" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#BFDBFE" stopOpacity="0.75" />
      <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.65" />
      <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.8" />
    </linearGradient>

    <linearGradient id="sand-pencil" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#FEF3C7" />
      <stop offset="65%" stopColor="#FDE68A" />
      <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.55" />
    </linearGradient>

    <linearGradient id="rock-brown" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#E7D3BC" />
      <stop offset="100%" stopColor="#C8A882" />
    </linearGradient>

    <linearGradient id="land-green" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#DCFCE7" />
      <stop offset="60%" stopColor="#BBF7D0" />
      <stop offset="100%" stopColor="#86EFAC" />
    </linearGradient>

    <linearGradient id="night-half" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.45" />
      <stop offset="100%" stopColor="#0F172A" stopOpacity="0.82" />
    </linearGradient>

    {/* Pencil Crayon Diagonal Hatch Patterns */}
    <pattern id="pencil-blue" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <rect width="8" height="8" fill="#EFF6FF" />
      <line x1="0" y1="0" x2="0" y2="8" stroke="#60A5FA" strokeWidth="1.6" opacity="0.45" />
    </pattern>

    <pattern id="pencil-brown" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
      <rect width="8" height="8" fill="#F5E6D3" />
      <line x1="0" y1="0" x2="0" y2="8" stroke="#9A6B4A" strokeWidth="1.5" opacity="0.42" />
    </pattern>

    <pattern id="pencil-green" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
      <rect width="8" height="8" fill="#ECFDF5" />
      <line x1="0" y1="0" x2="0" y2="8" stroke="#34D399" strokeWidth="1.5" opacity="0.45" />
    </pattern>

    <pattern id="pencil-red" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="7" height="7" fill="#FEF2F2" />
      <line x1="0" y1="0" x2="0" y2="7" stroke="#F87171" strokeWidth="1.4" opacity="0.45" />
    </pattern>

    {/* Subtle sketchbook paper dots */}
    <pattern id="grid-dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="0.7" fill="#D6CFC0" opacity="0.55" />
    </pattern>

    <pattern id="paper-ruled" width="32" height="28" patternUnits="userSpaceOnUse">
      <line x1="0" y1="27.5" x2="32" y2="27.5" stroke="#E2E8F0" strokeWidth="0.6" opacity="0.55" />
    </pattern>
  </defs>
);

export const PenDefs = DiagramDefs;

/**
 * Full-canvas sketchbook paper backdrop with outer border
 */
export const PenPaper: React.FC<{ width?: number; height?: number; ruled?: boolean }> = ({
  width = 1280,
  height = 720,
  ruled = false,
}) => (
  <g>
    <rect x="0" y="0" width={width} height={height} fill={C.paper} />
    <rect
      x="10"
      y="10"
      width={width - 20}
      height={height - 20}
      rx="6"
      fill={C.paper}
      stroke={C.inkSoft}
      strokeWidth="1.4"
    />
    <rect
      x="12"
      y="12"
      width={width - 24}
      height={height - 24}
      fill={ruled ? 'url(#paper-ruled)' : 'url(#grid-dots)'}
      opacity="0.45"
    />
  </g>
);

/**
 * Handwritten Centered Title Banner (Boxed or Double-Underlined like Reference Charts)
 */
interface PenTitleProps {
  x?: number;
  y?: number;
  title: string;
  subtitle?: string;
  mode?: 'box' | 'double-underline';
  color?: string;
  accentColor?: string;
}

export const PenTitle: React.FC<PenTitleProps> = ({
  x = 640,
  y = 42,
  title,
  subtitle,
  mode = 'double-underline',
  color = C.ink,
  accentColor = C.blue,
}) => {
  const approxWidth = Math.max(260, Math.min(820, title.length * 13.5 + 48));
  return (
    <g>
      {mode === 'box' && (
        <rect
          x={x - approxWidth / 2}
          y={y - 26}
          width={approxWidth}
          height={36}
          rx="3"
          fill="#FFFFFF"
          stroke={accentColor}
          strokeWidth="2.1"
        />
      )}
      <text
        x={x}
        y={y}
        textAnchor="middle"
        fontSize="24"
        fontWeight="700"
        fill={color}
        fontFamily="var(--font-pen)"
        letterSpacing="0.3"
      >
        {title}
      </text>
      {mode === 'double-underline' && (
        <>
          <line
            x1={x - approxWidth / 2}
            y1={y + 7}
            x2={x + approxWidth / 2}
            y2={y + 7}
            stroke={accentColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1={x - approxWidth / 2 + 8}
            y1={y + 11.5}
            x2={x + approxWidth / 2 - 8}
            y2={y + 11.5}
            stroke={C.red}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </>
      )}
      {subtitle && (
        <text
          x={x}
          y={y + 27}
          textAnchor="middle"
          fontSize="14"
          fill={C.inkSoft}
          fontFamily="var(--font-pen)"
        >
          {subtitle}
        </text>
      )}
    </g>
  );
};

/**
 * Numbered Handwritten Section Header (e.g., ① Convergent Boundary with underline)
 */
interface PenSectionProps {
  x: number;
  y: number;
  num?: string;
  title: string;
  color?: string;
  underlineColor?: string;
}

export const PenSection: React.FC<PenSectionProps> = ({
  x,
  y,
  num,
  title,
  color = C.ink,
  underlineColor = C.blue,
}) => {
  const lineW = Math.min(540, title.length * 9.5 + (num ? 28 : 8));
  return (
    <g transform={`translate(${x}, ${y})`}>
      {num && (
        <>
          <circle cx={11} cy={-6} r={11.5} fill="#FFFFFF" stroke={underlineColor} strokeWidth="1.8" />
          <text
            x={11}
            y={-1}
            textAnchor="middle"
            fontSize="14.5"
            fontWeight="700"
            fill={underlineColor}
            fontFamily="var(--font-pen)"
          >
            {num}
          </text>
        </>
      )}
      <text
        x={num ? 30 : 0}
        y={-1}
        fontSize="19"
        fontWeight="700"
        fill={color}
        fontFamily="var(--font-pen)"
      >
        {title}
      </text>
      <line
        x1={num ? 29 : 0}
        y1={4}
        x2={(num ? 29 : 0) + lineW}
        y2={4}
        stroke={underlineColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </g>
  );
};

/**
 * Hand-sketched Labelled Callout Note / Colour Key Legend
 */
interface PenLegendProps {
  x: number;
  y: number;
  w: number;
  title?: string;
  items: Array<{ color: string; label: string; kind?: 'dot' | 'line' | 'swatch' }>;
}

export const PenLegend: React.FC<PenLegendProps> = ({
  x,
  y,
  w,
  title = 'Colour Key',
  items,
}) => {
  const h = 32 + items.length * 22;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="4"
        fill="#FFFFFF"
        stroke={C.ink}
        strokeWidth="1.7"
      />
      <text
        x={x + 12}
        y={y + 20}
        fontSize="15"
        fontWeight="700"
        fill={C.ink}
        fontFamily="var(--font-pen)"
        textDecoration="underline"
      >
        {title}
      </text>
      {items.map((item, idx) => {
        const iy = y + 40 + idx * 22;
        return (
          <g key={item.label}>
            {item.kind === 'line' ? (
              <line
                x1={x + 12}
                y1={iy - 4}
                x2={x + 32}
                y2={iy - 4}
                stroke={item.color}
                strokeWidth="3"
                strokeLinecap="round"
              />
            ) : item.kind === 'swatch' ? (
              <rect
                x={x + 14}
                y={iy - 11}
                width={15}
                height={12}
                rx="2"
                fill={item.color}
                stroke={C.ink}
                strokeWidth="1.2"
              />
            ) : (
              <circle cx={x + 21} cy={iy - 5} r={5.5} fill={item.color} />
            )}
            <text
              x={x + 38}
              y={iy}
              fontSize="14"
              fill={C.ink}
              fontFamily="var(--font-pen)"
            >
              {item.label}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/**
 * Clean Hand-drawn Pointer Arrow (Straight or Curved Quad)
 */
interface PenArrowProps {
  d?: string;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  color?: string;
  width?: number;
  dashed?: boolean;
  marker?: 'ink' | 'blue' | 'red' | 'green' | 'amber' | 'brown' | 'purple';
}

export const PenArrow: React.FC<PenArrowProps> = ({
  d,
  x1,
  y1,
  x2,
  y2,
  color = C.ink,
  width = 2,
  dashed = false,
  marker = 'ink',
}) => {
  const markerEnd = `url(#arrow-${marker})`;
  if (d) {
    return (
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? '5 4' : undefined}
        markerEnd={markerEnd}
      />
    );
  }
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={dashed ? '5 4' : undefined}
      markerEnd={markerEnd}
    />
  );
};

/**
 * Bottom Handwritten Bullet Takeaways Strip (matches Reference Diagrams)
 */
export const PenBullets: React.FC<{
  x: number;
  y: number;
  bullets: string[];
  color?: string;
}> = ({ x, y, bullets, color = C.ink }) => (
  <g>
    {bullets.map((b, i) => (
      <text
        key={i}
        x={x}
        y={y + i * 21}
        fontSize="15.5"
        fontWeight="600"
        fill={color}
        fontFamily="var(--font-pen)"
      >
        — {b}
      </text>
    ))}
  </g>
);


/* ============================================================================
 * BACKWARD-COMPATIBLE HELPERS (upgraded to crisp pen-chart styling)
 * ============================================================================ */

interface SectionLabelProps {
  x: number;
  y: number;
  code: string;
  title: string;
  accent?: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  x,
  y,
  code,
  title,
  accent = C.blue,
}) => <PenSection x={x} y={y} num={code} title={title} underlineColor={accent} />;

interface TagBoxProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  line1?: string;
  line2?: string;
  fill?: string;
  stroke?: string;
  titleColor?: string;
  align?: 'left' | 'center';
}

export const TagBox: React.FC<TagBoxProps> = ({
  x,
  y,
  w,
  h,
  title,
  line1,
  line2,
  fill = '#FFFFFF',
  stroke = C.ink,
  titleColor = C.ink,
  align = 'left',
}) => {
  const tx = align === 'center' ? x + w / 2 : x + 10;
  const anchor = align === 'center' ? 'middle' : 'start';
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={5}
        fill={fill}
        stroke={stroke}
        strokeWidth={1.6}
      />
      <text
        x={tx}
        y={y + 18}
        textAnchor={anchor}
        fontSize="13.5"
        fontWeight="700"
        fill={titleColor}
        fontFamily="var(--font-pen)"
      >
        {title}
      </text>
      {line1 && (
        <text
          x={tx}
          y={y + 35}
          textAnchor={anchor}
          fontSize="12"
          fill={P.inkSoft}
          fontFamily="var(--font-pen)"
        >
          {line1}
        </text>
      )}
      {line2 && (
        <text
          x={tx}
          y={y + 50}
          textAnchor={anchor}
          fontSize="11.5"
          fill={C.inkSoft}
          fontFamily="var(--font-pen)"
        >
          {line2}
        </text>
      )}
    </g>
  );
};

interface LeaderLineProps {
  points: string;
  targetX: number;
  targetY: number;
  color?: string;
  dashed?: boolean;
}

export const LeaderLine: React.FC<LeaderLineProps> = ({
  points,
  targetX,
  targetY,
  color = C.ink,
  dashed = false,
}) => (
  <g>
    <polyline
      points={points}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeDasharray={dashed ? '4 3' : undefined}
    />
    <circle cx={targetX} cy={targetY} r={3.5} fill={color} />
  </g>
);
