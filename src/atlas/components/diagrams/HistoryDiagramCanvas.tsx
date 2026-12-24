import React from 'react';
import { PEN_PALETTE as C } from '../../data/diagrams';
import {
  AncientColsSpec,
  AncientFlowSpec,
} from '../../data/ancientHistory/diagramData';
import { PenArrow, PenDefs, PenPaper } from './SvgPrimitives';
import {
  getRightInsetForDiagram,
  hasWideBottomInset,
  renderWideBottomInset,
} from './HistorySchematicInsets';

export type GenericHistoryDiagramSpec =
  | (Omit<AncientColsSpec, 'id'> & { id: string })
  | (Omit<AncientFlowSpec, 'id'> & { id: string });

const ACCENTS = [
  { stroke: C.blue, fill: '#EFF6FF', badge: C.blue },
  { stroke: C.red, fill: '#FEF2F2', badge: C.red },
  { stroke: C.teal, fill: '#F0FDFA', badge: C.teal },
  { stroke: C.amber, fill: '#FFFBEB', badge: C.amber },
  { stroke: C.purple, fill: '#F5F3FF', badge: C.purple },
  { stroke: C.green, fill: '#F0FDF4', badge: C.green },
];

export function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if (cur.length + 1 + w.length <= maxChars) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/**
 * Clean wrapped landscape Title + Subtitle banner that never clips or overflows 1280px width
 */
