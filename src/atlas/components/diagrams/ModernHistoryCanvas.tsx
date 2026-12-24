import React from 'react';
import { PEN_PALETTE as C } from '../../data/diagrams';
import type { ModernDiagramSpec } from '../../data/modernHistory/diagramSchema';
import { wrapLines } from './HistoryDiagramCanvas';
import { renderModernArchitecture } from './ModernHistoryArchitectures';
import {
  INDIA_VIEWBOX_H,
  INDIA_VIEWBOX_W,
  IndiaSvgMap,
  WorldHistoryMapLayer,
  buildWorldHistoryProjection,
  projectIndia,
} from './OutsourcedMaps';
import { PenArrow, PenDefs, PenPaper } from './SvgPrimitives';

const PALETTES = [
  { stroke: C.blue, fill: '#EFF6FF', badge: C.blueDark },
  { stroke: C.red, fill: '#FEF2F2', badge: C.redDark },
  { stroke: C.teal, fill: '#F0FDFA', badge: '#0F766E' },
  { stroke: C.amber, fill: '#FFFBEB', badge: '#B45309' },
  { stroke: C.purple, fill: '#F5F3FF', badge: '#6D28D9' },
  { stroke: C.green, fill: '#F0FDF4', badge: '#15803D' },
];

const ModernHeader: React.FC<{ title: string; subtitle?: string; code?: string }> = ({
  title,
  subtitle,
  code,
}) => {
  const titleLines = wrapLines(title, 64).slice(0, 2);
  const subLines = subtitle ? wrapLines(subtitle, 108).slice(0, 2) : [];
  const baseLineY = titleLines.length > 1 ? 33 : 39;
  const underY = baseLineY + (titleLines.length - 1) * 24 + 8;

  return (
    <g>
      {code && (
        <g>
          <rect x={40} y={16} width={104} height={24} rx="5" fill="#EFF6FF" stroke={C.blue} strokeWidth="1.4" />
          <text
            x={92}
            y={32}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill={C.blueDark}
            fontFamily="var(--font-mono)"
          >
            {code}
          </text>
        </g>
      )}
      {titleLines.map((ln, i) => (
        <text
          key={i}
          x={640}
          y={baseLineY + i * 24}
          textAnchor="middle"
          fontSize={titleLines.length > 1 ? '20.5' : '23'}
          fontWeight="700"
          fill={C.ink}
          fontFamily="var(--font-pen)"
        >
          {ln}
        </text>
      ))}
      <line x1={210} y1={underY} x2={1070} y2={underY} stroke={C.blue} strokeWidth="2" strokeLinecap="round" />
      <line x1={230} y1={underY + 4} x2={1050} y2={underY + 4} stroke={C.red} strokeWidth="1.2" strokeLinecap="round" />
      {subLines.map((sln, si) => (
        <text
          key={si}
          x={640}
          y={underY + 20 + si * 15}
          textAnchor="middle"
          fontSize="12.5"
          fontWeight="600"
          fill={C.inkSoft}
          fontFamily="var(--font-pen)"
        >
          {sln}
        </text>
      ))}
    </g>
  );
};

const BottomTrapStrip: React.FC<{ label: string; text: string }> = ({ label, text }) => {
  const lines = wrapLines(`${label}: ${text}`, 128).slice(0, 2);
  return (
    <g>
      <rect
        x={40}
        y={644}
        width={1200}
        height={54}
        rx="8"
        fill={C.paperWarm}
        stroke="#C7BFA9"
        strokeWidth="1.5"
      />
      <rect x={40} y={644} width={8} height={54} rx="3" fill={C.amber} />
      {lines.map((ln, idx) => (
        <text
          key={idx}
          x={60}
          y={lines.length > 1 ? 667 + idx * 19 : 676}
          fontSize="13.5"
          fontWeight="700"
          fill={idx === 0 ? C.ink : C.inkSoft}
          fontFamily="var(--font-pen)"
        >
          {ln}
        </text>
      ))}
    </g>
  );
};

