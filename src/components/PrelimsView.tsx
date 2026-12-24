import React, { useEffect, useMemo, useRef, useState } from "react";
import { useApiConfig } from "../contexts/ApiConfigContext";
import {
  useInView,
  useTranslatedBatch,
  useTranslatedText,
  useTranslation
} from "../contexts/TranslationContext";
import {
  CSAT_DATA,
  CSAT_GROUPS,
  CSAT_QDATA,
  CSAT_SUBJECTS
} from "../data/csatPrelims";
import {
  DATA as GS_DATA,
  GROUPS as GS_GROUPS,
  QDATA as GS_QDATA,
  SUBJECTS as GS_SUBJECTS,
  type PrelimsQuestion
} from "../data/lighthousePrelims";
import {
  buildPrelims,
  hex,
  preloadPrelimsImages,
  savePdf
} from "../utils/lighthousePdf";
import { preloadPdfBranding } from "../utils/pdfBranding";
import { AggregateModal } from "./AggregateModal";
import { ExplanationBlock, type ExplanationImage } from "./ExplanationBlock";
import { ImageLightbox } from "./ImageLightbox";
import { PrelimsSearchPanel } from "./PrelimsSearchPanel";
import { QuestionStem } from "./QuestionStem";

type PrelimsPaperId = "gs" | "csat";
export type OptionLetter = "A" | "B" | "C" | "D";

interface DlStatus {
  key: string;
  vars?: Record<string, string | number>;
}

export interface YearState {
  all: boolean;
  subjects: string[];
  view: "paper" | "subject";
  dlStatus: DlStatus | null;
  downloading: boolean;
  showAllAnswers: boolean;
  selected: Record<number, OptionLetter>;
  openExp: Record<number, boolean>;
}

const DEFAULT_YEAR_STATE: YearState = {
  all: false,
  subjects: [],
  view: "paper",
  dlStatus: null,
  downloading: false,
  showAllAnswers: false,
  selected: {},
  openExp: {}
};

const LETTERS: OptionLetter[] = ["A", "B", "C", "D"];
const GS_SERIES_A_VERIFIED_YEARS = new Set(["2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019"]);

interface PaperConfig {
  id: PrelimsPaperId;
  subjects: Record<string, [string, string]>;
  groups: Array<[string, string[]]>;
  data: Record<string, Partial<Record<string, number>>>;
  qdata: Record<string, PrelimsQuestion[]>;
  name2Key: Record<string, string>;
  maxCell: number;
  marksCorrect: number;
  marksWrong: number;
  pdfPrefix: string;
  pdfPaperLines: [string, string];
}

function buildName2Key(
  subjects: Record<string, [string, string]>
): Record<string, string> {
  const map: Record<string, string> = {};
  Object.keys(subjects).forEach((k) => {
    map[subjects[k][0]] = k;
  });
  return map;
}

const GS_CONFIG: PaperConfig = {
  id: "gs",
  subjects: GS_SUBJECTS,
  groups: GS_GROUPS,
  data: GS_DATA,
  qdata: GS_QDATA,
  name2Key: buildName2Key(GS_SUBJECTS),
  maxCell: 27,
  marksCorrect: 2,
  marksWrong: 2 / 3,
  pdfPrefix: "UPSC-CSE-Prelims",
  pdfPaperLines: ["GENERAL STUDIES", "PAPER 1"]
};

const CSAT_CONFIG: PaperConfig = {
  id: "csat",
  subjects: CSAT_SUBJECTS,
  groups: CSAT_GROUPS,
  data: CSAT_DATA,
  qdata: CSAT_QDATA,
  name2Key: buildName2Key(CSAT_SUBJECTS),
  maxCell: 40,
  marksCorrect: 2.5,
  marksWrong: 2.5 / 3,
  pdfPrefix: "UPSC-CSE-Prelims-CSAT",
  pdfPaperLines: ["GENERAL STUDIES PAPER II", "CSAT (APTITUDE)"]
};

function renderCell(
  val: number | null | undefined,
  colorVar: string,
  max: number,
  extraClass = "",
  clickOptions?: {
    onClick: () => void;
    pressed: boolean;
    label: string;
  }
) {
  if (val == null) {
    return (
      <td className={extraClass || undefined}>
        <span className="cell none">–</span>
      </td>
    );
  }
  const pct = `${Math.min(100, (val / max) * 100)}%`;
  const bar = (
    <div className="cell">
      <div className="track">
        <div
          className="fill"
          style={{ backgroundColor: `var(${colorVar})`, width: pct }}
        />
      </div>
      <span className="num">{val}</span>
    </div>
  );

  if (!clickOptions) {
    return <td className={extraClass || undefined}>{bar}</td>;
  }

  const tdClass = [extraClass, "qcell"].filter(Boolean).join(" ");
  return (
    <td
      className={tdClass}
      onClick={(e) => {
        e.stopPropagation();
        if (e.target === e.currentTarget) {
          clickOptions.onClick();
        }
      }}
    >
      <button
        type="button"
        className="qcell-btn"
        aria-pressed={clickOptions.pressed}
        aria-label={clickOptions.label}
        title={clickOptions.label}
        onClick={(e) => {
          e.stopPropagation();
          clickOptions.onClick();
        }}
      >
        {bar}
      </button>
    </td>
  );
}



