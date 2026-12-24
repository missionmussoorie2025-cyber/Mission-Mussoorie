export type PaperId = 'gs1' | 'gs2' | 'gs3' | 'gs4' | 'essay' | 'csat';

export interface DetailedStudyNote {
  keyPoints: string[];
  prelimsBox: string[];
  sections: Array<{
    title: string;
    paragraphs: string[];
  }>;
}

export interface SyllabusTopic {
  id: string;
  no: string;
  title: string;
  stage: 'prelims' | 'mains' | 'both';
  url: string;
  diagramPlateIndex?: number;
  highYieldPoints?: string[];
  prelimsTraps?: string[];
  mainsAngle?: string;
  detailedNote?: DetailedStudyNote;
}

export interface SyllabusChapter {
  id: string;
  number: number;
  title: string;
  color?: string;
  summary: string;
  hasDiagramAtlas?: boolean;
  topics: SyllabusTopic[];
}

export interface SubjectTheme {
  bgFrom: string;
  bgVia: string;
  bgTo: string;
  accent: string;
  motifColor: string;
}

export interface UpscSubject {
  id: string;
  paperId: PaperId;
  paperLabel: string;
  title: string;
  description: string;
  chapterCount: number;
  topicCount: number;
  diagramCount?: number;
  theme: SubjectTheme;
  chapters: SyllabusChapter[];
}

export interface PaperSectionMeta {
  id: PaperId;
  shortTitle: string;
  title: string;
  subtitle: string;
}

export const PAPER_SECTIONS: PaperSectionMeta[] = [
  {
    id: 'gs1',
    shortTitle: 'GS I',
    title: 'GS Paper I · History, Culture, Geography, Society',
    subtitle: 'Indian heritage, modern freedom struggle, physical & Indian geography, and social structure.',
  },
  {
    id: 'gs2',
    shortTitle: 'GS II',
    title: 'GS Paper II · Polity, Social Justice, IR',
    subtitle: 'Constitutional framework, governance, welfare institutions, and India’s global engagements.',
  },
  {
    id: 'gs3',
    shortTitle: 'GS III',
    title: 'GS Paper III · Economy, Environment, S&T, Security',
    subtitle: 'Macroeconomic policy, biodiversity, frontier technologies, internal security, and disaster resilience.',
  },
  {
    id: 'gs4',
    shortTitle: 'GS IV',
    title: 'GS Paper IV · Ethics',
    subtitle: 'Moral philosophy, foundational civil service values, emotional intelligence, and case studies.',
  },
  {
    id: 'essay',
    shortTitle: 'Essay',
    title: 'Essay Paper · Philosophical & Socio-Economic Themes',
    subtitle: 'Structured analytical and philosophical essay frameworks for Mains Paper I.',
  },
  {
    id: 'csat',
    shortTitle: 'CSAT',
    title: 'CSAT · Prelims Paper II Aptitude',
    subtitle: 'Reading comprehension, logical reasoning, numeracy, and data interpretation.',
  },
];

function buildChapters(
  subjectId: string,
  specs: Array<{
    title: string;
    summary: string;
    color?: string;
    hasDiagramAtlas?: boolean;
    topics: Array<
      | string
      | {
          title: string;
          no?: string;
          stage?: 'prelims' | 'mains' | 'both';
          url?: string;
          diagramPlateIndex?: number;
          highYieldPoints?: string[];
          prelimsTraps?: string[];
          mainsAngle?: string;
          detailedNote?: DetailedStudyNote;
        }
    >;
  }>,
): SyllabusChapter[] {
  return specs.map((ch, cIdx) => {
    const num = cIdx + 1;
    return {
      id: `${subjectId}-ch-${num}`,
      number: num,
      title: ch.title,
      color: ch.color,
      summary: ch.summary,
      hasDiagramAtlas: ch.hasDiagramAtlas,
      topics: ch.topics.map((t, tIdx) => {
        const topicNo = `${num}.${tIdx + 1}`;
        if (typeof t === 'string') {
          return {
            id: `${subjectId}-${topicNo}`,
            no: topicNo,
            title: t,
            stage: 'both' as const,
            url: '',
            highYieldPoints: [
              `Core UPSC syllabus coverage for ${ch.title}: ${t}.`,
              'Cross-link with current affairs and standard constitutional/statutory provisions.',
            ],
            prelimsTraps: [
              `Check critical definitions, statutory criteria, and exceptions related to ${t}.`,
            ],
            mainsAngle: `Analyze the structural challenges, institutional mechanisms, and recent reforms in ${t}.`,
          };
        }
        return {
          id: `${subjectId}-${t.no || topicNo}`,
          no: t.no || topicNo,
          title: t.title,
          stage: t.stage || ('both' as const),
          url: t.url || '',
          diagramPlateIndex: t.diagramPlateIndex,
          highYieldPoints: t.highYieldPoints || [
            `Core UPSC syllabus coverage for ${ch.title}: ${t.title}.`,
            'Cross-link with current affairs and standard references.',
          ],
          prelimsTraps: t.prelimsTraps || [
            `Check critical definitions, chronological order, and constitutional limits.`,
          ],
          mainsAngle:
            t.mainsAngle ||
            `Evaluate the socio-economic and policy ramifications of ${t.title}.`,
          detailedNote: t.detailedNote,
        };
      }),
    };
  });
}