export const ModernHistoryRenderer: React.FC<{ spec: ModernDiagramSpec }> = ({ spec }) => {
  const titleTwo = spec.title.length > 64;
  const subTwo = (spec.subtitle?.length || 0) > 108;
  const topY = 92 + (titleTwo ? 15 : 0) + (spec.subtitle ? (subTwo ? 20 : 8) : 0);

  /* ==================== 1. INDIA CARTOGRAPHIC MAP + CHRONOLOGY CARDS ==================== */
  if (spec.kind === 'india-map') {
    const leftX = 40;
    const leftW = 556;
    const availH = 632 - topY;
    const gap = 8;
    const cardH =
      (availH - gap * Math.max(0, spec.steps.length - 1)) / Math.max(1, spec.steps.length);

    const mapBox = { x: 616, y: topY, w: 624, h: availH };
    const topPad = spec.mapSubtitle ? 46 : 32;
    const botPad = spec.legend && spec.legend.length > 0 ? 34 : 12;
    const mapInnerH = mapBox.h - topPad - botPad;
    const scale = mapInnerH / INDIA_VIEWBOX_H;
    const mapW = INDIA_VIEWBOX_W * scale;
    const mx = mapBox.x + (mapBox.w - mapW) / 2 + 6;
    const my = mapBox.y + topPad;

    const toCanvas = (lat: number, lon: number) => {
      const p = projectIndia(lat, lon);
      return { cx: mx + p.x * scale, cy: my + p.y * scale };
    };

    return (
      <svg viewBox="0 0 1280 720" className="w-full h-auto max-h-[640px] select-none">
        <PenDefs />
        <PenPaper width={1280} height={720} />
        <ModernHeader title={spec.title} subtitle={spec.subtitle} code={spec.code} />

        {/* Vertical Spine */}
        {spec.steps.length > 1 && (
          <line
            x1={60}
            y1={topY + cardH / 2}
            x2={60}
            y2={topY + availH - cardH / 2}
            stroke={C.red}
            strokeWidth="2.4"
          />
        )}

        {spec.steps.map((st, idx) => {
          const pal = PALETTES[idx % PALETTES.length];
          const sy = topY + idx * (cardH + gap);
          const compact = cardH < 78;
          const dLines = wrapLines(st.detail, compact ? 54 : 50).slice(0, compact ? 2 : 3);

          return (
            <g key={st.heading + idx}>
              <rect
                x={leftX + 42}
                y={sy}
                width={leftW - 42}
                height={cardH}
                rx="8"
                fill="#FFFFFF"
                stroke={pal.stroke}
                strokeWidth="1.9"
              />
              <rect x={leftX + 42} y={sy} width={7} height={cardH} rx="3" fill={pal.badge} />
              <circle cx={60} cy={sy + cardH / 2} r={14} fill={pal.badge} stroke="#FFFFFF" strokeWidth="2.2" />
              <text
                x={60}
                y={sy + cardH / 2 + 4.5}
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#FFFFFF"
                fontFamily="var(--font-pen)"
              >
                {idx + 1}
              </text>

              {/* Tag Pill + Heading */}
              <rect x={leftX + 58} y={sy + 7} width={Math.min(112, Math.max(54, st.tag.length * 7.8 + 14))} height={18} rx="4" fill={pal.fill} stroke={pal.stroke} strokeWidth="1" />
              <text
                x={leftX + 64}
                y={sy + 19.5}
                fontSize="11"
                fontWeight="700"
                fill={pal.badge}
                fontFamily="var(--font-mono)"
              >
                {st.tag}
              </text>
              <text
                x={leftX + 64 + Math.min(112, Math.max(54, st.tag.length * 7.8 + 14))}
                y={sy + 21}
                fontSize={compact ? '14' : '15.5'}
                fontWeight="700"
                fill={C.ink}
                fontFamily="var(--font-pen)"
              >
                {st.heading.slice(0, 38)}
              </text>

              {dLines.map((ln, lIdx) => (
                <text
                  key={lIdx}
                  x={leftX + 58}
                  y={sy + (compact ? 40 : 44) + lIdx * (compact ? 14.5 : 16.5)}
                  fontSize={compact ? '12' : '13'}
                  fontWeight="600"
                  fill={C.inkSoft}
                  fontFamily="var(--font-pen)"
                >
                  {ln}
                </text>
              ))}
            </g>
          );
        })}

        {/* Right India Cartographic Frame */}
        <g>
          <rect
            x={mapBox.x}
            y={mapBox.y}
            width={mapBox.w}
            height={mapBox.h}
            rx="10"
            fill="#FFFFFF"
            stroke={C.ink}
            strokeWidth="1.9"
          />
          <text
            x={mapBox.x + mapBox.w / 2}
            y={mapBox.y + 22}
            textAnchor="middle"
            fontSize="15.5"
            fontWeight="700"
            fill={C.ink}
            fontFamily="var(--font-pen)"
          >
            {spec.mapTitle}
          </text>
          {spec.mapSubtitle && (
            <text
              x={mapBox.x + mapBox.w / 2}
              y={mapBox.y + 39}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill={C.inkSoft}
              fontFamily="var(--font-pen)"
            >
              {spec.mapSubtitle}
            </text>
          )}

          {/* Compass Indicator */}
          <g transform={`translate(${mapBox.x + mapBox.w - 30}, ${mapBox.y + 62})`}>
            <circle cx={0} cy={0} r={14} fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.1" />
            <path d="M 0 -9 L 4 2 L 0 -1 L -4 2 Z" fill={C.red} />
            <text x={0} y={11} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-mono)">
              N
            </text>
          </g>

          {/* Real @svg-maps/india Vector Layer */}
          <g transform={`translate(${mx.toFixed(1)}, ${my.toFixed(1)}) scale(${scale.toFixed(4)})`}>
            <IndiaSvgMap
              fill="#F5EFE4"
              stroke="#475569"
              strokeWidth={1.35}
              stateStroke="#CBD5E1"
              stateStrokeWidth={0.75}
              highlightStates={spec.highlightStates}
            />
          </g>

          {/* Directional Routes */}
          {(spec.routes || []).map((rt, idx) => {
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
                strokeWidth="2.3"
                strokeDasharray={rt.dashed ? '5 4' : undefined}
                markerEnd="url(#arrow-red)"
              />
            );
          })}

          {/* Crisp Halo Pins & Labels */}
          {spec.pins.map((pin) => {
            const { cx, cy } = toCanvas(pin.lat, pin.lon);
            const lx = cx + (pin.dx ?? 8);
            const ly = cy + (pin.dy ?? -4);
            const pColor = pin.color || C.blueDark;
            return (
              <g key={pin.name}>
                <circle cx={cx} cy={cy} r={5.4} fill={pColor} stroke="#FFFFFF" strokeWidth="1.8" />
                <text
                  x={lx}
                  y={ly}
                  textAnchor={pin.align || 'start'}
                  fontSize="12"
                  fontWeight="700"
                  fill={C.ink}
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  paintOrder="stroke"
                  fontFamily="var(--font-pen)"
                >
                  {pin.name}
                </text>
                {pin.sub && (
                  <text
                    x={lx}
                    y={ly + 12}
                    textAnchor={pin.align || 'start'}
                    fontSize="10"
                    fontWeight="700"
                    fill={pColor}
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    paintOrder="stroke"
                    fontFamily="var(--font-pen)"
                  >
                    {pin.sub}
                  </text>
                )}
              </g>
            );
          })}

          {/* Legend Bar inside Map Frame */}
          {spec.legend && spec.legend.length > 0 && (
            <g>
              <rect
                x={mapBox.x + 12}
                y={mapBox.y + mapBox.h - 28}
                width={mapBox.w - 24}
                height={22}
                rx="5"
                fill="#F8FAFC"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              {spec.legend.map((lg, li) => {
                const segW = (mapBox.w - 36) / spec.legend!.length;
                const lx = mapBox.x + 20 + li * segW;
                return (
                  <g key={lg.label}>
                    <rect x={lx} y={mapBox.y + mapBox.h - 21} width={11} height={9} rx="2" fill={lg.color} />
                    <text
                      x={lx + 15}
                      y={mapBox.y + mapBox.h - 13}
                      fontSize="10.5"
                      fontWeight="700"
                      fill={C.ink}
                      fontFamily="var(--font-pen)"
                    >
                      {lg.label}
                    </text>
                  </g>
                );
              })}
            </g>
          )}
        </g>

        <BottomTrapStrip label="UPSC Map & Trap Key" text={spec.bottomTrap} />
      </svg>
    );
  }

  /* ==================== 2. WORLD / REGIONAL D3-GEO MAP ==================== */
  if (spec.kind === 'world-map') {
    const leftX = 40;
    const leftW = 470;
    const availH = 632 - topY;
    const gap = 8;
    const cardH =
      (availH - gap * Math.max(0, spec.steps.length - 1)) / Math.max(1, spec.steps.length);

    const mapBox = { x: 526, y: topY, w: 714, h: availH };
    const innerX = mapBox.x + 12;
    const innerY = mapBox.y + 44;
    const innerW = mapBox.w - 24;
    const innerH = mapBox.h - (spec.legend?.length ? 78 : 54);
    const proj = buildWorldHistoryProjection(spec.preset, innerW, innerH);

    const toWorld = (lat: number, lon: number) => {
      const pt = proj([lon, lat]);
      return pt ? { cx: innerX + pt[0], cy: innerY + pt[1] } : null;
    };

    return (
      <svg viewBox="0 0 1280 720" className="w-full h-auto max-h-[640px] select-none">
        <PenDefs />
        <PenPaper width={1280} height={720} />
        <ModernHeader title={spec.title} subtitle={spec.subtitle} code={spec.code} />

        {spec.steps.map((st, idx) => {
          const pal = PALETTES[idx % PALETTES.length];
          const sy = topY + idx * (cardH + gap);
          const compact = cardH < 78;
          const dLines = wrapLines(st.detail, 43).slice(0, 3);
          return (
            <g key={st.heading + idx}>
              <rect x={leftX} y={sy} width={leftW} height={cardH} rx="8" fill="#FFFFFF" stroke={pal.stroke} strokeWidth="1.9" />
              <rect x={leftX} y={sy} width={7} height={cardH} rx="3" fill={pal.badge} />
              <rect x={leftX + 16} y={sy + 7} width={Math.min(108, Math.max(52, st.tag.length * 7.5 + 14))} height={18} rx="4" fill={pal.fill} stroke={pal.stroke} strokeWidth="1" />
              <text x={leftX + 22} y={sy + 19.5} fontSize="11" fontWeight="700" fill={pal.badge} fontFamily="var(--font-mono)">
                {st.tag}
              </text>
              <text x={leftX + 22 + Math.min(108, Math.max(52, st.tag.length * 7.5 + 14))} y={sy + 21} fontSize={compact ? '13.5' : '15'} fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
                {st.heading}
              </text>
              {dLines.map((ln, lIdx) => (
                <text key={lIdx} x={leftX + 16} y={sy + (compact ? 39 : 43) + lIdx * 15} fontSize="12" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
                  {ln}
                </text>
              ))}
            </g>
          );
        })}

        <g>
          <rect x={mapBox.x} y={mapBox.y} width={mapBox.w} height={mapBox.h} rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="1.9" />
          <text x={mapBox.x + mapBox.w / 2} y={mapBox.y + 22} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            {spec.mapTitle}
          </text>
          {spec.mapSubtitle && (
            <text x={mapBox.x + mapBox.w / 2} y={mapBox.y + 37} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
              {spec.mapSubtitle}
            </text>
          )}

          <g transform={`translate(${innerX}, ${innerY})`}>
            <WorldHistoryMapLayer preset={spec.preset} boxW={innerW} boxH={innerH} clipId={`clip-${spec.id}`} />
          </g>

          {(spec.routes || []).map((rt, idx) => {
            const a = toWorld(rt.from[0], rt.from[1]);
            const b = toWorld(rt.to[0], rt.to[1]);
            if (!a || !b) return null;
            const mxp = (a.cx + b.cx) / 2;
            const myp = (a.cy + b.cy) / 2 - 22;
            return (
              <path
                key={idx}
                d={`M ${a.cx.toFixed(1)} ${a.cy.toFixed(1)} Q ${mxp.toFixed(1)} ${myp.toFixed(1)} ${b.cx.toFixed(1)} ${b.cy.toFixed(1)}`}
                fill="none"
                stroke={rt.color || C.red}
                strokeWidth="2.5"
                strokeDasharray={rt.dashed ? '6 4' : undefined}
                markerEnd="url(#arrow-red)"
              />
            );
          })}

          {spec.pins.map((pin) => {
            const pt = toWorld(pin.lat, pin.lon);
            if (!pt) return null;
            const lx = pt.cx + (pin.dx ?? 8);
            const ly = pt.cy + (pin.dy ?? -5);
            const pColor = pin.color || C.blueDark;
            return (
              <g key={pin.name}>
                <circle cx={pt.cx} cy={pt.cy} r={5.4} fill={pColor} stroke="#FFFFFF" strokeWidth="1.8" />
                <text
                  x={lx}
                  y={ly}
                  textAnchor={pin.align || 'start'}
                  fontSize="12"
                  fontWeight="700"
                  fill={C.ink}
                  stroke="#FFFFFF"
                  strokeWidth="3.6"
                  paintOrder="stroke"
                  fontFamily="var(--font-pen)"
                >
                  {pin.name}
                </text>
                {pin.sub && (
                  <text
                    x={lx}
                    y={ly + 12}
                    textAnchor={pin.align || 'start'}
                    fontSize="10"
                    fontWeight="700"
                    fill={pColor}
                    stroke="#FFFFFF"
                    strokeWidth="3.2"
                    paintOrder="stroke"
                    fontFamily="var(--font-pen)"
                  >
                    {pin.sub}
                  </text>
                )}
              </g>
            );
          })}

          {spec.legend && spec.legend.length > 0 && (
            <g>
              <rect x={mapBox.x + 12} y={mapBox.y + mapBox.h - 28} width={mapBox.w - 24} height={22} rx="5" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
              {spec.legend.map((lg, li) => {
                const segW = (mapBox.w - 36) / spec.legend!.length;
                const lx = mapBox.x + 20 + li * segW;
                return (
                  <g key={lg.label}>
                    <rect x={lx} y={mapBox.y + mapBox.h - 21} width={11} height={9} rx="2" fill={lg.color} />
                    <text x={lx + 15} y={mapBox.y + mapBox.h - 13} fontSize="11" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
                      {lg.label}
                    </text>
                  </g>
                );
              })}
            </g>
          )}
        </g>

        <BottomTrapStrip label="Global Route Key" text={spec.bottomTrap} />
      </svg>
    );
  }

  /* ==================== 3. BESPOKE ARCHITECTURAL SCHEMATICS ==================== */
  if (spec.kind === 'architecture') {
    const availH = 632 - topY;
    return (
      <svg viewBox="0 0 1280 720" className="w-full h-auto max-h-[640px] select-none">
        <PenDefs />
        <PenPaper width={1280} height={720} />
        <ModernHeader title={spec.title} subtitle={spec.subtitle} code={spec.code} />
        {renderModernArchitecture(spec.archKey, { x: 40, y: topY, w: 1200, h: availH })}
        <BottomTrapStrip label="Constitutional & Economic Key" text={spec.bottomTrap} />
      </svg>
    );
  }

  /* ==================== 4. RICH CHRONOLOGICAL SERPENTINE TIMELINE ==================== */
  if (spec.kind === 'rich-timeline') {
    const events = spec.events;
    const topCount = events.length <= 4 ? events.length : Math.ceil(events.length / 2);
    const botCount = events.length - topCount;
    const rows = botCount > 0 ? [events.slice(0, topCount), events.slice(topCount)] : [events];
    const isTwoRow = rows.length === 2;

    const startX = 40;
    const availW = 1200;
    const gapX = 32;
    const availH = 634 - topY;
    const rowGap = 40;
    const cardH = isTwoRow ? Math.floor((availH - rowGap) / 2) : availH;
    const row1Y = topY;
    const row2Y = row1Y + cardH + rowGap;

    const cardW = (cnt: number) => (availW - gapX * Math.max(0, cnt - 1)) / Math.max(1, cnt);
    const w1 = cardW(rows[0].length);
    const w2 = isTwoRow ? cardW(rows[1].length) : 0;

    const lastR1Cx = startX + (rows[0].length - 1) * (w1 + gapX) + w1 / 2;
    const firstR2Cx = startX + w2 / 2;
    const midElbowY = row1Y + cardH + rowGap / 2;

    return (
      <svg viewBox="0 0 1280 720" className="w-full h-auto max-h-[640px] select-none">
        <PenDefs />
        <PenPaper width={1280} height={720} />
        <ModernHeader title={spec.title} subtitle={spec.subtitle} code={spec.code} />

        {rows.map((rEvents, rIdx) => {
          const curY = rIdx === 0 ? row1Y : row2Y;
          const cw = rIdx === 0 ? w1 : w2;
          const headMax = rEvents.length >= 4 ? 22 : 28;
          const factMax = rEvents.length >= 4 ? 33 : 44;

          return (
            <g key={rIdx}>
              {rEvents.map((ev, cIdx) => {
                const gIdx = rIdx === 0 ? cIdx : topCount + cIdx;
                const pal = PALETTES[gIdx % PALETTES.length];
                const cx = startX + cIdx * (cw + gapX);
                const hLines = wrapLines(ev.heading, headMax).slice(0, 2);
                const hdrBottom = curY + (hLines.length > 1 ? 82 : 66);

                return (
                  <g key={ev.dateTag + gIdx}>
                    <rect x={cx} y={curY} width={cw} height={cardH} rx="10" fill="#FFFFFF" stroke={pal.stroke} strokeWidth="2.1" />
                    {/* Shaded Top Medallion Strip */}
                    <path
                      d={`M ${cx} ${curY + 10} a 10 10 0 0 1 10 -10 h ${cw - 20} a 10 10 0 0 1 10 10 v ${hdrBottom - curY - 10} h -${cw} z`}
                      fill={pal.fill}
                    />
                    <line x1={cx} y1={hdrBottom} x2={cx + cw} y2={hdrBottom} stroke={pal.stroke} strokeWidth="1.4" />

                    {/* Date Badge */}
                    <rect x={cx + 12} y={curY + 8} width={Math.min(cw - 48, Math.max(70, ev.dateTag.length * 8.2 + 16))} height={22} rx="5" fill={pal.badge} />
                    <text x={cx + 20} y={curY + 23} fontSize="12" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-mono)">
                      {ev.dateTag}
                    </text>

                    {/* Step Number Circle Top Right */}
                    <circle cx={cx + cw - 20} cy={curY + 19} r={11} fill="#FFFFFF" stroke={pal.stroke} strokeWidth="1.6" />
                    <text x={cx + cw - 20} y={curY + 23} textAnchor="middle" fontSize="12" fontWeight="700" fill={pal.badge} fontFamily="var(--font-pen)">
                      {gIdx + 1}
                    </text>

                    {hLines.map((hl, hi) => (
                      <text key={hi} x={cx + 12} y={curY + 48 + hi * 19} fontSize={rEvents.length >= 4 ? '14.5' : '16'} fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
                        {hl}
                      </text>
                    ))}

                    {/* Actor / Location Subtitle */}
                    <text x={cx + 12} y={hdrBottom + 18} fontSize="12" fontWeight="700" fill={pal.badge} fontFamily="var(--font-pen)">
                      {ev.actor.slice(0, factMax)}
                    </text>

                    {/* Rich Fact Bullets */}
                    {ev.facts.slice(0, 3).map((fc, fi) => {
                      const fLines = wrapLines(fc, factMax).slice(0, 2);
                      const fy = hdrBottom + 38 + fi * (cardH < 210 ? 34 : 42);
                      return (
                        <g key={fi}>
                          <rect x={cx + 12} y={fy - 8} width={7} height={7} rx="1.5" fill={pal.badge} />
                          {fLines.map((fl, fli) => (
                            <text key={fli} x={cx + 24} y={fy + fli * 15} fontSize={rEvents.length >= 4 ? '12' : '13'} fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
                              {fl}
                            </text>
                          ))}
                        </g>
                      );
                    })}

                    {cIdx < rEvents.length - 1 && (
                      <PenArrow
                        x1={cx + cw + 4}
                        y1={curY + cardH / 2}
                        x2={cx + cw + gapX - 4}
                        y2={curY + cardH / 2}
                        color={C.ink}
                        width={2.4}
                        marker="ink"
                      />
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {isTwoRow && (
          <PenArrow
            d={`M ${lastR1Cx.toFixed(1)} ${(row1Y + cardH + 3).toFixed(1)} L ${lastR1Cx.toFixed(1)} ${midElbowY.toFixed(1)} L ${firstR2Cx.toFixed(1)} ${midElbowY.toFixed(1)} L ${firstR2Cx.toFixed(1)} ${(row2Y - 4).toFixed(1)}`}
            color={C.red}
            width={2.5}
            dashed
            marker="red"
          />
        )}

        <BottomTrapStrip label="Chronological Link & Trap" text={spec.bottomTrap} />
      </svg>
    );
  }

  /* ==================== 5. STRUCTURED ANALYTICAL COMPARISON MATRIX ==================== */
  const cols = spec.columns;
  const rows = spec.rows;
  const startX = 40;
  const totalW = 1200;
  const dimW = cols.length >= 4 ? 195 : 230;
  const dataColW = (totalW - dimW) / Math.max(1, cols.length);
  const hdrH = 56;
  const availBodyH = 632 - topY - hdrH;
  const rowH = availBodyH / Math.max(1, rows.length);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-auto max-h-[640px] select-none">
      <PenDefs />
      <PenPaper width={1280} height={720} />
      <ModernHeader title={spec.title} subtitle={spec.subtitle} code={spec.code} />

      {/* Outer Table Container */}
      <rect x={startX} y={topY} width={totalW} height={hdrH + availBodyH} rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="2" />

      {/* Dimension Header Corner */}
      <path d={`M ${startX} ${topY + 10} a 10 10 0 0 1 10 -10 h ${dimW - 10} v ${hdrH} h -${dimW} z`} fill="#1E293B" />
      <text x={startX + dimW / 2} y={topY + 34} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
        Comparison Axis
      </text>

      {/* Column Headers */}
      {cols.map((col, cIdx) => {
        const pal = PALETTES[cIdx % PALETTES.length];
        const cx = startX + dimW + cIdx * dataColW;
        const isLast = cIdx === cols.length - 1;
        return (
          <g key={col.heading + cIdx}>
            {isLast ? (
              <path d={`M ${cx} ${topY} h ${dataColW - 10} a 10 10 0 0 1 10 10 v ${hdrH - 10} h -${dataColW} z`} fill={pal.fill} />
            ) : (
              <rect x={cx} y={topY} width={dataColW} height={hdrH} fill={pal.fill} />
            )}
            <line x1={cx} y1={topY} x2={cx} y2={topY + hdrH + availBodyH} stroke="#CBD5E1" strokeWidth="1.4" />
            <text x={cx + dataColW / 2} y={topY + 25} textAnchor="middle" fontSize={cols.length >= 4 ? '14.5' : '16.5'} fontWeight="700" fill={pal.badge} fontFamily="var(--font-pen)">
              {col.heading}
            </text>
            <text x={cx + dataColW / 2} y={topY + 45} textAnchor="middle" fontSize="12" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
              {col.subTag}
            </text>
          </g>
        );
      })}
      <line x1={startX} y1={topY + hdrH} x2={startX + totalW} y2={topY + hdrH} stroke={C.ink} strokeWidth="1.8" />

      {/* Matrix Rows */}
      {rows.map((r, rIdx) => {
        const ry = topY + hdrH + rIdx * rowH;
        const maxCellChars = cols.length >= 4 ? 26 : cols.length === 3 ? 34 : 52;
        const maxLines = rowH < 72 ? 2 : 3;
        return (
          <g key={r.dimension + rIdx}>
            {/* Tinted Row Stripe */}
            {rIdx % 2 === 1 && (
              <rect x={startX + dimW} y={ry} width={totalW - dimW} height={rowH} fill="#F8FAFC" />
            )}
            {/* Tinted Left Axis Cell */}
            <rect x={startX} y={ry} width={dimW} height={rowH} fill="#F1EFE7" />
            <line x1={startX + dimW} y1={ry} x2={startX + dimW} y2={ry + rowH} stroke="#CBD5E1" strokeWidth="1.5" />
            {rIdx > 0 && (
              <line x1={startX} y1={ry} x2={startX + totalW} y2={ry} stroke="#CBD5E1" strokeWidth="1.3" />
            )}

            {/* Axis Label */}
            {wrapLines(r.dimension, 19).slice(0, 2).map((dl, dli, arr) => (
              <text
                key={dli}
                x={startX + 14}
                y={ry + (arr.length > 1 ? rowH / 2 - 4 + dli * 18 : rowH / 2 + 5)}
                fontSize="13.5"
                fontWeight="700"
                fill={C.ink}
                fontFamily="var(--font-pen)"
              >
                {dl}
              </text>
            ))}

            {/* Data Cells */}
            {cols.map((_, cIdx) => {
              const cellText = r.cells[cIdx] || '—';
              const cx = startX + dimW + cIdx * dataColW;
              const lines = wrapLines(cellText, maxCellChars).slice(0, maxLines);
              const lineH = rowH < 70 ? 15.5 : 18;
              const startTextY = ry + (rowH - lines.length * lineH) / 2 + 13;

              return (
                <g key={cIdx}>
                  <line x1={cx} y1={ry} x2={cx} y2={ry + rowH} stroke="#CBD5E1" strokeWidth="1.2" />
                  {lines.map((cl, cli) => (
                    <text
                      key={cli}
                      x={cx + 12}
                      y={startTextY + cli * lineH}
                      fontSize={cols.length >= 4 ? '12.5' : '13.5'}
                      fontWeight="600"
                      fill={C.ink}
                      fontFamily="var(--font-pen)"
                    >
                      {cl}
                    </text>
                  ))}
                </g>
              );
            })}
          </g>
        );
      })}

      <BottomTrapStrip label="Exam Distinction Key" text={spec.bottomTrap} />
    </svg>
  );
};