interface PrelimsQuestionCardProps {
  year: string;
  q: PrelimsQuestion;
  st: YearState;
  subjects: Record<string, [string, string]>;
  name2Key: Record<string, string>;
  showYearBadge?: boolean;
  paperLabel?: string;
  onSelectOption: (y: string, q: PrelimsQuestion, letter: OptionLetter) => void;
  onToggleExplanation: (y: string, qNum: number) => void;
  onImageClick: (img: ExplanationImage) => void;
}

export const PrelimsQuestionCard: React.FC<PrelimsQuestionCardProps> = ({
  year,
  q: x,
  st,
  subjects,
  name2Key,
  showYearBadge = false,
  paperLabel,
  onSelectOption,
  onToggleExplanation,
  onImageClick
}) => {
  const { t } = useTranslation();
  const { apiBaseUrl } = useApiConfig();
  const [cardRef, inView] = useInView("350px 0px");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [customDoubt, setCustomDoubt] = useState("");
  const [showAiBox, setShowAiBox] = useState(false);

  const key = name2Key[x.s];
  const colorVar = key && subjects[key] ? subjects[key][1] : "--accent";
  const picked = st.selected[x.n];
  const hasKey = Boolean(x.a);
  const isAnswered = Boolean(picked);
  const isCorrect = Boolean(picked && x.a && picked === x.a);
  const isIncorrect = Boolean(picked && x.a && picked !== x.a);
  const showKeyDetails =
    hasKey && (st.openExp[x.n] !== undefined ? st.openExp[x.n] : st.showAllAnswers);

  const batchInputs = useMemo(
    () => [x.tp, x.mt, x.t, ...x.o],
    [x.tp, x.mt, x.t, x.o]
  );
  const translatedBatch = useTranslatedBatch(batchInputs, "question", inView);
  const [tpText, mtText, stemText, ...optTexts] = translatedBatch;

  const expText = useTranslatedText(
    x.e,
    "markdown",
    Boolean(showKeyDetails && x.e)
  );

  const handleAskAi = async (doubtText?: string) => {
    setShowAiBox(true);
    setAiLoading(true);
    try {
      const res = await fetch(`${apiBaseUrl}/api/csat-doubt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: x.t,
          options: x.o,
          correctAnswer: x.a,
          explanation: x.e,
          userDoubt: doubtText || customDoubt || "Explain this question with shortcut methods and step-by-step logic."
        })
      });
      const data = await res.json();
      if (data.error) {
        setAiAnswer(`Error: ${data.error}`);
      } else {
        setAiAnswer(data.answer || "No response received.");
      }
    } catch (err) {
      setAiAnswer(`Network error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <article className="q" ref={cardRef}>
      <div className="q-h">
        <span className="q-n">
          {showYearBadge
            ? `${paperLabel ? `${paperLabel} · ` : ""}${year} · Q${x.n}`
            : `Q${x.n}`}
        </span>
        <span className="q-s">
          <i style={{ backgroundColor: `var(${colorVar})` }} />
          {t(x.s)}
        </span>
        <span className="tag">{t(x.d)}</span>
        <span className="tag">{t(x.f)}</span>
        {isCorrect && <span className="q-badge ok">{t("Correct")}</span>}
        {isIncorrect && (
          <span className="q-badge err">
            {t("Incorrect · Answer {ans}", { ans: x.a || "" })}
          </span>
        )}
        {!hasKey && isAnswered && (
          <span className="q-badge sel">
            {t("Selected {pick}", { pick: picked })}
          </span>
        )}
      </div>
      <div className="q-m">
        {tpText} › <b>{mtText}</b>
      </div>
      <QuestionStem stem={stemText} />
      {x.img && (
        <div className="my-3 flex justify-center">
          <button
            type="button"
            className="group relative cursor-zoom-in overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 shadow-sm transition hover:shadow-md"
            onClick={() => onImageClick({ src: x.img!, alt: `Figure for Question ${x.n}` })}
          >
            <img
              src={x.img}
              alt={`Figure for Question ${x.n}`}
              className="max-h-80 w-auto object-contain transition group-hover:scale-[1.02]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/5 flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 bg-black/75 text-white text-xs px-2 py-1 rounded shadow transition">
                {t("Click to enlarge")}
              </span>
            </div>
          </button>
        </div>
      )}
      <ul className="q-o">
        {optTexts.map((opt, idx) => {
          const letter = LETTERS[idx];
          const isSelected = picked === letter;
          const revealResult = hasKey && (isAnswered || showKeyDetails);
          const isTrueAnswer = revealResult && x.a === letter;
          const isWrongPick = revealResult && isSelected && x.a !== letter;

          let stateClass = "";
          let badgeText = "";
          if (isTrueAnswer) {
            stateClass = "is-correct";
            badgeText = isSelected ? t("Correct") : t("Correct answer");
          } else if (isWrongPick) {
            stateClass = "is-incorrect";
            badgeText = t("Incorrect");
          } else if (isSelected) {
            stateClass = "is-selected";
            badgeText = t("Selected");
          }

          return (
            <li key={letter}>
              <button
                type="button"
                className={`q-opt-btn ${stateClass}`.trim()}
                aria-pressed={isSelected}
                onClick={() => onSelectOption(year, x, letter)}
              >
                <b>{letter}.</b>
                <span className="q-opt-text">{opt}</span>
                {badgeText && <span className="q-opt-flag">{badgeText}</span>}
              </button>
            </li>
          );
        })}
      </ul>

      {hasKey && (
        <div className="q-ans-wrap">
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
            <button
              type="button"
              className={`q-ans-btn${showKeyDetails ? " open" : ""}`}
              style={{ flex: 1 }}
              aria-expanded={showKeyDetails}
              onClick={() => onToggleExplanation(year, x.n)}
            >
              <span>
                {showKeyDetails
                  ? t("Correct Answer: {ans} — Hide explanation", { ans: x.a || "" })
                  : isAnswered
                    ? t("Correct Answer: {ans} — Show explanation", { ans: x.a || "" })
                    : t("Reveal Answer & Explanation")}
              </span>
              <span className="q-ans-chev" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="dl-btn-sec"
              style={{ padding: "8px 12px", fontSize: "12px", whiteSpace: "nowrap" }}
              onClick={() => {
                if (!aiAnswer && !aiLoading) handleAskAi();
                else setShowAiBox(!showAiBox);
              }}
            >
              ✨ {t("Ask AI CSAT Mentor")}
            </button>
          </div>

          {showKeyDetails && x.e && (
            <div className="q-exp">
              <div className="q-exp-head">{t("Explanation")}</div>
              <ExplanationBlock text={expText} onImageClick={onImageClick} />
            </div>
          )}

          {showAiBox && (
            <div style={{ marginTop: "10px", padding: "14px", background: "rgba(59, 130, 246, 0.05)", border: "1px solid rgba(59, 130, 246, 0.2)", borderRadius: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontWeight: 600, fontSize: "13px", color: "var(--accent, #2563eb)" }}>
                  🤖 AI CSAT Mentor &amp; Shortcut Expert
                </span>
                <button
                  type="button"
                  onClick={() => setShowAiBox(false)}
                  style={{ background: "none", border: "none", cursor: "pointer", fontSize: "12px", opacity: 0.7 }}
                >
                  ✕ Close
                </button>
              </div>

              <div style={{ display: "flex", gap: "6px", marginBottom: "8px" }}>
                <input
                  type="text"
                  placeholder="Ask a follow-up doubt or shortcut trick..."
                  value={customDoubt}
                  onChange={(e) => setCustomDoubt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleAskAi(customDoubt);
                  }}
                  style={{ flex: 1, padding: "6px 10px", fontSize: "12px", borderRadius: "6px", border: "1px solid var(--border, #cbd5e1)" }}
                />
                <button
                  type="button"
                  className="dl-btn"
                  style={{ padding: "6px 12px", fontSize: "12px" }}
                  disabled={aiLoading}
                  onClick={() => handleAskAi(customDoubt)}
                >
                  {aiLoading ? "Thinking..." : "Ask AI"}
                </button>
              </div>

              {aiLoading && (
                <p style={{ fontSize: "13px", fontStyle: "italic", opacity: 0.8, padding: "8px 0" }}>
                  Generating step-by-step shortcuts and conceptual breakdown...
                </p>
              )}

              {aiAnswer && !aiLoading && (
                <div style={{ fontSize: "13px", lineHeight: 1.6, whiteSpace: "pre-line", marginTop: "8px", borderTop: "1px dashed rgba(0,0,0,0.1)", paddingTop: "8px" }}>
                  {aiAnswer}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export const PrelimsView: React.FC = () => {
  const { apiBaseUrl } = useApiConfig();
  const { t } = useTranslation();
  const [paper, setPaper] = useState<PrelimsPaperId>("gs");

  const config = paper === "gs" ? GS_CONFIG : CSAT_CONFIG;
  const { subjects: activeSubjects, groups: activeGroups, data: activeData, qdata: activeQData, name2Key, maxCell } = config;

  const years = useMemo(() => Object.keys(activeData), [activeData]);

  const totals = useMemo(() => {
    const tMap: Record<string, number> = {};
    Object.keys(activeSubjects).forEach((k) => {
      tMap[k] = years.reduce((s, y) => s + (activeData[y][k] || 0), 0);
    });
    return tMap;
  }, [activeData, activeSubjects, years]);

  const cols = useMemo(
    () => Object.keys(activeSubjects).sort((a, b) => totals[b] - totals[a]),
    [activeSubjects, totals]
  );

  const TMAX = useMemo(() => Math.max(1, ...Object.values(totals)), [totals]);
  const grand = useMemo(
    () => cols.reduce((s, k) => s + (totals[k] || 0), 0),
    [cols, totals]
  );

  const recentYears = useMemo(
    () =>
      years.filter((y) => {
        const n = Number(y);
        return n >= 2020 && n <= 2026;
      }),
    [years]
  );

  const recentTotals = useMemo(() => {
    const tMap: Record<string, number> = {};
    Object.keys(activeSubjects).forEach((k) => {
      tMap[k] = recentYears.reduce((s, y) => s + (activeData[y][k] || 0), 0);
    });
    return tMap;
  }, [activeData, activeSubjects, recentYears]);

  const RECENT_TMAX = useMemo(
    () => Math.max(1, ...Object.values(recentTotals)),
    [recentTotals]
  );
  const recentGrand = useMemo(
    () => cols.reduce((s, k) => s + (recentTotals[k] || 0), 0),
    [cols, recentTotals]
  );

  const [openYears, setOpenYears] = useState<Record<string, boolean>>({});
  const [yearState, setYearState] = useState<Record<string, YearState>>({});
  const [lightboxImage, setLightboxImage] = useState<ExplanationImage | null>(null);
  const [aggregateModalConfig, setAggregateModalConfig] = useState<{
    mode: "all" | "recent";
    subjectKey: string | null;
  } | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [panelWidth, setPanelWidth] = useState<number | undefined>(undefined);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const update = () => setPanelWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [paper]);

  const scopeKey = (y: string) => `${paper}:${y}`;

  const getSt = (y: string): YearState =>
    yearState[scopeKey(y)] || DEFAULT_YEAR_STATE;

  const updateSt = (
    y: string,
    updater: Partial<YearState> | ((prev: YearState) => YearState)
  ) => {
    const sk = scopeKey(y);
    setYearState((prev) => {
      const cur = prev[sk] || DEFAULT_YEAR_STATE;
      const next =
        typeof updater === "function" ? updater(cur) : { ...cur, ...updater };
      return { ...prev, [sk]: next };
    });
  };

  const toggleYear = (y: string) => {
    const sk = scopeKey(y);
    setOpenYears((prev) => ({ ...prev, [sk]: !prev[sk] }));
  };

  const scrollDetailIntoView = (y: string) => {
    requestAnimationFrame(() => {
      const el = document.getElementById(`prelims-detail-${paper}-${y}`);
      el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  const toggleAll = (y: string) => {
    const st = getSt(y);
    updateSt(y, { all: !st.all, subjects: [] });
  };

  const toggleGroup = (y: string, gKs: string[]) => {
    const st = getSt(y);
    if (st.all) {
      updateSt(y, { all: false, subjects: [...gKs] });
      return;
    }
    const allSelected = gKs.every((k) => st.subjects.includes(k));
    const nextSubjects = allSelected
      ? st.subjects.filter((k) => !gKs.includes(k))
      : Array.from(new Set([...st.subjects, ...gKs]));
    updateSt(y, { all: false, subjects: nextSubjects });
  };

  const toggleSubjectKey = (y: string, k: string) => {
    const st = getSt(y);
    if (st.all) {
      updateSt(y, { all: false, subjects: [k] });
      return;
    }
    const exists = st.subjects.includes(k);
    const nextSubjects = exists
      ? st.subjects.filter((item) => item !== k)
      : [...st.subjects, k];
    updateSt(y, { all: false, subjects: nextSubjects });
  };

  const handleCellClick = (y: string, k: string) => {
    const sk = scopeKey(y);
    const isOpen = !!openYears[sk];
    const st = getSt(y);
    const isSoleActive =
      isOpen && !st.all && st.subjects.length === 1 && st.subjects[0] === k;

    if (isSoleActive) {
      updateSt(y, { all: false, subjects: [] });
      return;
    }

    setOpenYears((prev) => ({ ...prev, [sk]: true }));
    updateSt(y, { all: false, subjects: [k] });
    scrollDetailIntoView(y);
  };

  const handleYearTotalClick = (y: string) => {
    const sk = scopeKey(y);
    const isOpen = !!openYears[sk];
    const st = getSt(y);
    if (isOpen && st.all) {
      setOpenYears((prev) => ({ ...prev, [sk]: false }));
      return;
    }
    setOpenYears((prev) => ({ ...prev, [sk]: true }));
    updateSt(y, { all: true, subjects: [] });
    scrollDetailIntoView(y);
  };

  const handleFooterClick = (mode: "all" | "recent", k: string | null) => {
    setAggregateModalConfig({ mode, subjectKey: k });
  };

  const getStForPaper = (targetPaper: PrelimsPaperId, y: string): YearState =>
    yearState[`${targetPaper}:${y}`] || DEFAULT_YEAR_STATE;

  const updateStForPaper = (
    targetPaper: PrelimsPaperId,
    y: string,
    updater: Partial<YearState> | ((prev: YearState) => YearState)
  ) => {
    const sk = `${targetPaper}:${y}`;
    setYearState((prev) => {
      const cur = prev[sk] || DEFAULT_YEAR_STATE;
      const next =
        typeof updater === "function" ? updater(cur) : { ...cur, ...updater };
      return { ...prev, [sk]: next };
    });
  };

  const selectOptionForPaper = (
    targetPaper: PrelimsPaperId,
    y: string,
    q: PrelimsQuestion,
    letter: OptionLetter
  ) => {
    updateStForPaper(targetPaper, y, (cur) => {
      const prevChoice = cur.selected[q.n];
      const nextSelected = { ...cur.selected };
      const nextOpenExp = { ...cur.openExp };

      if (prevChoice === letter) {
        delete nextSelected[q.n];
        delete nextOpenExp[q.n];
      } else {
        nextSelected[q.n] = letter;
        if (q.a || q.e) {
          nextOpenExp[q.n] = true;
        }
      }

      return { ...cur, selected: nextSelected, openExp: nextOpenExp };
    });
  };

  const toggleExplanationForPaper = (
    targetPaper: PrelimsPaperId,
    y: string,
    qNum: number
  ) => {
    updateStForPaper(targetPaper, y, (cur) => {
      const currentlyVisible =
        cur.openExp[qNum] !== undefined ? cur.openExp[qNum] : cur.showAllAnswers;
      return {
        ...cur,
        openExp: { ...cur.openExp, [qNum]: !currentlyVisible }
      };
    });
  };

  const selectOption = (y: string, q: PrelimsQuestion, letter: OptionLetter) => {
    selectOptionForPaper(paper, y, q, letter);
  };

  const toggleExplanation = (y: string, qNum: number) => {
    toggleExplanationForPaper(paper, y, qNum);
  };

  const toggleShowAllAnswers = (y: string) => {
    updateSt(y, (cur) => ({
      ...cur,
      showAllAnswers: !cur.showAllAnswers,
      openExp: {}
    }));
  };

  const resetAttempts = (y: string) => {
    updateSt(y, (cur) => ({
      ...cur,
      selected: {},
      openExp: {},
      showAllAnswers: false
    }));
  };

  const getSelectedKeys = (y: string): Set<string> => {
    const st = getSt(y);
    const ks = new Set<string>();
    if (st.all) {
      Object.keys(activeSubjects).forEach((k) => ks.add(k));
    } else {
      st.subjects.forEach((k) => ks.add(k));
    }
    return ks;
  };

  const getSelectionLabels = (subjects: string[]): string[] => {
    const labels: string[] = [];
    for (const [groupName, gKs] of activeGroups) {
      if (gKs.every((k) => subjects.includes(k))) {
        labels.push(groupName);
      } else {
        for (const k of gKs) {
          if (subjects.includes(k)) {
            labels.push(activeSubjects[k][0]);
          }
        }
      }
    }
    return labels;
  };

  const handleDownload = async (y: string, includeAnswers: boolean) => {
    const qs = activeQData[y];
    if (!qs) return;
    const st = getSt(y);
    const ks = getSelectedKeys(y);
    const items = qs
      .filter((x) => ks.has(name2Key[x.s]))
      .slice()
      .sort((a, b) => a.n - b.n);
    if (!items.length) return;

    const styleRoot =
      document.querySelector(".lighthouse-embed-root") ||
      document.documentElement;
    const computed = getComputedStyle(styleRoot);

    const getColor = (k: string) => {
      const token = activeSubjects[k]?.[1];
      const val = token ? computed.getPropertyValue(token) : "";
      return hex(val.trim() || "#1c3556");
    };
    const mk = (x: PrelimsQuestion) => ({
      ...x,
      color: getColor(name2Key[x.s])
    });

    const groups =
      st.view === "subject"
        ? activeGroups
            .map(([name, gKs]) => ({
              head: { name, color: getColor(gKs[0]) },
              items: items.filter((x) => gKs.includes(name2Key[x.s])).map(mk)
            }))
            .filter((g) => g.items.length > 0)
        : [{ head: null, items: items.map(mk) }];

    const selectedGroupNames = getSelectionLabels(st.subjects);

    const title = st.all
      ? [`UPSC CSE PRELIMS ${y}`, ...config.pdfPaperLines]
      : ["UPSC CSE PRELIMS", ...config.pdfPaperLines];
    const selection = st.all ? "" : `${y} \u00b7 ${selectedGroupNames.join(", ")}`;
    const suffix = includeAnswers ? "-Answers" : "";
    const fileName = `${config.pdfPrefix}-${y}${
      st.all
        ? "-All"
        : `-${selectedGroupNames.join("-").replace(/[^A-Za-z0-9]+/g, "-")}`
    }${suffix}.pdf`;

    updateSt(y, {
      downloading: true,
      dlStatus: {
        key: includeAnswers
          ? "Preparing PDF & loading diagrams..."
          : "Preparing PDF..."
      }
    });
    try {
      await new Promise((r) => setTimeout(r, 30));
      const [images, branding] = await Promise.all([
        preloadPrelimsImages(groups, apiBaseUrl, includeAnswers),
        preloadPdfBranding(apiBaseUrl)
      ]);
      const doc = buildPrelims({
        title,
        selection,
        count: items.length,
        groups,
        includeAnswers,
        images,
        branding
      });
      await savePdf(fileName, doc);
      updateSt(y, {
        downloading: false,
        dlStatus: { key: "Saved {fileName}", vars: { fileName } }
      });
    } catch (e) {
      const msg = e instanceof Error ? `: ${e.message}` : ".";
      updateSt(y, {
        downloading: false,
        dlStatus: { key: "Could not save the PDF{msg}", vars: { msg } }
      });
    }
  };

  return (
    <div
      className="view"
      id="view-prelims"
      role="tabpanel"
      aria-labelledby="tab-prelims"
    >
      <header className="opt-head">
        <div>
          <h2 className="vh">
            {paper === "gs"
              ? t("UPSC Prelims 2011–2026: GS Paper I")
              : t("UPSC Prelims 2011–2026: CSAT (Paper II)")}
          </h2>
          <p className="lede">
            {paper === "gs"
              ? t(
                  "How many of the 100 GS paper questions came from each subject, year by year."
                )
              : t(
                  "How many of the 80 CSAT (Paper II) questions came from each section, year by year."
                )}
          </p>
        </div>

        <div
          className="opt-paper-seg"
          role="group"
          aria-label={t("Prelims Paper")}
        >
          <button
            type="button"
            className="opt-paper-btn"
            aria-pressed={paper === "gs"}
            onClick={() => setPaper("gs")}
          >
            {t("Paper I · General Studies")}
          </button>
          <button
            type="button"
            className="opt-paper-btn"
            aria-pressed={paper === "csat"}
            onClick={() => setPaper("csat")}
          >
            {t("Paper II · CSAT (Aptitude)")}
          </button>
        </div>
      </header>

      <PrelimsSearchPanel
        activePaper={paper}
        apiBaseUrl={apiBaseUrl}
        getYearState={getStForPaper}
        onSelectOption={selectOptionForPaper}
        onToggleExplanation={toggleExplanationForPaper}
        onImageClick={setLightboxImage}
      />

      <section className="card" aria-labelledby="t">
        <h2 id="t">
          {paper === "gs"
            ? t("Subject-wise MCQ Distribution")
            : t("CSAT Section-wise MCQ Distribution")}
        </h2>
        <div className="scroll" ref={scrollRef}>
          <table className="grid-table">
            <thead>
              <tr>
                <th className="year">{t("Year")}</th>
                {cols.map((k) => (
                  <th key={`${paper}-${k}`}>
                    <div className="sub">
                      <span
                        className="dot"
                        style={{ backgroundColor: `var(${activeSubjects[k][1]})` }}
                      />
                      <span>{t(activeSubjects[k][0])}</span>
                    </div>
                  </th>
                ))}
                <th>{t("Total")}</th>
              </tr>
            </thead>
            <tbody>
              {years.map((y, idx) => {
                const sk = scopeKey(y);
                const isOpen = !!openYears[sk];
                const st = getSt(y);
                const selectedKs = getSelectedKeys(y);
                const yt = cols.reduce((s, k) => s + (activeData[y][k] || 0), 0);
                const qs = activeQData[y];
                const hasAnyAnswers = Boolean(qs && qs.some((q) => Boolean(q.a)));

                const yChips = activeGroups
                  .map(
                    ([name, ks]) =>
                      [
                        name,
                        ks,
                        ks.reduce((s, k) => s + (activeData[y][k] || 0), 0)
                      ] as const
                  )
                  .filter((g) => g[2] > 0);
                const yTotal = yChips.reduce((s, g) => s + g[2], 0);
                const selQs = qs
                  ? qs.filter((x) => selectedKs.has(name2Key[x.s]))
                  : [];
                const selCount = selQs.length;
                const selHasAnswers = selQs.some((x) => Boolean(x.a || x.e));
                const qLabel = selCount
                  ? t("Download Questions Only ({count})", { count: selCount })
                  : t("Download Questions Only");
                const aLabel = selCount
                  ? t("Download Answers & Explanations ({count})", {
                      count: selCount
                    })
                  : t("Download Answers & Explanations");
                const dlStatusText = st.dlStatus
                  ? t(st.dlStatus.key, st.dlStatus.vars)
                  : selCount > 0 && !selHasAnswers
                    ? t("Answers & explanations are not loaded yet for {year}.", {
                        year: y
                      })
                    : "";

                // Compute live attempt stats for this year (when answers are available)
                let attempted = 0;
                let correct = 0;
                let incorrect = 0;
                let netMarks = 0;
                if (qs) {
                  for (const q of qs) {
                    const pick = st.selected[q.n];
                    if (pick) {
                      attempted++;
                      if (q.a) {
                        if (pick === q.a) {
                          correct++;
                          netMarks += config.marksCorrect;
                        } else {
                          incorrect++;
                          if (!(paper === "csat" && q.s === "Decision Making")) {
                            netMarks -= config.marksWrong;
                          }
                        }
                      }
                    }
                  }
                }

                return (
                  <React.Fragment key={`${paper}-${y}`}>
                    <tr
                      className={`row${idx % 2 ? " alt" : ""}${
                        isOpen ? " open" : ""
                      }`}
                      onClick={() => toggleYear(y)}
                    >
                      <td className="year">
                        <button
                          type="button"
                          className="yrbtn"
                          aria-expanded={isOpen}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleYear(y);
                          }}
                        >
                          <span className="chev" />
                          {y}
                        </button>
                      </td>
                      {cols.map((k) => {
                        const val = activeData[y][k] ?? null;
                        const isSelectedCell = !st.all && selectedKs.has(k);
                        const hl = isOpen && isSelectedCell ? "hl" : "";
                        return (
                          <React.Fragment key={`${paper}-${k}`}>
                            {renderCell(
                              val,
                              activeSubjects[k][1],
                              maxCell,
                              hl,
                              val != null
                                ? {
                                    onClick: () => handleCellClick(y, k),
                                    pressed: isOpen && isSelectedCell,
                                    label: `${y} · ${t(
                                      activeSubjects[k][0]
                                    )} (${val})`
                                  }
                                : undefined
                            )}
                          </React.Fragment>
                        );
                      })}
                      <td
                        className={`tot qcell${isOpen && st.all ? " hl" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (e.target === e.currentTarget) {
                            handleYearTotalClick(y);
                          }
                        }}
                      >
                        <button
                          type="button"
                          className="qcell-btn qcell-btn--tot"
                          aria-pressed={isOpen && st.all}
                          aria-label={`${y} · ${t("All ({count})", { count: yt })}`}
                          title={`${y} · ${t("All ({count})", { count: yt })}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleYearTotalClick(y);
                          }}
                        >
                          {yt}
                        </button>
                      </td>
                    </tr>
                    <tr
                      id={`prelims-detail-${paper}-${y}`}
                      className="detail"
                      hidden={!isOpen}
                    >
                      <td colSpan={cols.length + 2}>
                        <div
                          className="panel"
                          style={
                            panelWidth !== undefined
                              ? { width: `${panelWidth}px` }
                              : undefined
                          }
                        >
                          <p className="panel-h">
                            {t("{year} · questions by subject", { year: y })}
                            {paper === "gs" && GS_SERIES_A_VERIFIED_YEARS.has(y) && (
                              <span
                                className="series-a-tag"
                                title={t("Questions 1–100 arranged per official UPSC Test Booklet Series A")}
                              >
                                {" "}· {t("Official Series A")}
                              </span>
                            )}
                          </p>
                          <div className="chips">
                            <button
                              type="button"
                              className="chip"
                              aria-pressed={st.all}
                              onClick={() => toggleAll(y)}
                            >
                              {t("All ({count})", { count: yTotal })}
                            </button>
                            {yChips.map(([name, gKs, count]) => {
                              const fullGroupActive =
                                !st.all &&
                                gKs.every((k) => st.subjects.includes(k));
                              const partialSubKeys =
                                !st.all && !fullGroupActive
                                  ? gKs.filter(
                                      (k) =>
                                        st.subjects.includes(k) &&
                                        (activeData[y][k] || 0) > 0
                                    )
                                  : [];
                              return (
                                <React.Fragment key={name}>
                                  <button
                                    type="button"
                                    className="chip"
                                    aria-pressed={fullGroupActive}
                                    onClick={() => toggleGroup(y, gKs)}
                                  >
                                    {t(name)} ({count})
                                  </button>
                                  {partialSubKeys.map((subK) => (
                                    <button
                                      key={subK}
                                      type="button"
                                      className="chip"
                                      aria-pressed={true}
                                      onClick={() => toggleSubjectKey(y, subK)}
                                    >
                                      {t(activeSubjects[subK][0])} (
                                      {activeData[y][subK]}) ×
                                    </button>
                                  ))}
                                </React.Fragment>
                              );
                            })}
                          </div>

                          <div className="q-tools">
                            <div
                              className="q-view"
                              role="group"
                              aria-label={t("Order of questions")}
                            >
                              <span>{t("Order")}</span>
                              <button
                                type="button"
                                className="vbtn"
                                aria-pressed={st.view === "paper"}
                                onClick={() => updateSt(y, { view: "paper" })}
                              >
                                {t("Paper order")}
                              </button>
                              <button
                                type="button"
                                className="vbtn"
                                aria-pressed={st.view === "subject"}
                                onClick={() => updateSt(y, { view: "subject" })}
                              >
                                {t("By subject")}
                              </button>
                            </div>

                            {hasAnyAnswers && selCount > 0 && (
                              <button
                                type="button"
                                className="vbtn"
                                aria-pressed={st.showAllAnswers}
                                onClick={() => toggleShowAllAnswers(y)}
                              >
                                {st.showAllAnswers
                                  ? t("Hide all explanations")
                                  : t("Show all answers & explanations")}
                              </button>
                            )}

                            {attempted > 0 && (
                              <div className="q-score" role="status">
                                {hasAnyAnswers ? (
                                  <>
                                    <span className="q-badge ok">
                                      {t("Correct: {count}", { count: correct })}
                                    </span>
                                    <span className="q-badge err">
                                      {t("Incorrect: {count}", {
                                        count: incorrect
                                      })}
                                    </span>
                                    <span className="q-score-muted">
                                      {t("Net: {score} / 200", {
                                        score: netMarks
                                          .toFixed(2)
                                          .replace(/\.00$/, "")
                                      })}
                                      {paper === "csat"
                                        ? ` · ${t("Qualifying: 66.67")}`
                                        : ""}
                                    </span>
                                  </>
                                ) : (
                                  <span className="q-score-muted">
                                    {t("Selected: {count}", { count: attempted })}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  className="q-reset"
                                  onClick={() => resetAttempts(y)}
                                >
                                  {t("Reset")}
                                </button>
                              </div>
                            )}
                          </div>

                          <div className="dl-bar">
                            <button
                              type="button"
                              className="dl-btn"
                              disabled={!selCount || st.downloading}
                              onClick={() => handleDownload(y, false)}
                            >
                              {qLabel}
                            </button>
                            <button
                              type="button"
                              className="dl-btn-sec"
                              disabled={
                                !selCount || !selHasAnswers || st.downloading
                              }
                              title={
                                selCount > 0 && !selHasAnswers
                                  ? t("Answers not loaded yet for {year}", {
                                      year: y
                                    })
                                  : undefined
                              }
                              onClick={() => handleDownload(y, true)}
                            >
                              {aLabel}
                            </button>
                            <span className="dl-msg" role="status">
                              {dlStatusText}
                            </span>
                          </div>

                          <div className="qs">
                            {!qs ? (
                              <p className="qs-note">
                                {t("Question text for {year} is not loaded yet.", {
                                  year: y
                                })}
                              </p>
                            ) : selectedKs.size === 0 ? (
                              <p className="qs-note">
                                {t(
                                  "Select All or a subject above to see the {year} questions ({count} loaded).",
                                  { year: y, count: qs.length }
                                )}
                              </p>
                            ) : selQs.length === 0 ? (
                              <p className="qs-note">
                                {t(
                                  "No loaded sample questions match this section filter for {year} yet ({count} loaded in other sections).",
                                  { year: y, count: qs.length }
                                )}
                              </p>
                            ) : st.view === "paper" ? (
                              selQs
                                .slice()
                                .sort((a, b) => a.n - b.n)
                                .map((q) => (
                                  <PrelimsQuestionCard
                                    key={q.n}
                                    year={y}
                                    q={q}
                                    st={st}
                                    subjects={activeSubjects}
                                    name2Key={name2Key}
                                    onSelectOption={selectOption}
                                    onToggleExplanation={toggleExplanation}
                                    onImageClick={setLightboxImage}
                                  />
                                ))
                            ) : (
                              activeGroups.map(([name, gKs]) => {
                                const list = selQs
                                  .filter((x) => gKs.includes(name2Key[x.s]))
                                  .sort((a, b) => a.n - b.n);
                                if (!list.length) return null;
                                return (
                                  <section className="q-grp" key={name}>
                                    <h3 className="q-gh">
                                      <i
                                        style={{
                                          backgroundColor: `var(${
                                            activeSubjects[gKs[0]][1]
                                          })`
                                        }}
                                      />
                                      {t(name)}{" "}
                                      <span>
                                        {list.length}{" "}
                                        {list.length === 1
                                          ? t("question")
                                          : t("questions")}
                                      </span>
                                    </h3>
                                    {list.map((q) => (
                                      <PrelimsQuestionCard
                                        key={q.n}
                                        year={y}
                                        q={q}
                                        st={st}
                                        subjects={activeSubjects}
                                        name2Key={name2Key}
                                        onSelectOption={selectOption}
                                        onToggleExplanation={toggleExplanation}
                                        onImageClick={setLightboxImage}
                                      />
                                    ))}
                                  </section>
                                );
                              })
                            )}
                          </div>

                          <div className="dl-bar">
                            <button
                              type="button"
                              className="dl-btn"
                              disabled={!selCount || st.downloading}
                              onClick={() => handleDownload(y, false)}
                            >
                              {qLabel}
                            </button>
                            <button
                              type="button"
                              className="dl-btn-sec"
                              disabled={
                                !selCount || !selHasAnswers || st.downloading
                              }
                              title={
                                selCount > 0 && !selHasAnswers
                                  ? t("Answers not loaded yet for {year}", {
                                      year: y
                                    })
                                  : undefined
                              }
                              onClick={() => handleDownload(y, true)}
                            >
                              {aLabel}
                            </button>
                            <span className="dl-msg" role="status">
                              {dlStatusText}
                            </span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td className="year">{t("Total")}</td>
                {cols.map((k) => {
                  const val = totals[k];
                  return (
                    <React.Fragment key={`${paper}-tot-${k}`}>
                      {renderCell(
                        val,
                        activeSubjects[k][1],
                        TMAX,
                        "",
                        {
                          onClick: () => handleFooterClick("all", k),
                          pressed: false,
                          label: `${t("All Years")} · ${t(activeSubjects[k][0])} (${val})`
                        }
                      )}
                    </React.Fragment>
                  );
                })}
                <td
                  className="tot qcell"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (e.target === e.currentTarget) {
                      handleFooterClick("all", null);
                    }
                  }}
                >
                  <button
                    type="button"
                    className="qcell-btn qcell-btn--tot"
                    aria-pressed={false}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFooterClick("all", null);
                    }}
                  >
                    {grand}
                  </button>
                </td>
              </tr>
              <tr className="sharerow">
                <td className="year">{t("Share")}</td>
                {cols.map((k) => (
                  <td key={`${paper}-sh-${k}`}>
                    {grand ? ((totals[k] / grand) * 100).toFixed(1) : "0.0"}%
                  </td>
                ))}
                <td>100%</td>
              </tr>
              <tr>
                <td className="year">{t("Total")} (2020–2026)</td>
                {cols.map((k) => {
                  const val = recentTotals[k];
                  return (
                    <React.Fragment key={`${paper}-rtot-${k}`}>
                      {renderCell(
                        val,
                        activeSubjects[k][1],
                        RECENT_TMAX,
                        "",
                        {
                          onClick: () => handleFooterClick("recent", k),
                          pressed: false,
                          label: `2020–2026 · ${t(activeSubjects[k][0])} (${val})`
                        }
                      )}
                    </React.Fragment>
                  );
                })}
                <td
                  className="tot qcell"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (e.target === e.currentTarget) {
                      handleFooterClick("recent", null);
                    }
                  }}
                >
                  <button
                    type="button"
                    className="qcell-btn qcell-btn--tot"
                    aria-pressed={false}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFooterClick("recent", null);
                    }}
                  >
                    {recentGrand}
                  </button>
                </td>
              </tr>
              <tr className="sharerow">
                <td className="year">{t("Share")} (2020–2026)</td>
                {cols.map((k) => (
                  <td key={`${paper}-rsh-${k}`}>
                    {recentGrand
                      ? ((recentTotals[k] / recentGrand) * 100).toFixed(1)
                      : "0.0"}
                    %
                  </td>
                ))}
                <td>100%</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="note">
          {paper === "gs" ? t("prelimsFooterNote") : t("csatFooterNote")}
        </p>
      </section>
      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
      {aggregateModalConfig && (
        <AggregateModal
          paper={paper}
          mode={aggregateModalConfig.mode}
          subjectKey={aggregateModalConfig.subjectKey}
          subjects={activeSubjects}
          groups={activeGroups}
          name2Key={name2Key}
          activeData={activeData}
          activeQData={activeQData}
          years={years}
          recentYears={recentYears}
          apiBaseUrl={apiBaseUrl}
          pdfPrefix={config.pdfPrefix}
          pdfPaperLines={config.pdfPaperLines}
          marksCorrect={config.marksCorrect}
          marksWrong={config.marksWrong}
          onClose={() => setAggregateModalConfig(null)}
          onImageClick={setLightboxImage}
        />
      )}
    </div>
  );
};
