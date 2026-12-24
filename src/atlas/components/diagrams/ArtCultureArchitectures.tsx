import React from 'react';
import { PEN_PALETTE as C } from '../../data/diagrams';
import type { ArtArchKey } from '../../data/artCulture/diagramSchema';
import { wrapLines } from './HistoryDiagramCanvas';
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
          d={`M ${x} ${y + 10} a 10 10 0 0 1 10 -10 h ${w - 20} a 10 10 0 0 1 10 10 v ${sub ? 42 : 30} h -${w} z`}
          fill={headerFill || '#EFF6FF'}
        />
        <line
          x1={x}
          y1={y + (sub ? 52 : 40)}
          x2={x + w}
          y2={y + (sub ? 52 : 40)}
          stroke={stroke}
          strokeWidth="1.4"
        />
        <text
          x={x + w / 2}
          y={y + 24}
          textAnchor="middle"
          fontSize="15.5"
          fontWeight="700"
          fill={stroke}
          fontFamily="var(--font-pen)"
        >
          {title}
        </text>
        {sub && (
          <text
            x={x + w / 2}
            y={y + 42}
            textAnchor="middle"
            fontSize="12"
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

const WrappedList: React.FC<{
  items: string[];
  x: number;
  y: number;
  maxChars: number;
  rowStep: number;
  lineH?: number;
  fontSize?: number;
  bulletColor?: string;
}> = ({ items, x, y, maxChars, rowStep, lineH = 15, fontSize = 12.5, bulletColor = C.blue }) => (
  <g>
    {items.map((txt, idx) => {
      const lines = wrapLines(txt, maxChars).slice(0, 2);
      const cy = y + idx * rowStep;
      return (
        <g key={idx}>
          <circle cx={x + 4} cy={cy - 4} r={3} fill={bulletColor} />
          {lines.map((ln, li) => (
            <text
              key={li}
              x={x + 14}
              y={cy + li * lineH}
              fontSize={fontSize}
              fontWeight="600"
              fill={li === 0 ? C.ink : C.inkSoft}
              fontFamily="var(--font-pen)"
            >
              {ln}
            </text>
          ))}
        </g>
      );
    })}
  </g>
);

export const renderArtCultureArchitecture = (
  archKey: ArtArchKey,
  box: ArchBox,
): React.ReactNode => {
  const { x, y, w } = box;
  const midX = x + w / 2;

  switch (archKey) {
    /* 1. NAGARA, DRAVIDA, VESARA & STUPA CROSS-SECTIONS */
    case 'temple-nagara-dravida-vesara': {
      const cw = 286;
      const gap = 18;
      return (
        <g>
          {/* 1. Stupa Cutaway Anatomy */}
          <Card x={x} y={y + 6} w={cw} h={492} stroke={C.amberDark} headerFill="#FFFBEB" title="STUPA & CHAITYA ANATOMY" sub="Sanchi · Amaravati · Karle" />
          {/* Drawing Stupa Elevation */}
          <g transform={`translate(${x + 28}, ${y + 66})`}>
            {/* Plinth / Medhi */}
            <rect x={25} y={142} width={180} height={22} fill="#FDE68A" stroke={C.amberDark} strokeWidth="1.6" />
            {/* Pradakshinapatha */}
            <line x1={8} y1={164} x2={222} y2={164} stroke={C.ink} strokeWidth="2" />
            {/* Vedika Railing Posts */}
            {[28, 52, 76, 154, 178, 202].map((vx) => (
              <rect key={vx} x={vx} y={128} width={5} height={14} fill="#D97706" />
            ))}
            {/* Anda Dome */}
            <path d="M 45 142 A 70 68 0 0 1 185 142 Z" fill="#FEF3C7" stroke={C.amberDark} strokeWidth="2.2" />
            {/* Harmika Square */}
            <rect x={97} y={62} width={36} height={14} fill="#F59E0B" stroke={C.amberDark} strokeWidth="1.6" />
            {/* Yashti & Triple Chhatra */}
            <line x1={115} y1={24} x2={115} y2={62} stroke={C.ink} strokeWidth="2.4" />
            <rect x={95} y={26} width={40} height={5} rx="2" fill={C.amberDark} />
            <rect x={99} y={35} width={32} height={4} rx="2" fill={C.amberDark} />
            <rect x={103} y={43} width={24} height={4} rx="2" fill={C.amberDark} />
            {/* Leader labels */}
            <text x={144} y={34} fontSize="11" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">1. Chhatra (Triple)</text>
            <text x={142} y={54} fontSize="11" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">2. Yashti & Harmika</text>
            <text x={115} y={114} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">3. Anda (Cosmic Dome)</text>
            <text x={115} y={158} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">4. Medhi + Pradakshinapatha</text>
          </g>
          <WrappedList
            x={x + 14}
            y={y + 258}
            maxChars={36}
            rowStep={46}
            bulletColor={C.amberDark}
            items={[
              'Anda encloses relic casket (Dhatu-garbha) inside solid hemisphere',
              'Harmika atop dome symbolises sacred abode of gods; Yashti = world axis',
              '4 Toranas (cardinal gateways) carved with Jataka stories without Buddha image',
              'Chaitya = apsidal prayer hall with stupa; Vihara = monk courtyard rooms',
              'Lomas Rishi (Barabar): oldest carved rock Chaitya arch copying wooden hut',
            ]}
          />

          {/* 2. Nagara Elevation */}
          <Card x={x + cw + gap} y={y + 6} w={cw} h={492} stroke={C.blue} headerFill="#EFF6FF" title="NAGARA STYLE (NORTH)" sub="Curved Rekha-Shikhara · No Enclosure" />
          <g transform={`translate(${x + cw + gap + 28}, ${y + 66})`}>
            {/* Jagati Platform */}
            <rect x={12} y={152} width={206} height={14} fill="#BFDBFE" stroke={C.blueDark} strokeWidth="1.5" />
            {/* Mandapa + Garbhagriha body */}
            <rect x={28} y={116} width={76} height={36} fill="#EFF6FF" stroke={C.blue} strokeWidth="1.6" />
            <polygon points="24,116 66,86 108,116" fill="#DBEAFE" stroke={C.blue} strokeWidth="1.6" />
            {/* Sanctum Tower (Curved Shikhara) */}
            <rect x={114} y={112} width={86} height={40} fill="#DBEAFE" stroke={C.blueDark} strokeWidth="1.8" />
            <path d="M 114 112 Q 124 55 144 38 L 170 38 Q 190 55 200 112 Z" fill="#93C5FD" stroke={C.blueDark} strokeWidth="2" />
            {/* Amalaka + Kalasha */}
            <ellipse cx={157} cy={34} rx={16} ry={6} fill={C.amber} stroke={C.ink} strokeWidth="1.4" />
            <polygon points="154,28 157,16 160,28" fill={C.red} />
            <text x={157} y={14} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">Kalasha + Amalaka</text>
            <text x={157} y={84} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">Shikhara</text>
            <text x={157} y={136} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">Garbhagriha</text>
            <text x={66} y={136} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">Mandapa</text>
          </g>
          <WrappedList
            x={x + cw + gap + 14}
            y={y + 258}
            maxChars={36}
            rowStep={46}
            bulletColor={C.blue}
            items={[
              'Raised stone Jagati terrace; NO huge outer boundary wall or gopuram',
              'Curving Shikhara (Latina, Phamsana, Valabhi) crowned by ribbed Amalaka + Kalasha',
              'Doorway guarded by river goddesses Ganga & Yamuna (distinct from South dvarapalas)',
              'Panchayatana layout: main shrine + 4 corner sub-shrines (Deogarh, Khajuraho)',
              'Odisha sub-school: Rekha-deul (sanctum) + Jagamohana (hall) without pillars',
            ]}
          />

          {/* 3. Dravida Elevation */}
          <Card x={x + (cw + gap) * 2} y={y + 6} w={cw} h={492} stroke={C.red} headerFill="#FEF2F2" title="DRAVIDA STYLE (SOUTH)" sub="Stepped Pyramid Vimana + Gopuram" />
          <g transform={`translate(${x + (cw + gap) * 2 + 24}, ${y + 66})`}>
            {/* Compound wall & Gopuram Gateway */}
            <rect x={6} y={148} width={224} height={18} fill="#FEE2E2" stroke={C.red} strokeWidth="1.5" />
            <rect x={12} y={96} width={36} height={52} fill="#FCA5A5" stroke={C.redDark} strokeWidth="1.6" />
            <polygon points="8,96 30,52 52,96" fill="#EF4444" stroke={C.redDark} strokeWidth="1.6" />
            {/* Tank */}
            <rect x={54} y={138} width={36} height={10} fill="#93C5FD" stroke={C.blue} strokeWidth="1.2" />
            {/* Stepped Vimana (Talas) */}
            <rect x={118} y={118} width={96} height={30} fill="#FEE2E2" stroke={C.redDark} strokeWidth="1.7" />
            <rect x={128} y={94} width={76} height={24} fill="#FECACA" stroke={C.redDark} strokeWidth="1.6" />
            <rect x={138} y={72} width={56} height={22} fill="#FCA5A5" stroke={C.redDark} strokeWidth="1.6" />
            <rect x={148} y={54} width={36} height={18} fill="#F87171" stroke={C.redDark} strokeWidth="1.6" />
            {/* Octagonal Capstone (Southern Shikhara!) + Stupi */}
            <path d="M 148 54 Q 166 32 184 54 Z" fill={C.amber} stroke={C.ink} strokeWidth="1.5" />
            <line x1={166} y1={30} x2={166} y2={42} stroke={C.ink} strokeWidth="2.2" />
            <text x={30} y={44} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">Gopuram</text>
            <text x={166} y={24} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">Shikhara + Stupi</text>
            <text x={166} y={108} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">Vimana (Talas)</text>
          </g>
          <WrappedList
            x={x + (cw + gap) * 2 + 14}
            y={y + 258}
            maxChars={36}
            rowStep={46}
            bulletColor={C.red}
            items={[
              'High compound wall (Prakara) pierced by towering gateway (Gopuram)',
              'Stepped pyramidal Vimana rising in diminishing horizontal storeys (Talas)',
              'TRAPS: In South, "Shikhara" = ONLY the octagonal dome-cap + Stupi finial!',
              'Mandatory temple water tank (Kalyani / Pushkarini) + fierce Dvarapala guards',
              'Examples: Mahabalipuram Shore, Brihadeeswara Thanjavur, Meenakshi Madurai',
            ]}
          />

          {/* 4. Vesara Hybrid */}
          <Card x={x + (cw + gap) * 3} y={y + 6} w={cw} h={492} stroke={C.teal} headerFill="#F0FDFA" title="VESARA & HOYSALA (DECCAN)" sub="Hybrid Plan · Stellate Soapstone" />
          <g transform={`translate(${x + (cw + gap) * 3 + 30}, ${y + 66})`}>
            {/* Top-down Stellate Star Plan + Elevation */}
            <polygon
              points="113,20 128,58 168,48 148,84 185,104 146,120 156,160 118,140 94,174 86,134 46,144 68,108 32,88 72,72 62,32 98,54"
              fill="#CCFBF1"
              stroke={C.teal}
              strokeWidth="2.2"
            />
            <circle cx={110} cy={96} r={22} fill="#FFFFFF" stroke={C.teal} strokeWidth="1.8" />
            <text x={110} y={100} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.teal} fontFamily="var(--font-pen)">Stellate Plan</text>
            <text x={110} y={182} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.inkSoft} fontFamily="var(--font-pen)">Hoysala Zig-Zag Star (Jagati Platform)</text>
          </g>
          <WrappedList
            x={x + (cw + gap) * 3 + 14}
            y={y + 258}
            maxChars={36}
            rowStep={46}
            bulletColor={C.teal}
            items={[
              'Pioneered by Chalukyas of Badami/Kalyani & Rashtrakutas between Vindhyas-Krishna',
              'Combines Nagara curvilinear projection with Dravida horizontal tiered mouldings',
              'Hoysala evolution (Belur, Halebidu, Somnathpur): soft Chloritic Schist (soapstone)',
              'Stellate (star-shaped) multi-shrine (Eka/Dwi/Trikuta) plans on raised jagati terrace',
              'Pattadakal UNESCO site showcases BOTH pure Nagara & pure Dravida side-by-side!',
            ]}
          />
        </g>
      );
    }

    /* 2. TRABEATE VS ARCUATE STRUCTURAL ENGINEERING */
    case 'trabeate-vs-arcuate': {
      const cw = 582;
      return (
        <g>
          <Card x={x} y={y + 6} w={cw} h={492} stroke={C.amberDark} headerFill="#FFFBEB" title="1. TRABEATE SYSTEM (Indigenous Temples)" sub="Horizontal Lintel Beams · Corbelling · Weight & Gravity" />
          {/* Architectural Engineering Graphic Left */}
          <g transform={`translate(${x + 48}, ${y + 72})`}>
            {/* Pillars */}
            <rect x={30} y={56} width={28} height={115} fill="#FDE68A" stroke={C.amberDark} strokeWidth="2" />
            <rect x={182} y={56} width={28} height={115} fill="#FDE68A" stroke={C.amberDark} strokeWidth="2" />
            {/* Horizontal Lintel */}
            <rect x={18} y={36} width={204} height={20} fill="#F59E0B" stroke={C.amberDark} strokeWidth="2" />
            {/* Vertical Down Force Arrows */}
            <PenArrow x1={120} y1={10} x2={120} y2={33} color={C.red} width={2.4} marker="red" />
            <text x={120} y={50} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">Flat Lintel Beam (Tension Limit)</text>

            {/* Corbelled Arch on right side of inset */}
            <g transform="translate(260, 0)">
              <rect x={16} y={136} width={40} height={35} fill="#FEF3C7" stroke={C.amberDark} strokeWidth="1.6" />
              <rect x={164} y={136} width={40} height={35} fill="#FEF3C7" stroke={C.amberDark} strokeWidth="1.6" />
              <rect x={30} y={110} width={40} height={26} fill="#FDE68A" stroke={C.amberDark} strokeWidth="1.6" />
              <rect x={150} y={110} width={40} height={26} fill="#FDE68A" stroke={C.amberDark} strokeWidth="1.6" />
              <rect x={46} y={84} width={44} height={26} fill="#FCD34D" stroke={C.amberDark} strokeWidth="1.6" />
              <rect x={130} y={84} width={44} height={26} fill="#FCD34D" stroke={C.amberDark} strokeWidth="1.6" />
              <rect x={64} y={58} width={92} height={26} fill="#F59E0B" stroke={C.amberDark} strokeWidth="1.6" />
              <text x={110} y={188} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">Corbelled Stepping (Early Qutb Quwwat-ul-Islam)</text>
            </g>
            <text x={120} y={188} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">Post & Lintel Support</text>
          </g>
          <WrappedList
            x={x + 22}
            y={y + 286}
            maxChars={68}
            rowStep={42}
            bulletColor={C.amberDark}
            items={[
              'Span Principle: Horizontal stone beams (lintels) balanced across heavy vertical pillars',
              'Corbelled Arches & Domes: Successive courses project inward step-by-step until meeting at apex',
              'Mortar & Binding: Dry stone masonry held by sheer weight, iron dowels & interlocking joints',
              'Spatial Character: Closely spaced pillars needed; narrow spans & intimate dark sanctums',
              'Ornamentation: Human/divine figurative reliefs, lotus motifs, bell-chains & yaksha sculptures',
            ]}
          />

          {/* 2. Arcuate Engineering Right */}
          <Card x={x + w - cw} y={y + 6} w={cw} h={492} stroke={C.blue} headerFill="#EFF6FF" title="2. ARCUATE SYSTEM (Indo-Islamic Monuments)" sub="True Voussoir Arch · Keystone · Squinch Dome · Lime Mortar" />
          <g transform={`translate(${x + w - cw + 46}, ${y + 72})`}>
            {/* True Arch with Voussoirs & Keystone */}
            <path d="M 35 170 L 35 95 A 85 85 0 0 1 205 95 L 205 170 L 175 170 L 175 95 A 55 55 0 0 0 65 95 L 65 170 Z" fill="#DBEAFE" stroke={C.blueDark} strokeWidth="2" />
            {/* Keystone */}
            <polygon points="108,10 132,10 127,42 113,42" fill={C.red} stroke={C.ink} strokeWidth="1.5" />
            <text x={120} y={28} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">KEY</text>
            <text x={120} y={188} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">True Arch (Keystone Locks Compression)</text>

            {/* Squinch + Double Dome */}
            <g transform="translate(260, 0)">
              <rect x={30} y={118} width={160} height={52} fill="#EFF6FF" stroke={C.blue} strokeWidth="1.6" />
              {/* Outer Bulbous Dome */}
              <path d="M 35 118 Q 30 32 110 18 Q 190 32 185 118" fill="#BFDBFE" stroke={C.blueDark} strokeWidth="2" />
              {/* Inner Structural Dome */}
              <path d="M 52 118 A 58 56 0 0 1 168 118" fill="#FFFFFF" stroke={C.blue} strokeWidth="1.6" strokeDasharray="4 3" />
              <text x={110} y={54} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">Outer Shell</text>
              <text x={110} y={102} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.inkSoft} fontFamily="var(--font-pen)">Inner Dome</text>
              <text x={110} y={188} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">Double Dome (Sikandar Lodi → Taj)</text>
            </g>
          </g>
          <WrappedList
            x={x + w - cw + 22}
            y={y + 286}
            maxChars={68}
            rowStep={42}
            bulletColor={C.blue}
            items={[
              'True Arch Milestones: 1st true arch at Balban’s Tomb (1287); Alai Darwaza (1311, horseshoe)',
              'Load Path: Wedge-shaped voussoirs lock around central Keystone spreading thrust smoothly outward',
              'Lime-Mortar & Squinches: Lime-surkhi cement + corner squinches convert square room to circular dome',
              'Double Dome (Lodi Gardens → Humayun’s Tomb): Raises tall outer silhouette while keeping ceiling intimate',
              'Surface Art: No idols — Calligraphy (Kufic/Naskh), Arabesque vines, Jaali lattice & Pietra Dura inlay',
            ]}
          />
        </g>
      );
    }

    /* 3. MUGHAL & CHARBAGH EVOLUTION */
    case 'mughal-charbagh-evolution': {
      const stages = [
        {
          col: C.amberDark,
          yr: '1569–1570',
          name: 'Humayun’s Tomb (Delhi)',
          tag: 'Charbagh + Double Dome',
          pts: ['Architect: Mirak Mirza Ghiyas', 'First grand garden-tomb in India (4-fold Charbagh water channels)', 'Red sandstone + white marble contrast + Persian Double Dome'],
        },
        {
          col: C.red,
          yr: '1571–1585',
          name: 'Fatehpur Sikri (Akbar)',
          tag: 'Trabeate + Arcuate Synthesis',
          pts: ['Buland Darwaza: 54m Gujarat victory gate (half-dome portal)', 'Panch Mahal (5-tier Buddhist-like pavilion) & Diwan-i-Khas pillar', 'White marble Tomb of Salim Chishti (serpentine brackets & jaalis)'],
        },
        {
          col: C.teal,
          yr: '1622–1628',
          name: 'Itimad-ud-Daula (Agra)',
          tag: 'First All-Marble + Pietra Dura',
          pts: ['Built by Nur Jahan for father Mirza Ghiyas Beg', 'Marks shift from Akbar’s red sandstone to Shah Jahan white marble', 'First full use of Pietra Dura (Parchin Kari semi-precious inlay)'],
        },
        {
          col: C.blue,
          yr: '1632–1653',
          name: 'Taj Mahal & Red Fort (Shah Jahan)',
          tag: 'Climax Symmetry & Shahjahani',
          pts: ['Ustad Ahmad Lahauri: Onion dome, 4 detached corner minarets', 'Foreshortening & optical symmetry + Yamuna riverside plinth', 'Multifoil (cusped) arches, Moti Masjid, Peacock Throne & Jama Masjid'],
        },
      ];
      const sw = (w - 48) / 4;
      return (
        <g>
          {/* Charbagh schematic top banner */}
          <rect x={x} y={y + 4} width={w} height={116} rx="10" fill="#F8FAFC" stroke={C.ink} strokeWidth="1.8" />
          {/* Left miniature Charbagh grid diagram */}
          <g transform={`translate(${x + 20}, ${y + 14})`}>
            <rect x={0} y={0} width={96} height={96} rx="4" fill="#DCFCE7" stroke={C.greenDark} strokeWidth="1.6" />
            <line x1={48} y1={0} x2={48} y2={96} stroke={C.blue} strokeWidth="6" />
            <line x1={0} y1={48} x2={96} y2={48} stroke={C.blue} strokeWidth="6" />
            <rect x={36} y={36} width={24} height={24} rx="3" fill="#FEF2F2" stroke={C.red} strokeWidth="1.8" />
            <text x={48} y={52} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">Tomb</text>
          </g>
          <text x={x + 136} y={y + 30} fontSize="15.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            Charbagh (Four-Fold Paradise Garden) & Hasht-Bihisht (Eight-Chamber) Evolution
          </text>
          <WrappedList
            x={x + 136}
            y={y + 54}
            maxChars={115}
            rowStep={24}
            bulletColor={C.teal}
            items={[
              'Babur introduced formal Charbagh geometry (Aram Bagh Agra); Humayun’s Tomb placed the mausoleum at center; Taj shifted tomb to river edge!',
              'Key Late Shift: Aurangzeb built Bibi ka Maqbara (Aurangabad, "Poor Man’s Taj") & Badshahi Mosque (Lahore) as imperial treasury shrank.',
              'Post-Mughal Synthesis: Golden Temple Harmandir Sahib (Sarovar + Chhatri domes), Jaipur Hawa Mahal, & Lutyens-Baker Indo-Saracenic New Delhi.',
            ]}
          />

          {/* 4 Monument Cards */}
          {stages.map((st, idx) => {
            const sx = x + idx * (sw + 16);
            return (
              <g key={st.name}>
                <Card x={sx} y={y + 136} w={sw} h={362} stroke={st.col} headerFill="#F8FAFC" title={st.name} sub={`${st.yr} · ${st.tag}`} />
                <WrappedList
                  x={sx + 12}
                  y={y + 216}
                  maxChars={33}
                  rowStep={92}
                  lineH={16}
                  fontSize={12.5}
                  bulletColor={st.col}
                  items={st.pts}
                />
                {idx < 3 && (
                  <PenArrow x1={sx + sw + 2} y1={y + 318} x2={sx + sw + 14} y2={y + 318} color={C.ink} width={2.2} marker="ink" />
                )}
              </g>
            );
          })}
        </g>
      );
    }

    /* 4. GANDHARA, MATHURA & AMARAVATI SCULPTURE SCHOOLS + MUDRAS */
    case 'gandhara-mathura-amaravati': {
      const sw = (w - 36) / 3;
      const schools = [
        {
          col: C.blue,
          t: '1. GANDHARA (Greco-Buddhist)',
          sub: 'Taxila · Peshawar · Bamiyan (Kushans)',
          items: [
            'Stone/Medium: Bluish-grey schist early; soft lime stucco & clay later (3rd–5th c.)',
            'Greco-Roman Traits: Wavy curly hair, realistic musculature, heavy pleated toga robe',
            'Spiritual Mood: Calm half-closed meditative eyes, moustache, plain halo behind head',
            'Iconography: Mainly Buddhist (Buddha, Maitreya Bodhisattva); Apollo facial proportion',
          ],
        },
        {
          col: C.red,
          t: '2. MATHURA (Indigenous Yaksha)',
          sub: 'Mathura · Sonkh · Sarnath Roots',
          items: [
            'Stone/Medium: Cream-spotted Red Sandstone from Sikri quarries (indigenous craft)',
            'Root Form: Evolved directly from massive Mauryan/Shunga stone Yaksha-Yakshi figures',
            'Spiritual Mood: Delighted smiling face, broad shoulders, muscular chest, shaven head + curl',
            'All 3 Faiths: Sculpted Buddha, Jain Tirthankaras & Hindu deities (Kanishka headless statue!)',
          ],
        },
        {
          col: C.teal,
          t: '3. AMARAVATI (Narrative Marble)',
          sub: 'Krishna–Godavari Delta (Satavahana-Ikshvaku)',
          items: [
            'Stone/Medium: Luminous White / Greenish Limestone (often called Palnad marble)',
            'Composition: Multi-figure crowded narrative medallions showing dynamic movement',
            'Transition: Early aniconic symbols (throne/footprints) + later human Buddha reliefs',
            'Sites: Amaravati, Nagarjunakonda, Ghantasala, Jaggayyapeta; influenced Sri Lanka & SE Asia',
          ],
        },
      ];
      return (
        <g>
          {schools.map((sc, idx) => {
            const sx = x + idx * (sw + 18);
            return (
              <g key={sc.t}>
                <Card x={sx} y={y + 6} w={sw} h={358} stroke={sc.col} headerFill="#F8FAFC" title={sc.t} sub={sc.sub} />
                <WrappedList x={sx + 14} y={y + 84} maxChars={44} rowStep={68} bulletColor={sc.col} items={sc.items} />
              </g>
            );
          })}
          {/* Bottom Strip: Essential Buddha Mudras (UPSC Prelims Classic) */}
          <rect x={x} y={y + 382} width={w} height={116} rx="10" fill="#FFFBEB" stroke={C.amberDark} strokeWidth="2" />
          <text x={midX} y={y + 408} textAnchor="middle" fontSize="15" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
            Core Sculptural Mudras of the Buddha (UPSC Prelims Matching Key)
          </text>
          {[
            { m: 'Bhumisparsha', d: 'Calling Earth to witness defeat of Mara (Bodh Gaya enlightenment)' },
            { m: 'Dharmachakra', d: 'First Sermon turning Wheel of Law at Deer Park, Sarnath' },
            { m: 'Abhaya & Varada', d: 'Fearlessness/protection (raised palm) & Charity/boon-granting' },
            { m: 'Dhyana (Samadhi)', d: 'Both hands resting palm-up on lap in deep cosmic meditation' },
          ].map((md, mi) => {
            const mw = (w - 60) / 4;
            const mx = x + 16 + mi * (mw + 9);
            return (
              <g key={md.m}>
                <rect x={mx} y={y + 422} width={mw} height={64} rx="7" fill="#FFFFFF" stroke={C.amber} strokeWidth="1.4" />
                <text x={mx + mw / 2} y={y + 440} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">{md.m}</text>
                {wrapLines(md.d, 34).slice(0, 2).map((ln, li) => (
                  <text key={li} x={mx + mw / 2} y={y + 457 + li * 14} textAnchor="middle" fontSize="11" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">{ln}</text>
                ))}
              </g>
            );
          })}
        </g>
      );
    }

    /* 5. CHOLA NATARAJA BRONZE ICONOGRAPHY + LOST-WAX */
    case 'chola-nataraja-iconography': {
      const centerX = x + 310;
      const centerY = y + 255;
      return (
        <g>
          {/* Left Architectural Figure Box */}
          <rect x={x} y={y + 4} width={630} height={492} rx="12" fill="#FFFDF9" stroke={C.amberDark} strokeWidth="2.1" />
          <text x={centerX} y={y + 30} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
            Chola Nataraja Bronze: Cosmic Dance of Shiva (10th–12th Century CE)
          </text>

          {/* Prabhamandala Outer Fire Halo */}
          <circle cx={centerX} cy={centerY} r={148} fill="none" stroke={C.red} strokeWidth="5" strokeDasharray="10 6" />
          <circle cx={centerX} cy={centerY} r={140} fill="none" stroke={C.amber} strokeWidth="2.5" />
          {/* Stylised Nataraja Silhouette */}
          <circle cx={centerX} cy={centerY - 76} r={18} fill="#FDE68A" stroke={C.ink} strokeWidth="2.2" />
          {/* Flowing Ganga Locks */}
          <path d={`M ${centerX - 18} ${centerY - 78} Q ${centerX - 88} ${centerY - 82} ${centerX - 115} ${centerY - 62}`} fill="none" stroke={C.blue} strokeWidth="2.5" />
          <path d={`M ${centerX + 18} ${centerY - 78} Q ${centerX + 88} ${centerY - 82} ${centerX + 115} ${centerY - 62}`} fill="none" stroke={C.blue} strokeWidth="2.5" />
          {/* Torso */}
          <path d={`M ${centerX - 20} ${centerY - 56} L ${centerX + 20} ${centerY - 56} L ${centerX + 14} ${centerY + 8} L ${centerX - 14} ${centerY + 8} Z`} fill="#F59E0B" stroke={C.ink} strokeWidth="2" />
          {/* Upper Arms (Damaru & Agni) */}
          <path d={`M ${centerX - 20} ${centerY - 50} L ${centerX - 96} ${centerY - 40}`} stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
          <circle cx={centerX - 102} cy={centerY - 40} r={11} fill={C.blueFill} stroke={C.blue} strokeWidth="2" />
          <path d={`M ${centerX + 20} ${centerY - 50} L ${centerX + 96} ${centerY - 40}`} stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
          <circle cx={centerX + 102} cy={centerY - 40} r={11} fill={C.redFill} stroke={C.red} strokeWidth="2" />
          {/* Lower Arms (Abhaya & Gajahasta across body) */}
          <path d={`M ${centerX - 18} ${centerY - 38} L ${centerX - 70} ${centerY + 6}`} stroke={C.ink} strokeWidth="3.8" strokeLinecap="round" />
          <path d={`M ${centerX + 18} ${centerY - 38} L ${centerX - 38} ${centerY + 28}`} stroke={C.blue} strokeWidth="3.8" strokeLinecap="round" />
          {/* Legs: Right standing on Apasmara; Left lifted (Kunjita) */}
          <path d={`M ${centerX - 6} ${centerY + 8} L ${centerX + 6} ${centerY + 95}`} stroke={C.ink} strokeWidth="4.5" strokeLinecap="round" />
          <path d={`M ${centerX + 8} ${centerY + 8} L ${centerX - 64} ${centerY + 52} L ${centerX - 76} ${centerY + 70}`} stroke={C.green} strokeWidth="4.2" strokeLinecap="round" />
          {/* Apasmara Dwarf + Lotus Pedestal */}
          <ellipse cx={centerX + 6} cy={centerY + 108} rx={44} ry={14} fill="#E2E8F0" stroke={C.ink} strokeWidth="1.8" />
          <rect x={centerX - 64} y={centerY + 124} width={140} height={16} rx="4" fill="#FDE68A" stroke={C.amberDark} strokeWidth="1.6" />

          {/* Leader Labels inside Diagram */}
          <text x={x + 18} y={y + 115} fontSize="12" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">1. Upper Right: Damaru</text>
          <text x={x + 18} y={y + 131} fontSize="11" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">(Cosmic Creation Sound)</text>

          <text x={x + 455} y={y + 115} fontSize="12" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">2. Upper Left: Agni Flame</text>
          <text x={x + 455} y={y + 131} fontSize="11" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">(Destruction & Renewal)</text>

          <text x={x + 18} y={y + 275} fontSize="12" fontWeight="700" fill={C.teal} fontFamily="var(--font-pen)">3. Lower Right: Abhaya</text>
          <text x={x + 18} y={y + 291} fontSize="11" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">("Do Not Fear" Protection)</text>

          <text x={x + 18} y={y + 382} fontSize="12" fontWeight="700" fill={C.greenDark} fontFamily="var(--font-pen)">4. Gajahasta + Lifted Foot</text>
          <text x={x + 18} y={y + 398} fontSize="11" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">(Points to Moksha Release)</text>

          <text x={x + 430} y={y + 382} fontSize="12" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">5. Right Foot on Apasmara</text>
          <text x={x + 430} y={y + 398} fontSize="11" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">(Crushing Ignorance/Ego)</text>

          <text x={centerX} y={y + 468} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
            6. Prabhamandala Ring of Flames = Endless Cycle of Time · Flowing Hair = Ganga + Crescent Moon
          </text>

          {/* Right Panel: Madhuchista Lost-Wax Technique + Key Sites */}
          <Card x={x + 648} y={y + 4} w={w - 648} h={492} stroke={C.blue} headerFill="#EFF6FF" title="MADHUCHISTA VIDHANA (Lost-Wax Method)" sub="Described in Shilpa Shastras & Manasara" />
          <WrappedList
            x={x + 664}
            y={y + 84}
            maxChars={60}
            rowStep={72}
            bulletColor={C.blue}
            items={[
              'Step 1 (Wax Core): Artisan sculpts detailed solid image in pure beeswax + resin (no joints!).',
              'Step 2 (Clay Mould): Wax model coated in fine river-clay layers leaving bottom drain channels.',
              'Step 3 (Dewaxing): Mould heated gently in fire until molten beeswax drains out, leaving hollow cavity.',
              'Step 4 (Molten Panchaloha): Five-metal alloy (copper-dominant) poured into glowing hot clay mould.',
              'Step 5 (Chiselling): Clay broken away ONCE (unique single edition!) — artisan chases & polishes bronze.',
              'Centers & Contrast: Swamimalai & Thanjavur (solid Chola bronzes) vs Gupta Sultanganj Copper Buddha (hollow).',
            ]}
          />
        </g>
      );
    }

    /* 6. MEDIEVAL TEMPLE WALL ICONOGRAPHY */
    case 'temple-wall-iconography': {
      const lw = 480;
      return (
        <g>
          <Card x={x} y={y + 6} w={lw} h={490} stroke={C.amberDark} headerFill="#FFFBEB" title="TEMPLE WALL SCULPTURAL TIERS" sub="Architectural Band Reading (Bottom → Top)" />
          {/* Layered Architectural Wall Elevation */}
          <g transform={`translate(${x + 30}, ${y + 72})`}>
            {[
              { col: '#7C2D12', bg: '#FDE68A', h: 68, y0: 325, t: '1. JAGATI & ADHISHTHANA (Base Mouldings)', s: 'Gajathara (Elephants), Ashvathara (Horses), Narathara (Humans)' },
              { col: '#B45309', bg: '#FEF3C7', h: 112, y0: 205, t: '2. JANGHA (Main Vertical Wall Niches)', s: 'Central Deities, Ashtadikpalas (8 Corners), Mithuna & Surasundaris' },
              { col: '#1D4ED8', bg: '#DBEAFE', h: 62, y0: 135, t: '3. MANDOVARA / VARANDIKA CORNICE', s: 'Erotic & Narrative Kama-Moksha Friezes + Secular Everyday Life' },
              { col: '#991B1B', bg: '#FEE2E2', h: 116, y0: 10, t: '4. SHIKHARA & URUSHINGA TURRETS', s: 'Repeating miniature shikharas rising to Gavaksha & Amalaka crown' },
            ].map((b) => (
              <g key={b.t}>
                <rect x={0} y={b.y0} width={420} height={b.h} rx="8" fill={b.bg} stroke={b.col} strokeWidth="2" />
                <text x={210} y={b.y0 + 26} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={b.col} fontFamily="var(--font-pen)">{b.t}</text>
                {wrapLines(b.s, 48).map((ln, li) => (
                  <text key={li} x={210} y={b.y0 + 48 + li * 16} textAnchor="middle" fontSize="12" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">{ln}</text>
                ))}
              </g>
            ))}
          </g>

          <Card x={x + lw + 20} y={y + 6} w={w - lw - 20} h={490} stroke={C.blue} headerFill="#EFF6FF" title="WHO YOU MEET ON A MEDIEVAL TEMPLE WALL" sub="Sacred Guardians, Heavenly Beauties & Secular Mirror" />
          <WrappedList
            x={x + lw + 38}
            y={y + 84}
            maxChars={78}
            rowStep={72}
            bulletColor={C.blue}
            items={[
              'Garbhagriha & Parivara Devatas: Main cult deity inside dark sanctum; avatars & family deities placed on cardinal outer wall niches.',
              'Ashtadikpalas (8 Directional Guardians): Indra (E), Agni (SE), Yama (S), Nirrti (SW), Varuna (W), Vayu (NW), Kubera (N), Ishana (NE).',
              'Doorway & Aquatic Guardians: North temples feature Ganga (makara) & Yamuna (tortoise); South temples carve fierce winged Dvarapalas.',
              'Surasundaris (Alasa Kanyas): Celestial nymphs adjusting anklets, writing letters, playing flute — celebrated at Khajuraho & Konark!',
              'Mithuna & Secular Friezes: Cosmic union symbols + dancers, royal court processions, wrestlers & war scenes along lower plinth bands.',
              'Regional Zeniths: Odisha (Konark wheel, Mukteshwara Torana), Chandela (Khajuraho Kandariya), Solanki (Modhera & Dilwara marble), Hoysala.',
            ]}
          />
        </g>
      );
    }

    /* 7. HINDUSTANI MUSIC GRAMMAR ARCHITECTURE */
    case 'hindustani-music-architecture': {
      const cw = 385;
      return (
        <g>
          <Card x={x} y={y + 6} w={cw} h={490} stroke={C.purple} headerFill="#F5F3FF" title="1. FOUNDATIONAL THEORY" sub="Swara · Raga · 10 Thaats · Time Cycle" />
          <WrappedList
            x={x + 16}
            y={y + 84}
            maxChars={44}
            rowStep={76}
            bulletColor={C.purple}
            items={[
              '22 Shrutis & 7 Shuddha Swaras: Sa, Re, Ga, Ma, Pa, Dha, Ni (Sa & Pa = Achala / immovable!)',
              '10 Thaats (V.N. Bhatkhande): Parent heptatonic scales (Bilawal, Kalyan, Khamaj, Bhairav, Bhairavi, Asavari, Todi, Poorvi, Marwa, Kafi)',
              'Time Theory (Praharas): Sandhiprakash ragas (sunrise/sunset) use komal Re-Dha; morning/midnight follow distinct note rules',
              'Vadi & Samvadi: King note (Vadi) & Prime Minister note (Samvadi, 4th/5th apart) define raga mood',
              'Text Evolution: Samaveda → Natyashastra → Matanga Brihaddeshi (word Raga) → Sangita Ratnakara (13th c.)',
            ]}
          />

          <Card x={x + cw + 22} y={y + 6} w={cw} h={490} stroke={C.blue} headerFill="#EFF6FF" title="2. VOCAL STYLES & GENRES" sub="Dhrupad · Khayal · Semi-Classical" />
          <WrappedList
            x={x + cw + 38}
            y={y + 84}
            maxChars={44}
            rowStep={76}
            bulletColor={C.blue}
            items={[
              'Dhrupad (Oldest): Strict, meditative Sanskrit/Braj; Alap-Jod-Jhala + Pakhawaj accompaniment (Raja Man Singh Tomar, Tansen, Dagarvani)',
              'Khayal ("Imagination"): Flexible Bandish, Bada/Chota Khayal, intricate Taans & Tabla (Amir Khusrau myth → Sadarang/Adarang at Delhi!)',
              'Dhamar: 14-beat Holi devotional cycle bridging Dhrupad majesty & spring festivities',
              'Thumri (Romantic): Light semi-classical expressing Radha-Krishna devotion (Purab/Banaras & Punjab ang; Begum Akhtar)',
              'Tappa & Tarana: Rapid camel-driver Punjabi loops (Shori Mian) vs rhythmic syllable bursts (Tarana)',
            ]}
          />

          <Card x={x + (cw + 22) * 2} y={y + 6} w={w - (cw + 22) * 2} h={490} stroke={C.teal} headerFill="#F0FDFA" title="3. MAJOR GHARANAS" sub="Guru-Shishya Regional Lineages" />
          <WrappedList
            x={x + (cw + 22) * 2 + 16}
            y={y + 84}
            maxChars={44}
            rowStep={76}
            bulletColor={C.teal}
            items={[
              'Gwalior Gharana: Oldest Khayal gharana; balanced open-voice singing (Nathu Khan, Vishnu Digambar Paluskar)',
              'Agra (Rangeela): Strong Dhrupad-Dhamar Nom-Tom alap before Khayal (Faiyaz Khan)',
              'Kirana Gharana: Intonate purity & meditative sustained notes (Abdul Karim Khan, Bhimsen Joshi, Gangubai Hangal)',
              'Patiala & Jaipur-Atrauli: Patiala fast taans (Bade Ghulam Ali Khan); Jaipur complex rhythmic symmetry (Kesarbai Kerkar, Kishori Amonkar)',
              'Instrumental Maihar-Senia: Baba Allauddin Khan → Ravi Shankar (Sitar), Ali Akbar Khan (Sarod)',
            ]}
          />
        </g>
      );
    }

    /* 8. CARNATIC MUSIC & 4-FOLD VADYA ORGANOLOGY */
    case 'carnatic-vadya-organology': {
      const topH = 225;
      const bw = (w - 48) / 4;
      return (
        <g>
          <Card x={x} y={y + 6} w={580} h={topH} stroke={C.red} headerFill="#FEF2F2" title="CARNATIC ARCHITECTURE: 72 MELAKARTA & TRINITY" sub="Purandara Dasa → Venkatamakhin → Thanjavur Trinity" />
          <WrappedList
            x={x + 16}
            y={y + 78}
            maxChars={68}
            rowStep={40}
            bulletColor={C.red}
            items={[
              'Purandara Dasa (16th c.): Father of Carnatic Music — codified Mayamalavagowla teaching lessons & Suladi Sapta Talas',
              'Venkatamakhin (17th c.): Chaturdandi Prakasika organised 72 Janaka Melakarta parent ragas into geometric Katapayadi grid',
              'Musical Trinity (Tiruvarur): Tyagaraja (Telugu, Pancharatna Kritis), Muthuswami Dikshitar (Sanskrit), Syama Sastri (Swarajatis)',
            ]}
          />

          <Card x={x + 600} y={y + 6} w={w - 600} h={topH} stroke={C.amberDark} headerFill="#FFFBEB" title="CONCERT (KUTCHERI) FORM FLOW" sub="Varnam → Kriti → Ragam-Tanam-Pallavi → Tillana" />
          <WrappedList
            x={x + 616}
            y={y + 78}
            maxChars={68}
            rowStep={40}
            bulletColor={C.amberDark}
            items={[
              'Varnam: Concert warm-up combining Swara + Sahitya · Kriti (Pallavi, Anupallavi, Charanam): Core composed masterpiece',
              'Manodharma (Improvised): Alapana, Niraval (lyrical variations), Kalpanaswara & grand Ragam-Tanam-Pallavi (RTP)',
              'Closing Pieces: Jawali/Padam (expressive dance tempo), Devarnama & rhythmic Tillana (equivalent of Hindustani Tarana!)',
            ]}
          />

          {/* Bottom 4 Vadya Organology Cards (Natyashastra) */}
          <text x={midX} y={y + 258} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            Bharata’s Natyashastra 4-Fold Instrument Classification (Vadya Organology)
          </text>
          {[
            { col: C.blue, t: '1. TATA VADYA (Chordophones)', s: 'Stretched Strings (Plucked / Bowed)', ex: ['Veena (Saraswati / Rudra) & Sitar', 'Sarod, Santoor (100 strings hammered), Surbahar', 'Sarangi & Violin (bowed Fretless)'] },
            { col: C.green, t: '2. SUSHIRA VADYA (Aerophones)', s: 'Hollow Wind / Air Column', ex: ['Bansuri / Venu bamboo flute', 'Shehnai (Bismillah Khan) & Nadaswaram', 'Pungi (snake charmer) & Algoza'] },
            { col: C.red, t: '3. AVANADDHA (Membranophones)', s: 'Stretched Animal-Skin Percussion', ex: ['Mridangam & Pakhawaj (barrel two-headed)', 'Tabla (dayan + bayan), Kanjira, Ghatam? NO!', 'Tavil, Chenda, Edakka, Dholak, Nagara'] },
            { col: C.purple, t: '4. GHANA VADYA (Idiophones)', s: 'Solid Struck Metal / Clay (Non-Skin)', ex: ['Ghatam (clay pot! Trap: NOT skin!)', 'Manjira / Jhanjh (brass cymbals), Kartal', 'Morsing (Jaw Harp) & Jal Tarang'] },
          ].map((v, vi) => {
            const vx = x + vi * (bw + 16);
            return (
              <g key={v.t}>
                <Card x={vx} y={y + 272} w={bw} h={222} stroke={v.col} headerFill="#F8FAFC" title={v.t} sub={v.s} />
                <WrappedList x={vx + 12} y={y + 346} maxChars={32} rowStep={50} bulletColor={v.col} items={v.ex} />
              </g>
            );
          })}
        </g>
      );
    }

    /* 9. NATYASHASTRA DANCE GRAMMAR: NRITTA-NRITYA-NATYA + 4 ABHINAYAS + 9 NAVARASAS */
    case 'natyashastra-abhinaya-rasa': {
      const sw = (w - 36) / 3;
      return (
        <g>
          <Card x={x} y={y + 6} w={sw} h={316} stroke={C.blue} headerFill="#EFF6FF" title="1. THREE ELEMENTS OF DANCE" sub="Nandikeshvara Abhinaya Darpana" />
          <WrappedList
            x={x + 14}
            y={y + 82}
            maxChars={44}
            rowStep={72}
            bulletColor={C.blue}
            items={[
              'NRITTA (Pure Abstract Dance): Rhythmic body movements, Adavus & footwork following Tala-Laya WITHOUT storytelling.',
              'NRITYA (Expressive Dance): Combines rhythm with Bhava, Rasa & Mudra hand gestures conveying poetic narrative.',
              'NATYA (Dramatic Synthesis): Dance + dialogue + stagecraft depicting mythological plays (e.g. Kathakali, Kuchipudi).',
            ]}
          />

          <Card x={x + sw + 18} y={y + 6} w={sw} h={316} stroke={C.red} headerFill="#FEF2F2" title="2. TANDAVA vs LASYA & FOUR ABHINAYAS" sub="Cosmic Polars + 4 Modes of Expression" />
          <WrappedList
            x={x + sw + 32}
            y={y + 82}
            maxChars={44}
            rowStep={54}
            bulletColor={C.red}
            items={[
              'Tandava (Shiva): Vigorous, rhythmic cosmic force vs Lasya (Parvati): Graceful, lyrical, devotional',
              'Angika: Physical body, eyes, Hasta Mudras (Asamyuta 28 single / Samyuta 24 double)',
              'Vachika: Spoken dialogue, poetry, vocal music & Sahitya',
              'Aharya: Costumes, temple jewellery, Kathakali green Pacha makeup',
              'Sattvika: Involuntary emotional realism (tears, trembling, pallor)',
            ]}
          />

          <Card x={x + (sw + 18) * 2} y={y + 6} w={sw} h={316} stroke={C.teal} headerFill="#F0FDFA" title="3. NINE NAVARASAS (Aesthetic Moods)" sub="8 Bharata Rasas + Abhinavagupta’s Shanta" />
          <WrappedList
            x={x + (sw + 18) * 2 + 14}
            y={y + 82}
            maxChars={44}
            rowStep={46}
            bulletColor={C.teal}
            items={[
              'Shringara (Love/Beauty) · Hasya (Laughter/Mirth)',
              'Karuna (Compassion/Sorrow) · Raudra (Fury/Anger)',
              'Veera (Heroism/Valour) · Bhayanaka (Fear/Terror)',
              'Bibhatsa (Disgust) · Adbhuta (Wonder/Marvel)',
              'Shanta (Peace/Serenity — added later as 9th Rasa!)',
            ]}
          />

          {/* Bottom Strip: 8 Classical Dances + Chhau Badge */}
          <rect x={x} y={y + 340} width={w} height={156} rx="10" fill="#FFFBEB" stroke={C.amberDark} strokeWidth="2" />
          <text x={midX} y={y + 366} textAnchor="middle" fontSize="15" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">
            Sangeet Natak Akademi Recognised Classical Dances (8 + Ministry of Culture’s 9th Chhau)
          </text>
          {[
            'Bharatanatyam (TN): Ekaharya, Tanjore Quartet, Alarippu-Tillana',
            'Kathak (North): Mughals + Bhakti, Chakkars, Gharana footwork',
            'Kathakali (KL): All-male historic dance-drama, Pacha/Kathi faces',
            'Mohiniyattam (KL): Solo Lasya white-gold kasavu, Sopana sangeet',
            'Kuchipudi (AP): Siddhendra Yogi, Tarangam brass-plate balancing',
            'Odissi (OR): Tribhanga 3-bends + Chowk square, Gotipua roots',
            'Manipuri (MN): Sankirtana & Pung Cholom, stiff flared Potoi skirt',
            'Sattriya (AS): Srimanta Sankardev (2000 recognition), Ankia Naat',
          ].map((d, di) => {
            const dw = (w - 50) / 4;
            const dx = x + 14 + (di % 4) * (dw + 7);
            const dy = y + 382 + Math.floor(di / 4) * 54;
            return (
              <g key={di}>
                <rect x={dx} y={dy} width={dw} height={46} rx="6" fill="#FFFFFF" stroke={C.amber} strokeWidth="1.2" />
                {wrapLines(d, 35).slice(0, 2).map((ln, li) => (
                  <text key={li} x={dx + 8} y={dy + 18 + li * 15} fontSize="11" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">{ln}</text>
                ))}
              </g>
            );
          })}
        </g>
      );
    }

    /* 10. SIX ASTIKA DARSHANAS (PAIRED) VS NASTIKA HETERODOX SCHOOLS */
    case 'six-darshanas-nastika': {
      const topW = 385;
      return (
        <g>
          {/* Left: 6 Orthodox Schools in 3 Natural UPSC Pairs */}
          <Card x={x} y={y + 6} w={topW} h={345} stroke={C.blue} headerFill="#EFF6FF" title="PAIR 1: NYAYA & VAISHESHIKA" sub="Logic, Atomism & Epistemology" />
          <WrappedList
            x={x + 14}
            y={y + 82}
            maxChars={45}
            rowStep={72}
            bulletColor={C.blue}
            items={[
              'NYAYA (Sage Gautama): Logical reasoning, 4 Pramanas (Perception, Inference, Comparison, Testimony) freeing soul from ignorance',
              'VAISHESHIKA (Sage Kanada): Atomic realism (9 Padarthas — Paramanu atoms combine to form physical cosmos)',
              'Synthesis: Combined later as Nyaya-Vaisheshika realism; key early science base in India',
            ]}
          />

          <Card x={x + topW + 22} y={y + 6} w={topW} h={345} stroke={C.teal} headerFill="#F0FDFA" title="PAIR 2: SAMKHYA & YOGA" sub="Dualism (Purusha-Prakriti) + Practice" />
          <WrappedList
            x={x + topW + 36}
            y={y + 82}
            maxChars={45}
            rowStep={72}
            bulletColor={C.teal}
            items={[
              'SAMKHYA (Sage Kapila — Oldest): Dualistic materialism; 25 Tattvas split into Prakriti (Matter/3 Gunas) & Purusha (Consciousness); Atheistic early',
              'YOGA (Patanjali Yoga Sutras): Applies Samkhya via Ashtanga 8-limb discipline (Yama, Niyama, Asana, Pranayama → Samadhi)',
              'Distinction: Yoga adds Ishvara (God) as teacher while keeping Samkhya’s dualist foundation',
            ]}
          />

          <Card x={x + (topW + 22) * 2} y={y + 6} w={w - (topW + 22) * 2} h={345} stroke={C.purple} headerFill="#F5F3FF" title="PAIR 3: MIMAMSA & VEDANTA" sub="Vedic Ritual Duty vs Upanishad Knowledge" />
          <WrappedList
            x={x + (topW + 22) * 2 + 14}
            y={y + 82}
            maxChars={45}
            rowStep={72}
            bulletColor={C.purple}
            items={[
              'PURVA MIMAMSA (Jaimini): Eternal authority of Vedas & Dharma through precise Yajna rituals (Karma-kanda)',
              'UTTARA MIMAMSA / VEDANTA (Badarayana Brahma Sutras): Upanishadic Jnana-kanda — ultimate reality Brahman',
              '3 Sub-Schools: Advaita (Shankara: Non-dual Maya), Vishishtadvaita (Ramanuja), Dvaita (Madhva: Dualism)',
            ]}
          />

          {/* Bottom Band: Nastika Schools */}
          <rect x={x} y={y + 366} width={w} height={132} rx="10" fill="#FEF2F2" stroke={C.red} strokeWidth="2" />
          <text x={midX} y={y + 390} textAnchor="middle" fontSize="15" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
            NASTIKA (Heterodox) Schools — Rejected Authority of the Vedas
          </text>
          {[
            { h: 'Charvaka / Lokayata (Brihaspati)', d: 'Strict Materialism: ONLY Pratyaksha (direct sense perception) valid; rejected soul, rebirth, Karma & heaven.' },
            { h: 'Buddhism (Siddhartha Gautama)', d: '4 Noble Truths, Eightfold Path, Pratityasamutpada (dependent origination), Anatta (no eternal soul) & Middle Path.' },
            { h: 'Jainism (24 Tirthankaras / Mahavira)', d: 'Anekantavada (many-sidedness), Syadvada ("maybe"), universal Jiva souls & extreme Ahimsa Liberation.' },
          ].map((ns, ni) => {
            const nw = (w - 48) / 3;
            const nx = x + 12 + ni * (nw + 12);
            return (
              <g key={ns.h}>
                <rect x={nx} y={y + 404} width={nw} height={82} rx="7" fill="#FFFFFF" stroke={C.red} strokeWidth="1.4" />
                <text x={nx + 12} y={y + 424} fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">{ns.h}</text>
                {wrapLines(ns.d, 48).slice(0, 2).map((ln, li) => (
                  <text key={li} x={nx + 12} y={y + 444 + li * 16} fontSize="11.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">{ln}</text>
                ))}
              </g>
            );
          })}
        </g>
      );
    }

    /* 11. INDIAN CALENDARS & HISTORICAL ERAS */
    case 'indian-calendars-eras': {
      const eras = [
        { yr: '57 BCE', name: 'Vikrama Samvat', col: C.amberDark, desc: 'King Vikramaditya of Ujjain celebrating victory over Shakas; Chaitra lunar start (North Purnimanta); Nepal official.' },
        { yr: '78 CE', name: 'Shaka Samvat (Official)', col: C.blue, desc: 'Kushan Kanishka / Shaka Chashtana; adopted as India’s National Calendar (1957 Meghnad Saha Committee) along with Gregorian!' },
        { yr: '319 CE', name: 'Gupta Era (Valabhi)', col: C.green, desc: 'Chandragupta I’s coronation & imperial rise; widely used in Gupta/Maitraka copper-plate inscriptions.' },
        { yr: '606 CE', name: 'Harsha Era', col: C.teal, desc: 'Harshavardhana’s accession at Thanesar/Kannauj; documented by Xuanzang & Banabhatta.' },
        { yr: '622 CE', name: 'Hijri Lunar Era', col: C.purple, desc: 'Prophet Muhammad’s migration (Hijra) from Mecca to Medina; strictly 354-day lunar (no leap month drift!).' },
      ];
      const ew = (w - 64) / 5;
      return (
        <g>
          {/* Horizontal Timeline Ruler */}
          <line x1={x + 40} y1={y + 28} x2={x + w - 40} y2={y + 28} stroke={C.ink} strokeWidth="3" />
          {eras.map((er, idx) => {
            const ex = x + idx * (ew + 16);
            return (
              <g key={er.yr}>
                <circle cx={ex + ew / 2} cy={y + 28} r={9} fill={er.col} stroke="#FFFFFF" strokeWidth="2.5" />
                <Card x={ex} y={y + 48} w={ew} h={280} stroke={er.col} headerFill="#F8FAFC" title={er.yr} sub={er.name} />
                {wrapLines(er.desc, 27).slice(0, 6).map((ln, li) => (
                  <text key={li} x={ex + 12} y={y + 126 + li * 21} fontSize="12.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">{ln}</text>
                ))}
              </g>
            );
          })}

          {/* Bottom Mechanics Strip: National Calendar & Lunar vs Solar */}
          <rect x={x} y={y + 346} width={w} height={150} rx="10" fill="#EFF6FF" stroke={C.blue} strokeWidth="2" />
          <text x={midX} y={y + 372} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            Mechanics Tested in UPSC Prelims: Saka National Calendar & Lunisolar Sync
          </text>
          <WrappedList
            x={x + 24}
            y={y + 400}
            maxChars={134}
            rowStep={32}
            bulletColor={C.blue}
            items={[
              'Saka National Calendar (Adopted 22 March 1957): Tropical Solar-linked! 1 Chaitra = 22 March (or 21 March in Gregorian leap year); 365/366 days.',
              'Purnimanta (North India: month ends on Full Moon / Purnima) vs Amanta (South/West: month ends on New Moon / Amavasya).',
              'Adhika Masa (Intercalary Extra Month): Hindu lunisolar calendars insert 1 extra month every ~32.5 months so festivals stay aligned with seasons!',
            ]}
          />
        </g>
      );
    }

    /* 12. EVOLUTION OF INDIAN SCRIPTS: INDUS -> BRAHMI -> NAGARI & GRANTHA */
    case 'scripts-brahmi-lineage': {
      return (
        <g>
          {/* Top Origins */}
          <Card x={x} y={y + 4} w={370} h={148} stroke={C.amberDark} headerFill="#FFFBEB" title="INDUS SCRIPT (~2600 BCE)" sub="Undeciphered · Boustrophedon" />
          <WrappedList x={x + 14} y={y + 72} maxChars={44} rowStep={28} bulletColor={C.amberDark} items={['~400–450 pictographic/logosyllabic seals', 'Written right-to-left (sometimes alternating)', 'Zero proven direct link to Brahmi']} />

          <Card x={x + 390} y={y + 4} w={420} h={148} stroke={C.blue} headerFill="#EFF6FF" title="ASHOKAN BRAHMI (3rd c. BCE)" sub="Mother Abugida of Nearly All Indian Scripts" />
          <WrappedList x={x + 404} y={y + 72} maxChars={50} rowStep={28} bulletColor={C.blue} items={['Left-to-right Abugida (consonants carry vowel diacritics)', 'Deciphered by James Prinsep in 1837!', 'Used in Ashokan edicts across entire subcontinent']} />

          <Card x={x + 830} y={y + 4} w={w - 830} h={148} stroke={C.red} headerFill="#FEF2F2" title="KHAROSTHI (NW India)" sub="Aramaic-Derived · Right-to-Left" />
          <WrappedList x={x + 844} y={y + 72} maxChars={44} rowStep={28} bulletColor={C.red} items={['Used in Shahbazgarhi & Mansehra edicts', 'Written strictly Right-to-Left', 'Used on Kushan/Indo-Greek coins; vanished']} />

          {/* Branching Arrows from Brahmi */}
          <PenArrow d={`M ${midX} ${y + 154} L ${x + 285} ${y + 194}`} color={C.blue} width={2.4} marker="blue" />
          <PenArrow d={`M ${midX} ${y + 154} L ${x + 905} ${y + 194}`} color={C.teal} width={2.4} marker="ink" />

          {/* Northern vs Southern Script Branches */}
          <Card x={x} y={y + 198} w={575} h={298} stroke={C.blue} headerFill="#EFF6FF" title="NORTHERN BRAHMI LINEAGE (Gupta → Siddham → Nagari)" sub="Flat Horizontal Top-Bar Scripts (Shirorekha)" />
          <WrappedList
            x={x + 18}
            y={y + 276}
            maxChars={68}
            rowStep={46}
            bulletColor={C.blue}
            items={[
              'Gupta Script (4th–6th c. CE): Monumental Allahabad Pillar (Samudragupta)',
              'Siddham & Sharada (Kashmir): Siddham carried Sanskrit sutras to East Asia/Japan!',
              'Nagari → Devanagari (from 11th c.): Hindi, Marathi, Sanskrit, Nepali (headbar)',
              'Eastern Gaudi → Bengali-Assamese, Odia (curved due to palm-leaf stylus!), Maithili',
              'West/North Additions: Modi (Maratha cursive), Gurmukhi (Guru Angad), Nastaliq (Persian-Urdu)',
            ]}
          />

          <Card x={x + 600} y={y + 198} w={w - 600} h={298} stroke={C.teal} headerFill="#F0FDFA" title="SOUTHERN BRAHMI LINEAGE (Tamil-Brahmi → Grantha)" sub="Rounded Palm-Leaf Curves (Avoided Splitting Leaf)" />
          <WrappedList
            x={x + 618}
            y={y + 276}
            maxChars={70}
            rowStep={46}
            bulletColor={C.teal}
            items={[
              'Tamil-Brahmi (3rd c. BCE, Keezhadi/Adichanallur): Oldest Tamil cave/pottery inscriptions',
              'Vatteluttu ("Rounded Letters"): Dominant Chera/Pandya script across early Tamilakam & Kerala',
              'Pallava Grantha (6th–9th c.): Designed to write Sanskrit sounds in South; exported to SE Asia!',
              'Kadamba / Bhattiprolu: Ancestor of rounded Kannada & Telugu (twinned twin-scripts)',
              'Southeast Asian Offshoots: Pallava Grantha birthed Khmer, Thai, Javanese (Kawi) & Burmese!',
            ]}
          />
        </g>
      );
    }

    /* 13. GI REGISTRATION LEGAL ARCHITECTURE (1999 ACT) */
    case 'gi-registration-governance': {
      const steps = [
        { t: '1. Legal Base', s: 'GI Act 1999 (In force Sep 2003)', d: 'Complies with WTO TRIPS Art 22. Administered by CGPDTM under DPIIT (Min of Commerce), HQ in Chennai.' },
        { t: '2. Collective Filing', s: 'NO Individual Ownership!', d: 'Only an association of producers, co-op, or statutory body representing artisans/farmers can apply.' },
        { t: '3. Proof & Journal', s: 'Quality Tied to Geography', d: 'Applicant must prove unique quality/reputation caused by local climate, soil, or human craft; published 4 mo.' },
        { t: '4. Grant & Renewal', s: '10 Years (Indefinitely Renewable)', d: 'Unlike 20-yr Patents, GI lasts 10 years and can be renewed infinitely; bans "Darjeeling-style" counterfeits!' },
      ];
      const sw = (w - 54) / 4;
      return (
        <g>
          {steps.map((st, idx) => {
            const sx = x + idx * (sw + 18);
            const col = [C.blue, C.teal, C.amberDark, C.green][idx];
            return (
              <g key={st.t}>
                <Card x={sx} y={y + 10} w={sw} h={246} stroke={col} headerFill="#F8FAFC" title={st.t} sub={st.s} />
                {wrapLines(st.d, 32).slice(0, 5).map((ln, li) => (
                  <text key={li} x={sx + 14} y={y + 94 + li * 22} fontSize="13" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">{ln}</text>
                ))}
                {idx < 3 && <PenArrow x1={sx + sw + 2} y1={y + 132} x2={sx + sw + 16} y2={y + 132} color={C.ink} width={2.3} marker="ink" />}
              </g>
            );
          })}

          <Card x={x} y={y + 276} w={w} h={220} stroke={C.red} headerFill="#FEF2F2" title="HIGH-YIELD UPSC PRELIMS DISTINCTIONS ON GEOGRAPHICAL INDICATIONS" sub="Darjeeling Tea (2004–05 First GI) · Authorised Users · State Leaders" />
          <WrappedList
            x={x + 20}
            y={y + 346}
            maxChars={134}
            rowStep={36}
            bulletColor={C.red}
            items={[
              'First Indian GI Tag: Darjeeling Tea (2004–05)! Top Category Holders: Handicrafts (~50%+) & Agriculture (~30%+); top states TN, UP, KA.',
              'GI vs Trademark: Trademark identifies ONE private company ("Tata Tea"); GI belongs collectively to ALL registered producers inside a region.',
              'Authorised User Trap: Registering GI is step 1 — individual artisans must register as "Authorised Users" under Sec 17 to legally use the logo.',
              'Foreign GIs in India: India also protects foreign GIs upon reciprocal filing (e.g. Champagne, Scotch Whisky, Parmigiano Reggiano, Napa Valley).',
            ]}
          />
        </g>
      );
    }

    /* 14. CULTURAL MEMORY INSTITUTIONS ECOSYSTEM */
    case 'memory-institutions-ecosystem': {
      const cw = (w - 48) / 4;
      const bodies = [
        {
          col: C.blue,
          t: '1. ASI (1861)',
          s: 'Ministry of Culture · New Delhi',
          items: [
            'Founded 1861; 1st DG: Alexander Cunningham',
            'John Marshall (1902–28) unearthed Harappa & Mohenjo-daro',
            'Protects ~3,690+ Monuments of National Importance & Epigraphy',
          ],
        },
        {
          col: C.red,
          t: '2. NATIONAL MUSEUM & ARCHIVES',
          s: 'Janpath · 1891 Imperial Record Dept',
          items: [
            'National Museum (1949): Harappan Dancing Girl, Chola bronzes, relics',
            'National Archives of India (1891 Calcutta → 1911 Delhi): Public records',
            'Also: Indian Museum Kolkata (1814 — Oldest!), Salar Jung Hyderabad',
          ],
        },
        {
          col: C.teal,
          t: '3. IGNCA & MANUSCRIPTS (NMM)',
          s: 'Est. 1985 / 1987 · Arts Research Hub',
          items: [
            'Indira Gandhi National Centre for the Arts (arts, rock art, Sutradhara)',
            'National Mission for Manuscripts (2003 at IGNCA; Kriti Sampada)',
            'Anthropological Survey (Kolkata 1945) & IGRMS Bhopal (Tribal Habitat)',
          ],
        },
        {
          col: C.purple,
          t: '4. ZCCs & STOLEN ANTIQUITIES',
          s: '7 Zonal Cultural Centres (1985–86)',
          items: [
            'Patiala, Udaipur, Prayagraj, Kolkata, Dimapur, Nagpur, Thanjavur',
            'Promote grassroots folk arts & Octaves North-East craft festivals',
            'UNESCO 1970 Convention + bilateral repatriation of Chola/Nataraja idols',
          ],
        },
      ];
      return (
        <g>
          <rect x={x + 210} y={y + 4} width={w - 420} height={54} rx="10" fill="#EFF6FF" stroke={C.blue} strokeWidth="2.1" />
          <text x={midX} y={y + 27} textAnchor="middle" fontSize="16" fontWeight="700" fill={C.blueDark} fontFamily="var(--font-pen)">
            Ministry of Culture Institutional Ecosystem (Memory, Excavation & Living Folk Links)
          </text>
          <text x={midX} y={y + 46} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
            Note: National Mission for Manuscripts (NMM) & Gyan Bharatam sit under IGNCA · National Library = Kolkata (Belvedere)!
          </text>
          {bodies.map((b, bi) => {
            const bx = x + bi * (cw + 16);
            return (
              <g key={b.t}>
                <PenArrow d={`M ${midX} ${y + 58} L ${bx + cw / 2} ${y + 84}`} color={b.col} width={1.9} marker="ink" />
                <Card x={bx} y={y + 88} w={cw} h={408} stroke={b.col} headerFill="#F8FAFC" title={b.t} sub={b.s} />
                <WrappedList x={bx + 12} y={y + 168} maxChars={32} rowStep={105} bulletColor={b.col} items={b.items} />
              </g>
            );
          })}
        </g>
      );
    }

    /* 15. HERITAGE PROTECTION LEGAL RINGS & LAWS */
    case 'heritage-protection-layers': {
      return (
        <g>
          {/* Left Concentric Zone Schematic (AMASR Act 1958 / 2010) */}
          <rect x={x} y={y + 4} width={540} height={492} rx="12" fill="#FFFDF9" stroke={C.red} strokeWidth="2.1" />
          <text x={x + 270} y={y + 30} textAnchor="middle" fontSize="15.5" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">
            AMASR Act (1958 & 2010 Amendment) Buffer Zone Rings
          </text>
          {/* Outer Regulated Ring: 200m beyond Prohibited (= 300m total radius) */}
          <circle cx={x + 270} cy={y + 240} r={178} fill="#FEF3C7" stroke={C.amberDark} strokeWidth="2.2" strokeDasharray="8 5" />
          {/* Inner Prohibited Ring: 100m */}
          <circle cx={x + 270} cy={y + 240} r={108} fill="#FEE2E2" stroke={C.redDark} strokeWidth="2.2" />
          {/* Core Monument */}
          <rect x={x + 225} y={y + 210} width={90} height={60} rx="8" fill={C.blue} stroke="#FFFFFF" strokeWidth="2" />
          <text x={x + 270} y={y + 236} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF" fontFamily="var(--font-pen)">PROTECTED</text>
          <text x={x + 270} y={y + 254} textAnchor="middle" fontSize="12" fontWeight="700" fill="#DBEAFE" fontFamily="var(--font-pen)">MONUMENT</text>

          <text x={x + 270} y={y + 158} textAnchor="middle" fontSize="13" fontWeight="700" fill={C.redDark} fontFamily="var(--font-pen)">PROHIBITED AREA (0–100 m)</text>
          <text x={x + 270} y={y + 174} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">ZERO new private/public construction (except repair)</text>

          <text x={x + 270} y={y + 92} textAnchor="middle" fontSize="13" fontWeight="700" fill={C.amberDark} fontFamily="var(--font-pen)">REGULATED AREA (+200 m beyond Prohibited)</text>
          <text x={x + 270} y={y + 108} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.ink} fontFamily="var(--font-pen)">Repair/building needs NMA (National Monuments Authority) NOC</text>

          <text x={x + 270} y={y + 450} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink} fontFamily="var(--font-pen)">
            Total Protected Buffer = 100m Prohibited + 200m Regulated = 300m Radius
          </text>
          <text x={x + 270} y={y + 474} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.inkSoft} fontFamily="var(--font-pen)">
            Constitutional Anchor: Art 49 (DPSP State Duty) & Art 51A(f) (Citizen Fundamental Duty)
          </text>

          {/* Right Companion Legal & Convention Pillars */}
          <Card x={x + 560} y={y + 4} w={w - 560} h={492} stroke={C.blue} headerFill="#EFF6FF" title="MULTI-LAYERED HERITAGE STATUTES & CONVENTIONS" sub="Domestic Acts + International UNESCO Treaties" />
          <WrappedList
            x={x + 578}
            y={y + 84}
            maxChars={72}
            rowStep={72}
            bulletColor={C.blue}
            items={[
              'Indian Treasure Trove Act (1878): Any buried object >Rs 10 (coins/idols) must be reported to District Collector!',
              'Ancient Monuments Preservation Act (1904, Curzon): First comprehensive colonial framework enabling site acquisition',
              'AMASR Act (1958, amended 2010): Governs Monuments of National Importance (>100 yrs) + created NMA (2010)',
              'Antiquities & Art Treasures Act (1972): Bars private export of antiques (>100 yrs old; >75 yrs for manuscripts!)',
              'UNESCO 1970 (Illicit Trade), 1972 (World Heritage Sites), 2003 (Intangible Cultural Heritage) — India ratified ALL three',
              'NITI / ASI Challenges: Encroachment, climate dampness, marble yellowing (Taj Trapezium Zone), & theft of temple bronzes',
            ]}
          />
        </g>
      );
    }
  }
};