const RAW_UPSC_SUBJECTS: UpscSubject[] = [
  // ================= GS PAPER I (7) =================
  {
    id: "ancient-history",
    paperId: "gs1",
    paperLabel: "GS Paper I",
    title: "Ancient Indian History",
    description: "Harappa to the Guptas: kingdoms, faiths, art and the early state.",
    chapterCount: 19,
    topicCount: 56,
    diagramCount: 56,
    theme: {
      bgFrom: "#4A3423",
      bgVia: "#7B563A",
      bgTo: "#C79B6B",
      accent: "#E2B478",
      motifColor: "#F3DEC2",
    },
    chapters: buildChapters("ancient-history", [
      {
        title: "Sources of Ancient Indian History",
        summary: "Literary texts, foreign accounts, epigraphy, numismatics, and archaeological dating.",
        color: "#2563EB",
        topics: [
          {"title": "Literary sources and foreign accounts", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/literary-sources-and-foreign-accounts/"},
          {"title": "Inscriptions and coins", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/sources-of-ancient-indian-history-inscriptions-and-coins/"},
          {"title": "Monuments, excavations and dating", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/sources-of-ancient-indian-history-monuments-excavations-and-dating/"},
        ],
      },
      {
        title: "Prehistoric India",
        summary: "Stone Age hunter-gatherers to early farming, copper-stone, and megalithic cultures.",
        color: "#16A34A",
        topics: [
          {"title": "Palaeolithic and Mesolithic", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/prehistoric-india-palaeolithic-and-mesolithic/"},
          {"title": "Neolithic, Chalcolithic and megalithic", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/prehistoric-india-neolithic-chalcolithic-and-megalithic/"},
        ],
      },
      {
        title: "Indus Valley Civilization",
        summary: "Harappan urban grids, trade networks, seals, decline theories, and lasting legacy.",
        color: "#F59E0B",
        topics: [
          {"title": "Sites and town planning", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/indus-valley-civilization-sites-and-town-planning/"},
          {"title": "Economy, seals, religion and art", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/indus-valley-civilization-economy-seals-religion-and-art/"},
          {"title": "Decline, the Vedic contrast and the legacy", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/indus-valley-civilization-decline-the-vedic-contrast-and-the-legacy/"},
        ],
      },
      {
        title: "Vedic Civilization",
        summary: "Rigvedic pastoral society, Vedic literature, iron expansion, and territorial states.",
        color: "#8B5CF6",
        topics: [
          {"title": "Vedic texts and Rigvedic life", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/vedic-texts-and-rigvedic-life/"},
          {"title": "Later Vedic, iron and kingdoms", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/later-vedic-iron-and-kingdoms/"},
        ],
      },
      {
        title: "Religious Movements: Jainism and Buddhism",
        summary: "Shramana heterodox traditions, Mahavira, the Buddha, councils, and philosophical schools.",
        color: "#0EA5E9",
        topics: [
          {"title": "Jainism and Buddhism: Background and Jainism", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/background-and-jainism/"},
          {"title": "Jainism and Buddhism: The Buddha, councils and schools", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/religious-movements-jainism-and-buddhism-the-buddha-councils/"},
          {"title": "Jainism and Buddhism: Spread, decline and legacy", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/religious-movements-jainism-and-buddhism-spread-decline-and-legacy/"},
        ],
      },
      {
        title: "Mahajanapadas and the Rise of Magadha",
        summary: "Sixteen Mahajanapadas, gana-sanghas, second urbanisation, and Magadhan supremacy.",
        color: "#EF4444",
        topics: [
          {"title": "The sixteen states, ganas and towns", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/mahajanapadas-and-the-rise-of-magadha-the-sixteen-states-ganas/"},
          {"title": "Rise of Magadha", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/rise-of-magadha/"},
          {"title": "The Nandas: India’s first empire builders", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/mahajanapadas-and-the-rise-of-magadha-the-nandas-india-s-first-empire/"},
        ],
      },
      {
        title: "Foreign Invasions: Persians and Alexander",
        summary: "Achaemenid satrapies, Alexander’s northwestern campaign, and cultural-political impact.",
        color: "#14B8A6",
        topics: [
          {"title": "Persians and Alexander: The Persian (Achaemenid) conquest", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/foreign-invasions-persians-and-alexander-the-persian-achaemenid/"},
          {"title": "Persians and Alexander: Alexander’s campaign (327–325 BCE)", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/alexander-s-campaign-327325-bce/"},
          {"title": "Persians and Alexander: What the invasions left behind", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/what-the-invasions-left-behind/"},
        ],
      },
      {
        title: "The Mauryan Empire",
        summary: "Chandragupta to Ashoka, dhamma policy, edicts, centralized administration, and pillars.",
        color: "#EC4899",
        topics: [
          {"title": "Rulers and dhamma", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-mauryan-empire-rulers-and-dhamma/"},
          {"title": "Edicts, administration and economy", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-mauryan-empire-edicts-administration-and-economy/"},
          {"title": "Mauryan art and the decline of the empire", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/mauryan-art-and-the-decline-of-the-empire/"},
        ],
      },
      {
        title: "The Post-Mauryan Period",
        summary: "Successors in North and Deccan, Silk Route commerce, Indo-Roman trade, and Kharavela.",
        color: "#2563EB",
        topics: [
          {"title": "Shungas, Indo-Greeks, Shakas and Kushanas", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-post-mauryan-period-shungas-indo-greeks-shakas-and-kushanas/"},
          {"title": "Satavahanas and art", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-post-mauryan-period-satavahanas-and-art/"},
          {"title": "The Silk Route and the Roman trade", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-post-mauryan-period-the-silk-route-and-the-roman-trade/"},
          {"title": "Kalinga and Kharavela", "no": "9.4", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/kalinga-and-kharavela/"},
        ],
      },
      {
        title: "The Sangam Age",
        summary: "Chera, Chola, Pandya Tamilakam, Sangam anthologies, tinai society, and maritime ports.",
        color: "#16A34A",
        topics: [
          {"title": "Literature and kingdoms", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-sangam-age-literature-and-kingdoms/"},
          {"title": "Society and economy", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-sangam-age-society-and-economy/"},
          {"title": "Ports and overseas trade", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-sangam-age-ports-and-overseas-trade/"},
        ],
      },
      {
        title: "The Gupta Empire",
        summary: "Gupta dynasty from Samudragupta to Skandagupta, polity, economy, society, and overview.",
        color: "#F59E0B",
        topics: [
          {"title": "The Gupta kings", "no": "11.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-gupta-kings/"},
          {"title": "Administration, economy, society and religion", "no": "11.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-gupta-empire-administration-economy-society-and-religion/"},
          {"title": "The whole chapter", "no": "11.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/the-gupta-empire-the-whole-chapter/"},
        ],
      },
      {
        title: "Harshavardhana and His Age",
        summary: "Pushyabhuti rule at Kannauj, Hiuen Tsang’s account, and post-Harsha transition.",
        color: "#8B5CF6",
        topics: [
          {"title": "Rise and administration", "no": "12.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/harshavardhana-and-his-age-rise-and-administration/"},
          {"title": "Religion and Hiuen Tsang", "no": "12.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/harshavardhana-and-his-age-religion-and-hiuen-tsang/"},
          {"title": "After Harsha", "no": "12.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/harshavardhana-and-his-age-after-harsha/"},
        ],
      },
      {
        title: "South Indian Kingdoms",
        summary: "Deccan and peninsular powers, Imperial Chola local assemblies, and chapter synthesis.",
        color: "#0EA5E9",
        topics: [
          {"title": "Pallavas, Chalukyas and Rashtrakutas", "no": "13.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/south-indian-kingdoms-pallavas-chalukyas-and-rashtrakutas/"},
          {"title": "Cholas and their administration", "no": "13.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/south-indian-kingdoms-cholas-and-their-administration/"},
          {"title": "The whole chapter", "no": "13.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/south-indian-kingdoms-the-whole-chapter/"},
        ],
      },
      {
        title: "Ancient Indian Literature",
        summary: "Shruti, Smriti, Dharmashastras, epics, Puranic texts, and classical Tamil literature.",
        color: "#EF4444",
        topics: [
          {"title": "Vedic texts, Vedangas and Smritis", "no": "14.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-indian-literature-vedic-texts-vedangas-and-smritis/"},
          {"title": "Epics, Puranas and Sangam", "no": "14.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-indian-literature-epics-puranas-and-sangam/"},
          {"title": "The whole chapter", "no": "14.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-indian-literature-the-whole-chapter/"},
        ],
      },
      {
        title: "Ancient Indian Science & Technology",
        summary: "Decimal system, Aryabhata, astronomical treatises, Ayurveda, and iron-copper metallurgy.",
        color: "#14B8A6",
        topics: [
          {"title": "Numbers and mathematicians", "no": "15.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-indian-science-and-technology-numbers-and-mathematicians/"},
          {"title": "Astronomy and medicine", "no": "15.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-indian-science-and-technology-astronomy-and-medicine/"},
          {"title": "Metallurgy", "no": "15.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-indian-science-and-technology-metallurgy/"},
        ],
      },
      {
        title: "Ancient Indian Art & Architecture",
        summary: "Stupa railings, rock-cut caves, temple styles, sculpture schools, and full overview.",
        color: "#EC4899",
        topics: [
          {"title": "Stupas and caves", "no": "16.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-indian-art-and-architecture-stupas-and-caves/"},
          {"title": "Temples and sculpture", "no": "16.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-indian-art-and-architecture-temples-and-sculpture/"},
          {"title": "The whole chapter", "no": "16.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-indian-art-and-architecture-the-whole-chapter/"},
        ],
      },
      {
        title: "Foreign Travellers",
        summary: "Greek and Chinese pilgrim chronicles and historical method in reading travelogues.",
        color: "#2563EB",
        topics: [
          {"title": "Megasthenes and Fa-hien", "no": "17.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/foreign-travellers-megasthenes-and-fa-hien/"},
          {"title": "Hiuen Tsang and I-tsing", "no": "17.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/foreign-travellers-hiuen-tsang-and-i-tsing/"},
          {"title": "Using travellers’ accounts as sources", "no": "17.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/using-travellers-accounts-as-sources/"},
        ],
      },
      {
        title: "Ancient Economy",
        summary: "Agrarian tenures, shreni guilds, punch-marked to gold coinage, and Indian Ocean trade.",
        color: "#16A34A",
        topics: [
          {"title": "Land, irrigation and guilds", "no": "18.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-economy-land-irrigation-and-guilds/"},
          {"title": "Coins and inland trade", "no": "18.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-economy-coins-and-inland-trade/"},
          {"title": "Overseas trade", "no": "18.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-economy-overseas-trade/"},
        ],
      },
      {
        title: "Ancient Society",
        summary: "Social stratification, ashrama stages, status of women, education, and dasa servitude.",
        color: "#F59E0B",
        topics: [
          {"title": "Varna, ashrama and marriage", "no": "19.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-society-varna-ashrama-and-marriage/"},
          {"title": "Women and education", "no": "19.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-society-women-and-education/"},
          {"title": "Slavery (dasa)", "no": "19.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ancient-history/ancient-society-slavery-dasa/"},
        ],
      },
    ]),
  },
  {
    id: "medieval-history",
    paperId: "gs1",
    paperLabel: "GS Paper I",
    title: "Medieval Indian History",
    description: "Delhi Sultanate, Vijayanagara, the Mughals and the Bhakti-Sufi age.",
    chapterCount: 14,
    topicCount: 46,
    diagramCount: 46,
    theme: {
      bgFrom: "#4B2834",
      bgVia: "#7C4352",
      bgTo: "#B8766A",
      accent: "#E3B097",
      motifColor: "#F6DDD1",
    },
    chapters: buildChapters("medieval-history", [
      {
        title: "Early Medieval India",
        summary: "Post-Gupta transition, Palas-Pratiharas-Rashtrakutas, Indian feudalism, and society.",
        color: "#2563EB",
        topics: [
          {"title": "Transition and kingdoms", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/early-medieval-india-transition-and-kingdoms/"},
          {"title": "Tripartite struggle and feudalism", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/early-medieval-india-tripartite-struggle-and-feudalism/"},
          {"title": "Society, economy and culture", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/early-medieval-india-society-economy-and-culture/"},
        ],
      },
      {
        title: "Arab & Turkish Invasions",
        summary: "Arab conquest of Sindh, Ghaznavid raids, Ghorian campaigns, and military factors.",
        color: "#16A34A",
        topics: [
          {"title": "Arabs and Mahmud", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/arab-and-turkish-invasions-arabs-and-mahmud/"},
          {"title": "Ghori and Tarain", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/arab-and-turkish-invasions-ghori-and-tarain/"},
          {"title": "Why the Turks won", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/arab-and-turkish-invasions-why-the-turks-won/"},
        ],
      },
      {
        title: "Delhi Sultanate",
        summary: "Five Sultanate dynasties from Qutbuddin Aibak to Ibrahim Lodi and chapter overview.",
        color: "#F59E0B",
        topics: [
          {"title": "Mamluks and Khaljis", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/delhi-sultanate-mamluks-and-khaljis/"},
          {"title": "Tughlaqs to Lodis", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/delhi-sultanate-tughlaqs-to-lodis/"},
          {"title": "The whole chapter", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/delhi-sultanate-the-whole-chapter/"},
        ],
      },
      {
        title: "Vijayanagara Empire",
        summary: "Sangama to Tuluva rule, Amara-Nayaka administration, society, and full synthesis.",
        color: "#8B5CF6",
        topics: [
          {"title": "Foundation and Krishnadeva Raya", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/vijayanagara-empire-foundation-and-krishnadeva-raya/"},
          {"title": "Administration and society", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/vijayanagara-empire-administration-and-society/"},
          {"title": "The whole chapter", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/vijayanagara-empire-the-whole-chapter/"},
        ],
      },
      {
        title: "Bahmani Kingdom",
        summary: "Bahmani Sultanate, Mahmud Gawan’s reforms, Deccan successor states, and heritage.",
        color: "#0EA5E9",
        topics: [
          {"title": "Foundation and Mahmud Gawan", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/bahmani-kingdom-foundation-and-mahmud-gawan/"},
          {"title": "Deccan politics and decline", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/bahmani-kingdom-deccan-politics-and-decline/"},
          {"title": "Culture and architecture", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/bahmani-kingdom-culture-and-architecture/"},
        ],
      },
      {
        title: "Regional Kingdoms",
        summary: "Provincial kingdoms across Rajputana, Kashmir, Bengal, Assam, Gujarat, and Malwa.",
        color: "#EF4444",
        topics: [
          {"title": "Rajputs and Kashmir", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/regional-kingdoms-rajputs-and-kashmir/"},
          {"title": "East and north-east", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/regional-kingdoms-east-and-north-east/"},
          {"title": "Gujarat and Malwa", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/regional-kingdoms-gujarat-and-malwa/"},
        ],
      },
      {
        title: "Mughal Empire",
        summary: "Mughal imperial arc, Mansabdari-Jagirdari administration, and 18th-century successor states.",
        color: "#14B8A6",
        topics: [
          {"title": "Babur to Akbar", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/mughal-empire-babur-to-akbar/"},
          {"title": "Akbar to Aurangzeb", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/mughal-empire-akbar-to-aurangzeb/"},
          {"title": "The whole chapter", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/mughal-empire-the-whole-chapter/"},
          {"title": "Mughal administration basics", "no": "7.4", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/mughal-administration-mansabdari-jagirdari-and-zabt/"},
          {"title": "Successor states: Bengal, Awadh and Hyderabad", "no": "7.5", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/successor-states-bengal-awadh-and-hyderabad/"},
        ],
      },
      {
        title: "Maratha Empire",
        summary: "Shivaji’s Swarajya, Ashtapradhan, Peshwa confederacy, and Third Battle of Panipat.",
        color: "#EC4899",
        topics: [
          {"title": "Shivaji", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/maratha-empire-shivaji/"},
          {"title": "Successors and Peshwas", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/maratha-empire-successors-and-peshwas/"},
          {"title": "Panipat (1761) and the decline", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/maratha-empire-panipat-1761-and-the-decline/"},
        ],
      },
      {
        title: "Bhakti Movement",
        summary: "Alvars, Nayanars, nirguna-saguna saints, Sikh Gurus, Khalsa, and movement synthesis.",
        color: "#2563EB",
        topics: [
          {"title": "Origins and acharyas", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/bhakti-movement-origins-and-acharyas/"},
          {"title": "Basavanna to Nanak", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/bhakti-movement-basavanna-to-nanak/"},
          {"title": "The whole chapter", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/bhakti-movement-the-whole-chapter/"},
          {"title": "Sikh Gurus and the Khalsa", "no": "9.4", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/sikh-gurus-and-the-khalsa/"},
        ],
      },
      {
        title: "Sufi Movement",
        summary: "Sufi khanqahs, Chishti and Suhrawardi silsilas, syncretic thought, and overview.",
        color: "#16A34A",
        topics: [
          {"title": "Basics and the Chishtis", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/sufi-movement-basics-and-the-chishtis/"},
          {"title": "Nizamuddin and the other orders", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/sufi-movement-nizamuddin-and-the-other-orders/"},
          {"title": "The whole chapter", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/sufi-movement-the-whole-chapter/"},
        ],
      },
      {
        title: "Medieval Society",
        summary: "Social life, agrarian economy, crafts, trade routes, and medieval scientific advances.",
        color: "#F59E0B",
        topics: [
          {"title": "Society, women and education", "no": "11.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/society-women-and-education/"},
          {"title": "Agriculture, towns and guilds", "no": "11.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/medieval-society-agriculture-towns-and-guilds/"},
          {"title": "Internal and foreign trade", "no": "11.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/medieval-society-internal-and-foreign-trade/"},
          {"title": "Science and technology in medieval India", "no": "11.4", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/medieval-science-and-technology/"},
        ],
      },
      {
        title: "Medieval Literature",
        summary: "Court chronicles, Sanskrit works, vernacular devotional poetry, and Sikh scripture.",
        color: "#8B5CF6",
        topics: [
          {"title": "Persian and Sanskrit", "no": "12.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/medieval-literature-persian-and-sanskrit/"},
          {"title": "Regional, Bhakti and Sufi literature", "no": "12.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/regional-bhakti-and-sufi-literature/"},
          {"title": "Sikh literature", "no": "12.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/sikh-literature/"},
        ],
      },
      {
        title: "Medieval Art & Architecture",
        summary: "Indo-Islamic arcuate forms, Sultanate monuments, Mughal tombs, and full overview.",
        color: "#0EA5E9",
        topics: [
          {"title": "Features and Sultanate buildings", "no": "13.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/medieval-art-and-architecture-features-and-sultanate-buildings/"},
          {"title": "Mughal buildings", "no": "13.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/medieval-art-and-architecture-mughal-buildings/"},
          {"title": "The whole chapter", "no": "13.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/medieval-art-and-architecture-the-whole-chapter/"},
        ],
      },
      {
        title: "Foreign Travellers",
        summary: "Accounts of Al-Biruni, Ibn Battuta, Nicolo Conti, Bernier, and source criticism.",
        color: "#EF4444",
        topics: [
          {"title": "Al-Biruni to Ibn Battuta", "no": "14.1", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/foreign-travellers-al-biruni-to-ibn-battuta/"},
          {"title": "Vijayanagara and Mughal visitors", "no": "14.2", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/foreign-travellers-vijayanagara-and-mughal-visitors/"},
          {"title": "Reading travel accounts critically", "no": "14.3", "stage": "both", "url": "https://battleias.com/notes/upsc/medieval-history/foreign-travellers-reading-travel-accounts-critically/"},
        ],
      },
    ]),
  },
  {
    id: "modern-history",
    paperId: "gs1",
    paperLabel: "GS Paper I",
    title: "Modern Indian History",
    description: "Company rule to 1947: revolts, reforms and the national movement.",
    chapterCount: 19,
    topicCount: 66,
    diagramCount: 133,
    theme: {
      bgFrom: "#1C3554",
      bgVia: "#2C537D",
      bgTo: "#6289AE",
      accent: "#9EC5E5",
      motifColor: "#DCEBF7",
    },
    chapters: buildChapters("modern-history", [
      {
        title: "Advent of Europeans",
        summary: "Arrival of Portuguese, Dutch, Danish, and English trading companies and overview.",
        color: "#2563EB",
        topics: [
          {"title": "The sea route and the Portuguese", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/advent-of-europeans-the-sea-route-and-the-portuguese/"},
          {"title": "Dutch, Danes and English", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/advent-of-europeans-dutch-danes-and-english/"},
          {"title": "The whole chapter", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/advent-of-europeans-the-whole-chapter/"},
        ],
      },
      {
        title: "Carnatic Wars",
        summary: "Anglo-French struggle for supremacy in South India and why the English prevailed.",
        color: "#16A34A",
        topics: [
          {"title": "Background and the First War", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/carnatic-wars-background-and-the-first-war/"},
          {"title": "The Second and Third Wars", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/the-second-and-third-wars/"},
          {"title": "Results and lessons", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/carnatic-wars-results-and-lessons/"},
        ],
      },
      {
        title: "British Expansion",
        summary: "Conquest of Bengal, Mysore, Marathas, Punjab, and annexation policies.",
        color: "#F59E0B",
        topics: [
          {"title": "Plassey, Buxar and dual government", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/british-expansion-plassey-buxar-and-dual-government/"},
          {"title": "Mysore, Marathas and subsidiary alliance", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/british-expansion-mysore-marathas-and-subsidiary-alliance/"},
          {"title": "The whole chapter", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/british-expansion-the-whole-chapter/"},
          {"title": "Doctrine of Lapse and the Anglo-Sikh wars", "no": "3.4", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/doctrine-of-lapse-and-the-anglo-sikh-wars/"},
        ],
      },
      {
        title: "Constitutional Development",
        summary: "Regulating Act 1773 to Independence Act 1947 and colonial administrative pillars.",
        color: "#8B5CF6",
        topics: [
          {"title": "Company acts and Crown rule", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/constitutional-development-company-acts-and-crown-rule/"},
          {"title": "The Councils Acts, 1909 and 1919", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/constitutional-development-the-councils-acts-1909-and-1919/"},
          {"title": "1935 to 1947", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/constitutional-development-1935-to-1947/"},
          {"title": "Civil Services, Police and Judiciary under the British", "no": "4.4", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/civil-services-under-british/"},
        ],
      },
      {
        title: "British Economic Policies",
        summary: "Zamindari, Ryotwari, Mahalwari, deindustrialisation, Drain of Wealth, and famines.",
        color: "#0EA5E9",
        topics: [
          {"title": "Land systems and cash crops", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/british-economic-policies-land-systems-and-cash-crops/"},
          {"title": "Drain, industry and railways", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/british-economic-policies-drain-industry-and-railways/"},
          {"title": "Famines and the overall impact", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/british-economic-policies-famines-and-the-overall-impact/"},
        ],
      },
      {
        title: "Tribal Revolts",
        summary: "Forest alienation, early adivasi uprisings, Santhal Hul, Munda Ulgulan, and overview.",
        color: "#EF4444",
        topics: [
          {"title": "Causes and early risings", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/tribal-revolts-causes-and-early-risings/"},
          {"title": "Santhal and Munda risings", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/tribal-revolts-santhal-and-munda-risings/"},
          {"title": "The whole chapter", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/tribal-revolts-the-whole-chapter/"},
        ],
      },
      {
        title: "Peasant Movements",
        summary: "Agrarian protests from Indigo to Kheda alongside organised labour and Left politics.",
        color: "#14B8A6",
        topics: [
          {"title": "Indigo, Pabna and Deccan", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/peasant-movements-indigo-pabna-and-deccan/"},
          {"title": "Champaran and Kheda", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/peasant-movements-champaran-and-kheda/"},
          {"title": "The whole chapter", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/peasant-movements-the-whole-chapter/"},
          {"title": "Trade union and Left movement: AITUC, CPI, CSP and Kisan Sabha", "no": "7.4", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/trade-union-and-left-movement/"},
        ],
      },
      {
        title: "Revolt of 1857",
        summary: "Origins, major storm centres and leaders, reasons for failure, and 1858 aftermath.",
        color: "#EC4899",
        topics: [
          {"title": "Causes of the revolt", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/causes-of-the-revolt/"},
          {"title": "Centres, leaders and failure", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/revolt-of-1857-centres-leaders-and-failure/"},
          {"title": "The whole chapter", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/revolt-of-1857-the-whole-chapter/"},
        ],
      },
      {
        title: "Social & Religious Reform Movements",
        summary: "19th-century socio-religious awakening, anti-caste assertions, and women’s reforms.",
        color: "#2563EB",
        topics: [
          {"title": "Brahmo Samaj, Young Bengal and western", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/social-and-religious-reform-movements-brahmo-samaj-young-bengal/"},
          {"title": "Arya Samaj to Muslim reform", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/arya-samaj-to-muslim-reform/"},
          {"title": "Caste, women and education", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/social-and-religious-reform-movements-caste-women-and-education/"},
        ],
      },
      {
        title: "Rise of Nationalism",
        summary: "Catalysts of political consciousness, early associations, nationalist press, and overview.",
        color: "#16A34A",
        topics: [
          {"title": "Factors, Lytton and the Ilbert Bill", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/rise-of-nationalism-factors-lytton-and-the-ilbert-bill/"},
          {"title": "Associations and the press", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/rise-of-nationalism-associations-and-the-press/"},
          {"title": "The whole chapter", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/rise-of-nationalism-the-whole-chapter/"},
        ],
      },
      {
        title: "Indian National Congress",
        summary: "INC from 1885 to Home Rule and Lucknow Pact across key Congress sessions.",
        color: "#F59E0B",
        topics: [
          {"title": "Founding, Moderates and Extremists", "no": "11.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/indian-national-congress-founding-moderates-and-extremists/"},
          {"title": "Partition, Swadeshi and Surat", "no": "11.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/indian-national-congress-partition-swadeshi-and-surat/"},
          {"title": "Home Rule, Lucknow and sessions", "no": "11.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/indian-national-congress-home-rule-lucknow-and-sessions/"},
        ],
      },
      {
        title: "Revolutionary Movement",
        summary: "Secret societies, Ghadar abroad, Bhagat Singh’s HSRA, and Surya Sen’s Chittagong.",
        color: "#8B5CF6",
        topics: [
          {"title": "Early revolutionaries, abroad and Ghadar", "no": "12.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/revolutionary-movement-early-revolutionaries-abroad-and-ghadar/"},
          {"title": "HRA, HSRA and Bhagat Singh", "no": "12.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/revolutionary-movement-hra-hsra-and-bhagat-singh/"},
          {"title": "Chittagong and assessment", "no": "12.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/revolutionary-movement-chittagong-and-assessment/"},
        ],
      },
      {
        title: "Gandhian Era",
        summary: "Mass satyagrahas, NCM, CDM, Quit India, constitutional talks, and Azad Hind Fauj.",
        color: "#0EA5E9",
        topics: [
          {"title": "Early satyagrahas to Non-Cooperation", "no": "13.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/gandhian-era-early-satyagrahas-to-non-cooperation/"},
          {"title": "Swarajists to the Poona Pact", "no": "13.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/gandhian-era-swarajists-to-the-poona-pact/"},
          {"title": "Quit India to independence", "no": "13.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/gandhian-era-quit-india-to-independence/"},
          {"title": "Simon Commission, Nehru Report and Round Table Conferences", "no": "13.4", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/simon-commission-and-round-table-conferences/"},
          {"title": "Subhas Chandra Bose and the Indian National Army", "no": "13.5", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/subhas-chandra-bose-and-ina/"},
          {"title": "Rowlatt Act and Jallianwala Bagh massacre", "no": "13.6", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/rowlatt-act-and-jallianwala-bagh/"},
        ],
      },
      {
        title: "Constituent Assembly",
        summary: "Cabinet Mission elections, key committees, drafting debates, and adoption of Constitution.",
        color: "#EF4444",
        topics: [
          {"title": "Formation and composition", "no": "14.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/constituent-assembly-formation-and-composition/"},
          {"title": "Objectives Resolution and committees", "no": "14.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/constituent-assembly-objectives-resolution-and-committees/"},
          {"title": "Adoption and enactment", "no": "14.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/constituent-assembly-adoption-and-enactment/"},
        ],
      },
      {
        title: "Partition of India",
        summary: "Pre-partition missions, Mountbatten Plan, Radcliffe boundary, and refugee rehabilitation.",
        color: "#14B8A6",
        topics: [
          {"title": "Causes and the Mountbatten Plan", "no": "15.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/partition-of-india-causes-and-the-mountbatten-plan/"},
          {"title": "The Act, the Radcliffe Line and the violence", "no": "15.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/partition-of-india-the-act-the-radcliffe-line-and-the-violence/"},
          {"title": "Refugees and rehabilitation", "no": "15.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/partition-of-india-refugees-and-rehabilitation/"},
          {"title": "Cripps Mission, Wavell Plan and Cabinet Mission", "no": "15.4", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/cripps-mission-and-cabinet-mission/"},
        ],
      },
      {
        title: "Integration of Princely States",
        summary: "Instrument of Accession, Patel-Menon diplomacy, key integrations, and enclaves.",
        color: "#EC4899",
        topics: [
          {"title": "The problem and the method", "no": "16.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/integration-of-princely-states-the-problem-and-the-method/"},
          {"title": "Junagadh, Hyderabad and Kashmir", "no": "16.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/integration-of-princely-states-junagadh-hyderabad-and-kashmir/"},
          {"title": "Other states, enclaves and an assessment", "no": "16.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/other-states-enclaves-and-an-assessment/"},
        ],
      },
      {
        title: "Post-Independence Consolidation & Reorganisation",
        summary: "Linguistic states, North-East, planned economy, NAM, wars, and the 1975–77 Emergency.",
        color: "#2563EB",
        topics: [
          {"title": "Reorganisation and the North-East", "no": "17.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/reorganisation-and-the-north-east/"},
          {"title": "Language and planning", "no": "17.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/post-independence-consolidation-and-reorganisation-language/"},
          {"title": "Foreign policy: non-alignment to Tashkent", "no": "17.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/post-independence-consolidation-and-reorganisation-foreign-policy-non/"},
          {"title": "Post-1947 wars and the Simla Agreement 1972", "no": "17.4", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/post-1947-wars-and-the-simla-agreement/"},
          {"title": "The Emergency 1975–77", "no": "17.5", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/the-emergency-1975-77/"},
        ],
      },
      {
        title: "Important Personalities",
        summary: "Key national leaders, social reformers, and British Governor-Generals and Viceroys.",
        color: "#16A34A",
        topics: [
          {"title": "Reformers, Moderates and Extremists", "no": "18.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/important-personalities-reformers-moderates-and-extremists/"},
          {"title": "Gandhi, Nehru, Patel, Bose, Bhagat Singh", "no": "18.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/important-personalities-gandhi-nehru-patel-bose-bhagat-singh/"},
          {"title": "Ambedkar and Maulana Azad", "no": "18.3", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/important-personalities-ambedkar-and-maulana-azad/"},
          {"title": "Governor-Generals and Viceroys of India and their policies", "no": "18.4", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/governor-generals-and-viceroys/"},
        ],
      },
      {
        title: "Modern History: Previous Year Themes",
        summary: "High-yield UPSC Prelims and Mains previous year themes across acts, reforms, and movements.",
        color: "#F59E0B",
        topics: [
          {"title": "Previous Year Themes: Acts, Viceroys, reform and economy", "no": "19.1", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/modern-history-previous-year-themes-acts-viceroys-reform-and-economy/"},
          {"title": "Previous Year Themes: Movements and sessions", "no": "19.2", "stage": "both", "url": "https://battleias.com/notes/upsc/modern-history/modern-history-previous-year-themes-movements-and-sessions/"},
        ],
      },
    ]),
  },
  {
    id: "art-culture",
    paperId: "gs1",
    paperLabel: "GS Paper I",
    title: "Art and Culture",
    description: "Temples, painting, music, dance and the living heritage of India.",
    chapterCount: 16,
    topicCount: 51,
    diagramCount: 63,
    theme: {
      bgFrom: "#593424",
      bgVia: "#8A5236",
      bgTo: "#C78A5B",
      accent: "#E8B88C",
      motifColor: "#F7DFC7",
    },
    chapters: buildChapters("art-culture", [
      {
        title: "Indian Architecture",
        summary: "Early architecture and temple styles, Regional temples and Indo-Islamic, and Mughal to modern.",
        color: "#2563EB",
        topics: [
          {"title": "Early architecture and temple styles", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/early-architecture-and-temple-styles/"},
          {"title": "Regional temples and Indo-Islamic", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-architecture-regional-temples-and-indo-islamic/"},
          {"title": "Mughal to modern", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-architecture-mughal-to-modern/"},
        ],
      },
      {
        title: "Indian Sculpture",
        summary: "Harappan to Kushan sculpture, Amaravati, Gupta, Elephanta and Chola, and Medieval temple sculpture.",
        color: "#16A34A",
        topics: [
          {"title": "Harappan to Kushan sculpture", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/harappan-to-kushan-sculpture/"},
          {"title": "Amaravati, Gupta, Elephanta and Chola", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-sculpture-amaravati-gupta-elephanta-and-chola/"},
          {"title": "Medieval temple sculpture", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/medieval-temple-sculpture/"},
        ],
      },
      {
        title: "Indian Paintings",
        summary: "Rock art and murals, Miniature traditions, and Modern and folk painting.",
        color: "#F59E0B",
        topics: [
          {"title": "Rock art and murals", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-paintings-rock-art-and-murals/"},
          {"title": "Miniature traditions", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-paintings-miniature-traditions/"},
          {"title": "Modern and folk painting", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-paintings-modern-and-folk-painting/"},
        ],
      },
      {
        title: "Indian Music",
        summary: "Evolution, vocal forms and gharanas, Carnatic music and instruments, and Folk music.",
        color: "#8B5CF6",
        topics: [
          {"title": "Evolution, vocal forms and gharanas", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-music-evolution-vocal-forms-and-gharanas/"},
          {"title": "Carnatic music and instruments", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/carnatic-music-and-instruments/"},
          {"title": "Folk music", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/folk-music/"},
        ],
      },
      {
        title: "Indian Dance",
        summary: "Southern classical dances, Kathak, Odissi, Manipuri, Sattriya, Folk dances and state pairs, and Martial arts of India.",
        color: "#0EA5E9",
        topics: [
          {"title": "Southern classical dances", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-dance-southern-classical-dances/"},
          {"title": "Kathak, Odissi, Manipuri, Sattriya", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-dance-kathak-odissi-manipuri-sattriya/"},
          {"title": "Folk dances and state pairs", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-dance-folk-dances-and-state-pairs/"},
          {"title": "Martial arts of India", "no": "5.4", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/martial-arts-of-india/"},
        ],
      },
      {
        title: "Indian Theatre",
        summary: "Sanskrit and traditional theatre, Folk theatre and puppetry, and Modern Indian theatre.",
        color: "#EF4444",
        topics: [
          {"title": "Sanskrit and traditional theatre", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/sanskrit-and-traditional-theatre/"},
          {"title": "Folk theatre and puppetry", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/folk-theatre-and-puppetry/"},
          {"title": "Modern Indian theatre", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/modern-indian-theatre/"},
        ],
      },
      {
        title: "Indian Literature",
        summary: "Vedic, Buddhist, Jain and Sangam texts, Sanskrit, Persian and regional literature, and Bhakti, Sufi and modern literature.",
        color: "#14B8A6",
        topics: [
          {"title": "Vedic, Buddhist, Jain and Sangam texts", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-literature-vedic-buddhist-jain-and-sangam-texts/"},
          {"title": "Sanskrit, Persian and regional literature", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/sanskrit-persian-and-regional-literature/"},
          {"title": "Bhakti, Sufi and modern literature", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/bhakti-sufi-and-modern-literature/"},
        ],
      },
      {
        title: "Indian Religions & Philosophy",
        summary: "Six schools and Buddhism, Jainism and Sikhism, and Bhakti and Sufi.",
        color: "#EC4899",
        topics: [
          {"title": "Six schools and Buddhism", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-religions-and-philosophy-six-schools-and-buddhism/"},
          {"title": "Jainism and Sikhism", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-religions-and-philosophy-jainism-and-sikhism/"},
          {"title": "Bhakti and Sufi", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-religions-and-philosophy-bhakti-and-sufi/"},
        ],
      },
      {
        title: "UNESCO World Heritage Sites",
        summary: "Cultural sites, Natural and mixed sites, and Intangible cultural heritage.",
        color: "#2563EB",
        topics: [
          {"title": "Cultural sites", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/cultural-sites/"},
          {"title": "Natural and mixed sites", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/natural-and-mixed-sites/"},
          {"title": "Intangible cultural heritage", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/intangible-cultural-heritage/"},
        ],
      },
      {
        title: "Festivals",
        summary: "National, religious and harvest festivals, Tribal and regional festivals, Festivals in UPSC answers, and Indian calendars and eras.",
        color: "#16A34A",
        topics: [
          {"title": "National, religious and harvest festivals", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/national-religious-and-harvest-festivals/"},
          {"title": "Tribal and regional festivals", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/tribal-and-regional-festivals/"},
          {"title": "Festivals in UPSC answers", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/festivals-in-upsc-answers/"},
          {"title": "Indian calendars and eras", "no": "10.4", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-calendars-and-eras/"},
        ],
      },
      {
        title: "Fairs",
        summary: "Kumbh, Pushkar and Sonepur, Hornbill and other fairs, and Tribal and western fairs.",
        color: "#F59E0B",
        topics: [
          {"title": "Kumbh, Pushkar and Sonepur", "no": "11.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/fairs-kumbh-pushkar-and-sonepur/"},
          {"title": "Hornbill and other fairs", "no": "11.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/hornbill-and-other-fairs/"},
          {"title": "Tribal and western fairs", "no": "11.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/tribal-and-western-fairs/"},
        ],
      },
      {
        title: "Languages",
        summary: "Classical and scheduled languages, Language families, and Scripts of India.",
        color: "#8B5CF6",
        topics: [
          {"title": "Classical and scheduled languages", "no": "12.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/classical-and-scheduled-languages/"},
          {"title": "Language families", "no": "12.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/languages-language-families/"},
          {"title": "Scripts of India", "no": "12.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/languages-scripts-of-india/"},
        ],
      },
      {
        title: "Handicrafts",
        summary: "Weaves, pottery and metal, Stone, wood and metal, and Revision.",
        color: "#0EA5E9",
        topics: [
          {"title": "Weaves, pottery and metal", "no": "13.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/handicrafts-weaves-pottery-and-metal/"},
          {"title": "Stone, wood and metal", "no": "13.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/handicrafts-stone-wood-and-metal/"},
          {"title": "Revision", "no": "13.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/handicrafts-revision/"},
        ],
      },
      {
        title: "GI Tags",
        summary: "GI law, farm and craft GIs, Textile GIs, and Food GIs.",
        color: "#EF4444",
        topics: [
          {"title": "GI law, farm and craft GIs", "no": "14.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/gi-tags-gi-law-farm-and-craft-gis/"},
          {"title": "Textile GIs", "no": "14.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/gi-tags-textile-gis/"},
          {"title": "Food GIs", "no": "14.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/gi-tags-food-gis/"},
        ],
      },
      {
        title: "Cultural Institutions",
        summary: "ASI, museums, archives, IGNCA, The three national akademis, Safeguarding heritage, and Indian cinema: history and institutions.",
        color: "#14B8A6",
        topics: [
          {"title": "ASI, museums, archives, IGNCA", "no": "15.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/cultural-institutions-asi-museums-archives-ignca/"},
          {"title": "The three national akademis", "no": "15.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/cultural-institutions-the-three-national-akademis/"},
          {"title": "Safeguarding heritage", "no": "15.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/cultural-institutions-safeguarding-heritage/"},
          {"title": "Indian cinema: history and institutions", "no": "15.4", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/indian-cinema/"},
        ],
      },
      {
        title: "Important Personalities",
        summary: "Painters, musicians, dancers, Sculptors, architects, writers, and Reformers.",
        color: "#EC4899",
        topics: [
          {"title": "Painters, musicians, dancers", "no": "16.1", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/important-personalities-painters-musicians-dancers/"},
          {"title": "Sculptors, architects, writers", "no": "16.2", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/important-personalities-sculptors-architects-writers/"},
          {"title": "Reformers", "no": "16.3", "stage": "both", "url": "https://battleias.com/notes/upsc/art-and-culture/important-personalities-reformers/"},
        ],
      },
    ]),
  },
  {
    id: "world-history",
    paperId: "gs1",
    paperLabel: "GS Paper I",
    title: "World History",
    description: "Revolutions, world wars, colonialism and the Cold War.",
    chapterCount: 22,
    topicCount: 68,
    theme: {
      bgFrom: "#2C3448",
      bgVia: "#46526E",
      bgTo: "#7A87A3",
      accent: "#B6C2DC",
      motifColor: "#E2E8F5",
    },
    chapters: buildChapters("world-history", [
      {
        title: "Industrial Revolution",
        summary: "Causes and the first wave, Second wave and society, and Economic changes and impact on India.",
        color: "#2563EB",
        topics: [
          {"title": "Causes and the first wave", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/industrial-revolution-causes-and-the-first-wave/"},
          {"title": "Second wave and society", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/industrial-revolution-second-wave-and-society/"},
          {"title": "Economic changes and impact on India", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/industrial-revolution-economic-changes-and-impact-on-india/"},
        ],
      },
      {
        title: "American Revolution",
        summary: "Causes and Declaration, War and Constitution, and Impact and legacy.",
        color: "#16A34A",
        topics: [
          {"title": "Causes and Declaration", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/american-revolution-causes-and-declaration/"},
          {"title": "War and Constitution", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/american-revolution-war-and-constitution/"},
          {"title": "Impact and legacy", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/american-revolution-impact-and-legacy/"},
        ],
      },
      {
        title: "French Revolution",
        summary: "Causes, estates and 1789, Terror and Napoleon, and Impact and legacy.",
        color: "#F59E0B",
        topics: [
          {"title": "Causes, estates and 1789", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/french-revolution-causes-estates-and-1789/"},
          {"title": "Terror and Napoleon", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/french-revolution-terror-and-napoleon/"},
          {"title": "Impact and legacy", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/french-revolution-impact-and-legacy/"},
        ],
      },
      {
        title: "Unification of Italy",
        summary: "Background and Mazzini, Cavour and Garibaldi, and Impact and limits.",
        color: "#8B5CF6",
        topics: [
          {"title": "Background and Mazzini", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/unification-of-italy-background-and-mazzini/"},
          {"title": "Cavour and Garibaldi", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/unification-of-italy-cavour-and-garibaldi/"},
          {"title": "Impact and limits", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/unification-of-italy-impact-and-limits/"},
        ],
      },
      {
        title: "Unification of Germany",
        summary: "Background and 1848, Bismarck and the wars, and Impact of German unification.",
        color: "#0EA5E9",
        topics: [
          {"title": "Background and 1848", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/unification-of-germany-background-and-1848/"},
          {"title": "Bismarck and the wars", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/unification-of-germany-bismarck-and-the-wars/"},
          {"title": "Impact of German unification", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/impact-of-german-unification/"},
        ],
      },
      {
        title: "Imperialism & Colonialism",
        summary: "Causes and Africa, Asia and Latin America, Consequences of imperialism, Meiji Restoration and the modernisation of Japan, and Latin American wars of independence.",
        color: "#EF4444",
        topics: [
          {"title": "Causes and Africa", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/imperialism-and-colonialism-causes-and-africa/"},
          {"title": "Asia and Latin America", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/imperialism-and-colonialism-asia-and-latin-america/"},
          {"title": "Consequences of imperialism", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/consequences-of-imperialism/"},
          {"title": "Meiji Restoration and the modernisation of Japan", "no": "6.4", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/meiji-restoration/"},
          {"title": "Latin American wars of independence", "no": "6.5", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/latin-american-independence/"},
        ],
      },
      {
        title: "Russian Revolution",
        summary: "Causes, 1905 and February, October and civil war, and Chapter test.",
        color: "#14B8A6",
        topics: [
          {"title": "Causes, 1905 and February", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/russian-revolution-causes-1905-and-february/"},
          {"title": "October and civil war", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/russian-revolution-october-and-civil-war/"},
          {"title": "Chapter test", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/russian-revolution-chapter-test/"},
        ],
      },
      {
        title: "World War I",
        summary: "Causes and alliances, Events and Versailles, and Chapter test.",
        color: "#EC4899",
        topics: [
          {"title": "Causes and alliances", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/world-war-i-causes-and-alliances/"},
          {"title": "Events and Versailles", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/world-war-i-events-and-versailles/"},
          {"title": "Chapter test", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/world-war-i-chapter-test/"},
        ],
      },
      {
        title: "Inter-War Period",
        summary: "Depression, fascism, Italy, Nazism and Hitler, and Militarism in Japan.",
        color: "#2563EB",
        topics: [
          {"title": "Depression, fascism, Italy", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/inter-war-period-depression-fascism-italy/"},
          {"title": "Nazism and Hitler", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/inter-war-period-nazism-and-hitler/"},
          {"title": "Militarism in Japan", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/inter-war-period-militarism-in-japan/"},
        ],
      },
      {
        title: "World War II",
        summary: "Causes and alliances, The war and its horrors, and Chapter test.",
        color: "#16A34A",
        topics: [
          {"title": "Causes and alliances", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/world-war-ii-causes-and-alliances/"},
          {"title": "The war and its horrors", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/world-war-ii-the-war-and-its-horrors/"},
          {"title": "Chapter test", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/world-war-ii-chapter-test/"},
        ],
      },
      {
        title: "Cold War",
        summary: "Origins and blocs, Crises, Chapter test, Non-Aligned Movement: origin, principles and relevance, and Korean War (1950-1953).",
        color: "#F59E0B",
        topics: [
          {"title": "Origins and blocs", "no": "11.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/cold-war-origins-and-blocs/"},
          {"title": "Crises", "no": "11.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/cold-war-crises/"},
          {"title": "Chapter test", "no": "11.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/cold-war-chapter-test/"},
          {"title": "Non-Aligned Movement: origin, principles and relevance", "no": "11.4", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/non-aligned-movement/"},
          {"title": "Korean War (1950-1953)", "no": "11.5", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/korean-war/"},
        ],
      },
      {
        title: "Chinese Revolution",
        summary: "Qing decline and 1911, Civil war and Mao, and Chapter test.",
        color: "#8B5CF6",
        topics: [
          {"title": "Qing decline and 1911", "no": "12.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/chinese-revolution-qing-decline-and-1911/"},
          {"title": "Civil war and Mao", "no": "12.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/chinese-revolution-civil-war-and-mao/"},
          {"title": "Chapter test", "no": "12.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/chinese-revolution-chapter-test/"},
        ],
      },
      {
        title: "Decolonisation",
        summary: "Asia and Africa, Suez and borders, and Impact of decolonisation.",
        color: "#0EA5E9",
        topics: [
          {"title": "Asia and Africa", "no": "13.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/decolonisation-asia-and-africa/"},
          {"title": "Suez and borders", "no": "13.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/decolonisation-suez-and-borders/"},
          {"title": "Impact of decolonisation", "no": "13.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/impact-of-decolonisation/"},
        ],
      },
      {
        title: "Political Philosophies: Communism, Capitalism, Socialism",
        summary: "Communism, Capitalism, Socialism: Capitalism and socialism, Communism, Capitalism, Socialism: Communism and Marx, and Communism, Capitalism, Socialism: Forms and effects on society.",
        color: "#EF4444",
        topics: [
          {"title": "Communism, Capitalism, Socialism: Capitalism and socialism", "no": "14.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/capitalism-and-socialism/"},
          {"title": "Communism, Capitalism, Socialism: Communism and Marx", "no": "14.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/communism-and-marx/"},
          {"title": "Communism, Capitalism, Socialism: Forms and effects on society", "no": "14.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/political-philosophies-communism-capitalism-socialism-forms/"},
        ],
      },
      {
        title: "Arab-Israel Conflict",
        summary: "Origins and 1948, Wars and Palestine, and The peace process.",
        color: "#14B8A6",
        topics: [
          {"title": "Origins and 1948", "no": "15.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/arab-israel-conflict-origins-and-1948/"},
          {"title": "Wars and Palestine", "no": "15.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/arab-israel-conflict-wars-and-palestine/"},
          {"title": "The peace process", "no": "15.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/arab-israel-conflict-the-peace-process/"},
        ],
      },
      {
        title: "South Africa",
        summary: "Apartheid and resistance, Nelson Mandela, and Transition to democracy.",
        color: "#EC4899",
        topics: [
          {"title": "Apartheid and resistance", "no": "16.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/south-africa-apartheid-and-resistance/"},
          {"title": "Nelson Mandela", "no": "16.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/south-africa-nelson-mandela/"},
          {"title": "Transition to democracy", "no": "16.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/south-africa-transition-to-democracy/"},
        ],
      },
      {
        title: "International Organizations",
        summary: "UN and Bretton Woods, WTO and EU, and ASEAN.",
        color: "#2563EB",
        topics: [
          {"title": "UN and Bretton Woods", "no": "17.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/international-organizations-un-and-bretton-woods/"},
          {"title": "WTO and EU", "no": "17.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/international-organizations-wto-and-eu/"},
          {"title": "ASEAN", "no": "17.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/international-organizations-asean/"},
        ],
      },
      {
        title: "Globalization",
        summary: "Meaning and economy, Politics and culture, and Challenges and the future.",
        color: "#16A34A",
        topics: [
          {"title": "Meaning and economy", "no": "18.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/globalization-meaning-and-economy/"},
          {"title": "Politics and culture", "no": "18.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/globalization-politics-and-culture/"},
          {"title": "Challenges and the future", "no": "18.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/globalization-challenges-and-the-future/"},
        ],
      },
      {
        title: "Contemporary World",
        summary: "Russia and the US, China and Europe, Chapter test, and Arab Spring and West Asia after 2010.",
        color: "#F59E0B",
        topics: [
          {"title": "Russia and the US", "no": "19.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/contemporary-world-russia-and-the-us/"},
          {"title": "China and Europe", "no": "19.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/contemporary-world-china-and-europe/"},
          {"title": "Chapter test", "no": "19.3", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/contemporary-world-chapter-test/"},
          {"title": "Arab Spring and West Asia after 2010", "no": "19.4", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/arab-spring/"},
        ],
      },
      {
        title: "Renaissance",
        summary: "Causes, humanism and figures, and Impact.",
        color: "#8B5CF6",
        topics: [
          {"title": "Causes, humanism and figures", "no": "20.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/renaissance-causes-humanism-and-figures/"},
          {"title": "Impact", "no": "20.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/renaissance-impact/"},
        ],
      },
      {
        title: "Reformation",
        summary: "Causes and Protestant churches, and Counter-Reformation and impact.",
        color: "#0EA5E9",
        topics: [
          {"title": "Causes and Protestant churches", "no": "21.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/reformation-causes-and-protestant-churches/"},
          {"title": "Counter-Reformation and impact", "no": "21.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/counter-reformation-and-impact/"},
        ],
      },
      {
        title: "Geographical Discoveries",
        summary: "Causes and voyages, and Impact.",
        color: "#EF4444",
        topics: [
          {"title": "Causes and voyages", "no": "22.1", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/geographical-discoveries-causes-and-voyages/"},
          {"title": "Impact", "no": "22.2", "stage": "both", "url": "https://battleias.com/notes/upsc/world-history/geographical-discoveries-impact/"},
        ],
      },
    ]),
  },
  {
    id: "geography",
    paperId: "gs1",
    paperLabel: "GS Paper I",
    title: "Geography",
    description: "Land, climate, rivers, resources and where India’s people live.",
    chapterCount: 10,
    topicCount: 39,
    diagramCount: 34,
    theme: {
      bgFrom: "#1B3D5C",
      bgVia: "#2B679B",
      bgTo: "#62A1C7",
      accent: "#9ED2EF",
      motifColor: "#DDF0FA",
    },
    chapters: buildChapters("geography", [
      {
        title: "Fundamentals of Geography",
        summary: "The Earth and its motions, latitude/longitude, IST, time zones, map scales, remote sensing, and GIS.",
        color: "#2563EB",
        hasDiagramAtlas: true,
        topics: [
          {
            title: "The Earth and its motions",
            no: "1.1",
            stage: "both",
            url: "https://battleias.com/notes/upsc/geography/geography-the-earth-and-its-motions/",
            diagramPlateIndex: 0,
            detailedNote: {
              "keyPoints": [
                "The Earth has two main motions: rotation on its axis and revolution around the Sun.",
                "Rotation takes about 24 hours (23h 56m 4s sidereal day) and causes day and night, polar flattening, and Coriolis deflection.",
                "Revolution takes about 365¼ days in an elliptical orbit. The extra quarter day adds up to a leap year every four years.",
                "The Earth's axis is tilted at 23.5° from the perpendicular to its orbit. This constant tilt, not the distance from the Sun, causes the seasons.",
                "The Earth is closest to the Sun at Perihelion (around 3 January, ~147M km) and farthest at Aphelion (around 4 July, ~152M km)."
              ],
              "prelimsBox": [
                "On 21 June (Summer Solstice), the Sun is overhead at the Tropic of Cancer (23.5° N). Places north of the Arctic Circle receive 24 hours of continuous daylight (Midnight Sun).",
                "The equator experiences approximately 12 hours of daylight and 12 hours of darkness every day throughout the entire year.",
                "The Coriolis force increases with wind speed and is proportional to the sine of the latitude: it is zero at the equator and maximal at the poles.",
                "Counter-intuitively, the Earth is closest to the Sun during the Northern Hemisphere winter (January 3 - Perihelion) and farthest during summer (July 4 - Aphelion).",
                "Axial parallelism means the Earth's tilted axis points continuously toward the North Star (Polaris) as it orbits the Sun.",
                "At the Equinoxes (March 21 and September 23), the circle of illumination passes directly through both poles, resulting in equal day and night worldwide."
              ],
              "sections": [
                {
                  "title": "Earth's Rotation & Diurnal Effects",
                  "paragraphs": [
                    "The Earth rotates on its axis from West to East once every 23 hours, 56 minutes, and 4 seconds (sidereal day), rounded to 24 hours (solar day).",
                    "Rotation produces the diurnal alternation of day and night, drives the Coriolis effect which deflects winds and ocean currents to the right in the Northern Hemisphere (Ferrel's Law), and causes centrifugal flattening at the poles (equatorial diameter is 43 km wider than polar diameter)."
                  ]
                },
                {
                  "title": "Elliptical Orbit & Seasons Mechanism",
                  "paragraphs": [
                    "The Earth revolves around the Sun in an elliptical path covering ~940 million km in 365.242 days at an average speed of ~29.8 km/s.",
                    "Seasons are caused strictly by the 23.5° axial tilt and axial parallelism relative to the orbital plane, never by the changing distance between the Earth and Sun."
                  ]
                }
              ]
            },
            highYieldPoints: [
              "Rotation causes diurnal cycle, Coriolis deflection (zero at equator, max at poles), and oblate geoid flattening.",
              "Revolution on a 23.5° tilted axis drives the cycle of seasons, solstices, and equinoxes.",
              "Perihelion (~3 Jan, 147M km) vs Aphelion (~4 Jul, 152M km)."
            ],
            prelimsTraps: [
              "Equator receives 12h daylight year-round; day-length variance increases towards poles.",
              "Seasons are caused by tilt, NOT by proximity to the Sun."
            ],
            mainsAngle: "Explain the significance of axial tilt and revolution in determining latitudinal climate zones and agricultural seasons across India.",
          },
          {
            title: "Location, time and maps",
            no: "1.2",
            stage: "both",
            url: "https://battleias.com/notes/upsc/geography/geography-location-time-and-maps/",
            diagramPlateIndex: 8,
            highYieldPoints: [
              "15° longitude = 1 hour (1° = 4 minutes); Indian Standard Time (82°30′ E, Mirzapur UP) is GMT + 5:30 across UP, MP, Chhattisgarh, Odisha, and AP.",
              "Mainland India spans 8°4′ N–37°6′ N (3,214 km) and 68°7′ E–97°25′ E (2,933 km); Tropic of Cancer crosses 8 states.",
              "Large-scale maps (1:10,000) show small areas in high detail; Mercator keeps direction true while inflating polar areas."
            ],
            prelimsTraps: [
              "Crossing the Date Line westwards adds a day; eastwards subtracts a day.",
              "IST meridian does not pass through Delhi, Telangana, or Jharkhand; Delhi (~77.2° E) aligns closely with Bengaluru (~77.6° E)."
            ],
            mainsAngle: "Examine the demand for two time zones in India balancing Northeast daylight savings against rail, flight, and banking coordination.",
          },
          {
            title: "Remote sensing and GIS",
            no: "1.3",
            stage: "both",
            url: "https://battleias.com/notes/upsc/geography/geography-remote-sensing-and-gis/",
            diagramPlateIndex: 9,
            highYieldPoints: [
              "Passive (Resourcesat, Cartosat) vs Active radar/LiDAR (EOS-04, NISAR); four resolutions: spatial, spectral, temporal, radiometric.",
              "GIS layers spatial features (points, lines, polygons) and raster imagery via India's Bhuvan geoportal and PM Gati Shakti.",
              "NavIC (7 satellites: 3 GEO + 4 GSO covering India + 1,500 km) and GAGAN (ISRO + AAI GPS augmentation)."
            ],
            prelimsTraps: [
              "IRS satellites handle crops, groundwater, and minerals — NOT telecommunications (GSAT/INSAT).",
              "GPS atomic clocks synchronize mobile networks, banking, and power grids; SAR sees through clouds and night."
            ],
            mainsAngle: "Analyze how AI, drones, GIS, and remote sensing strengthen locational/areal planning and India's strategic navigation autonomy.",
          },
        ],
      },
      {
        title: "Geomorphology",
        summary: "Earth interior, plate tectonics, seismic discontinuities, volcanism, rocks, weathering, rivers, glaciers, wind, waves, and karst.",
        color: "#1D4ED8",
        hasDiagramAtlas: true,
        topics: [
          {
            title: "Interior and plates",
            no: "2.1",
            stage: "both",
            url: "https://battleias.com/notes/upsc/geography/geomorphology-interior-and-plates/",
            diagramPlateIndex: 10,
            highYieldPoints: [
              "Four Earth layers (crust, mantle, liquid outer core, solid inner core) mapped via P-wave (105°–145°) & S-wave (>105°) shadow zones.",
              "Sequence: Wegener Continental Drift (1912) → Holmes Convection (1930s) → Hess Sea-Floor Spreading (1961) → Plate Tectonics (1967).",
              "Indian plate crossed Réunion hotspot (Deccan Traps ~66 Ma) and collided with Eurasia (40–50 Ma) raising the Himalayas."
            ],
            prelimsTraps: [
              "Lithosphere equals Crust + top rigid Mantle (NOT just crust); outer core is LIQUID, inner core is SOLID.",
              "Deep trenches form at convergent subduction boundaries, NEVER divergent ridges; Ortelius (1596) preceded Wegener."
            ],
            mainsAngle: "Explain how lithospheric plate dynamics, Wadati–Benioff subduction, and mantle plumes reshape ocean basins, continental relief, and India's seismic risk.",
          },
          {
            title: "Volcanoes, earthquakes and mountains",
            no: "2.2",
            stage: "both",
            url: "https://battleias.com/notes/upsc/geography/geomorphology-volcanoes-earthquakes-and-mountains/",
            diagramPlateIndex: 11,
            highYieldPoints: [
              "Shield (Mauna Loa), Composite (Fuji, Tungurahua in Ecuador), Caldera (Toba), and Flood Basalt (Deccan Traps) plus intrusive dykes & sills.",
              "Barren Island (~140 km NE of Port Blair) is India's only active volcano; Narcondam is dormant; INCOIS Hyderabad runs tsunami early warning (2007).",
              "Young fold (Himalayas, Alps, Andes) vs Old fold (Appalachians, Aravallis) vs Block (Vosges, Black Forest) vs Residual (Nilgiris)."
            ],
            prelimsTraps: [
              "Vosges are BLOCK mountains in France (Europe), NOT fold in Central Asia; Alps are FOLD mountains, NOT block (UPSC 2024 Q10).",
              "Storm surges are cyclonic hazards, NOT earthquake effects; Koyna (1967) was reservoir-induced."
            ],
            mainsAngle: "Bring out why global fold mountains cluster along active continental margins overlapping earthquake and volcanic belts.",
          },
          {
            title: "Rocks, weathering, rivers and glaciers",
            no: "2.3",
            stage: "both",
            url: "https://battleias.com/notes/upsc/geography/geomorphology-rocks-weathering-rivers-and-glaciers/",
            diagramPlateIndex: 12,
            highYieldPoints: [
              "Igneous, sedimentary, and metamorphic rocks cycle via cooling, weathering, heat-pressure, and subduction melting (Limestone→Marble; Shale→Slate).",
              "Rainwater dissolves CO₂ (carbonation) & O₂ (oxidation); basalt weathering formed Deccan black cotton soil.",
              "East Peninsular rivers form deltas while swift Western Ghats/Narmada/Tapi rivers form estuaries; Siachen lies north of Nubra Valley."
            ],
            prelimsTraps: [
              "Clay IS porous (holds water) yet practically impermeable due to tiny pores — saying clay is not porous is FALSE (UPSC 2025 Q28).",
              "Oxidation turns iron red/brown/yellow, while oxygen-poor reduction below the water table turns iron greenish/bluish grey."
            ],
            mainsAngle: "Link weathering and fluvial/glacial geomorphology to black cotton soils, Himalayan landslides, GLOFs, and coastal erosion management.",
          },
          {
            title: "Landforms made by wind, waves and groundwater",
            no: "2.4",
            stage: "both",
            url: "https://battleias.com/notes/upsc/geography/geomorphology-landforms-made-by-wind-waves-and-groundwater/",
            diagramPlateIndex: 13,
            highYieldPoints: [
              "Aeolian saltation (~1–2 m) carves mushroom rocks; dunes build barchans/seifs while fine dust builds fertile loess plateaus.",
              "Wave refraction erodes headlands (Cave→Arch→Stack→Stump); longshore drift constructs beaches, spits, bars, tombolos, and Chilika/Pulicat lagoons.",
              "Carbonation forms sinkholes/uvalas/poljes and Krem Liat Prah (>30 km) & Borra caves; Mawmluh stalagmite benchmarks the Meghalayan Age."
            ],
            prelimsTraps: [
              "Barchan horns point DOWNWIND, whereas vegetated Parabolic dune horns anchor UPWIND (mirror trap).",
              "Pulicat Lake spans ONLY two states — Andhra Pradesh and Tamil Nadu — behind Sriharikota Island (UPSC 2017 Q58)."
            ],
            mainsAngle: "Analyze aeolian desertification (29.7% land degraded; UNCCD 26M ha target) and integrated coastal erosion solutions (33.6% eroding).",
          },
        ],
      },
      {
        title: "Climatology",
        summary: "Atmospheric layers, heat budget, tri-cellular circulation, jet streams, and cyclones.",
        color: "#2563EB",
        topics: [
          {"title": "Atmosphere and heat", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/climatology-atmosphere-and-heat/"},
          {"title": "Winds, air masses and cyclones", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/climatology-winds-air-masses-and-cyclones/"},
          {"title": "Humidity, clouds and rainfall", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/climatology-humidity-clouds-and-rainfall/"},
        ],
      },
      {
        title: "Oceanography",
        summary: "Ocean floor relief, thermohaline circulation, surface gyres, tides, and coral reefs.",
        color: "#0284C7",
        topics: [
          {"title": "Ocean floor, temperature and salinity", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/oceanography-ocean-floor-temperature-and-salinity/"},
          {"title": "Currents, waves and tides", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/oceanography-currents-waves-and-tides/"},
          {"title": "Coral reefs", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/oceanography-coral-reefs/"},
        ],
      },
      {
        title: "Biogeography",
        summary: "Ecosystems, terrestrial biomes, biodiversity hotspots, and global wildlife distribution.",
        color: "#059669",
        topics: [
          {"title": "Ecosystems, biomes and biodiversity", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/biogeography-ecosystems-biomes-and-biodiversity/"},
          {"title": "Forests, grasslands, deserts and tundra", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/biogeography-forests-grasslands-deserts-and-tundra/"},
          {"title": "Distribution of wildlife", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/biogeography-distribution-of-wildlife/"},
        ],
      },
      {
        title: "World Geography",
        summary: "Global landforms, seas, climate zones, critical geographical features, and natural resources.",
        color: "#0891B2",
        topics: [
          {"title": "Relief, rivers, lakes and deserts", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/world-geography-relief-rivers-lakes-and-deserts/"},
          {"title": "Seas, straits and regions", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/world-geography-seas-straits-and-regions/"},
          {"title": "World climate regions, vegetation and agriculture", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/world-climate-regions-vegetation-and-agriculture/"},
          {"title": "Changes in Critical Geographical Features", "no": "6.4", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/critical-geographical-features/"},
          {"title": "Industrial Location Factors", "no": "6.5", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/industrial-location-factors/"},
          {"title": "Distribution of Natural Resources in the World", "no": "6.6", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/distribution-of-natural-resources/"},
        ],
      },
      {
        title: "Indian Physical Geography",
        summary: "Physiographic divisions, drainage systems, monsoon dynamics, and Indian soils.",
        color: "#1E40AF",
        topics: [
          {"title": "Structure, Himalaya, plains and desert", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/indian-physical-geography-structure-himalaya-plains-and-desert/"},
          {"title": "Peninsula, coasts, islands and rivers", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/indian-physical-geography-peninsula-coasts-islands-and-rivers/"},
          {"title": "Soils, climate and the monsoon", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/indian-physical-geography-soils-climate-and-the-monsoon/"},
          {"title": "Indian Monsoon: mechanism, seasons and climate of India", "no": "7.4", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/indian-monsoon/"},
          {"title": "Drainage System of India: Himalayan and Peninsular rivers", "no": "7.5", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/drainage-system-of-india/"},
          {"title": "Natural Vegetation of India: forest types and distribution", "no": "7.6", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/natural-vegetation-of-india/"},
        ],
      },
      {
        title: "Indian Economic Geography",
        summary: "Crops, irrigation, Green Revolution, critical minerals, and industrial corridors.",
        color: "#D97706",
        topics: [
          {"title": "Crops, irrigation and the Green Revolution", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/indian-economic-geography-crops-irrigation-and-the-green-revolution/"},
          {"title": "Minerals and energy", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/indian-economic-geography-minerals-and-energy/"},
          {"title": "Industries, their location and industrial corridors", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/indian-economic-geography-industries-their-location-and-industrial/"},
          {"title": "Interlinking of rivers in India", "no": "8.4", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/interlinking-of-rivers/"},
        ],
      },
      {
        title: "Human Geography",
        summary: "Demographic transition, migration corridors, urbanisation, and regional planning.",
        color: "#7C3AED",
        topics: [
          {"title": "Population, transition and composition", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/human-geography-population-transition-and-composition/"},
          {"title": "Migration and settlements", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/human-geography-migration-and-settlements/"},
          {"title": "Urbanisation: growth, problems and smart cities", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/human-geography-urbanisation-growth-problems-and-smart-cities/"},
          {"title": "Regional Planning in India", "no": "9.4", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/regional-planning/"},
        ],
      },
      {
        title: "Disaster Geography",
        summary: "Geological and meteorological hazards: quakes, tsunamis, cyclones, and landslides.",
        color: "#DC2626",
        topics: [
          {"title": "Earthquakes, tsunamis and cyclones", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/disaster-geography-earthquakes-tsunamis-and-cyclones/"},
          {"title": "Floods, drought and heat", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/disaster-geography-floods-drought-and-heat/"},
          {"title": "Landslides, avalanches, glacial floods and forest", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/geography/disaster-geography-landslides-avalanches-glacial-floods-and-forest/"},
        ],
      },
    ]),
  },
  {
    id: "indian-society",
    paperId: "gs1",
    paperLabel: "GS Paper I",
    title: "Indian Society",
    description: "Diversity, family, caste, women, cities and social change.",
    chapterCount: 8,
    topicCount: 26,
    theme: {
      bgFrom: "#244A47",
      bgVia: "#38726C",
      bgTo: "#6EA89F",
      accent: "#A9DDD4",
      motifColor: "#DDF4EF",
    },
    chapters: buildChapters("indian-society", [
      {
        title: "Salient Features of Indian Society & Diversity",
        summary: "Diversity across religion, language, regions, caste dynamics, family systems, and tribes.",
        color: "#7C3AED",
        topics: [
          {
            title: "Diversity, religion, language and regions",
            no: "1.1",
            stage: "both",
            url: "https://battleias.com/notes/upsc/indian-society/diversity-religion-language-and-regions/",
            highYieldPoints: [
              "Linguistic diversity: 22 Eighth Schedule languages, 6 Classical Languages (Tamil, Sanskrit, Kannada, Telugu, Malayalam, Odia).",
              "Religious pluralism and syncretism (Bhakti-Sufi traditions, composite culture).",
              "Regional identity assertions vs. national integration."
            ],
            prelimsTraps: [
              "Linguistic minority status under Articles 29-30 is determined on a state-by-state basis, not nationally (T.M.A. Pai case).",
              "Classical language criteria requires recorded history of 1500-2000 years."
            ],
            mainsAngle: "Analyze how regionalism represents both a democratic assertion of cultural autonomy and a potential challenge to cooperative federalism.",
          },
          {
            title: "Caste and family",
            no: "1.2",
            stage: "both",
            url: "https://battleias.com/notes/upsc/indian-society/salient-features-of-indian-society-and-diversity-caste-and-family/",
            highYieldPoints: [
              "Sanskritization and dominant caste concepts (M.N. Srinivas).",
              "Evolution from ritual purity/pollution to political pressure group.",
              "Transition from traditional joint families to nuclear and dual-income urban families."
            ],
            prelimsTraps: [
              "Caste is not recognized in the Constitution as an absolute hierarchy; Articles 341 and 342A provide affirmative categories.",
              "Sanskritization changes positional status, not structural hierarchy."
            ],
            mainsAngle: "Critically examine whether caste in contemporary India is weakening under urbanization or being revitalized through democratic electoral competition.",
          },
          {
            title: "Tribes and religion",
            no: "1.3",
            stage: "both",
            url: "https://battleias.com/notes/upsc/indian-society/salient-features-of-indian-society-and-diversity-tribes-and-religion/",
            highYieldPoints: [
              "75 Particularly Vulnerable Tribal Groups (PVTGs) across 18 states and 1 UT.",
              "Fifth Schedule (Tribes Advisory Council) and Sixth Schedule (Autonomous District Councils).",
              "Forest Rights Act 2006 (FRA) and PESA Act 1996 for tribal self-governance."
            ],
            prelimsTraps: [
              "Sixth Schedule ADCs hold legislative and judicial powers; Fifth Schedule TACs are advisory to the Governor.",
              "PVTG criteria: declining population, pre-agricultural technology, low literacy, economic subsistence."
            ],
            mainsAngle: "Evaluate the transformative impact of the PM-JANMAN initiative in bridging basic infrastructure deficits for PVTGs.",
          },
        ],
      },
      {
        title: "Role of Women & Women's Organisations",
        summary: "Sex ratio trends, women's movements, labour force participation, and legal-constitutional safeguards.",
        color: "#DB2777",
        topics: [
          {
            title: "Status and sex ratio",
            no: "2.1",
            stage: "both",
            url: "https://battleias.com/notes/upsc/indian-society/role-of-women-and-women-s-organisations-status-and-sex-ratio/",
            highYieldPoints: [
              "Child Sex Ratio (CSR 0-6) at 918 (Census 2011) vs adult sex ratio improvements in NFHS-5 (1020).",
              "Maternal Mortality Ratio (MMR) reduced to 97 per 100,000 live births (meeting SDG 3.1).",
              "U-shaped Female Labour Force Participation Rate (FLFPR) with education and income."
            ],
            prelimsTraps: [
              "PCPNDT Act bans sex selection before and after conception and prohibits sex disclosure.",
              "Census is de jure complete enumeration; NFHS is sample-based survey."
            ],
            mainsAngle: "Examine the paradox of rising female education without corresponding rise in formal female labour force participation.",
          },
          {
            title: "Movements, issues and work",
            no: "2.2",
            stage: "both",
            url: "https://battleias.com/notes/upsc/indian-society/role-of-women-and-women-s-organisations-movements-issues-and-work/",
            highYieldPoints: [
              "Historical evolution from 19th-century social reform to Gandhian mass mobilisation.",
              "Grassroots movements: Chipko, Anti-Arrack movement, SEWA (Self Employed Women's Association).",
              "106th Constitutional Amendment Act (Nari Shakti Vandan Adhiniyam) reserving 33% seats in Lok Sabha & Vidhan Sabhas."
            ],
            prelimsTraps: [
              "SEWA is legally registered as a central trade union, not simply an NGO.",
              "73rd/74th amendments provide minimum 33% reservation, while 20+ states have increased it to 50%."
            ],
            mainsAngle: "How can women-led Self-Help Groups (SHGs) under Deendayal Antyodaya Yojana be leveraged for rural enterprise?",
          },
          {
            title: "Laws and schemes for empowerment",
            no: "2.3",
            stage: "both",
            url: "https://battleias.com/notes/upsc/indian-society/role-of-women-and-women-s-organisations-laws-and-schemes/",
            highYieldPoints: [
              "Protection of Women from Domestic Violence Act (PWDVA) 2005.",
              "POSH Act 2013 mandating Internal Complaints Committees (ICC) for 10+ employees.",
              "Maternity Benefit Amendment Act 2017: 26 weeks paid leave."
            ],
            prelimsTraps: [
              "POSH Act mandates Local Committees (LC) at district level for informal/domestic workers.",
              "Maternity leave for adopting/commissioning mothers is 12 weeks, not 26 weeks."
            ],
            mainsAngle: "Assess the effectiveness of existing workplace safety and childcare laws in informal gig and domestic sectors.",
          },
        ],
      },
      {
        title: "Population & Associated Issues",
        summary: "Demographic trends, TFR drop, ageing population, migration corridors, and Census 2027.",
        color: "#4F46E5",
        topics: [
          {
            title: "Trends and transition",
            no: "3.1",
            stage: "both",
            url: "https://battleias.com/notes/upsc/indian-society/population-and-associated-issues-trends-and-transition/",
            highYieldPoints: [
              "Total Fertility Rate (TFR) fell to 2.0 (NFHS-5), below 2.1 replacement level.",
              "India entered Stage 3 of demographic transition (declining birth and death rates).",
              "Regional divergence: South TFR ~1.4-1.7 vs Bihar (3.0), UP (2.4)."
            ],
            prelimsTraps: [
              "Replacement level fertility does not stop population growth immediately due to population momentum.",
              "India officially surpassed China as world's most populous nation in 2023 (UN DESA)."
            ],
            mainsAngle: "Discuss the implications of regional demographic divergence on federal fiscal devolution and upcoming parliamentary delimitation.",
          },
          {
            title: "Dividend, ageing and policy",
            no: "3.2",
            stage: "both",
            url: "https://battleias.com/notes/upsc/indian-society/population-and-associated-issues-dividend-ageing-and-policy/",
            highYieldPoints: [
              "Median age ~28 years; demographic dividend window open until ~2047.",
              "Silver economy: elderly population (60+) to reach ~20% by 2050 (UNFPA India Ageing Report).",
              "SAGE portal, SACRED portal, and Maintenance and Welfare of Parents Act 2007."
            ],
            prelimsTraps: [
              "Maintenance tribunals under the 2007 Act can order children/relatives to pay monthly maintenance allowance.",
              "Demographic dividend converts to economic growth only with quality skilling and healthcare."
            ],
            mainsAngle: "What structural policy changes are required to convert India's demographic dividend into productivity while preparing for a senior-heavy society?",
          },
          {
            title: "Migration: internal and international",
            no: "3.3",
            stage: "both",
            url: "https://battleias.com/notes/upsc/indian-society/population-and-associated-issues-migration-internal-and-international/",
            highYieldPoints: [
              "45.6 crore internal migrants (Census 2011); marriage chief reason for females, economic livelihood for males.",
              "One Nation One Ration Card (ONORC) ensuring portable food security.",
              "Global remittances: India received over $125 billion (World Bank Migration and Development Brief)."
            ],
            prelimsTraps: [
              "Articles 19(1)(d) and 19(1)(e) guarantee freedom of movement and residence across India, subject to reasonable restrictions.",
              "e-Shram portal maps unorganized and migrant workers for welfare delivery."
            ],
            mainsAngle: "Examine the social security and housing vulnerabilities of circular migrant workers in Indian metropolitan agglomerations.",
          },
          {
            title: "Caste enumeration and Census 2027",
            no: "3.4",
            stage: "both",
            url: "https://battleias.com/notes/upsc/indian-society/caste-enumeration-and-census-2027/",
            highYieldPoints: [
              "Last caste census was conducted in 1931 under British rule.",
              "Socio-Economic and Caste Census (SECC) 2011; Bihar Caste Survey 2023.",
              "Debate on 50% reservation ceiling (Indra Sawhney 1992) and sub-categorization of OBCs (Justice Rohini Commission)."
            ],
            prelimsTraps: [
              "Decennial Census is conducted under the Census Act 1948 by Registrar General & Census Commissioner under Ministry of Home Affairs.",
              "SECC 2011 was not conducted under Census Act 1948."
            ],
            mainsAngle: "Evaluate the administrative, social justice, and constitutional arguments regarding caste enumeration in the national Census.",
          },
        ],
      },
      {
        title: "Poverty & Developmental Issues",
        summary: "Multidimensional poverty, inequality, pandemic exclusion, and Aspirational Districts Programme.",
        color: "#059669",
        topics: [
          {"title": "Concepts and measurement", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/poverty-and-developmental-issues-concepts-and-measurement/"},
          {"title": "Inequality, COVID-19 and exclusion", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/poverty-and-developmental-issues-inequality-covid-19-and-exclusion/"},
          {"title": "Regional disparity and Aspirational Districts", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/poverty-and-developmental-issues-regional-disparity-and-aspirational/"},
        ],
      },
      {
        title: "Urbanisation, Problems & Remedies",
        summary: "Census towns, slums, urban floods, IT hubs, smart cities, and municipal governance.",
        color: "#0891B2",
        topics: [
          {"title": "Trends and social problems", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/trends-and-social-problems/"},
          {"title": "Floods, IT hubs and transport", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/urbanisation-problems-and-remedies-floods-it-hubs-and-transport/"},
          {"title": "Smart cities and governance", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/urbanisation-problems-and-remedies-smart-cities-and-governance/"},
        ],
      },
      {
        title: "Effects of Globalisation on Indian Society",
        summary: "Cultural hybridity, glocalisation, changes in youth culture, family bonds, and the rural economy.",
        color: "#9333EA",
        topics: [
          {"title": "Culture and consumption", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/effects-of-globalisation-on-indian-society-culture-and-consumption/"},
          {"title": "Family, youth, women and the elderly", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/effects-of-globalisation-on-indian-society-family-youth-women/"},
          {"title": "Globalisation and the rural economy", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/globalisation-and-the-rural-economy/"},
        ],
      },
      {
        title: "Social Empowerment",
        summary: "Affirmative action for SCs, STs, OBCs, minorities, transgender rights, and disability empowerment.",
        color: "#2563EB",
        topics: [
          {"title": "Meaning and Scheduled Castes", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/social-empowerment-meaning-and-scheduled-castes/"},
          {"title": "STs, backward classes and minorities", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/social-empowerment-sts-backward-classes-and-minorities/"},
          {"title": "Disability, transgender rights and review", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/social-empowerment-disability-transgender-rights-and-review/"},
        ],
      },
      {
        title: "Communalism, Regionalism & Secularism",
        summary: "Roots of communalism, Indian secularism model, sons-of-the-soil politics, and unity in diversity.",
        color: "#DC2626",
        topics: [
          {"title": "Communalism and secularism", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/communalism-and-secularism/"},
          {"title": "Regionalism and sons-of-the-soil politics", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/regionalism-and-sons-of-the-soil-politics/"},
          {"title": "Unity in diversity and remedies", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/communalism-regionalism-and-secularism-unity-in-diversity-and-remedies/"},
          {"title": "Caste and religion in Indian politics", "no": "8.4", "stage": "both", "url": "https://battleias.com/notes/upsc/indian-society/caste-and-religion-in-politics/"},
        ],
      },
    ]),
  },

  // ================= GS PAPER II (3) =================
  {
    id: "indian-polity",
    paperId: "gs2",
    paperLabel: "GS Paper II",
    title: "Indian Polity",
    description: "The Constitution, rights and the institutions that run India.",
    chapterCount: 25,
    topicCount: 88,
    theme: {
      bgFrom: "#1E2D52",
      bgVia: "#334C87",
      bgTo: "#6882B8",
      accent: "#A9BCE6",
      motifColor: "#E1E9F8",
    },
    chapters: buildChapters("indian-polity", [
      {
        title: "Historical Background",
        summary: "Company rule and the Charter Acts, Crown rule, 1858 to 1919, and The Government of India Act 1935.",
        color: "#2563EB",
        topics: [
          {"title": "Company rule and the Charter Acts", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/historical-background-company-rule-and-the-charter-acts/"},
          {"title": "Crown rule, 1858 to 1919", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/historical-background-crown-rule-1858-to-1919/"},
          {"title": "The Government of India Act 1935", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/historical-background-the-government-of-india-act-1935/"},
        ],
      },
      {
        title: "Constituent Assembly",
        summary: "Demand, composition and working, Committees, drafting and adoption, and People of the Assembly.",
        color: "#16A34A",
        topics: [
          {"title": "Demand, composition and working", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/constituent-assembly-demand-composition-and-working/"},
          {"title": "Committees, drafting and adoption", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/constituent-assembly-committees-drafting-and-adoption/"},
          {"title": "People of the Assembly", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/people-of-the-assembly/"},
        ],
      },
      {
        title: "Preamble",
        summary: "Text, origins and structure, Keywords and the ideals behind them, and Is the Preamble part of the Constitution? What can a.",
        color: "#F59E0B",
        topics: [
          {"title": "Text, origins and structure", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/preamble-text-origins-and-structure/"},
          {"title": "Keywords and the ideals behind them", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/preamble-keywords-and-the-ideals-behind-them/"},
          {"title": "Is the Preamble part of the Constitution? What can a", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/is-the-preamble-part-of-the-constitution-what-can/"},
        ],
      },
      {
        title: "Union and its Territory",
        summary: "Articles 1 to 4, Reorganisation and new States, and Acquiring territory: Goa, Puducherry, Sikkim.",
        color: "#8B5CF6",
        topics: [
          {"title": "Articles 1 to 4", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/union-and-its-territory-articles-1-to-4/"},
          {"title": "Reorganisation and new States", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/union-and-its-territory-reorganisation-and-new-states/"},
          {"title": "Acquiring territory: Goa, Puducherry, Sikkim", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/acquiring-territory-goa-puducherry-sikkim/"},
        ],
      },
      {
        title: "Citizenship",
        summary: "Articles 5–11, Citizenship Act 1955, OCI, and NRI rights.",
        color: "#0EA5E9",
        topics: [
          {"title": "Part II and single citizenship", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/part-ii-and-single-citizenship/"},
          {"title": "Acquiring and losing citizenship", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/acquiring-and-losing-citizenship/"},
          {"title": "OCI and PIO: links with the diaspora, not dual", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/citizenship-oci-and-pio-links-with-the-diaspora-not-dual/"},
        ],
      },
      {
        title: "Fundamental Rights",
        summary: "Basics and classification, Equality, Art 19 and Arts 20–24, Article 21, religion and minority rights, Art 13, amendments and FR vs DPSP, and Art 32 and the five writs.",
        color: "#EF4444",
        topics: [
          {"title": "Basics and classification", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/fundamental-rights-basics-and-classification/"},
          {"title": "Equality, Art 19 and Arts 20–24", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/fundamental-rights-equality-art-19-and-arts-2024/"},
          {"title": "Article 21, religion and minority rights", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/article-21-religion-and-minority-rights/"},
          {"title": "Art 13, amendments and FR vs DPSP", "no": "6.4", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/fundamental-rights-art-13-amendments-and-fr-vs-dpsp/"},
          {"title": "Art 32 and the five writs", "no": "6.5", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/fundamental-rights-art-32-and-the-five-writs/"},
        ],
      },
      {
        title: "Directive Principles",
        summary: "Nature of DPSPs and the socialist, Gandhian and liberal principles, implementation, and Rights versus directives: seventy years of balancing.",
        color: "#14B8A6",
        topics: [
          {"title": "Nature of DPSPs and the socialist", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/directive-principles-nature-of-dpsps-and-the-socialist/"},
          {"title": "Gandhian and liberal principles, implementation", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/gandhian-and-liberal-principles-implementation/"},
          {"title": "Rights versus directives: seventy years of balancing", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/directive-principles-rights-versus-directives-seventy-years/"},
        ],
      },
      {
        title: "Fundamental Duties",
        summary: "Swaran Singh Committee, Article 51A, and enforceability.",
        color: "#EC4899",
        topics: [
          {"title": "Origin and the list of duties", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/origin-and-the-list-of-duties/"},
          {"title": "Traps, enforcement and the three parts", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/fundamental-duties-traps-enforcement-and-the-three-parts/"},
          {"title": "Criticism, and a balanced Mains answer", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/fundamental-duties-criticism-and-a-balanced-mains-answer/"},
        ],
      },
      {
        title: "Amendment of the Constitution",
        summary: "Procedure and majorities, Rajya Sabha’s role and key amendments, and How far can Parliament go? From Shankari Prasad to.",
        color: "#2563EB",
        topics: [
          {"title": "Procedure and majorities", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/amendment-of-the-constitution-procedure-and-majorities/"},
          {"title": "Rajya Sabha’s role and key amendments", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/amendment-of-the-constitution-rajya-sabha-s-role-and-key-amendments/"},
          {"title": "How far can Parliament go? From Shankari Prasad to", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/amendment-of-the-constitution-how-far-can-parliament-go-from-shankari/"},
        ],
      },
      {
        title: "Basic Structure Doctrine",
        summary: "The idea and the road to 1973, Kesavananda, 1975 and Minerva Mills, and I.R. Coelho v State of Tamil Nadu (2007): the Ninth.",
        color: "#16A34A",
        topics: [
          {"title": "The idea and the road to 1973", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/basic-structure-doctrine-the-idea-and-the-road-to-1973/"},
          {"title": "Kesavananda, 1975 and Minerva Mills", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/basic-structure-doctrine-kesavananda-1975-and-minerva-mills/"},
          {"title": "I.R. Coelho v State of Tamil Nadu (2007): the Ninth", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/basic-structure-doctrine-i-r-coelho-v-state-of-tamil-nadu-2007/"},
        ],
      },
      {
        title: "India and Other Constitutions",
        summary: "Sources of the Constitution, The UK and the USA compared, Mains comparisons: separation of powers, equality,, and Salient features of the Indian Constitution and the Schedules.",
        color: "#F59E0B",
        topics: [
          {"title": "Sources of the Constitution", "no": "11.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/india-and-other-constitutions-sources-of-the-constitution/"},
          {"title": "The UK and the USA compared", "no": "11.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/india-and-other-constitutions-the-uk-and-the-usa-compared/"},
          {"title": "Mains comparisons: separation of powers, equality,", "no": "11.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/india-and-other-constitutions-mains-comparisons-separation-of-powers/"},
          {"title": "Salient features of the Indian Constitution and the Schedules", "no": "11.4", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/salient-features-of-indian-constitution/"},
        ],
      },
      {
        title: "Union Executive",
        summary: "Election and powers of the President, Ordinance, pardon, impeachment and the Vice-President, PM, Council of Ministers, committees and the AG, and Mains view: cabinet dominance and the size of.",
        color: "#8B5CF6",
        topics: [
          {"title": "Election and powers of the President", "no": "12.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/union-executive-election-and-powers-of-the-president/"},
          {"title": "Ordinance, pardon, impeachment and the Vice-President", "no": "12.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/union-executive-ordinance-pardon-impeachment-and-the-vice-president/"},
          {"title": "PM, Council of Ministers, committees and the AG", "no": "12.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/union-executive-pm-council-of-ministers-committees-and-the-ag/"},
          {"title": "Mains view: cabinet dominance and the size of", "no": "12.4", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/union-executive-mains-view-cabinet-dominance-and-the-size/"},
        ],
      },
      {
        title: "Parliament",
        summary: "The two Houses and the presiding, Sessions, devices and law-making, Money bills, budget and committees, and Privileges and the anti-defection law.",
        color: "#0EA5E9",
        topics: [
          {"title": "The two Houses and the presiding", "no": "13.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/parliament-the-two-houses-and-the-presiding/"},
          {"title": "Sessions, devices and law-making", "no": "13.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/parliament-sessions-devices-and-law-making/"},
          {"title": "Money bills, budget and committees", "no": "13.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/parliament-money-bills-budget-and-committees/"},
          {"title": "Privileges and the anti-defection law", "no": "13.4", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/parliament-privileges-and-the-anti-defection-law/"},
        ],
      },
      {
        title: "Judiciary",
        summary: "Supreme Court, High Courts, subordinate courts and appointments, Judicial review, activism and separation, Tribunals, and Lok Adalat and alternative dispute resolution.",
        color: "#EF4444",
        topics: [
          {"title": "Supreme Court", "no": "14.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/judiciary-supreme-court/"},
          {"title": "High Courts, subordinate courts and appointments", "no": "14.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/judiciary-high-courts-subordinate-courts-and-appointments/"},
          {"title": "Judicial review, activism and separation", "no": "14.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/judiciary-judicial-review-activism-and-separation/"},
          {"title": "Tribunals", "no": "14.4", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/judiciary-tribunals/"},
          {"title": "Lok Adalat and alternative dispute resolution", "no": "14.5", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/lok-adalat/"},
        ],
      },
      {
        title: "Federal System",
        summary: "Federal features, legislative and administrative relations, Financial relations and GST, Inter-State Council, Zonal Councils and other forums, and GST Council: Article 279A, composition and decisions.",
        color: "#14B8A6",
        topics: [
          {"title": "Federal features, legislative and administrative relations", "no": "15.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/federal-features-legislative-and-administrative-relations/"},
          {"title": "Financial relations and GST", "no": "15.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/federal-system-financial-relations-and-gst/"},
          {"title": "Inter-State Council, Zonal Councils and other forums", "no": "15.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/federal-system-inter-state-council-zonal-councils-and-other-forums/"},
          {"title": "GST Council: Article 279A, composition and decisions", "no": "15.4", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/gst-council/"},
        ],
      },
      {
        title: "State Government",
        summary: "The Governor, Chief Minister, Assembly and Council, and Mains view: the Governor debate and representation.",
        color: "#EC4899",
        topics: [
          {"title": "The Governor", "no": "16.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/state-government-the-governor/"},
          {"title": "Chief Minister, Assembly and Council", "no": "16.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/state-government-chief-minister-assembly-and-council/"},
          {"title": "Mains view: the Governor debate and representation", "no": "16.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/state-government-mains-view-the-governor-debate-and-representation/"},
        ],
      },
      {
        title: "Union Territories",
        summary: "Administration of UTs, Delhi, and Puducherry and the other UTs.",
        color: "#2563EB",
        topics: [
          {"title": "Administration of UTs", "no": "17.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/union-territories-administration-of-uts/"},
          {"title": "Delhi", "no": "17.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/union-territories-delhi/"},
          {"title": "Puducherry and the other UTs", "no": "17.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/union-territories-puducherry-and-the-other-uts/"},
        ],
      },
      {
        title: "Local Government",
        summary: "Panchayats, Municipalities and PESA, and Money and elections: SFCs, Union Finance.",
        color: "#16A34A",
        topics: [
          {"title": "Panchayats", "no": "18.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/local-government-panchayats/"},
          {"title": "Municipalities and PESA", "no": "18.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/local-government-municipalities-and-pesa/"},
          {"title": "Money and elections: SFCs, Union Finance", "no": "18.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/local-government-money-and-elections-sfcs-union-finance/"},
        ],
      },
      {
        title: "Constitutional Bodies",
        summary: "ECI, CAG, UPSC, Finance Commission, NCSC/NCST/NCBC.",
        color: "#F59E0B",
        topics: [
          {"title": "ECI and UPSC", "no": "19.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/constitutional-bodies-eci-and-upsc/"},
          {"title": "Finance Commission and CAG", "no": "19.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/constitutional-bodies-finance-commission-and-cag/"},
          {"title": "Attorney General of India (Art 76)", "no": "19.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/constitutional-bodies-attorney-general-of-india-art-76/"},
          {"title": "State PSCs and Article 311", "no": "19.4", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/state-psc-and-article-311/"},
        ],
      },
      {
        title: "Non Constitutional Bodies",
        summary: "NITI Aayog and the NDC, NHRC, CBI and CVC, Lokpal, Lokayuktas and Information Commissions, and Regulators (TRAI, SEBI and CCI).",
        color: "#8B5CF6",
        topics: [
          {"title": "NITI Aayog and the NDC", "no": "20.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/non-constitutional-bodies-niti-aayog-and-the-ndc/"},
          {"title": "NHRC, CBI and CVC", "no": "20.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/non-constitutional-bodies-nhrc-cbi-and-cvc/"},
          {"title": "Lokpal, Lokayuktas and Information Commissions", "no": "20.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/non-constitutional-bodies-lokpal-lokayuktas-and-information/"},
          {"title": "Regulators (TRAI, SEBI and CCI)", "no": "20.4", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/regulators-trai-sebi-and-cci/"},
        ],
      },
      {
        title: "Emergency Provisions",
        summary: "National Emergency and its effects, President’s Rule, and Financial Emergency (Art 360).",
        color: "#0EA5E9",
        topics: [
          {"title": "National Emergency and its effects", "no": "21.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/national-emergency-and-its-effects/"},
          {"title": "President’s Rule", "no": "21.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/emergency-provisions-president-s-rule/"},
          {"title": "Financial Emergency (Art 360)", "no": "21.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/financial-emergency-art-360/"},
        ],
      },
      {
        title: "Elections",
        summary: "Electoral process and delimitation, Parties, Model Code and EVMs, Corrupt practices and election disputes, One Nation One Election, and Representation of the People Acts 1950 and 1951.",
        color: "#EF4444",
        topics: [
          {"title": "Electoral process and delimitation", "no": "22.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/elections-electoral-process-and-delimitation/"},
          {"title": "Parties, Model Code and EVMs", "no": "22.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/elections-parties-model-code-and-evms/"},
          {"title": "Corrupt practices and election disputes", "no": "22.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/elections-corrupt-practices-and-election-disputes/"},
          {"title": "One Nation One Election", "no": "22.4", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/one-nation-one-election/"},
          {"title": "Representation of the People Acts 1950 and 1951", "no": "22.5", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/representation-of-people-act/"},
        ],
      },
      {
        title: "Special Provisions",
        summary: "Scheduled Areas and the Fifth Schedule, Sixth Schedule and Article 371, and Jammu and Kashmir: Article 370 and after.",
        color: "#14B8A6",
        topics: [
          {"title": "Scheduled Areas and the Fifth Schedule", "no": "23.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/special-provisions-scheduled-areas-and-the-fifth-schedule/"},
          {"title": "Sixth Schedule and Article 371", "no": "23.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/special-provisions-sixth-schedule-and-article-371/"},
          {"title": "Jammu and Kashmir: Article 370 and after", "no": "23.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/special-provisions-jammu-and-kashmir-article-370-and-after/"},
        ],
      },
      {
        title: "Important Constitutional Amendments",
        summary: "Early and Emergency-era amendments, Amendments from 1985 to 2015, and 101st to 106th: GST, backward classes, EWS and.",
        color: "#EC4899",
        topics: [
          {"title": "Early and Emergency-era amendments", "no": "24.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/early-and-emergency-era-amendments/"},
          {"title": "Amendments from 1985 to 2015", "no": "24.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/amendments-from-1985-to-2015/"},
          {"title": "101st to 106th: GST, backward classes, EWS and", "no": "24.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/important-constitutional-amendments-101st-to-106th-gst-backward/"},
        ],
      },
      {
        title: "Governance",
        summary: "Good governance, transparency and charters, E-Governance and civil services, Pressure groups, and Government Policies and Interventions.",
        color: "#2563EB",
        topics: [
          {"title": "Good governance, transparency and charters", "no": "25.1", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/good-governance-transparency-and-charters/"},
          {"title": "E-Governance and civil services", "no": "25.2", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/e-governance-and-civil-services/"},
          {"title": "Pressure groups", "no": "25.3", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/governance-pressure-groups/"},
          {"title": "Government Policies and Interventions", "no": "25.4", "stage": "both", "url": "https://battleias.com/notes/upsc/polity/government-policies-interventions/"},
        ],
      },
    ]),
  },
  {
    id: "social-justice",
    paperId: "gs2",
    paperLabel: "GS Paper II",
    title: "Social Justice",
    description: "Welfare schemes, health, education and vulnerable sections.",
    chapterCount: 6,
    topicCount: 18,
    theme: {
      bgFrom: "#234B40",
      bgVia: "#367563",
      bgTo: "#62A390",
      accent: "#A1DFC8",
      motifColor: "#DDF6EC",
    },
    chapters: buildChapters("social-justice", [
      {
        title: "Welfare Schemes for Vulnerable Sections",
        summary: "Women and children, Groups and their schemes, and Chapter review.",
        color: "#2563EB",
        topics: [
          {"title": "Women and children", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/welfare-schemes-for-vulnerable-sections-women-and-children/"},
          {"title": "Groups and their schemes", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/groups-and-their-schemes/"},
          {"title": "Chapter review", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/welfare-schemes-for-vulnerable-sections-chapter-review/"},
        ],
      },
      {
        title: "Mechanisms, Laws & Institutions for Vulnerable Sections",
        summary: "Safeguards and commissions, Rights bodies and legal aid, and Chapter review.",
        color: "#16A34A",
        topics: [
          {"title": "Safeguards and commissions", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/mechanisms-laws-and-institutions-for-vulnerable-sections-safeguards/"},
          {"title": "Rights bodies and legal aid", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/mechanisms-laws-and-institutions-for-vulnerable-sections-rights/"},
          {"title": "Chapter review", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/mechanisms-laws-and-institutions-for-vulnerable-sections-chapter/"},
        ],
      },
      {
        title: "Health",
        summary: "System and NHM, Financing and Ayushman Bharat, and Nutrition and malnutrition.",
        color: "#F59E0B",
        topics: [
          {"title": "System and NHM", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/health-system-and-nhm/"},
          {"title": "Financing and Ayushman Bharat", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/health-financing-and-ayushman-bharat/"},
          {"title": "Nutrition and malnutrition", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/health-nutrition-and-malnutrition/"},
        ],
      },
      {
        title: "Education",
        summary: "Schools and RTE, NEP and higher education, and Skills, jobs and the demographic dividend.",
        color: "#8B5CF6",
        topics: [
          {"title": "Schools and RTE", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/education-schools-and-rte/"},
          {"title": "NEP and higher education", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/nep-and-higher-education/"},
          {"title": "Skills, jobs and the demographic dividend", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/education-skills-jobs-and-the-demographic-dividend/"},
        ],
      },
      {
        title: "Human Resources, Poverty & Hunger Issues",
        summary: "Human development indices, Poverty, and Food security and the PDS.",
        color: "#0EA5E9",
        topics: [
          {"title": "Human development indices", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/human-development-indices/"},
          {"title": "Poverty", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/poverty/"},
          {"title": "Food security and the PDS", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/human-resources-poverty-and-hunger-issues-food-security-and-the-pds/"},
        ],
      },
      {
        title: "Development Processes & the Development Industry",
        summary: "NGOs and civil society, SHGs and microfinance, and Charities, CSR and donors.",
        color: "#EF4444",
        topics: [
          {"title": "NGOs and civil society", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/development-processes-and-the-development-industry-ngos-and-civil/"},
          {"title": "SHGs and microfinance", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/development-processes-and-the-development-industry-shgs/"},
          {"title": "Charities, CSR and donors", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/social-justice/development-processes-and-the-development-industry-charities-csr/"},
        ],
      },
    ]),
  },
  {
    id: "international-relations",
    paperId: "gs2",
    paperLabel: "GS Paper II",
    title: "International Relations",
    description: "India’s neighbours, big powers and global groupings.",
    chapterCount: 7,
    topicCount: 23,
    theme: {
      bgFrom: "#1C3E5B",
      bgVia: "#2C5E88",
      bgTo: "#5A90BD",
      accent: "#9ECAEF",
      motifColor: "#DCF0FC",
    },
    chapters: buildChapters("international-relations", [
      {
        title: "Basics of Indian Foreign Policy",
        summary: "Principles and evolution, From non-alignment to strategic autonomy, and Tools of foreign policy.",
        color: "#2563EB",
        topics: [
          {"title": "Principles and evolution", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/indian-foreign-policy-principles-and-evolution/"},
          {"title": "From non-alignment to strategic autonomy", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/indian-foreign-policy-from-non-alignment-to-strategic-autonomy/"},
          {"title": "Tools of foreign policy", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/tools-of-foreign-policy/"},
        ],
      },
      {
        title: "India and its Neighbourhood",
        summary: "Neighbourhood First, Pakistan, Afghanistan, China, Sri Lanka, Maldives, and Eastern and Himalayan neighbours and review.",
        color: "#16A34A",
        topics: [
          {"title": "Neighbourhood First, Pakistan, Afghanistan", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/neighbourhood-first-pakistan-afghanistan/"},
          {"title": "China, Sri Lanka, Maldives", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/india-and-its-neighbourhood-china-sri-lanka-maldives/"},
          {"title": "Eastern and Himalayan neighbours and review", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/india-and-its-neighbourhood-eastern-and-himalayan-neighbours/"},
        ],
      },
      {
        title: "Bilateral Relations with Major Powers",
        summary: "USA and Russia, Japan and Europe, West Asia, Africa and review, and India and Central Asia.",
        color: "#F59E0B",
        topics: [
          {"title": "USA and Russia", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/bilateral-relations-with-major-powers-usa-and-russia/"},
          {"title": "Japan and Europe", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/bilateral-relations-with-major-powers-japan-and-europe/"},
          {"title": "West Asia, Africa and review", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/bilateral-relations-with-major-powers-west-asia-africa-and-review/"},
          {"title": "India and Central Asia", "no": "3.4", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/india-central-asia-relations/"},
        ],
      },
      {
        title: "Regional & Global Groupings",
        summary: "SAARC, BIMSTEC, IOR and ASEAN, SCO, BRICS and minilaterals, G20 and G7, and Indo-Pacific and the Quad.",
        color: "#8B5CF6",
        topics: [
          {"title": "SAARC, BIMSTEC, IOR and ASEAN", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/regional-and-global-groupings-saarc-bimstec-ior-and-asean/"},
          {"title": "SCO, BRICS and minilaterals", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/regional-and-global-groupings-sco-brics-and-minilaterals/"},
          {"title": "G20 and G7", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/regional-and-global-groupings-g20-and-g7/"},
          {"title": "Indo-Pacific and the Quad", "no": "4.4", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/indo-pacific-and-quad/"},
        ],
      },
      {
        title: "International Institutions",
        summary: "United Nations and Security Council reform, WTO, IMF and World Bank, and WHO, UNESCO, IMO and other agencies.",
        color: "#0EA5E9",
        topics: [
          {"title": "United Nations and Security Council reform", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/international-institutions-united-nations-and-security-council-reform/"},
          {"title": "WTO, IMF and World Bank", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/international-institutions-wto-imf-and-world-bank/"},
          {"title": "WHO, UNESCO, IMO and other agencies", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/international-institutions-who-unesco-imo-and-other-agencies/"},
        ],
      },
      {
        title: "Other Countries' Policies & Indian Diaspora",
        summary: "Indian diaspora, How other countries’ policies affect India, and India’s tools for the diaspora.",
        color: "#EF4444",
        topics: [
          {"title": "Indian diaspora", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/indian-diaspora/"},
          {"title": "How other countries’ policies affect India", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/how-other-countries-policies-affect-india/"},
          {"title": "India’s tools for the diaspora", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/india-s-tools-for-the-diaspora/"},
        ],
      },
      {
        title: "Global Issues",
        summary: "Maritime security, Energy and terrorism, and Climate diplomacy.",
        color: "#14B8A6",
        topics: [
          {"title": "Maritime security", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/global-issues-maritime-security/"},
          {"title": "Energy and terrorism", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/global-issues-energy-and-terrorism/"},
          {"title": "Climate diplomacy", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/international-relations/global-issues-climate-diplomacy/"},
        ],
      },
    ]),
  },

  // ================= GS PAPER III (5) =================
  {
    id: "indian-economy",
    paperId: "gs3",
    paperLabel: "GS Paper III",
    title: "Indian Economy",
    description: "Growth, money, budget, banking and the sectors that employ India.",
    chapterCount: 16,
    topicCount: 57,
    theme: {
      bgFrom: "#1A3F4B",
      bgVia: "#2A6373",
      bgTo: "#5798A8",
      accent: "#9DD6E3",
      motifColor: "#DBF3F8",
    },
    chapters: buildChapters("indian-economy", [
      {
        title: "Basics of Economics",
        summary: "Concepts and systems, Growth, development and HDI, and Chapter test.",
        color: "#2563EB",
        topics: [
          {"title": "Concepts and systems", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/economics-concepts-and-systems/"},
          {"title": "Growth, development and HDI", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/economics-growth-development-and-hdi/"},
          {"title": "Chapter test", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/economics-chapter-test/"},
        ],
      },
      {
        title: "National Income",
        summary: "Aggregates and prices, Methods and India’s data, and Chapter test.",
        color: "#16A34A",
        topics: [
          {"title": "Aggregates and prices", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/national-income-aggregates-and-prices/"},
          {"title": "Methods and India’s data", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/national-income-methods-and-india-s-data/"},
          {"title": "Chapter test", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/national-income-chapter-test/"},
        ],
      },
      {
        title: "Inflation",
        summary: "Types and causes, Effects and measurement, and Chapter test.",
        color: "#F59E0B",
        topics: [
          {"title": "Types and causes", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/inflation-types-and-causes/"},
          {"title": "Effects and measurement", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/inflation-effects-and-measurement/"},
          {"title": "Chapter test", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/inflation-chapter-test/"},
        ],
      },
      {
        title: "Banking",
        summary: "Structure, RBI and bank types, NBFCs, PSL and NPAs, Chapter test, Monetary policy: RBI tools, the MPC and transmission, and Money supply in India: M0, M1, M2, M3 and the money multiplier.",
        color: "#8B5CF6",
        topics: [
          {"title": "Structure, RBI and bank types", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/banking-structure-rbi-and-bank-types/"},
          {"title": "NBFCs, PSL and NPAs", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/banking-nbfcs-psl-and-npas/"},
          {"title": "Chapter test", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/banking-chapter-test/"},
          {"title": "Monetary policy: RBI tools, the MPC and transmission", "no": "4.4", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/monetary-policy-rbi-tools-and-the-mpc/"},
          {"title": "Money supply in India: M0, M1, M2, M3 and the money multiplier", "no": "4.5", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/money-supply-measures/"},
        ],
      },
      {
        title: "Money and Capital Market",
        summary: "Money market, capital market and exchanges, SEBI, bonds and funds, Foreign portfolio investment, and Insurance and Pension Sector in India.",
        color: "#0EA5E9",
        topics: [
          {"title": "Money market, capital market and exchanges", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/money-market-capital-market-and-exchanges/"},
          {"title": "SEBI, bonds and funds", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/money-and-capital-market-sebi-bonds-and-funds/"},
          {"title": "Foreign portfolio investment", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/money-and-capital-market-foreign-portfolio-investment/"},
          {"title": "Insurance and Pension Sector in India", "no": "5.4", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/insurance-and-pension-sector/"},
        ],
      },
      {
        title: "Public Finance",
        summary: "Budget, receipts and expenditure, Deficits and FRBM, and Chapter test.",
        color: "#EF4444",
        topics: [
          {"title": "Budget, receipts and expenditure", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/public-finance-budget-receipts-and-expenditure/"},
          {"title": "Deficits and FRBM", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/public-finance-deficits-and-frbm/"},
          {"title": "Chapter test", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/public-finance-chapter-test/"},
        ],
      },
      {
        title: "Taxation",
        summary: "Tax basics, income and corporate tax, GST, customs and excise, and Tax reforms and tax policy.",
        color: "#14B8A6",
        topics: [
          {"title": "Tax basics, income and corporate tax", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/taxation-tax-basics-income-and-corporate-tax/"},
          {"title": "GST, customs and excise", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/taxation-gst-customs-and-excise/"},
          {"title": "Tax reforms and tax policy", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/taxation-tax-reforms-and-tax-policy/"},
        ],
      },
      {
        title: "External Sector",
        summary: "BoP, CAD and exchange rate, Reserves, FDI and institutions, and Chapter test.",
        color: "#EC4899",
        topics: [
          {"title": "BoP, CAD and exchange rate", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/external-sector-bop-cad-and-exchange-rate/"},
          {"title": "Reserves, FDI and institutions", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/external-sector-reserves-fdi-and-institutions/"},
          {"title": "Chapter test", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/external-sector-chapter-test/"},
        ],
      },
      {
        title: "Agriculture",
        summary: "Farm economy, land reforms and revolutions, Irrigation, MSP and marketing, Chapter test, Food processing industry in India, Animal husbandry and dairy in India, Agricultural credit and crop insurance, Cooperatives in India, Farm Subsidies in India, and Digital Agriculture and E-Technology for Farmers.",
        color: "#2563EB",
        topics: [
          {"title": "Farm economy, land reforms and revolutions", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/agriculture-farm-economy-land-reforms-and-revolutions/"},
          {"title": "Irrigation, MSP and marketing", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/agriculture-irrigation-msp-and-marketing/"},
          {"title": "Chapter test", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/agriculture-chapter-test/"},
          {"title": "Food processing industry in India", "no": "9.4", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/food-processing-industry/"},
          {"title": "Animal husbandry and dairy in India", "no": "9.5", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/animal-husbandry-and-dairy/"},
          {"title": "Agricultural credit and crop insurance", "no": "9.6", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/farm-credit-and-crop-insurance/"},
          {"title": "Cooperatives in India", "no": "9.7", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/cooperatives-in-india/"},
          {"title": "Farm Subsidies in India", "no": "9.8", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/farm-subsidies/"},
          {"title": "Digital Agriculture and E-Technology for Farmers", "no": "9.9", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/digital-agriculture/"},
        ],
      },
      {
        title: "Industry",
        summary: "Policy and liberalisation, MSMEs, Make in India and PLI, and Chapter test.",
        color: "#16A34A",
        topics: [
          {"title": "Policy and liberalisation", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/industry-policy-and-liberalisation/"},
          {"title": "MSMEs, Make in India and PLI", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/industry-msmes-make-in-india-and-pli/"},
          {"title": "Chapter test", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/industry-chapter-test/"},
        ],
      },
      {
        title: "Infrastructure",
        summary: "Transport, Aviation, power and telecom, and Chapter test.",
        color: "#F59E0B",
        topics: [
          {"title": "Transport", "no": "11.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/infrastructure-transport/"},
          {"title": "Aviation, power and telecom", "no": "11.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/infrastructure-aviation-power-and-telecom/"},
          {"title": "Chapter test", "no": "11.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/infrastructure-chapter-test/"},
        ],
      },
      {
        title: "Employment",
        summary: "Unemployment and measurement, Labour Codes, gig work and skills, and Chapter test.",
        color: "#8B5CF6",
        topics: [
          {"title": "Unemployment and measurement", "no": "12.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/employment-unemployment-and-measurement/"},
          {"title": "Labour Codes, gig work and skills", "no": "12.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/employment-labour-codes-gig-work-and-skills/"},
          {"title": "Chapter test", "no": "12.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/employment-chapter-test/"},
        ],
      },
      {
        title: "Poverty & Inclusive Growth",
        summary: "Measuring poverty, Inequality, inclusion and SDGs, Chapter test, and Financial inclusion in India: Jan Dhan, UPI and the FI-Index.",
        color: "#0EA5E9",
        topics: [
          {"title": "Measuring poverty", "no": "13.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/measuring-poverty/"},
          {"title": "Inequality, inclusion and SDGs", "no": "13.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/poverty-and-inclusive-growth-inequality-inclusion-and-sdgs/"},
          {"title": "Chapter test", "no": "13.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/poverty-and-inclusive-growth-chapter-test/"},
          {"title": "Financial inclusion in India: Jan Dhan, UPI and the FI-Index", "no": "13.4", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/financial-inclusion/"},
        ],
      },
      {
        title: "Economic Planning",
        summary: "Planning Commission, plans and NDC, NITI Aayog and aspirational districts, and Mobilising resources for development.",
        color: "#EF4444",
        topics: [
          {"title": "Planning Commission, plans and NDC", "no": "14.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/planning-commission-plans-and-ndc/"},
          {"title": "NITI Aayog and aspirational districts", "no": "14.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/economic-planning-niti-aayog-and-aspirational-districts/"},
          {"title": "Mobilising resources for development", "no": "14.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/economic-planning-mobilising-resources-for-development/"},
        ],
      },
      {
        title: "Government Schemes",
        summary: "GatiShakti, MUDRA, Stand-Up, Vishwakarma, PMEGP, Atmanirbhar, Digital India, Startup India, and Skill India Programme.",
        color: "#14B8A6",
        topics: [
          {"title": "GatiShakti, MUDRA, Stand-Up, Vishwakarma, PMEGP", "no": "15.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/government-schemes-gatishakti-mudra-stand-up-vishwakarma-pmegp/"},
          {"title": "Atmanirbhar, Digital India, Startup India", "no": "15.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/government-schemes-atmanirbhar-digital-india-startup-india/"},
          {"title": "Skill India Programme", "no": "15.3", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/government-schemes-skill-india-programme/"},
        ],
      },
      {
        title: "Current Economic Affairs",
        summary: "Survey, Budget, RBI, SEBI, and IMF, World Bank, WTO and indices.",
        color: "#EC4899",
        topics: [
          {"title": "Survey, Budget, RBI, SEBI", "no": "16.1", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/current-economic-affairs-survey-budget-rbi-sebi/"},
          {"title": "IMF, World Bank, WTO and indices", "no": "16.2", "stage": "both", "url": "https://battleias.com/notes/upsc/economy/current-economic-affairs-imf-world-bank-wto-and-indices/"},
        ],
      },
    ]),
  },
  {
    id: "environment-ecology",
    paperId: "gs3",
    paperLabel: "GS Paper III",
    title: "Environment and Ecology",
    description: "Ecology, biodiversity, climate change and green laws.",
    chapterCount: 15,
    topicCount: 49,
    theme: {
      bgFrom: "#1E4631",
      bgVia: "#316E4C",
      bgTo: "#5DA379",
      accent: "#9FE0B7",
      motifColor: "#DCF5E6",
    },
    chapters: buildChapters("environment-ecology", [
      {
        title: "Ecology",
        summary: "Levels of organisation and species types, Populations, interactions, niche and ecotone, and Ecosystem, biome and biosphere.",
        color: "#2563EB",
        topics: [
          {"title": "Levels of organisation and species types", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/ecology-levels-of-organisation-and-species-types/"},
          {"title": "Populations, interactions, niche and ecotone", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/ecology-populations-interactions-niche-and-ecotone/"},
          {"title": "Ecosystem, biome and biosphere", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/ecology-ecosystem-biome-and-biosphere/"},
        ],
      },
      {
        title: "Ecosystem",
        summary: "Components, food chains and pyramids, Productivity, services and succession, and Chapter test.",
        color: "#16A34A",
        topics: [
          {"title": "Components, food chains and pyramids", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/ecosystem-components-food-chains-and-pyramids/"},
          {"title": "Productivity, services and succession", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/ecosystem-productivity-services-and-succession/"},
          {"title": "Chapter test", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/ecosystem-chapter-test/"},
        ],
      },
      {
        title: "Biodiversity",
        summary: "Levels, hotspots and threats, Value and in-situ conservation, and Ex-situ conservation: zoos, seed and gene banks.",
        color: "#F59E0B",
        topics: [
          {"title": "Levels, hotspots and threats", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/biodiversity-levels-hotspots-and-threats/"},
          {"title": "Value and in-situ conservation", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/biodiversity-value-and-in-situ-conservation/"},
          {"title": "Ex-situ conservation: zoos, seed and gene banks", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/biodiversity-ex-situ-conservation-zoos-seed-and-gene-banks/"},
        ],
      },
      {
        title: "Forests",
        summary: "Forest cover and forest types, Mangroves, social forestry, JFM and FRA, and Forest programmes and REDD+.",
        color: "#8B5CF6",
        topics: [
          {"title": "Forest cover and forest types", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/forests-forest-cover-and-forest-types/"},
          {"title": "Mangroves, social forestry, JFM and FRA", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/forests-mangroves-social-forestry-jfm-and-fra/"},
          {"title": "Forest programmes and REDD+", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/forests-forest-programmes-and-redd/"},
        ],
      },
      {
        title: "Protected Areas",
        summary: "Parks, sanctuaries and reserves, Tiger, elephant and biosphere reserves, and Chapter test.",
        color: "#0EA5E9",
        topics: [
          {"title": "Parks, sanctuaries and reserves", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/protected-areas-parks-sanctuaries-and-reserves/"},
          {"title": "Tiger, elephant and biosphere reserves", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/protected-areas-tiger-elephant-and-biosphere-reserves/"},
          {"title": "Chapter test", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/protected-areas-chapter-test/"},
        ],
      },
      {
        title: "Wildlife Conservation",
        summary: "The Act, tigers and elephants, Crocodiles, snow leopard and lion, and Chapter test.",
        color: "#EF4444",
        topics: [
          {"title": "The Act, tigers and elephants", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/wildlife-conservation-the-act-tigers-and-elephants/"},
          {"title": "Crocodiles, snow leopard and lion", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/wildlife-conservation-crocodiles-snow-leopard-and-lion/"},
          {"title": "Chapter test", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/wildlife-conservation-chapter-test/"},
        ],
      },
      {
        title: "Pollution",
        summary: "Air pollution, Water, soil and other pollution, Chapter test, and Solid Waste Management in India.",
        color: "#14B8A6",
        topics: [
          {"title": "Air pollution", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/air-pollution/"},
          {"title": "Water, soil and other pollution", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/water-soil-and-other-pollution/"},
          {"title": "Chapter test", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/pollution-chapter-test/"},
          {"title": "Solid Waste Management in India", "no": "7.4", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/solid-waste-management/"},
        ],
      },
      {
        title: "Climate Change",
        summary: "Greenhouse effect and warming, Sinks, capture and carbon markets, Chapter test, and National Action Plan on Climate Change (NAPCC).",
        color: "#EC4899",
        topics: [
          {"title": "Greenhouse effect and warming", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/climate-change-greenhouse-effect-and-warming/"},
          {"title": "Sinks, capture and carbon markets", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/climate-change-sinks-capture-and-carbon-markets/"},
          {"title": "Chapter test", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/climate-change-chapter-test/"},
          {"title": "National Action Plan on Climate Change (NAPCC)", "no": "8.4", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/napcc/"},
        ],
      },
      {
        title: "Environmental Conventions",
        summary: "Stockholm to Paris, Ozone, chemicals and biodiversity, Chapter test, and Wetlands and Ramsar sites in India.",
        color: "#2563EB",
        topics: [
          {"title": "Stockholm to Paris", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/environmental-conventions-stockholm-to-paris/"},
          {"title": "Ozone, chemicals and biodiversity", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/environmental-conventions-ozone-chemicals-and-biodiversity/"},
          {"title": "Chapter test", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/environmental-conventions-chapter-test/"},
          {"title": "Wetlands and Ramsar sites in India", "no": "9.4", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/ramsar-sites-in-india/"},
        ],
      },
      {
        title: "Environmental Organisations",
        summary: "UNEP, IPCC, IUCN and NGOs, FAO and the funds, and Chapter test.",
        color: "#16A34A",
        topics: [
          {"title": "UNEP, IPCC, IUCN and NGOs", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/environmental-organisations-unep-ipcc-iucn-and-ngos/"},
          {"title": "FAO and the funds", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/environmental-organisations-fao-and-the-funds/"},
          {"title": "Chapter test", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/environmental-organisations-chapter-test/"},
        ],
      },
      {
        title: "Environmental Acts",
        summary: "Pollution, wildlife and forest laws, CAMPA, biodiversity law and policy, Chapter test, and National Green Tribunal and the Environment Protection Act 1986.",
        color: "#F59E0B",
        topics: [
          {"title": "Pollution, wildlife and forest laws", "no": "11.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/environmental-acts-pollution-wildlife-and-forest-laws/"},
          {"title": "CAMPA, biodiversity law and policy", "no": "11.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/environmental-acts-campa-biodiversity-law-and-policy/"},
          {"title": "Chapter test", "no": "11.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/environmental-acts-chapter-test/"},
          {"title": "National Green Tribunal and the Environment Protection Act 1986", "no": "11.4", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/national-green-tribunal/"},
        ],
      },
      {
        title: "Disaster and Environment",
        summary: "Floods, GLOFs, drought and desertification, Cyclones, coasts, heat and fire, and Chapter test.",
        color: "#8B5CF6",
        topics: [
          {"title": "Floods, GLOFs, drought and desertification", "no": "12.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/disaster-and-environment-floods-glofs-drought-and-desertification/"},
          {"title": "Cyclones, coasts, heat and fire", "no": "12.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/disaster-and-environment-cyclones-coasts-heat-and-fire/"},
          {"title": "Chapter test", "no": "12.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/disaster-and-environment-chapter-test/"},
        ],
      },
      {
        title: "Renewable Energy",
        summary: "Capacity, solar and the ISA, Wind, hydro and bioenergy, Chapter test, and Green hydrogen and the National Green Hydrogen Mission.",
        color: "#0EA5E9",
        topics: [
          {"title": "Capacity, solar and the ISA", "no": "13.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/renewable-energy-capacity-solar-and-the-isa/"},
          {"title": "Wind, hydro and bioenergy", "no": "13.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/renewable-energy-wind-hydro-and-bioenergy/"},
          {"title": "Chapter test", "no": "13.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/renewable-energy-chapter-test/"},
          {"title": "Green hydrogen and the National Green Hydrogen Mission", "no": "13.4", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/green-hydrogen/"},
        ],
      },
      {
        title: "Sustainable Development",
        summary: "SDGs, Rio and the circular economy, Green finance, EIA and farming, and Organic farming, cities and the blue.",
        color: "#EF4444",
        topics: [
          {"title": "SDGs, Rio and the circular economy", "no": "14.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/sustainable-development-sdgs-rio-and-the-circular-economy/"},
          {"title": "Green finance, EIA and farming", "no": "14.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/sustainable-development-green-finance-eia-and-farming/"},
          {"title": "Organic farming, cities and the blue", "no": "14.3", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/sustainable-development-organic-farming-cities-and-the-blue/"},
        ],
      },
      {
        title: "Current Environment",
        summary: "COP, Ramsar and parks, and Reports: Living Planet, forests, biodiversity and.",
        color: "#14B8A6",
        topics: [
          {"title": "COP, Ramsar and parks", "no": "15.1", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/current-environment-cop-ramsar-and-parks/"},
          {"title": "Reports: Living Planet, forests, biodiversity and", "no": "15.2", "stage": "both", "url": "https://battleias.com/notes/upsc/environment/current-environment-reports-living-planet-forests-biodiversity/"},
        ],
      },
    ]),
  },
  {
    id: "science-tech",
    paperId: "gs3",
    paperLabel: "GS Paper III",
    title: "Science and Technology",
    description: "Space, defence tech, biotech, IT and science in the news.",
    chapterCount: 15,
    topicCount: 46,
    theme: {
      bgFrom: "#242E54",
      bgVia: "#3C4D87",
      bgTo: "#6F82BA",
      accent: "#B0BEF0",
      motifColor: "#E3E9FA",
    },
    chapters: buildChapters("science-tech", [
      {
        title: "Basics of Science",
        summary: "Method, R&D and SI units, Measurement and instruments, Nobel Prizes and discoveries, and Achievements of Indians in Science and Technology.",
        color: "#2563EB",
        topics: [
          {"title": "Method, R&D and SI units", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/science-method-r-and-d-and-si-units/"},
          {"title": "Measurement and instruments", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/science-measurement-and-instruments/"},
          {"title": "Nobel Prizes and discoveries", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/science-nobel-prizes-and-discoveries/"},
          {"title": "Achievements of Indians in Science and Technology", "no": "1.4", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/achievements-of-indians-in-science/"},
        ],
      },
      {
        title: "Physics",
        summary: "Mechanics, gravitation and heat, Sound, light and lamps, and Waves, lasers and modern physics.",
        color: "#16A34A",
        topics: [
          {"title": "Mechanics, gravitation and heat", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/physics-mechanics-gravitation-and-heat/"},
          {"title": "Sound, light and lamps", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/physics-sound-light-and-lamps/"},
          {"title": "Waves, lasers and modern physics", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/waves-lasers-and-modern-physics/"},
        ],
      },
      {
        title: "Chemistry",
        summary: "Matter, acids and batteries, Rare earths, polymers and nanomaterials, and Fertilizers, pesticides and everyday.",
        color: "#F59E0B",
        topics: [
          {"title": "Matter, acids and batteries", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/chemistry-matter-acids-and-batteries/"},
          {"title": "Rare earths, polymers and nanomaterials", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/chemistry-rare-earths-polymers-and-nanomaterials/"},
          {"title": "Fertilizers, pesticides and everyday", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/chemistry-fertilizers-pesticides-and-everyday/"},
        ],
      },
      {
        title: "Biology",
        summary: "Cells, DNA and the human body, Plants, viruses and microbes, and Immunity, vaccines and nutrition.",
        color: "#8B5CF6",
        topics: [
          {"title": "Cells, DNA and the human body", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/biology-cells-dna-and-the-human-body/"},
          {"title": "Plants, viruses and microbes", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/biology-plants-viruses-and-microbes/"},
          {"title": "Immunity, vaccines and nutrition", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/biology-immunity-vaccines-and-nutrition/"},
        ],
      },
      {
        title: "Biotechnology",
        summary: "Recombinant DNA, CRISPR and genomics, Cloning, tissue culture and GM crops, and Biofertilizers, biofuels and the bioeconomy.",
        color: "#0EA5E9",
        topics: [
          {"title": "Recombinant DNA, CRISPR and genomics", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/biotechnology-recombinant-dna-crispr-and-genomics/"},
          {"title": "Cloning, tissue culture and GM crops", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/biotechnology-cloning-tissue-culture-and-gm-crops/"},
          {"title": "Biofertilizers, biofuels and the bioeconomy", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/biotechnology-biofertilizers-biofuels-and-the-bioeconomy/"},
        ],
      },
      {
        title: "Space Technology",
        summary: "ISRO, orbits, launchers and navigation, Earth observation, Moon, Mars and human spaceflight, and Sun, observatories and the solar system.",
        color: "#EF4444",
        topics: [
          {"title": "ISRO, orbits, launchers and navigation", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/space-technology-isro-orbits-launchers-and-navigation/"},
          {"title": "Earth observation, Moon, Mars and human spaceflight", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/space-technology-earth-observation-moon-mars-and-human-spaceflight/"},
          {"title": "Sun, observatories and the solar system", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/space-technology-sun-observatories-and-the-solar-system/"},
        ],
      },
      {
        title: "Defence Technology",
        summary: "Missiles and missile defence, Aircraft, stealth and drones, and Naval systems and indigenisation.",
        color: "#14B8A6",
        topics: [
          {"title": "Missiles and missile defence", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/missiles-and-missile-defence/"},
          {"title": "Aircraft, stealth and drones", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/defence-technology-aircraft-stealth-and-drones/"},
          {"title": "Naval systems and indigenisation", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/defence-technology-naval-systems-and-indigenisation/"},
        ],
      },
      {
        title: "Nuclear Technology",
        summary: "Nuclear basics and reactors, Three-stage programme and nuclear, and Fusion, radiation and the nuclear order.",
        color: "#EC4899",
        topics: [
          {"title": "Nuclear basics and reactors", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/nuclear-basics-and-reactors/"},
          {"title": "Three-stage programme and nuclear", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/three-stage-programme-and-nuclear/"},
          {"title": "Fusion, radiation and the nuclear order", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/fusion-radiation-and-the-nuclear-order/"},
        ],
      },
      {
        title: "Information Technology",
        summary: "Wireless, internet and cloud, AI, quantum and blockchain, and Digital India and semiconductors.",
        color: "#2563EB",
        topics: [
          {"title": "Wireless, internet and cloud", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/information-technology-wireless-internet-and-cloud/"},
          {"title": "AI, quantum and blockchain", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/information-technology-ai-quantum-and-blockchain/"},
          {"title": "Digital India and semiconductors", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/information-technology-digital-india-and-semiconductors/"},
        ],
      },
      {
        title: "Cyber Security",
        summary: "Threats and institutions, Cryptography and identity, and Data protection: the DPDP Act and the IT Rules.",
        color: "#16A34A",
        topics: [
          {"title": "Threats and institutions", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/cyber-security-threats-and-institutions/"},
          {"title": "Cryptography and identity", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/cyber-security-cryptography-and-identity/"},
          {"title": "Data protection: the DPDP Act and the IT Rules", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/cyber-security-data-protection-the-dpdp-act-and-the-it-rules/"},
        ],
      },
      {
        title: "Health Science",
        summary: "Immunity and communicable disease, AMR, diet and NCDs, and Health system, AYUSH and WHO.",
        color: "#F59E0B",
        topics: [
          {"title": "Immunity and communicable disease", "no": "11.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/health-science-immunity-and-communicable-disease/"},
          {"title": "AMR, diet and NCDs", "no": "11.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/health-science-amr-diet-and-ncds/"},
          {"title": "Health system, AYUSH and WHO", "no": "11.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/health-system-ayush-and-who/"},
        ],
      },
      {
        title: "Nanotechnology",
        summary: "The nanoscale and nanomaterials, Uses in medicine, agriculture and products, and Risks, regulation and India’s Nano Mission.",
        color: "#8B5CF6",
        topics: [
          {"title": "The nanoscale and nanomaterials", "no": "12.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/nanotechnology-the-nanoscale-and-nanomaterials/"},
          {"title": "Uses in medicine, agriculture and products", "no": "12.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/nanotechnology-uses-in-medicine-agriculture-and-products/"},
          {"title": "Risks, regulation and India’s Nano Mission", "no": "12.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/nanotechnology-risks-regulation-and-india-s-nano-mission/"},
        ],
      },
      {
        title: "Intellectual Property Rights",
        summary: "What intellectual property is, Patents, GIs and TK, and TRIPS, WIPO and the National IPR Policy.",
        color: "#0EA5E9",
        topics: [
          {"title": "What intellectual property is", "no": "13.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/what-intellectual-property-is/"},
          {"title": "Patents, GIs and TK", "no": "13.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/intellectual-property-rights-patents-gis-and-tk/"},
          {"title": "TRIPS, WIPO and the National IPR Policy", "no": "13.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/intellectual-property-rights-trips-wipo-and-the-national-ipr-policy/"},
        ],
      },
      {
        title: "Emerging Technologies",
        summary: "Digital devices and chips, Energy and mobility, and Virtual tech and missions.",
        color: "#EF4444",
        topics: [
          {"title": "Digital devices and chips", "no": "14.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/emerging-technologies-digital-devices-and-chips/"},
          {"title": "Energy and mobility", "no": "14.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/emerging-technologies-energy-and-mobility/"},
          {"title": "Virtual tech and missions", "no": "14.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/emerging-technologies-virtual-tech-and-missions/"},
        ],
      },
      {
        title: "Current Science & Technology",
        summary: "Space, defence, Nobels, health, AI, semiconductors and new technologies, and Mission Mausam, ANRF, BioE3 and One Health.",
        color: "#14B8A6",
        topics: [
          {"title": "Space, defence, Nobels, health", "no": "15.1", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/current-science-and-technology-space-defence-nobels-health/"},
          {"title": "AI, semiconductors and new technologies", "no": "15.2", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/current-science-and-technology-ai-semiconductors-and-new-technologies/"},
          {"title": "Mission Mausam, ANRF, BioE3 and One Health", "no": "15.3", "stage": "both", "url": "https://battleias.com/notes/upsc/science-and-technology/mission-mausam-anrf-bioe3/"},
        ],
      },
    ]),
  },
  {
    id: "internal-security",
    paperId: "gs3",
    paperLabel: "GS Paper III",
    title: "Internal Security",
    description: "Terror, extremism, borders, cyber threats and forces.",
    chapterCount: 6,
    topicCount: 16,
    theme: {
      bgFrom: "#45282A",
      bgVia: "#6E4143",
      bgTo: "#A66F6E",
      accent: "#DFB1AF",
      motifColor: "#F5DFDD",
    },
    chapters: buildChapters("internal-security", [
      {
        title: "Development & Spread of Extremism",
        summary: "Left-Wing Extremism (LWE), SAMADHAN doctrine, northeast insurgency.",
        color: "#2563EB",
        topics: [
          {"title": "Roots of LWE", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/development-and-spread-of-extremism-roots-of-lwe/"},
          {"title": "North-East", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/development-and-spread-of-extremism-north-east/"},
          {"title": "Jammu & Kashmir: militancy and mainstreaming", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/development-and-spread-of-extremism-jammu-and-kashmir-militancy/"},
        ],
      },
      {
        title: "Role of External State & Non-State Actors",
        summary: "Terrorism, Laws and CPEC, and Radicalisation and De-radicalisation.",
        color: "#16A34A",
        topics: [
          {"title": "Terrorism", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/role-of-external-state-and-non-state-actors-terrorism/"},
          {"title": "Laws and CPEC", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/role-of-external-state-and-non-state-actors-laws-and-cpec/"},
          {"title": "Radicalisation and De-radicalisation", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/radicalisation/"},
        ],
      },
      {
        title: "Communication Networks, Media & Social Networking",
        summary: "Cyber security, Social media, and Fake news and the IT Rules.",
        color: "#F59E0B",
        topics: [
          {"title": "Cyber security", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/communication-networks-media-and-social-networking-cyber-security/"},
          {"title": "Social media", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/social-media/"},
          {"title": "Fake news and the IT Rules", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/communication-networks-media-and-social-networking-fake-news/"},
        ],
      },
      {
        title: "Money Laundering & Organised Crime",
        summary: "Terror funding, and Narco-terror.",
        color: "#8B5CF6",
        topics: [
          {"title": "Terror funding", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/money-laundering-and-organised-crime-terror-funding/"},
          {"title": "Narco-terror", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/money-laundering-and-organised-crime-narco-terror/"},
        ],
      },
      {
        title: "Border Management",
        summary: "Land borders, and Maritime security.",
        color: "#0EA5E9",
        topics: [
          {"title": "Land borders", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/border-management-land-borders/"},
          {"title": "Maritime security", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/border-management-maritime-security/"},
        ],
      },
      {
        title: "Security Forces & Agencies",
        summary: "Forces and agencies, AFSPA and UAPA debates, and Defence reforms in India: CDS and theatre commands.",
        color: "#EF4444",
        topics: [
          {"title": "Forces and agencies", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/forces-and-agencies/"},
          {"title": "AFSPA and UAPA debates", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/security-forces-and-agencies-afspa-and-uapa-debates/"},
          {"title": "Defence reforms in India: CDS and theatre commands", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/internal-security/defence-reforms/"},
        ],
      },
    ]),
  },
  {
    id: "disaster-management",
    paperId: "gs3",
    paperLabel: "GS Paper III",
    title: "Disaster Management",
    description: "Floods, quakes, cyclones and how India prepares and responds.",
    chapterCount: 3,
    topicCount: 10,
    theme: {
      bgFrom: "#4F3521",
      bgVia: "#825736",
      bgTo: "#BA8B60",
      accent: "#E6BE94",
      motifColor: "#F8E3CC",
    },
    chapters: buildChapters("disaster-management", [
      {
        title: "Disaster Management Framework",
        summary: "Hazard, vulnerability, risk and resilience, The Disaster Management Act, 2005 and its, and Sendai Framework, Hyogo and CDRI.",
        color: "#2563EB",
        topics: [
          {"title": "Hazard, vulnerability, risk and resilience", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/disaster-management/disaster-management-framework-hazard-vulnerability-risk-and-resilience/"},
          {"title": "The Disaster Management Act, 2005 and its", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/disaster-management/the-disaster-management-act-2005-and-its/"},
          {"title": "Sendai Framework, Hyogo and CDRI", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/disaster-management/sendai-framework-hyogo-and-cdri/"},
        ],
      },
      {
        title: "Specific Disasters & Mitigation",
        summary: "Floods and cyclones, Earthquakes and Himalayan hazards, Chapter review, Industrial, Chemical and Nuclear Disasters, and Biological Disasters and Pandemics.",
        color: "#16A34A",
        topics: [
          {"title": "Floods and cyclones", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/disaster-management/specific-disasters-and-mitigation-floods-and-cyclones/"},
          {"title": "Earthquakes and Himalayan hazards", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/disaster-management/specific-disasters-and-mitigation-earthquakes-and-himalayan-hazards/"},
          {"title": "Chapter review", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/disaster-management/specific-disasters-and-mitigation-chapter-review/"},
          {"title": "Industrial, Chemical and Nuclear Disasters", "no": "2.4", "stage": "both", "url": "https://battleias.com/notes/upsc/disaster-management/industrial-chemical-disasters/"},
          {"title": "Biological Disasters and Pandemics", "no": "2.5", "stage": "both", "url": "https://battleias.com/notes/upsc/disaster-management/biological-disasters/"},
        ],
      },
      {
        title: "Community & Technology in DM",
        summary: "Community-based disaster management, and Early warning and mapping.",
        color: "#F59E0B",
        topics: [
          {"title": "Community-based disaster management", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/disaster-management/community-based-disaster-management/"},
          {"title": "Early warning and mapping", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/disaster-management/community-and-technology-in-dm-early-warning-and-mapping/"},
        ],
      },
    ]),
  },

  // ================= GS PAPER IV (1) =================
  {
    id: "ethics",
    paperId: "gs4",
    paperLabel: "GS Paper IV",
    title: "Ethics, Integrity and Aptitude",
    description: "Values, integrity, attitude, aptitude and case studies.",
    chapterCount: 13,
    topicCount: 40,
    theme: {
      bgFrom: "#3B2F52",
      bgVia: "#5B497D",
      bgTo: "#8D7BB0",
      accent: "#C9BBE6",
      motifColor: "#ECE5F9",
    },
    chapters: buildChapters("ethics", [
      {
        title: "Ethics & Human Values",
        summary: "Meaning and distinctions, Human values and their sources, Leaders and case studies, and Ethics in Private and Public Relationships.",
        color: "#2563EB",
        topics: [
          {"title": "Meaning and distinctions", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/ethics-and-human-values-meaning-and-distinctions/"},
          {"title": "Human values and their sources", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/human-values-and-their-sources/"},
          {"title": "Leaders and case studies", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/ethics-and-human-values-leaders-and-case-studies/"},
          {"title": "Ethics in Private and Public Relationships", "no": "1.4", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/ethics-in-private-and-public-relationships/"},
        ],
      },
      {
        title: "Attitude",
        summary: "Meaning and formation of attitudes, Persuasion and the public servant, and Worked case: changing patriarchal attitudes.",
        color: "#16A34A",
        topics: [
          {"title": "Meaning and formation of attitudes", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/attitude-meaning-and-formation-of-attitudes/"},
          {"title": "Persuasion and the public servant", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/attitude-persuasion-and-the-public-servant/"},
          {"title": "Worked case: changing patriarchal attitudes", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/attitude-worked-case-changing-patriarchal-attitudes/"},
        ],
      },
      {
        title: "Aptitude",
        summary: "Aptitude and integrity, Neutrality and dedication, and Empathy, compassion, cases.",
        color: "#F59E0B",
        topics: [
          {"title": "Aptitude and integrity", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/aptitude-and-integrity/"},
          {"title": "Neutrality and dedication", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/aptitude-neutrality-and-dedication/"},
          {"title": "Empathy, compassion, cases", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/aptitude-empathy-compassion-cases/"},
        ],
      },
      {
        title: "Emotional Intelligence",
        summary: "Goleman’s five pillars and governance applications.",
        color: "#8B5CF6",
        topics: [
          {"title": "Meaning, components, EQ vs IQ", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/emotional-intelligence-meaning-components-eq-vs-iq/"},
          {"title": "Regulating emotions and EI at work", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/emotional-intelligence-regulating-emotions-and-ei-at-work/"},
          {"title": "Worked case: a toxic boss", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/emotional-intelligence-worked-case-a-toxic-boss/"},
        ],
      },
      {
        title: "Contributions of Thinkers",
        summary: "Gandhi and Indian thinkers, Buddha, Mahavira and Western thinkers, Modern thinkers and quotations, and Western thinkers and the Nolan principles.",
        color: "#0EA5E9",
        topics: [
          {"title": "Gandhi and Indian thinkers", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/gandhi-and-indian-thinkers/"},
          {"title": "Buddha, Mahavira and Western thinkers", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/buddha-mahavira-and-western-thinkers/"},
          {"title": "Modern thinkers and quotations", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/modern-thinkers-and-quotations/"},
          {"title": "Western thinkers and the Nolan principles", "no": "5.4", "stage": "mains", "url": "https://battleias.com/notes/upsc/ethics/western-thinkers-and-nolan-principles/"},
        ],
      },
      {
        title: "Civil Service Values",
        summary: "Values, accountability and sources of guidance, Spirit of rules and dilemmas, and Ethics in international relations and funding.",
        color: "#EF4444",
        topics: [
          {"title": "Values, accountability and sources of guidance", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/values-accountability-and-sources-of-guidance/"},
          {"title": "Spirit of rules and dilemmas", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/civil-service-values-spirit-of-rules-and-dilemmas/"},
          {"title": "Ethics in international relations and funding", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/civil-service-values-ethics-in-international-relations-and-funding/"},
        ],
      },
      {
        title: "Public Service",
        summary: "Values and codes, Charter, Sevottam and work culture, and Utilisation of public funds.",
        color: "#14B8A6",
        topics: [
          {"title": "Values and codes", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/public-service-values-and-codes/"},
          {"title": "Charter, Sevottam and work culture", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/public-service-charter-sevottam-and-work-culture/"},
          {"title": "Utilisation of public funds", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/utilisation-of-public-funds/"},
        ],
      },
      {
        title: "Probity in Governance",
        summary: "Concept of public service, philosophical basis, transparency.",
        color: "#EC4899",
        topics: [
          {"title": "Probity and conflict of interest", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/probity-and-conflict-of-interest/"},
          {"title": "RTI, whistle-blowers and Lokpal", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/probity-in-governance-rti-whistle-blowers-and-lokpal/"},
          {"title": "Corruption: causes, Kautilya and cures", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/probity-in-governance-corruption-causes-kautilya-and-cures/"},
        ],
      },
      {
        title: "Case Studies",
        summary: "Method, conflict of interest and corruption, Admin dilemmas, welfare and disasters, and Police, healthcare and safety cases.",
        color: "#2563EB",
        topics: [
          {"title": "Method, conflict of interest and corruption", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/case-studies-method-conflict-of-interest-and-corruption/"},
          {"title": "Admin dilemmas, welfare and disasters", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/case-studies-admin-dilemmas-welfare-and-disasters/"},
          {"title": "Police, healthcare and safety cases", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/case-studies-police-healthcare-and-safety-cases/"},
        ],
      },
      {
        title: "Corporate Ethics",
        summary: "Governance and CSR, Stakeholders, ESG and the workplace, and Research ethics and ethical leadership.",
        color: "#16A34A",
        topics: [
          {"title": "Governance and CSR", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/corporate-ethics-governance-and-csr/"},
          {"title": "Stakeholders, ESG and the workplace", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/corporate-ethics-stakeholders-esg-and-the-workplace/"},
          {"title": "Research ethics and ethical leadership", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/research-ethics-and-ethical-leadership/"},
        ],
      },
      {
        title: "Environmental Ethics",
        summary: "Meaning and sustainability, Climate justice, and Displacement and enforcement.",
        color: "#F59E0B",
        topics: [
          {"title": "Meaning and sustainability", "no": "11.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/environmental-ethics-meaning-and-sustainability/"},
          {"title": "Climate justice", "no": "11.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/environmental-ethics-climate-justice/"},
          {"title": "Displacement and enforcement", "no": "11.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/environmental-ethics-displacement-and-enforcement/"},
        ],
      },
      {
        title: "International Ethics",
        summary: "Power, morality and rights, Refugees and war, and Arms trade and global justice.",
        color: "#8B5CF6",
        topics: [
          {"title": "Power, morality and rights", "no": "12.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/international-ethics-power-morality-and-rights/"},
          {"title": "Refugees and war", "no": "12.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/international-ethics-refugees-and-war/"},
          {"title": "Arms trade and global justice", "no": "12.3", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/international-ethics-arms-trade-and-global-justice/"},
        ],
      },
      {
        title: "Ethics: Previous Year Themes",
        summary: "Previous Year Themes: Integrity, compassion and EI, and Previous Year Themes: Governance, thinkers and cases.",
        color: "#0EA5E9",
        topics: [
          {"title": "Previous Year Themes: Integrity, compassion and EI", "no": "13.1", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/ethics-previous-year-themes-integrity-compassion-and-ei/"},
          {"title": "Previous Year Themes: Governance, thinkers and cases", "no": "13.2", "stage": "both", "url": "https://battleias.com/notes/upsc/ethics/ethics-previous-year-themes-governance-thinkers-and-cases/"},
        ],
      },
    ]),
  },

  // ================= ESSAY (1) =================
  {
    id: "essay",
    paperId: "essay",
    paperLabel: "Essay Paper",
    title: "Essay",
    description: "Themes, structure and how to write a winning essay.",
    chapterCount: 10,
    topicCount: 38,
    theme: {
      bgFrom: "#45303C",
      bgVia: "#704C61",
      bgTo: "#A57E93",
      accent: "#E0BACF",
      motifColor: "#F6E2EE",
    },
    chapters: buildChapters("essay", [
      {
        title: "Essay Technique",
        summary: "Decoding and structure, Dimensions and evidence, Time management and practice, UPSC essay PYQ bank by theme (2013–2026), Openings and endings that work, Three model essays, explained, Quotes bank with checked sources, Examples bank by theme, Common mistakes and how marks are given, 12-week essay practice plan, and Essay themes index.",
        color: "#2563EB",
        topics: [
          {"title": "Decoding and structure", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/essay-technique-decoding-and-structure/"},
          {"title": "Dimensions and evidence", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/essay-technique-dimensions-and-evidence/"},
          {"title": "Time management and practice", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/essay-technique-time-management-and-practice/"},
          {"title": "UPSC essay PYQ bank by theme (2013–2026)", "no": "1.4", "stage": "mains", "url": "https://battleias.com/notes/upsc/essay/essay-pyq-bank-by-theme/"},
          {"title": "Openings and endings that work", "no": "1.5", "stage": "mains", "url": "https://battleias.com/notes/upsc/essay/essay-openings-and-endings/"},
          {"title": "Three model essays, explained", "no": "1.6", "stage": "mains", "url": "https://battleias.com/notes/upsc/essay/essay-model-essays/"},
          {"title": "Quotes bank with checked sources", "no": "1.7", "stage": "mains", "url": "https://battleias.com/notes/upsc/essay/essay-quotes-bank/"},
          {"title": "Examples bank by theme", "no": "1.8", "stage": "mains", "url": "https://battleias.com/notes/upsc/essay/essay-examples-bank/"},
          {"title": "Common mistakes and how marks are given", "no": "1.9", "stage": "mains", "url": "https://battleias.com/notes/upsc/essay/essay-mistakes-and-marking/"},
          {"title": "12-week essay practice plan", "no": "1.10", "stage": "mains", "url": "https://battleias.com/notes/upsc/essay/essay-12-week-plan/"},
          {"title": "Essay themes index", "no": "1.11", "stage": "mains", "url": "https://battleias.com/notes/upsc/essay/essay-themes-index/"},
        ],
      },
      {
        title: "Philosophical & Abstract Themes",
        summary: "Method and truth, Human nature, happiness and values, and Change, time and progress.",
        color: "#16A34A",
        topics: [
          {"title": "Method and truth", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/philosophical-and-abstract-themes-method-and-truth/"},
          {"title": "Human nature, happiness and values", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/philosophical-and-abstract-themes-human-nature-happiness-and-values/"},
          {"title": "Change, time and progress", "no": "2.3", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/philosophical-and-abstract-themes-change-time-and-progress/"},
        ],
      },
      {
        title: "Society, Gender & Culture",
        summary: "Gender, family and youth, Culture, tradition and modernity, and Writing a strong social essay.",
        color: "#F59E0B",
        topics: [
          {"title": "Gender, family and youth", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/gender-family-and-youth/"},
          {"title": "Culture, tradition and modernity", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/culture-tradition-and-modernity/"},
          {"title": "Writing a strong social essay", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/society-gender-and-culture-writing-a-strong-social-essay/"},
        ],
      },
      {
        title: "Polity, Governance & Democracy",
        summary: "Democracy and rights, Ethics in public life, and Writing a strong governance essay.",
        color: "#8B5CF6",
        topics: [
          {"title": "Democracy and rights", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/democracy-and-rights/"},
          {"title": "Ethics in public life", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/polity-governance-and-democracy-ethics-in-public-life/"},
          {"title": "Writing a strong governance essay", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/writing-a-strong-governance-essay/"},
        ],
      },
      {
        title: "Economy & Development",
        summary: "Growth and rural India, Inequality and inclusion, and Writing a strong economic essay.",
        color: "#0EA5E9",
        topics: [
          {"title": "Growth and rural India", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/economy-and-development-growth-and-rural-india/"},
          {"title": "Inequality and inclusion", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/economy-and-development-inequality-and-inclusion/"},
          {"title": "Writing a strong economic essay", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/economy-and-development-writing-a-strong-economic-essay/"},
        ],
      },
      {
        title: "Environment & Sustainability",
        summary: "Forests and climate, Development vs environment, and Writing a strong environment essay.",
        color: "#EF4444",
        topics: [
          {"title": "Forests and climate", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/environment-and-sustainability-forests-and-climate/"},
          {"title": "Development vs environment", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/development-vs-environment/"},
          {"title": "Writing a strong environment essay", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/writing-a-strong-environment-essay/"},
        ],
      },
      {
        title: "Science, Technology & Society",
        summary: "AI and science, Innovation, R&D and ethics, and Writing a strong technology essay.",
        color: "#14B8A6",
        topics: [
          {"title": "AI and science", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/ai-and-science/"},
          {"title": "Innovation, R&D and ethics", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/science-technology-and-society-innovation-r-and-d-and-ethics/"},
          {"title": "Writing a strong technology essay", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/writing-a-strong-technology-essay/"},
        ],
      },
      {
        title: "Education & Human Capital",
        summary: "Education, Health and human development, and Writing a strong education or health essay.",
        color: "#EC4899",
        topics: [
          {"title": "Education", "no": "8.1", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/education/"},
          {"title": "Health and human development", "no": "8.2", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/health-and-human-development/"},
          {"title": "Writing a strong education or health essay", "no": "8.3", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/writing-a-strong-education-or-health-essay/"},
        ],
      },
      {
        title: "India & the World",
        summary: "India’s global role, Globalisation and its discontents, and Writing a strong international essay.",
        color: "#2563EB",
        topics: [
          {"title": "India’s global role", "no": "9.1", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/india-s-global-role/"},
          {"title": "Globalisation and its discontents", "no": "9.2", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/india-and-the-world-globalisation-and-its-discontents/"},
          {"title": "Writing a strong international essay", "no": "9.3", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/india-and-the-world-writing-a-strong-international-essay/"},
        ],
      },
      {
        title: "History, Heritage & Nationhood",
        summary: "History and heritage, Unity, diversity and nationhood, and Writing a strong history essay.",
        color: "#16A34A",
        topics: [
          {"title": "History and heritage", "no": "10.1", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/history-and-heritage/"},
          {"title": "Unity, diversity and nationhood", "no": "10.2", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/unity-diversity-and-nationhood/"},
          {"title": "Writing a strong history essay", "no": "10.3", "stage": "both", "url": "https://battleias.com/notes/upsc/essay/writing-a-strong-history-essay/"},
        ],
      },
    ]),
  },
  // ================= CSAT (1) =================
  {
    id: "csat",
    paperId: "csat",
    paperLabel: "CSAT (Paper II)",
    title: "CSAT",
    description: "Comprehension, reasoning, maths and data in Paper II.",
    chapterCount: 7,
    topicCount: 26,
    theme: {
      bgFrom: "#2B3B45",
      bgVia: "#435C6B",
      bgTo: "#7492A3",
      accent: "#B3D1E0",
      motifColor: "#E1EEF5",
    },
    chapters: buildChapters("csat", [
      {
        title: "Comprehension",
        summary: "Main idea and inference, Assumptions and English, and Common traps and time plan.",
        color: "#2563EB",
        topics: [
          {"title": "Main idea and inference", "no": "1.1", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/comprehension-main-idea-and-inference/"},
          {"title": "Assumptions and English", "no": "1.2", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/comprehension-assumptions-and-english/"},
          {"title": "Common traps and time plan", "no": "1.3", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/comprehension-common-traps-and-time-plan/"},
        ],
      },
      {
        title: "Interpersonal Skills incl. Communication Skills",
        summary: "Workplace situations, and Public and fairness situations.",
        color: "#16A34A",
        topics: [
          {"title": "Workplace situations", "no": "2.1", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/interpersonal-skills-incl-communication-skills-workplace-situations/"},
          {"title": "Public and fairness situations", "no": "2.2", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/interpersonal-skills-incl-communication-skills-public-and-fairness/"},
        ],
      },
      {
        title: "Logical Reasoning & Analytical Ability",
        summary: "Syllogisms and statements, Coding, relations and directions, Ranking, series and critical reasoning, and Seating arrangement and puzzles.",
        color: "#F59E0B",
        topics: [
          {"title": "Syllogisms and statements", "no": "3.1", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/logical-reasoning-and-analytical-ability-syllogisms-and-statements/"},
          {"title": "Coding, relations and directions", "no": "3.2", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/logical-reasoning-and-analytical-ability-coding-relations/"},
          {"title": "Ranking, series and critical reasoning", "no": "3.3", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/ranking-series-and-critical-reasoning/"},
          {"title": "Seating arrangement and puzzles", "no": "3.4", "stage": "prelims", "url": "https://battleias.com/notes/upsc/csat/seating-arrangement-and-puzzles/"},
        ],
      },
      {
        title: "Decision Making & Problem Solving",
        summary: "Emergency decisions, Law, integrity and pressure, and Problem-solving approach: rules, cases and what is.",
        color: "#8B5CF6",
        topics: [
          {"title": "Emergency decisions", "no": "4.1", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/decision-making-and-problem-solving-emergency-decisions/"},
          {"title": "Law, integrity and pressure", "no": "4.2", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/decision-making-and-problem-solving-law-integrity-and-pressure/"},
          {"title": "Problem-solving approach: rules, cases and what is", "no": "4.3", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/problem-solving-approach-rules-cases-and-what-is/"},
        ],
      },
      {
        title: "General Mental Ability",
        summary: "Clocks and calendars, Cubes: cuts, painted faces and weighing, Venn diagrams: both, neither and exactly one, and Mathematical Operations for CSAT.",
        color: "#0EA5E9",
        topics: [
          {"title": "Clocks and calendars", "no": "5.1", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/general-mental-ability-clocks-and-calendars/"},
          {"title": "Cubes: cuts, painted faces and weighing", "no": "5.2", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/general-mental-ability-cubes-cuts-painted-faces-and-weighing/"},
          {"title": "Venn diagrams: both, neither and exactly one", "no": "5.3", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/general-mental-ability-venn-diagrams-both-neither-and-exactly-one/"},
          {"title": "Mathematical Operations for CSAT", "no": "5.4", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/mathematical-operations/"},
        ],
      },
      {
        title: "Basic Numeracy (Class X level)",
        summary: "Numbers and percentages, Averages, speed and work, Review, Interest, profit and loss, and mixtures, Ratio and proportion for CSAT, Permutation, Combination and Probability, and Mensuration for CSAT: Area, Volume and PYQs.",
        color: "#EF4444",
        topics: [
          {"title": "Numbers and percentages", "no": "6.1", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/basic-numeracy-class-x-level-numbers-and-percentages/"},
          {"title": "Averages, speed and work", "no": "6.2", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/basic-numeracy-class-x-level-averages-speed-and-work/"},
          {"title": "Review", "no": "6.3", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/basic-numeracy-class-x-level-review/"},
          {"title": "Interest, profit and loss, and mixtures", "no": "6.4", "stage": "prelims", "url": "https://battleias.com/notes/upsc/csat/interest-profit-and-loss-and-mixtures/"},
          {"title": "Ratio and proportion for CSAT", "no": "6.5", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/ratio-and-proportion/"},
          {"title": "Permutation, Combination and Probability", "no": "6.6", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/permutation-combination-probability/"},
          {"title": "Mensuration for CSAT: Area, Volume and PYQs", "no": "6.7", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/mensuration/"},
        ],
      },
      {
        title: "Data Interpretation & Data Sufficiency (Class X level)",
        summary: "Tables and graphs, Data sufficiency with numbers, and Data sufficiency in word problems.",
        color: "#14B8A6",
        topics: [
          {"title": "Tables and graphs", "no": "7.1", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/data-interpretation-and-data-sufficiency-class-x-level-tables/"},
          {"title": "Data sufficiency with numbers", "no": "7.2", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/data-sufficiency-with-numbers/"},
          {"title": "Data sufficiency in word problems", "no": "7.3", "stage": "both", "url": "https://battleias.com/notes/upsc/csat/data-sufficiency-in-word-problems/"},
        ],
      },
    ]),
  },
];

export const UPSC_SUBJECTS: UpscSubject[] = RAW_UPSC_SUBJECTS.map((s) => ({
  ...s,
  chapterCount: s.chapters.length,
  topicCount: s.chapters.reduce((sum, ch) => sum + ch.topics.length, 0),
}));

export function getSubjectById(id: string): UpscSubject | undefined {
  return UPSC_SUBJECTS.find((s) => s.id === id);
}

export function getAllTopicIds(subject: UpscSubject): string[] {
  return subject.chapters.flatMap((c) => c.topics.map((t) => t.id));
}
