import React from 'react';
import { PEN_PALETTE as C } from '../../data/diagrams';
import type { ModernArchKey } from '../../data/modernHistory/diagramSchema';
import { PenArrow } from './SvgPrimitives';

interface ArchBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

const Card: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  stroke: string;
  fill?: string;
  headerFill?: string;
  title?: string;
  sub?: string;
}> = ({ x, y, w, h, stroke, fill = '#FFFFFF', headerFill, title, sub }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="10" fill={fill} stroke={stroke} strokeWidth="2.1" />
    {title && (
      <>
        <path
          d={`M ${x} ${y + 10} a 10 10 0 0 1 10 -10 h ${w - 20} a 10 10 0 0 1 10 10 v ${sub ? 44 : 32} h -${w} z`}
          fill={headerFill || '#EFF6FF'}
        />
        <line
          x1={x}
          y1={y + (sub ? 54 : 42)}
          x2={x + w}
          y2={y + (sub ? 54 : 42)}
          stroke={stroke}
          strokeWidth="1.5"
        />
        <text
          x={x + w / 2}
          y={y + 25}
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill={stroke}
          fontFamily="var(--font-pen)"
        >
          {title}
        </text>
        {sub && (
          <text
            x={x + w / 2}
            y={y + 44}
            textAnchor="middle"
            fontSize="12.5"
            fontWeight="600"
            fill={C.inkSoft}
            fontFamily="var(--font-pen)"
          >
            {sub}
          </text>
        )}
      </>
    )}
  </g>
);