const WrappedDiagramHeader: React.FC<{ title: string; subtitle?: string }> = ({
  title,
  subtitle,
}) => {
  const titleLines = wrapLines(title, 66).slice(0, 2);
  const subLines = subtitle ? wrapLines(subtitle, 105).slice(0, 2) : [];
  const baseLineY = titleLines.length > 1 ? 34 : 40;
  const underY = baseLineY + (titleLines.length - 1) * 24 + 8;

  return (
    <g>
      {titleLines.map((ln, i) => (
        <text
          key={i}
          x={640}
          y={baseLineY + i * 24}
          textAnchor="middle"
          fontSize={titleLines.length > 1 ? '21' : '23.5'}
          fontWeight="700"
          fill={C.ink}
          fontFamily="var(--font-pen)"
        >
          {ln}
        </text>
      ))}
      <line
        x1={230}
        y1={underY}
        x2={1050}
        y2={underY}
        stroke={C.blue}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1={245}
        y1={underY + 4.5}
        x2={1035}
        y2={underY + 4.5}
        stroke={C.red}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {subLines.map((sln, si) => (
        <text
          key={si}
          x={640}
          y={underY + 21 + si * 16}
          textAnchor="middle"
          fontSize="13"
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

/**
 * Shared Collision-Free Landscape Renderer for Ancient & Medieval History Diagrams
 */
export const HistoryDiagramRenderer: React.FC<{
  spec: GenericHistoryDiagramSpec;
}> = ({ spec }) => {
  const hasSubtitle = Boolean(spec.subtitle && spec.subtitle.trim().length > 0);
  const titleTwoLines = spec.title.length > 66;
  const subTwoLines = (spec.subtitle?.length || 0) > 105;
  const topY =
    96 + (titleTwoLines ? 14 : 0) + (hasSubtitle ? (subTwoLines ? 22 : 8) : 0);

  const rightInset = getRightInsetForDiagram(spec.id);
  const wideBottom = hasWideBottomInset(spec.id);

  // 1. SIDE-BY-SIDE MODE (with real India Map or Architectural/Mechanical Schematic on right)
  if (rightInset) {
    const items =
      spec.kind === 'cols'
        ? spec.groups.map((g) => ({
            heading: g.heading,
            detail: g.items.join(' · '),
          }))
        : spec.steps;

    const leftX = 40;
    const leftW = 550;
    const availH = 696 - topY;
    const gap = 10;
    const cardH = (availH - gap * Math.max(0, items.length - 1)) / Math.max(1, items.length);

    return (
      <svg viewBox="0 0 1280 720" className="w-full h-auto max-h-[640px] select-none">
        <PenDefs />
        <PenPaper width={1280} height={720} />
        <WrappedDiagramHeader title={spec.title} subtitle={spec.subtitle} />

        {/* Vertical Spine connecting step circles */}
        {items.length > 1 && (
          <line
            x1={62}
            y1={topY + cardH / 2}
            x2={62}
            y2={topY + availH - cardH / 2}
            stroke={C.red}
            strokeWidth="2.8"
          />
        )}

        {items.map((st, idx) => {
          const pal = ACCENTS[idx % ACCENTS.length];
          const sy = topY + idx * (cardH + gap);
          const dLines = wrapLines(st.detail, 52);
          const compact = cardH < 92 || dLines.length >= 3;
          const headSize = compact ? 15.5 : 17.5;
          const bodySize = compact ? 13 : 14.5;
          const bodyLH = compact ? 15.5 : 18;

          return (
            <g key={st.heading + idx}>
              <rect
                x={leftX + 46}
                y={sy}
                width={leftW - 46}
                height={cardH}
                rx="9"
                fill="#FFFFFF"
                stroke={pal.stroke}
                strokeWidth="2"
              />
              <rect
                x={leftX + 46}
                y={sy}
                width={8}
                height={cardH}
                rx="3"
                fill={pal.badge}
              />
              <circle
                cx={62}
                cy={sy + cardH / 2}
                r={15}
                fill={pal.badge}
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <text
                x={62}
                y={sy + cardH / 2 + 5}
                textAnchor="middle"
                fontSize="14.5"
                fontWeight="700"
                fill="#FFFFFF"
                fontFamily="var(--font-pen)"
              >
                {idx + 1}
              </text>

              <text
                x={leftX + 68}
                y={sy + (compact ? 22 : 26)}
                fontSize={headSize}
                fontWeight="700"
                fill={pal.stroke}
                fontFamily="var(--font-pen)"
              >
                {st.heading}
              </text>
              {dLines.map((ln, lIdx) => (
                <text
                  key={lIdx}
                  x={leftX + 68}
                  y={sy + (compact ? 42 : 48) + lIdx * bodyLH}
                  fontSize={bodySize}
                  fontWeight="600"
                  fill={C.ink}
                  fontFamily="var(--font-pen)"
                >
                  {ln}
                </text>
              ))}
            </g>
          );
        })}

        {rightInset({ x: 616, y: topY, w: 624, h: availH })}
      </svg>
    );
  }

  // 2. COLUMNAR TAXONOMY MODE (kind === 'cols')
  if (spec.kind === 'cols') {
    const groups = spec.groups;
    const colCount = groups.length;
    const botReserve = wideBottom ? 286 : 64;
    const cardH = 700 - topY - botReserve;
    const totalW = 1200;
    const gap = 24;
    const startX = 40;
    const colW =
      (totalW - gap * Math.max(0, colCount - 1)) / Math.max(1, colCount);

    return (
      <svg viewBox="0 0 1280 720" className="w-full h-auto max-h-[640px] select-none">
        <PenDefs />
        <PenPaper width={1280} height={720} />
        <WrappedDiagramHeader title={spec.title} subtitle={spec.subtitle} />

        {groups.map((grp, idx) => {
          const pal = ACCENTS[idx % ACCENTS.length];
          const cx = startX + idx * (colW + gap);
          const headingLines = wrapLines(grp.heading, colCount >= 3 ? 22 : 34);
          const headerH = headingLines.length > 1 ? 62 : 48;
          const bodyTop = topY + headerH + 22;
          const availH = cardH - headerH - 30;
          const itemCount = Math.max(1, grp.items.length);
          const slotH = availH / itemCount;
          const dense = itemCount >= 5 || cardH < 340;
          const maxChars = colCount >= 3 ? (dense ? 36 : 33) : 52;
          const bulletFontSize = colCount >= 3 ? (dense ? 13.5 : 15) : 16.5;
          const lineStep = dense ? 16 : 19;

          return (
            <g key={grp.heading + idx}>
              <rect
                x={cx}
                y={topY}
                width={colW}
                height={cardH}
                rx="10"
                fill="#FFFFFF"
                stroke={pal.stroke}
                strokeWidth="2.2"
              />
              <path
                d={`M ${cx} ${topY + 10} a 10 10 0 0 1 10 -10 h ${colW - 20} a 10 10 0 0 1 10 10 v ${headerH - 10} h -${colW} z`}
                fill={pal.fill}
              />
              <line
                x1={cx}
                y1={topY + headerH}
                x2={cx + colW}
                y2={topY + headerH}
                stroke={pal.stroke}
                strokeWidth="1.8"
              />
              <circle cx={cx + 25} cy={topY + headerH / 2} r={12.5} fill={pal.badge} />
              <text
                x={cx + 25}
                y={topY + headerH / 2 + 4.5}
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill="#FFFFFF"
                fontFamily="var(--font-pen)"
              >
                {idx + 1}
              </text>
              {headingLines.map((hl, hIdx) => (
                <text
                  key={hIdx}
                  x={cx + 46}
                  y={topY + (headingLines.length > 1 ? 24 + hIdx * 21 : 31)}
                  fontSize={colCount >= 3 ? '16.5' : '19'}
                  fontWeight="700"
                  fill={pal.stroke}
                  fontFamily="var(--font-pen)"
                >
                  {hl}
                </text>
              ))}

              {grp.items.map((item, bIdx) => {
                const by = bodyTop + bIdx * slotH;
                const lines = wrapLines(item, maxChars);
                return (
                  <g key={bIdx}>
                    <rect
                      x={cx + 16}
                      y={by - 9}
                      width="9"
                      height="9"
                      rx="2"
                      fill={pal.badge}
                    />
                    {lines.map((ln, lIdx) => (
                      <text
                        key={lIdx}
                        x={cx + 33}
                        y={by + lIdx * lineStep}
                        fontSize={bulletFontSize}
                        fontWeight="600"
                        fill={C.ink}
                        fontFamily="var(--font-pen)"
                      >
                        {ln}
                      </text>
                    ))}
                    {bIdx < grp.items.length - 1 && (
                      <line
                        x1={cx + 14}
                        y1={by + slotH - 15}
                        x2={cx + colW - 14}
                        y2={by + slotH - 15}
                        stroke="#E2E8F0"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}

        {wideBottom ? (
          renderWideBottomInset(spec.id, {
            x: 40,
            y: topY + cardH + 14,
            w: 1200,
            h: 700 - (topY + cardH + 14),
          })
        ) : (
          <g>
            <rect
              x={40}
              y={652}
              width={1200}
              height={42}
              rx="8"
              fill={C.paperWarm}
              stroke="#D6CFC0"
              strokeWidth="1.4"
            />
            <text
              x={640}
              y={678}
              textAnchor="middle"
              fontSize="14.5"
              fontWeight="700"
              fill={C.inkSoft}
              fontFamily="var(--font-pen)"
            >
              Exam Pillars: {spec.takeaways.map((t) => t.label).join('   ·   ')}
            </text>
          </g>
        )}
      </svg>
    );
  }

  // 3. CHRONOLOGICAL / CAUSAL PIPELINE MODE (kind === 'flow') with TRUE Z-ELBOW CONNECTOR!
  const steps = spec.steps;
  const topRowCount = steps.length <= 4 ? steps.length : Math.ceil(steps.length / 2);
  const bottomRowCount = steps.length - topRowCount;
  const rows = [steps.slice(0, topRowCount)];
  if (bottomRowCount > 0) rows.push(steps.slice(topRowCount));

  const isTwoRow = rows.length === 2;
  const gapX = 44;
  const availW = 1200;
  const startX = 40;
  const row1Y = topY + 6;
  const cardH = isTwoRow ? Math.floor((630 - row1Y - 48) / 2) : 410;
  const row2Y = row1Y + cardH + 48;

  const rowCardW = (cnt: number) =>
    (availW - gapX * Math.max(0, cnt - 1)) / Math.max(1, cnt);

  const row1W = rowCardW(rows[0].length);
  const row2W = isTwoRow ? rowCardW(rows[1].length) : 0;
  // Last card on Row 1 center X -> First card on Row 2 center X
  const lastRow1CenterX =
    startX + (rows[0].length - 1) * (row1W + gapX) + row1W / 2;
  const firstRow2CenterX = startX + row2W / 2;
  const midElbowY = row1Y + cardH + 24;

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-auto max-h-[640px] select-none">
      <PenDefs />
      <PenPaper width={1280} height={720} />
      <WrappedDiagramHeader title={spec.title} subtitle={spec.subtitle} />

      {rows.map((rowSteps, rIdx) => {
        const curY = rIdx === 0 ? row1Y : row2Y;
        const cardW = rIdx === 0 ? row1W : row2W;
        const headMaxChars = rowSteps.length >= 3 ? 21 : 30;
        const bodyMaxChars = rowSteps.length >= 3 ? 31 : 44;

        return (
          <g key={rIdx}>
            {rowSteps.map((st, cIdx) => {
              const globalIdx = rIdx === 0 ? cIdx : topRowCount + cIdx;
              const pal = ACCENTS[globalIdx % ACCENTS.length];
              const cx = startX + cIdx * (cardW + gapX);
              const hLines = wrapLines(st.heading, headMaxChars).slice(0, 2);
              const dLines = wrapLines(st.detail, bodyMaxChars);
              const divY = curY + (hLines.length > 1 ? 74 : 58);

              return (
                <g key={st.heading + globalIdx}>
                  <rect
                    x={cx}
                    y={curY}
                    width={cardW}
                    height={cardH}
                    rx="11"
                    fill="#FFFFFF"
                    stroke={pal.stroke}
                    strokeWidth="2.2"
                  />
                  <rect
                    x={cx}
                    y={curY}
                    width={cardW}
                    height={9}
                    rx="4"
                    fill={pal.badge}
                  />
                  <circle cx={cx + 28} cy={curY + 36} r={14.5} fill={pal.badge} />
                  <text
                    x={cx + 28}
                    y={curY + 41}
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="700"
                    fill="#FFFFFF"
                    fontFamily="var(--font-pen)"
                  >
                    {globalIdx + 1}
                  </text>
                  {hLines.map((hl, hIdx) => (
                    <text
                      key={hIdx}
                      x={cx + 52}
                      y={curY + (hLines.length > 1 ? 30 + hIdx * 21 : 41)}
                      fontSize={rowSteps.length >= 4 ? '15.5' : '17.5'}
                      fontWeight="700"
                      fill={pal.stroke}
                      fontFamily="var(--font-pen)"
                    >
                      {hl}
                    </text>
                  ))}
                  <line
                    x1={cx + 16}
                    y1={divY}
                    x2={cx + cardW - 16}
                    y2={divY}
                    stroke="#E2E8F0"
                    strokeWidth="1.4"
                  />
                  {dLines.map((dl, dIdx) => (
                    <text
                      key={dIdx}
                      x={cx + 20}
                      y={divY + 26 + dIdx * 21}
                      fontSize={rowSteps.length >= 4 ? '14' : '15.5'}
                      fontWeight="600"
                      fill={C.ink}
                      fontFamily="var(--font-pen)"
                    >
                      {dl}
                    </text>
                  ))}

                  {/* Arrow to next card on the same row */}
                  {cIdx < rowSteps.length - 1 && (
                    <PenArrow
                      x1={cx + cardW + 6}
                      y1={curY + cardH / 2}
                      x2={cx + cardW + gapX - 6}
                      y2={curY + cardH / 2}
                      color={C.ink}
                      width={2.5}
                      marker="ink"
                    />
                  )}
                </g>
              );
            })}
          </g>
        );
      })}

      {/* TRUE Z-ELBOW CONNECTOR: Last card of Row 1 -> First card of Row 2 */}
      {isTwoRow && (
        <PenArrow
          d={`M ${lastRow1CenterX.toFixed(1)} ${(row1Y + cardH + 3).toFixed(1)} L ${lastRow1CenterX.toFixed(1)} ${midElbowY.toFixed(1)} L ${firstRow2CenterX.toFixed(1)} ${midElbowY.toFixed(1)} L ${firstRow2CenterX.toFixed(1)} ${(row2Y - 5).toFixed(1)}`}
          color={C.red}
          width={2.6}
          dashed
          marker="red"
        />
      )}

      {/* Bottom Evolution Path Strip */}
      <rect
        x={40}
        y={652}
        width={1200}
        height={42}
        rx="8"
        fill={C.paperWarm}
        stroke="#D6CFC0"
        strokeWidth="1.4"
      />
      <text
        x={640}
        y={678}
        textAnchor="middle"
        fontSize="14.5"
        fontWeight="700"
        fill={C.inkSoft}
        fontFamily="var(--font-pen)"
      >
        Sequence: {steps.map((s, i) => `${i + 1}. ${s.heading}`).join('  →  ')}
      </text>
    </svg>
  );
};