export const renderModernArchitecture = (
  archKey: ModernArchKey,
  box: ArchBox,
): React.ReactNode => {
  const { x, y, w, h } = box;

  switch (archKey) {
    /* 1. Dual Government in Bengal (1765-72) */
    case 'dual-govt-1765': {
      const midX = x + w / 2;
      const topW = 620;
      const colW = 540;
      const rowY = y + 98;
      const colH = 290;
      const footY = rowY + colH + 30;
      return (
        <g>
          <rect
            x={midX - topW / 2}
            y={y + 4}
            width={topW}
            height={58}
            rx="10"
            fill="#FEF3C7"
            stroke={C.amber}
            strokeWidth="2.2"
          />
          <text x={midX} y={y + 28} textAnchor="middle" fontSize="17" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            Treaty of Allahabad (12 Aug 1765): Clive Splits Bengal Sovereignty
          </text>
          <text x={midX} y={y + 49} textAnchor="middle" fontSize="13" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
            Mughal Emperor Shah Alam II grants Diwani to EIC (Rs 26L/yr); Nawab Najm-ud-Daulah holds empty Nizamat
          </text>

          <PenArrow d={`M ${midX - 110} ${y + 62} L ${x + colW / 2} ${rowY - 4}`} color={C.blue} width={2.5} marker="blue" />
          <PenArrow d={`M ${midX + 110} ${y + 62} L ${x + w - colW / 2} ${rowY - 4}`} color={C.red} width={2.5} marker="red" />

          {/* Diwani */}
          <Card
            x={x}
            y={rowY}
            w={colW}
            h={colH}
            stroke={C.blue}
            headerFill="#EFF6FF"
            title="DIWANI — English East India Company"
            sub="POWER WITHOUT RESPONSIBILITY (Controlled All Revenue)"
          />
          {[
            'Collected ~Rs 3 crore land revenue via Naib Diwans (Muhammad Reza Khan in Bengal, Shitab Rai in Bihar)',
            'Civil Justice (Diwani Adalat) controlled by Company officers',
            'Surplus Bengal revenue paid directly for British "Investment" (exports) without bullion imports',
            'Zero legal obligation for famine relief, irrigation, or peasant welfare',
            'Result: Company servants amassed huge private fortunes while treasury swelled',
          ].map((t, i) => (
            <text key={i} x={x + 22} y={rowY + 86 + i * 42} fontSize="14" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
              • {t.slice(0, 68)}
            </text>
          ))}

          {/* Nizamat */}
          <Card
            x={x + w - colW}
            y={rowY}
            w={colW}
            h={colH}
            stroke={C.red}
            headerFill="#FEF2F2"
            title="NIZAMAT — Puppet Nawab of Murshidabad"
            sub="RESPONSIBILITY WITHOUT POWER OR FUNDS"
          />
          {[
            'Responsible for Police, Criminal Justice (Faujdari), Defence & Peace',
            'Fixed meagre pension slashed repeatedly (Rs 53L → 41L → 32L/yr)',
            'Even Deputy Nawab (Naib Nazim) was nominated by the British Resident!',
            'Wait: Both posts held by Muhammad Reza Khan — loyal to EIC, not Nawab',
            'Result: Complete breakdown of law & order; weavers & peasants crushed',
          ].map((t, i) => (
            <text key={i} x={x + w - colW + 22} y={rowY + 86 + i * 42} fontSize="14" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
              • {t.slice(0, 68)}
            </text>
          ))}

          {/* Bottom Consequence Box */}
          <PenArrow d={`M ${x + colW / 2} ${rowY + colH + 2} L ${midX - 60} ${footY - 2}`} color={C.ink} width={2.1} marker="ink" />
          <PenArrow d={`M ${x + w - colW / 2} ${rowY + colH + 2} L ${midX + 60} ${footY - 2}`} color={C.ink} width={2.1} marker="ink" />
          <rect x={x + 90} y={footY} width={w - 180} height={82} rx="10" fill="#FEF2F2" stroke={C.red} strokeWidth="2.2" />
          <text x={midX} y={footY + 30} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
            1770 Great Bengal Famine (1/3rd Population Lost) → Warren Hastings Abolishes Dual Govt (1772)
          </text>
          <text x={midX} y={footY + 56} textAnchor="middle" fontSize="14" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            EIC assumes direct Diwani collection (Board of Revenue, Collectors) & Company courts (Mofussil & Sadar Adalats)
          </text>
        </g>
      );
    }

    /* 2. Wellesley's Subsidiary Alliance (1798) */
    case 'subsidiary-alliance-1798': {
      const midX = x + w / 2;
      const boxW = 365;
      const boxH = 185;
      return (
        <g>
          {/* Central Apex */}
          <rect x={midX - 270} y={y + 4} width={540} height={58} rx="10" fill="#EFF6FF" stroke={C.blue} strokeWidth="2.2" />
          <text x={midX} y={y + 28} textAnchor="middle" fontSize="17" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            Lord Wellesley’s Subsidiary Alliance (1798): Sovereignty Drain Architecture
          </text>
          <text x={midX} y={y + 48} textAnchor="middle" fontSize="13" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
            Precedent: Dupleix & 1765 Awadh Treaty · Formalized 1798 to build British paramountcy on Indian money
          </text>

          {/* 3 Clauses Left, Middle, Right */}
          <Card x={x} y={y + 88} w={boxW} h={boxH} stroke={C.red} headerFill="#FEF2F2" title="1. Military & Revenue Lock" sub="Army Paid by Indian State" />
          {['Permanent British garrison stationed inside state', 'Ruler disbands own army & pays cash subsidy', 'Default = Cede fertile territory permanently', '(e.g. Nizam ceded Cuddapah, Bellary in 1800)'].map((l, i) => (
            <text key={i} x={x + 16} y={y + 166 + i * 24} fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          <Card x={midX - boxW / 2} y={y + 88} w={boxW} h={boxH} stroke={C.blue} headerFill="#EFF6FF" title="2. Political Vacuum" sub="British Resident at Court" />
          {['Resident stations inside Darbar — monitors all moves', 'All non-British Europeans (French!) expelled', 'Zero war, diplomacy, or treaty without EIC consent', 'Nominal "non-interference" breached in succession'].map((l, i) => (
            <text key={i} x={midX - boxW / 2 + 16} y={y + 166 + i * 24} fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          <Card x={x + w - boxW} y={y + 88} w={boxW} h={boxH} stroke={C.teal} headerFill="#F0FDFA" title="3. EIC Gain & Trap" sub="Empire Without Cost" />
          {['Huge British army funded at zero Company expense', 'Fought wars strictly far outside Bengal frontier', 'Ruler turns indolent, over-taxes ryots → Misrule', 'Misrule used as pretext for 1856 Awadh annexation!'].map((l, i) => (
            <text key={i} x={x + w - boxW + 16} y={y + 166 + i * 24} fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          {/* Timeline Strip of Signatories */}
          <rect x={x} y={y + 298} width={w} height={198} rx="10" fill="#FFFBEB" stroke={C.amber} strokeWidth="2" />
          <text x={midX} y={y + 324} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.amber} fontFamily="var(--font-pen)">
            Chronological Sequence of Princely Signatories (High-Yield UPSC Prelims Order)
          </text>
          {[
            { yr: 'Sep 1798', st: 'Nizam of Hyderabad', note: '1st signatory (French corps disbanded)' },
            { yr: '1799', st: 'Mysore (Wodeyars)', note: 'Post-4th War & Tipu\'s death' },
            { yr: 'Oct 1799', st: 'Tanjore (Serfoji)', note: 'Administration ceded' },
            { yr: 'Nov 1801', st: 'Nawab of Awadh', note: 'Ceded Rohilkhand & Lower Doab' },
            { yr: 'Dec 1802', st: 'Peshwa Baji Rao II', note: 'Treaty of Bassein (Maratha split)' },
            { yr: '1803–04', st: 'Bhonsle & Scindia', note: 'Deogaon & Surji-Anjangaon' },
            { yr: '1817–18', st: 'Holkar & Rajputs', note: 'Treaty of Mandasor / Hastings' },
          ].map((s, idx) => {
            const bw = (w - 84) / 7;
            const bx = x + 18 + idx * (bw + 8);
            return (
              <g key={s.yr}>
                <rect x={bx} y={y + 344} width={bw} height={134} rx="8" fill="#FFFFFF" stroke={C.inkSoft} strokeWidth="1.4" />
                <rect x={bx} y={y + 344} width={bw} height={28} rx="8" fill={C.blue} />
                <text x={bx + bw / 2} y={y + 363} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
                  {s.yr}
                </text>
                <text x={bx + bw / 2} y={y + 394} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
                  {s.st.split(' ')[0]}
                </text>
                <text x={bx + bw / 2} y={y + 412} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
                  {s.st.split(' ').slice(1).join(' ')}
                </text>
                <text x={bx + bw / 2} y={y + 444} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
                  {s.note.slice(0, 22)}
                </text>
                <text x={bx + bw / 2} y={y + 462} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
                  {s.note.slice(22)}
                </text>
              </g>
            );
          })}
        </g>
      );
    }

    /* 3. Pitt's India Act 1784 Dual Control -> 1858 Crown */
    case 'pitts-to-1858': {
      const leftW = 590;
      const rightW = 550;
      return (
        <g>
          <Card x={x} y={y + 8} w={leftW} h={490} stroke={C.blue} headerFill="#EFF6FF" title="1784–1858: PITT’S DOUBLE GOVERNMENT (London)" sub="British Parliament Curtails Company Sovereignty" />
          {/* Board of Control vs Court of Directors */}
          <rect x={x + 22} y={y + 82} width={leftW - 44} height={54} rx="8" fill="#DBEAFE" stroke={C.blueDark} strokeWidth="1.6" />
          <text x={x + leftW / 2} y={y + 105} textAnchor="middle" fontSize="15" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            Territories Called “British Possessions in India” for First Time (1784)
          </text>
          <text x={x + leftW / 2} y={y + 124} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            Supreme Crown Control over Civil, Military & Revenue Policy; Secret Committee acts swiftly
          </text>

          <rect x={x + 22} y={y + 158} width={262} height={240} rx="9" fill="#FEF2F2" stroke={C.red} strokeWidth="1.8" />
          <text x={x + 153} y={y + 184} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">Board of Control (Crown)</text>
          {[
            '6 Commissioners (2 Cabinet Ministers)',
            'President of Board = Cabinet rank',
            'Directs Civil, Military & Revenue',
            'Can override Court of Directors',
            'Supervises Bombay & Madras via GG',
            'Note: Paid from Indian revenues (1793)',
          ].map((t, i) => (
            <text key={i} x={x + 34} y={y + 216 + i * 28} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {t}</text>
          ))}

          <rect x={x + 306} y={y + 158} width={262} height={240} rx="9" fill="#FFFBEB" stroke={C.amber} strokeWidth="1.8" />
          <text x={x + 437} y={y + 184} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.amber} fontFamily="var(--font-pen)">Court of Directors (EIC)</text>
          {[
            '24 Elected Company Proprietors',
            'Retained Commercial Monopoly (till 1813)',
            'Tea/China trade ended in 1833',
            'Patronage over appointments (till 1853)',
            'GG Council cut from 4 → 3 (C-in-C in)',
            '1786 Act gave Cornwallis veto override',
          ].map((t, i) => (
            <text key={i} x={x + 318} y={y + 216 + i * 28} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {t}</text>
          ))}

          <rect x={x + 22} y={y + 416} width={leftW - 44} height={64} rx="8" fill="#F8FAFC" stroke={C.inkSoft} strokeWidth="1.5" />
          <text x={x + leftW / 2} y={y + 442} textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            1833 & 1853 Milestones: Law Member Macaulay (1833), Open ICS (1853), EIC purely administrative trustee
          </text>
          <text x={x + leftW / 2} y={y + 464} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
            74 years of divided London accountability ended after the 1857 Revolt
          </text>

          <PenArrow x1={x + leftW + 4} y1={y + 252} x2={x + w - rightW - 6} y2={y + 252} color={C.red} width={3} marker="red" />

          {/* Right: 1858 Act Unitary Crown Rule */}
          <Card x={x + w - rightW} y={y + 8} w={rightW} h={490} stroke={C.teal} headerFill="#F0FDFA" title="1858 ACT: “GOOD GOVERNMENT” (Unitary Crown)" sub="Abolished BOTH Board of Control & Court of Directors" />
          {[
            { h: 'Secretary of State for India (London)', d: 'British Cabinet Minister directly answerable to UK Parliament. Replaced both Board of Control & Court of Directors.' },
            { h: '15-Member Council of India', d: 'Advisory body in London (majority >10 yrs India service). Paid from Indian Treasury (Home Charges).' },
            { h: 'Viceroy of India (Calcutta)', d: 'Governor-General became Crown\'s personal representative to Princely Princes — Lord Canning was 1st Viceroy.' },
            { h: 'Queen\'s Proclamation (1 Nov 1858, Allahabad)', d: 'Ended Doctrine of Lapse, promised religious non-interference, equal legal status & preservation of princely states.' },
          ].map((b, i) => {
            const by = y + 84 + i * 102;
            return (
              <g key={b.h}>
                <rect x={x + w - rightW + 22} y={by} width={rightW - 44} height={86} rx="8" fill="#FFFFFF" stroke={C.teal} strokeWidth="1.6" />
                <text x={x + w - rightW + 36} y={by + 25} fontSize="15" fontWeight="700" fill={C.teal} fontFamily="var(--font-pen)">
                  {i + 1}. {b.h}
                </text>
                <text x={x + w - rightW + 36} y={by + 48} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
                  {b.d.slice(0, 74)}
                </text>
                <text x={x + w - rightW + 36} y={by + 68} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
                  {b.d.slice(74)}
                </text>
              </g>
            );
          })}
        </g>
      );
    }

    /* 4. GoI Act 1919 Dyarchy Split */
    case 'dyarchy-1919': {
      const midX = x + w / 2;
      const colW = 555;
      return (
        <g>
          <rect x={midX - 360} y={y + 4} width={720} height={60} rx="10" fill="#EFF6FF" stroke={C.blue} strokeWidth="2.2" />
          <text x={midX} y={y + 28} textAnchor="middle" fontSize="17" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            Government of India Act 1919: Provincial Dyarchy (Dual Rule in 8/9 Provinces, 1921–1937)
          </text>
          <text x={midX} y={y + 50} textAnchor="middle" fontSize="13" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
            Centre REMAINED Unitary & Unresponsible · Bicameral Central Legislature (Council of State + Central Legislative Assembly)
          </text>

          <PenArrow d={`M ${midX - 140} ${y + 64} L ${x + colW / 2} ${y + 94}`} color={C.red} width={2.5} marker="red" />
          <PenArrow d={`M ${midX + 140} ${y + 64} L ${x + w - colW / 2} ${y + 94}`} color={C.green} width={2.5} marker="green" />

          <Card x={x} y={y + 98} w={colW} h={310} stroke={C.red} headerFill="#FEF2F2" title="RESERVED SUBJECTS (Revenue & Coercion)" sub="Governor + Executive Council — NOT Answerable to Legislature" />
          {[
            'Law & Order, Police, Jails & Administration of Justice',
            'Land Revenue, Irrigation, Canals & Famine Relief',
            'Finance & Purse Strings (Controlled Budget Allocation!)',
            'Labour Disputes, Factories, Industrial Matters & Press',
            'Governor held full Veto & Certification over non-voted bills',
            'All key revenue sources locked on this non-accountable side',
          ].map((l, i) => (
            <text key={i} x={x + 20} y={y + 182 + i * 36} fontSize="14" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          <Card x={x + w - colW} y={y + 98} w={colW} h={310} stroke={C.green} headerFill="#F0FDF4" title="TRANSFERRED SUBJECTS (Nation-Building)" sub="Indian Ministers Chosen from Elected Council — Starved of Funds" />
          {[
            'Education (schools/colleges, NOT European schools)',
            'Public Health, Sanitation, Hospitals & Vital Statistics',
            'Local Self-Government (Municipalities & District Boards)',
            'Agriculture, Fisheries, Cooperative Societies & Forestry (Bombay/Burma)',
            'Public Works (Roads/Buildings), Excise & Religious Endowments',
            'Minister held responsibility WITHOUT control over ICS officers or Finance',
          ].map((l, i) => (
            <text key={i} x={x + w - colW + 20} y={y + 182 + i * 36} fontSize="14" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          <rect x={x} y={y + 428} width={w} height={72} rx="10" fill="#FFFBEB" stroke={C.amber} strokeWidth="2" />
          <text x={midX} y={y + 455} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.amber} fontFamily="var(--font-pen)">
            Why Dyarchy Failed (Muddiman Committee 1924 & Simon Commission): Unworkable Division + Communal Franchise
          </text>
          <text x={midX} y={y + 480} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            1919 also extended Separate Electorates to Sikhs, Indian Christians, Anglo-Indians & Europeans; Abolished in Provinces by 1935 Act!
          </text>
        </g>
      );
    }

    /* 5. Evolution of ICS (1793 - 1950) */
    case 'ics-evolution': {
      const stages = [
        { yr: '1793', h: 'Cornwallis Code', pts: ['Separated Revenue vs Justice', 'Banned private trade & bribes', 'Raised salaries steeply', 'Indians barred (>£500 posts)'] },
        { yr: '1800–33', h: 'Training & Charter', pts: ['Wellesley Fort William 1800', 'Haileybury College London 1806', '1833 Sec 87: no bar in theory', '(Never applied in practice)'] },
        { yr: '1853–64', h: 'Open Exam & Firsts', pts: ['1853 ends Court patronage', 'Macaulay Committee 1854', 'London-only age 23→21→19', 'Satyendranath Tagore 1864!'] },
        { yr: '1886–1919', h: 'Aitchison & Montford', pts: ['1886 3-tier ICS/PCS/Sub', '1912 Islington Commission', '1919 Simultaneous India Exam', '(1st held Allahabad 1922)'] },
        { yr: '1924–50', h: 'Lee → PSC → UPSC', pts: ['1924 Lee Comm: 50:50 parity', '1 Oct 1926 Central PSC', '1935 Federal & Prov PSCs', '1950 Constitution → UPSC/IAS'] },
      ];
      const cw = (w - 64) / 5;
      return (
        <g>
          {stages.map((st, idx) => {
            const cx = x + idx * (cw + 16);
            const col = [C.blue, C.teal, C.red, C.purple, C.green][idx];
            return (
              <g key={st.yr}>
                <Card x={cx} y={y + 10} w={cw} h={375} stroke={col} headerFill="#F8FAFC" title={st.yr} sub={st.h} />
                {st.pts.map((p, pi) => (
                  <text key={pi} x={cx + 12} y={y + 104 + pi * 68} fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
                    • {p}
                  </text>
                ))}
                {idx < 4 && (
                  <PenArrow x1={cx + cw + 2} y1={y + 195} x2={cx + cw + 14} y2={y + 195} color={C.ink} width={2.2} marker="ink" />
                )}
              </g>
            );
          })}
          <rect x={x} y={y + 408} width={w} height={88} rx="10" fill="#EFF6FF" stroke={C.blue} strokeWidth="2" />
          <text x={x + w / 2} y={y + 438} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            UPSC Prelims Chronology: SN Tagore (1864) → Surendranath Banerjea Dismissed (1874) → Subhas Bose Ranks 4th & Resigns (1921)
          </text>
          <text x={x + w / 2} y={y + 468} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            Patel retained the "Steel Frame" post-1947 as All-India Services (Art 312) anchored by constitutional merit under UPSC
          </text>
        </g>
      );
    }

    /* 6. Colonial Police & Judiciary Hierarchy */
    case 'police-judiciary-colonial': {
      const colW = 580;
      return (
        <g>
          <Card x={x} y={y + 6} w={colW} h={490} stroke={C.blue} headerFill="#EFF6FF" title="COLONIAL JUDICIARY (1772 → 1937)" sub="From Dual Adalats to Unified High Courts & IPC" />
          {[
            { yr: '1772 Hastings', txt: 'District Diwani (Collector) & Faujdari Adalats; Appeals to Sadar Diwani & Sadar Nizamat Adalat' },
            { yr: '1774 Calcutta', txt: 'Supreme Court under 1773 Act (Elijah Impey); Jurisdiction clash solved by 1781 Settlement Act' },
            { yr: '1793 Cornwallis', txt: 'Collector stripped of judicial power → District Judge created; 4 Circuit Courts; Rule of Law codified' },
            { yr: '1833–60 Codes', txt: 'Law Commission (Macaulay) → CPC 1859, IPC 1860, CrPC 1861 unified criminal & civil codes' },
            { yr: '1861 → 1937', txt: 'Indian High Courts Act 1861 (Calcutta, Bombay, Madras 1862); 1935 Act creates Federal Court (1937)' },
          ].map((r, i) => (
            <g key={r.yr}>
              <rect x={x + 18} y={y + 78 + i * 82} width={colW - 36} height={70} rx="8" fill="#F8FAFC" stroke={C.blue} strokeWidth="1.4" />
              <text x={x + 30} y={y + 102 + i * 82} fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">{r.yr}</text>
              <text x={x + 30} y={y + 123 + i * 82} fontSize="12.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">{r.txt.slice(0, 74)}</text>
              <text x={x + 30} y={y + 139 + i * 82} fontSize="12.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">{r.txt.slice(74)}</text>
            </g>
          ))}

          <Card x={x + w - colW} y={y + 6} w={colW} h={490} stroke={C.red} headerFill="#FEF2F2" title="COLONIAL POLICE SYSTEM (1791 → 1902)" sub="Coercive Order Under District Magistrate Supervision" />
          {[
            { yr: '1791 Cornwallis', txt: 'Removed police powers from zamindars; created Thanas (~20 sq mi) headed by Indian Daroga + SP' },
            { yr: '1808 Mayo & Bentinck', txt: 'SP office abolished by Bentinck (1829–35); Collector/DM absorbed police duties → heavy overwork' },
            { yr: '1843 Sindh Model', txt: 'Charles Napier creates separate armed constabulary outside revenue control (adopted in Bombay/Madras)' },
            { yr: '1860–61 Police Act', txt: 'Police Commission 1860 → Indian Police Act 1861: Provincial IG, District SP, dual check under DM!' },
            { yr: '1902 Frazer Comm.', txt: 'Curzon\'s Police Commission added Provincial Service & CID (kept racial European officer monopoly)' },
          ].map((r, i) => (
            <g key={r.yr}>
              <rect x={x + w - colW + 18} y={y + 78 + i * 82} width={colW - 36} height={70} rx="8" fill="#FFFDFD" stroke={C.red} strokeWidth="1.4" />
              <text x={x + w - colW + 30} y={y + 102 + i * 82} fontSize="14.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">{r.yr}</text>
              <text x={x + w - colW + 30} y={y + 123 + i * 82} fontSize="12.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">{r.txt.slice(0, 74)}</text>
              <text x={x + w - colW + 30} y={y + 139 + i * 82} fontSize="12.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">{r.txt.slice(74)}</text>
            </g>
          ))}
        </g>
      );
    }

    /* 7. Debt-Commercialisation-Famine Vicious Cycle */
    case 'debt-famine-trap': {
      const nodes = [
        { nx: x + 20, ny: y + 16, col: C.red, t: '1. Rigid High Cash Revenue', d: 'Fixed kist deadlines + Sunset Law; zero remission during drought or flood.' },
        { nx: x + 425, ny: y + 16, col: C.amber, t: '2. Harvest Distress Sale', d: 'Peasant dumps grain right at harvest at rock-bottom prices just to pay tax.' },
        { nx: x + 830, ny: y + 16, col: C.teal, t: '3. Forced Cash Crops', d: 'Indigo, cotton, jute, opium replace foodgrains (19th c. export boom).' },
        { nx: x + 830, ny: y + 230, col: C.purple, t: '4. Usurious Moneylender Trap', d: 'Advances seed/cash at 25–100% interest; manipulates illiterate bahi-khatas.' },
        { nx: x + 425, ny: y + 230, col: C.blue, t: '5. Legalised Land Alienation', d: 'British Civil Courts & Stamps turn land into mortgageable asset → Deccan Riots 1875.' },
        { nx: x + 20, ny: y + 230, col: C.redDark, t: '6. De-peasantisation & Famines', d: 'Owner becomes landless tenant/sharecropper; 1876–78 & 1896–1900 famines explode.' },
      ];
      const nw = 350;
      const nh = 160;
      return (
        <g>
          {nodes.map((n, i) => (
            <g key={n.t}>
              <Card x={n.nx} y={n.ny} w={nw} h={nh} stroke={n.col} headerFill="#F8FAFC" title={n.t} />
              <text x={n.nx + 18} y={n.ny + 74} fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
                {n.d.slice(0, 44)}
              </text>
              <text x={n.nx + 18} y={n.ny + 98} fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
                {n.d.slice(44, 88)}
              </text>
              <text x={n.nx + 18} y={n.ny + 122} fontSize="13.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
                {n.d.slice(88)}
              </text>
              {i === 0 && <PenArrow x1={n.nx + nw + 4} y1={n.ny + 80} x2={425 - 6 + x} y2={n.ny + 80} color={C.ink} width={2.4} marker="ink" />}
              {i === 1 && <PenArrow x1={n.nx + nw + 4} y1={n.ny + 80} x2={830 - 6 + x} y2={n.ny + 80} color={C.ink} width={2.4} marker="ink" />}
              {i === 2 && <PenArrow x1={n.nx + nw / 2} y1={n.ny + nh + 4} x2={n.nx + nw / 2} y2={y + 224} color={C.red} width={2.4} marker="red" />}
              {i === 3 && <PenArrow x1={n.nx - 4} y1={n.ny + 80} x2={x + 425 + nw + 6} y2={n.ny + 80} color={C.ink} width={2.4} marker="ink" />}
              {i === 4 && <PenArrow x1={n.nx - 4} y1={n.ny + 80} x2={x + 20 + nw + 6} y2={n.ny + 80} color={C.ink} width={2.4} marker="ink" />}
              {i === 5 && <PenArrow x1={n.nx + nw / 2} y1={n.ny - 4} x2={n.nx + nw / 2} y2={y + 182} color={C.red} width={2.4} marker="red" />}
            </g>
          ))}
          <rect x={x + 20} y={y + 414} width={w - 40} height={80} rx="10" fill="#FFFBEB" stroke={C.amber} strokeWidth="2" />
          <text x={x + w / 2} y={y + 444} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.amber} fontFamily="var(--font-pen)">
            Exam Insight: Railways linked villages to Liverpool/London export prices BEFORE building drought irrigation or grain buffers
          </text>
          <text x={x + w / 2} y={y + 472} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            Result: Famine in colonial India became a purchasing-power crisis (food exported even while people starved!)
          </text>
        </g>
      );
    }

    /* 8. Three Stages of Colonialism (R.P. Dutt Framework) */
    case 'colonial-economic-stages': {
      const stages = [
        {
          col: C.blue,
          t: 'STAGE I: MERCANTILE (1757–1813)',
          sub: 'Monopoly Trade & Direct Plunder',
          rows: [
            'Actor: English East India Company monopoly',
            'Method: Buy Indian textiles/spices using Bengal land revenue ("Investment")',
            'Flow: Bullion inflows from Europe STOP completely post-Plassey (1757)',
            'Policy: Forced Dadni advances crush Bengal artisans (Gomasthas)',
            'End Trigger: Industrial capitalists in Britain attack EIC monopoly → 1813 Act',
          ],
        },
        {
          col: C.red,
          t: 'STAGE II: FREE TRADE (1813–1858)',
          sub: 'Industrial Capitalism & Deindustrialisation',
          rows: [
            'Acts: Charter Act 1813 (ends India trade monopoly) & 1833 (ends China tea)',
            'Tariff Asymmetry: 0–2.5% duty on Lancashire mill cloth; 70–80% on Indian textiles',
            'Result: Traditional Dacca muslin & artisanal towns collapse ("Ruralisation")',
            'Role: India transformed into raw cotton/indigo farm + captive consumer market',
            'Infrastructure: First Telegraph & 1853 Bombay–Thane Railway built for cotton',
          ],
        },
        {
          col: C.teal,
          t: 'STAGE III: FINANCE CAPITAL (Post-1858)',
          sub: 'Capital Export, Railways & Managing Agencies',
          rows: [
            'Driver: British surplus capital exported to India under Crown security',
            'Railways Trap: 5% guaranteed return paid by Indian taxpayer even on losses!',
            'Control: British Managing Agencies run Jute, Tea plantations, Coal mines, Banks',
            'Tax & Debt: Mounting Public Debt + India Office Home Charges deepen Drain',
            'Legacy: Arrested indigenous heavy industry till Swadeshi & WWI shock',
          ],
        },
      ];
      const sw = (w - 36) / 3;
      return (
        <g>
          {stages.map((st, idx) => {
            const sx = x + idx * (sw + 18);
            return (
              <g key={st.t}>
                <Card x={sx} y={y + 8} w={sw} h={420} stroke={st.col} headerFill="#F8FAFC" title={st.t} sub={st.sub} />
                {st.rows.map((r, ri) => (
                  <g key={ri}>
                    <rect x={sx + 14} y={y + 82 + ri * 66} width={sw - 28} height={54} rx="7" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
                    <text x={sx + 22} y={y + 104 + ri * 66} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
                      {r.slice(0, 48)}
                    </text>
                    <text x={sx + 22} y={y + 124 + ri * 66} fontSize="12.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
                      {r.slice(48)}
                    </text>
                  </g>
                ))}
                {idx < 2 && <PenArrow x1={sx + sw + 2} y1={y + 215} x2={sx + sw + 16} y2={y + 215} color={C.ink} width={2.5} marker="ink" />}
              </g>
            );
          })}
          <rect x={x} y={y + 444} width={w} height={54} rx="8" fill="#EFF6FF" stroke={C.blue} strokeWidth="1.8" />
          <text x={x + w / 2} y={y + 476} textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            UPSC Note: R.P. Dutt’s "India Today" stages show how colonialism evolved without ever developing Indian heavy industry
          </text>
        </g>
      );
    }

    /* 9. Dadabhai Naoroji Drain of Wealth Funnel */
    case 'drain-of-wealth-funnel': {
      const midX = x + w / 2;
      return (
        <g>
          {/* Left Source: Indian Revenue & Export Surplus */}
          <Card x={x} y={y + 12} w={370} h={410} stroke={C.green} headerFill="#F0FDF4" title="1. INDIAN WEALTH SOURCE" sub="Internal Surplus Extracted Annually" />
          {[
            'High Land Revenue (~40–50% of gross)',
            'Salt Monopoly & Opium Tax',
            'Permanent Export Surplus:',
            '  India exported MORE goods than it imported',
            'Instead of gold/silver returning to India...',
            'Export earnings paid bills in London!',
          ].map((l, i) => (
            <text key={i} x={x + 20} y={y + 106 + i * 48} fontSize="14" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          <PenArrow x1={x + 374} y1={y + 215} x2={x + 422} y2={y + 215} color={C.red} width={3.2} marker="red" />

          {/* Center Funnel */}
          <Card x={x + 428} y={y + 12} w={360} h={410} stroke={C.red} headerFill="#FEF2F2" title="2. THE DRAIN CHANNELS" sub="Unrequited Transfer (Zero Return)" />
          {[
            { t: 'HOME CHARGES (Largest Share)', d: 'Secretary of State India Office expenses, British civil & army pensions, furlough pay' },
            { t: 'PUBLIC DEBT & RAILWAY INTEREST', d: 'Wars waged outside India (Afghan, Burma) billed to India + 5% guaranteed rail returns' },
            { t: 'GOVERNMENT STORES & BANKING', d: 'Military hardware, rails & shipping freight bought from UK firms in sterling' },
            { t: 'PRIVATE REMITTANCES', d: 'Savings & British managing agency profits repatriated home' },
          ].map((c, i) => (
            <g key={c.t}>
              <rect x={x + 444} y={y + 82 + i * 82} width={328} height={68} rx="7" fill="#FFFDFD" stroke={C.red} strokeWidth="1.4" />
              <text x={x + 454} y={y + 105 + i * 82} fontSize="13.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">{c.t}</text>
              <text x={x + 454} y={y + 125 + i * 82} fontSize="12" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">{c.d.slice(0, 48)}</text>
              <text x={x + 454} y={y + 141 + i * 82} fontSize="12" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">{c.d.slice(48)}</text>
            </g>
          ))}

          <PenArrow x1={x + 792} y1={y + 215} x2={x + 840} y2={y + 215} color={C.blue} width={3.2} marker="blue" />

          {/* Right Outcome: Nationalist Critique */}
          <Card x={x + 846} y={y + 12} w={354} h={410} stroke={C.blue} headerFill="#EFF6FF" title="3. BRITAIN GAIN & CRITIQUE" sub="Foundational Economic Nationalism" />
          {[
            'Capital Accumulation: Financed Britain\'s industrial rise & global Empire',
            'Moral Drain (Naoroji): Indians denied higher administrative skill & jobs',
            'Key Works: Dadabhai Naoroji ("Poverty and Un-British Rule", 1867/1901)',
            'R.C. Dutt ("Economic History of India")',
            'M.G. Ranade, G.V. Joshi, G.S. Iyer (Swadeshamitran), Dinshaw Wacha',
            '1895 Welby Commission forced to audit expenditure',
          ].map((l, i) => (
            <text key={i} x={x + 862} y={y + 98 + i * 52} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l.slice(0, 46)}</text>
          ))}

          <rect x={x} y={y + 440} width={w} height={58} rx="8" fill="#FFFBEB" stroke={C.amber} strokeWidth="2" />
          <text x={midX} y={y + 474} textAnchor="middle" fontSize="14.5" fontWeight="700" fill={C.amber} fontFamily="var(--font-pen)">
            Prelims Distinction: NOT all foreign trade was Drain — ONLY the unrequited export surplus without equivalent economic return!
          </text>
        </g>
      );
    }

    /* 10. Constituent Assembly 389 -> 296 -> 299 Seats Bar Architecture */
    case 'ca-seats-389': {
      const barW = 1080;
      const barX = x + 60;
      return (
        <g>
          {/* Bar 1: Planned 389 (Cabinet Mission 1946) */}
          <text x={barX} y={y + 28} fontSize="16.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            1. Original Cabinet Mission Allocation (May 1946): 389 Seats (~1 Seat per 1 Million Population)
          </text>
          <rect x={barX} y={y + 42} width={barW * (292 / 389)} height={54} fill={C.blue} stroke="#FFFFFF" strokeWidth="2" />
          <text x={barX + (barW * (292 / 389)) / 2} y={y + 74} textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
            292 Governors’ Provinces (Elected Indirectly by PR-STV)
          </text>
          <rect x={barX + barW * (292 / 389)} y={y + 42} width={barW * (4 / 389)} height={54} fill={C.amber} stroke="#FFFFFF" strokeWidth="2" />
          <rect x={barX + barW * (296 / 389)} y={y + 42} width={barW * (93 / 389)} height={54} fill={C.purple} stroke="#FFFFFF" strokeWidth="2" />
          <text x={barX + barW * (296 / 389) + (barW * (93 / 389)) / 2} y={y + 74} textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
            93 Princely States (Nominated)
          </text>
          <text x={barX} y={y + 118} fontSize="13" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
            Includes 4 Chief Commissioners’ Provinces (Delhi, Ajmer-Merwara, Coorg, British Baluchistan) · Seats split General / Muslim / Sikh
          </text>

          {/* Bar 2: July-Aug 1946 Election Results (296 British India Seats) */}
          <text x={barX} y={y + 162} fontSize="16.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            2. July–August 1946 Indirect Election Results (296 British India Seats)
          </text>
          <rect x={barX} y={y + 176} width={barW * (208 / 296)} height={54} fill={C.green} stroke="#FFFFFF" strokeWidth="2" />
          <text x={barX + (barW * (208 / 296)) / 2} y={y + 208} textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
            Indian National Congress: 208 Seats (69% of Elected)
          </text>
          <rect x={barX + barW * (208 / 296)} y={y + 176} width={barW * (73 / 296)} height={54} fill={C.red} stroke="#FFFFFF" strokeWidth="2" />
          <text x={barX + barW * (208 / 296) + (barW * (73 / 296)) / 2} y={y + 208} textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
            Muslim League: 73
          </text>
          <rect x={barX + barW * (281 / 296)} y={y + 176} width={barW * (15 / 296)} height={54} fill={C.teal} stroke="#FFFFFF" strokeWidth="2" />
          <text x={barX + barW * (281 / 296) + (barW * (15 / 296)) / 2} y={y + 208} textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
            15
          </text>
          <text x={barX} y={y + 252} fontSize="13" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
            15 Others: Unionist (Punjab), Krishak Praja, Scheduled Castes Fed, Communist Party, Independents · League Boycotted 1st Sitting (9 Dec 1946)
          </text>

          {/* Bar 3: Post-Partition Reorganisation (1947 Act) */}
          <text x={barX} y={y + 296} fontSize="16.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            3. Post-Partition Assembly Strength (Indian Independence Act 1947): 299 Seats
          </text>
          <rect x={barX} y={y + 310} width={barW * (229 / 299)} height={54} fill={C.blueDark} stroke="#FFFFFF" strokeWidth="2" />
          <text x={barX + (barW * (229 / 299)) / 2} y={y + 342} textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
            229 Indian Provinces (After Partition of Punjab, Bengal & Sylhet)
          </text>
          <rect x={barX + barW * (229 / 299)} y={y + 310} width={barW * (70 / 299)} height={54} fill={C.purple} stroke="#FFFFFF" strokeWidth="2" />
          <text x={barX + barW * (229 / 299) + (barW * (70 / 299)) / 2} y={y + 342} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">
            70 Princely States (Gradually Joined)
          </text>

          <rect x={barX} y={y + 394} width={barW} height={96} rx="10" fill="#FFFBEB" stroke={C.amber} strokeWidth="2" />
          <text x={x + w / 2} y={y + 426} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.amber} fontFamily="var(--font-pen)">
            Critique vs Fact: NOT directly elected by adult suffrage, yet represented 15 Women, minorities & legal stalwarts!
          </text>
          <text x={x + w / 2} y={y + 455} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            Sovereign from 15 Aug 1947 (Dual Role: Drafted Constitution under Rajendra Prasad + Enacted Laws under G.V. Mavalankar!)
          </text>
          <text x={x + w / 2} y={y + 477} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
            284 members present on 24 Jan 1950 signed the final handwritten Constitution (Prem Behari Narain Raizada)
          </text>
        </g>
      );
    }

    /* 11. Constituent Assembly Committees Tree */
    case 'ca-committees-tree': {
      const midX = x + w / 2;
      const cw = 285;
      const cols = [
        {
          col: C.red,
          name: 'Dr. B. R. Ambedkar',
          role: 'Drafting Committee (29 Aug 1947)',
          items: [
            '7 Members: Ambedkar (Chair)',
            'Alladi Krishnaswami Ayyar',
            'N. Gopalaswami Ayyangar',
            'K.M. Munshi, Syed Saadullah',
            'N. Madhava Rau (rep B.L. Mitter)',
            'T.T. Krishnamachari (rep Khaitan)',
          ],
        },
        {
          col: C.blue,
          name: 'Jawaharlal Nehru',
          role: 'Union & States Architecture',
          items: [
            'Union Powers Committee',
            'Union Constitution Committee',
            'States Committee (Princely Talks)',
            'Moved Objectives Resolution',
            '(13 Dec 1946 → Adopted 22 Jan 47)',
            'Formed basis of Preamble',
          ],
        },
        {
          col: C.teal,
          name: 'Sardar Vallabhbhai Patel',
          role: 'Provinces & Rights Umbrella',
          items: [
            'Provincial Constitution Committee',
            'Advisory Comm on FR, Minorities,',
            '  Tribal & Excluded Areas',
            'Sub-Committees under Patel:',
            '• Fundamental Rights: J.B. Kripalani',
            '• Minorities: H.C. Mookherjee',
          ],
        },
        {
          col: C.amber,
          name: 'Dr. Rajendra Prasad',
          role: 'Assembly President & Procedure',
          items: [
            'Rules of Procedure Committee',
            'Steering Committee',
            'Ad-hoc Committee on National Flag',
            'Finance and Staff Committee',
            'Constitutional Advisor (Non-member):',
            '  Sir B.N. Rau (prepared initial draft)',
          ],
        },
      ];
      return (
        <g>
          <rect x={midX - 310} y={y + 4} width={620} height={54} rx="10" fill="#EFF6FF" stroke={C.blue} strokeWidth="2.2" />
          <text x={midX} y={y + 27} textAnchor="middle" fontSize="16.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            Constituent Assembly Committee Matrix (8 Major + 13 Minor Committees)
          </text>
          <text x={midX} y={y + 47} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
            9 Dec 1946 Temp Chair: Sachchidananda Sinha → 11 Dec 1946 Elected President: Rajendra Prasad; Vice-Presidents: H.C. Mookherjee & V.T. Krishnamachari
          </text>

          {cols.map((c, idx) => {
            const cx = x + idx * (cw + 20);
            return (
              <g key={c.name}>
                <PenArrow d={`M ${midX} ${y + 58} L ${cx + cw / 2} ${y + 84}`} color={c.col} width={1.9} marker="ink" />
                <Card x={cx} y={y + 88} w={cw} h={338} stroke={c.col} headerFill="#F8FAFC" title={c.name} sub={c.role} />
                {c.items.map((it, ii) => (
                  <text key={ii} x={cx + 14} y={y + 168 + ii * 40} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
                    {it}
                  </text>
                ))}
              </g>
            );
          })}

          <rect x={x} y={y + 444} width={w} height={54} rx="8" fill="#FEF2F2" stroke={C.red} strokeWidth="1.8" />
          <text x={midX} y={y + 476} textAnchor="middle" fontSize="14" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
            UPSC Favorite Trap: Drafting Committee was chaired by AMBEDKAR, whereas B.N. RAU was Constitutional Adviser (NOT an Assembly member)
          </text>
        </g>
      );
    }

    /* 12. Cabinet Mission 1946 3-Tier Grouping A/B/C */
    case 'cabinet-mission-tiers': {
      const midX = x + w / 2;
      const gw = 376;
      return (
        <g>
          {/* Tier 1: Weak Centre */}
          <rect x={x + 110} y={y + 6} width={w - 220} height={74} rx="10" fill="#EFF6FF" stroke={C.blue} strokeWidth="2.2" />
          <text x={midX} y={y + 32} textAnchor="middle" fontSize="17" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            TIER 3 (APEX): Weak Union Centre — Rejected Demand for Full Sovereign Pakistan!
          </text>
          <text x={midX} y={y + 58} textAnchor="middle" fontSize="14" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            Controlled ONLY 3 Subjects: (1) Defence, (2) Foreign Affairs, (3) Communications (+ tax powers for them) · Residuary vested in Provinces
          </text>

          <PenArrow d={`M ${midX - 240} ${y + 80} L ${x + gw / 2} ${y + 112}`} color={C.blue} width={2.2} marker="blue" />
          <PenArrow d={`M ${midX} ${y + 80} L ${midX} ${y + 112}`} color={C.teal} width={2.2} marker="ink" />
          <PenArrow d={`M ${midX + 240} ${y + 80} L ${x + w - gw / 2} ${y + 112}`} color={C.red} width={2.2} marker="red" />

          {/* Tier 2: Three Provincial Sections */}
          <Card x={x} y={y + 116} w={gw} h={220} stroke={C.blue} headerFill="#EFF6FF" title="SECTION / GROUP A (Hindu Majority)" sub="6 Provinces · General Dominated" />
          {['Madras, Bombay, United Provinces (UP)', 'Bihar, Central Provinces (CP), Orissa', '+ Chief Commissioners: Delhi, Ajmer, Coorg', 'Congress feared COMPULSORY grouping in B/C', 'would trap NWFP & Assam forever'].map((l, i) => (
            <text key={i} x={x + 16} y={y + 194 + i * 26} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          <Card x={midX - gw / 2} y={y + 116} w={gw} h={220} stroke={C.teal} headerFill="#F0FDFA" title="SECTION / GROUP B (North-West)" sub="Muslim-Majority Section" />
          {['Punjab, NWFP & Sindh', '(+ Baluchistan Chief Commissioner)', 'Note: NWFP had Congress ministry in 1946!', 'League saw Grouping B+C as "implicit Pakistan"', 'could secede after 10-year review'].map((l, i) => (
            <text key={i} x={midX - gw / 2 + 16} y={y + 194 + i * 26} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          <Card x={x + w - gw} y={y + 116} w={gw} h={220} stroke={C.red} headerFill="#FEF2F2" title="SECTION / GROUP C (Eastern)" sub="Bengal & Assam Together" />
          {['Bengal (Muslim majority) + Assam (Hindu maj.)', 'Overall combined section had narrow Muslim maj.', 'Gopinath Bordoloi (Assam) opposed compulsory', 'joining into Group C; Gandhi backed Assam!', 'Provincial Opt-out allowed ONLY AFTER 1st election'].map((l, i) => (
            <text key={i} x={x + w - gw + 16} y={y + 194 + i * 26} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          {/* Tier 3: Members, Lapse & Breakdown */}
          <rect x={x} y={y + 356} width={w} height={140} rx="10" fill="#FFFBEB" stroke={C.amber} strokeWidth="2" />
          <text x={midX} y={y + 384} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.amber} fontFamily="var(--font-pen)">
            Cabinet Mission Trio (March 1946): Pethick-Lawrence (SoS), Stafford Cripps (Board of Trade), A.V. Alexander (Admiralty)
          </text>
          <text x={midX} y={y + 414} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            Why it Broke Down: League accepted Compulsory Grouping as stepping-stone to Pakistan; Nehru (July 1946) asserted CA sovereign to drop grouping
          </text>
          <text x={midX} y={y + 442} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            Consequence: Jinnah withdrew acceptance (29 July 1946) → Called "Direct Action Day" (16 Aug 1946) → Calcutta Killings & Partition!
          </text>
          <text x={midX} y={y + 470} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
            Lasting Legacy: Constituent Assembly of 389 seats WAS formed under this plan! (Also ended Paramountcy over Princely States)
          </text>
        </g>
      );
    }

    /* 13. 42nd vs 44th Constitutional Amendment Balance */
    case 'amendment-42-vs-44': {
      const midX = x + w / 2;
      const cw = 570;
      return (
        <g>
          <Card x={x} y={y + 8} w={cw} h={390} stroke={C.red} headerFill="#FEF2F2" title="42nd AMENDMENT ACT (1976) — “Mini-Constitution”" sub="Swaran Singh Committee · Emergency Centralisation" />
          {[
            'Preamble: Added Socialist, Secular & Integrity (only time amended)',
            'Fundamental Duties (Part IVA, Art 51A): 10 Duties added; Art 31C expanded',
            'Executive: President BOUND by Council of Ministers advice (Art 74)',
            'Tenure: Extended Lok Sabha & State Assemblies from 5 → 6 years',
            'Judiciary: Curbed High Court writ power, added Art 368(4)(5) barring review',
            'Federal Shift: Moved 5 subjects to Concurrent List (Education, Forests, etc.)',
          ].map((l, i) => (
            <text key={i} x={x + 18} y={y + 92 + i * 50} fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          <PenArrow x1={x + cw + 4} y1={y + 205} x2={x + w - cw - 6} y2={y + 205} color={C.green} width={3} marker="green" />

          <Card x={x + w - cw} y={y + 8} w={cw} h={390} stroke={C.green} headerFill="#F0FDF4" title="44th AMENDMENT ACT (1978) — Emergency Safeguards" sub="Janata Govt Restores Checks & Balances" />
          {[
            'Art 352 Trigger: "Internal Disturbance" replaced by "ARMED REBELLION"',
            'Written Advice: President can act ONLY on WRITTEN recommendation of Cabinet',
            'Approval Window: Cut from 2 months → 1 month (Special Majority both Houses)',
            'Non-Suspendable Rights: Art 20 & Art 21 can NEVER be suspended even in Emergency',
            'Restored 5-yr House terms, Quorum, Media immunity & Supreme/High Court powers',
            'Right to Property: Moved from FR (Art 31) → Legal Right (Art 300A)',
          ].map((l, i) => (
            <text key={i} x={x + w - cw + 18} y={y + 92 + i * 50} fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">• {l}</text>
          ))}

          <rect x={x} y={y + 416} width={w} height={80} rx="10" fill="#EFF6FF" stroke={C.blue} strokeWidth="2" />
          <text x={midX} y={y + 446} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            Background Chain: 38th (1975 barred Emergency review) + 39th (shielded PM election) → 42nd (1976) → Shah Commission & 44th (1978)
          </text>
          <text x={midX} y={y + 474} textAnchor="middle" fontSize="13.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">
            Note: Fundamental Duties & Preamble words (Socialist, Secular, Integrity) & 5 Concurrent subjects from 42nd were RETAINED by 44th!
          </text>
        </g>
      );
    }
  }
};
