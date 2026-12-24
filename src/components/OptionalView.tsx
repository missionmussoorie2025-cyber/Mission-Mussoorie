import React, { useEffect, useMemo, useRef, useState } from "react";
import { useApiConfig } from "../contexts/ApiConfigContext";
import {
  useInView,
  useTranslatedBatch,
  useTranslatedText,
  useTranslation
} from "../contexts/TranslationContext";
import {
  type OptionalPaperId,
  type OptionalQuestion,
  PA1_UNITS,
  PA2_UNITS,
  PA2_PATTERN_ROWS,
  PA_PATTERN_ROWS,
  PA_QUESTIONS,
  PA_YEARS
} from "../data/publicAdminOptional";
import {
  buildOptional,
  type OptionalPdfItem,
  preloadOptionalImages,
  savePdf
} from "../utils/lighthousePdf";
import { preloadPdfBranding } from "../utils/pdfBranding";
import { MarkdownAnswer } from "./MarkdownAnswer";

type OptFilterKey = "yr" | "sec" | "unit" | "sub" | "marks";

const OPT_KEYS: OptFilterKey[] = ["yr", "sec", "unit", "sub", "marks"];

interface OptItem extends OptionalQuestion {
  f: Record<OptFilterKey, string>;
  hay: string;
}

interface ModelAnswerMeta {
  paperCode: string;
  paperLabel: string;
  questionType: string;
  questionTypeLabel: string;
  marks: number | null;
  marksLabel: string;
  minWords: number;
  maxWords: number;
  targetRangeLabel: string;
  inferred: boolean;
}

interface ModelAnswerEntry {
  loading: boolean;
  open: boolean;
  answer?: string;
  wordCount?: number;
  sources?: Array<{ title: string; uri: string }>;
  meta?: ModelAnswerMeta;
  error?: string;
  found?: boolean;
  searchUrl?: string;
  sourceUrl?: string;
}

function toOptItem(q: OptionalQuestion): OptItem {
  return {
    ...q,
    f: {
      yr: String(q.year),
      sec: q.section,
      unit: String(q.unitNum),
      sub: `${q.unitNum}|${q.subtheme}`,
      marks: String(q.marks)
    },
    hay: `q${q.qNum} ${q.qNum} ${q.year} ${q.section} ${q.unit} ${q.subtheme} ${q.question}`.toLowerCase()
  };
}

const countWordsPreview = (text: string): number =>
  text
    .trim()
    .split(/\s+/)
    .filter((tok) => /[A-Za-z0-9\u0900-\u0DFF]/.test(tok)).length;

interface OptionalQuestionCardProps {
  item: OptItem;
  entry: ModelAnswerEntry | undefined;
  copiedKey: string | null;
  onFilterBreadcrumb: (patch: Partial<Record<OptFilterKey, string>>) => void;
  onGenerateForCard: (x: OptItem, forceRegenerate?: boolean) => void;
  onCancelGeneration: (cacheKey: string) => void;
  onCopyAnswer: (cacheKey: string, text?: string) => void;
  onCollapseAnswer: (cacheKey: string) => void;
}

const OptionalQuestionCard: React.FC<OptionalQuestionCardProps> = ({
  item: x,
  entry,
  copiedKey,
  onFilterBreadcrumb,
  onGenerateForCard,
  onCancelGeneration,
  onCopyAnswer,
  onCollapseAnswer
}) => {
  const { t } = useTranslation();
  const [cardRef, inView] = useInView("350px 0px");

  const cacheKey = `${x.paper}|${x.year}|${x.qNum}`;

  const batchInputs = useMemo(
    () => [x.question, x.unit, x.subtheme],
    [x.question, x.unit, x.subtheme]
  );

  const translated = useTranslatedBatch(batchInputs, "question", inView);
  const qText = translated[0];
  const unitText = translated[1];
  const subText = translated[2];

  const translatedAnswer = useTranslatedText(
    entry?.answer,
    "markdown",
    Boolean(entry?.open && entry?.answer)
  );

  const translatedEntryError = useTranslatedText(
    entry?.error,
    "ui",
    Boolean(entry?.open && entry?.error)
  );

  const wordGuide =
    x.marks === 10 || x.marks === 12
      ? t("~150 words")
      : x.marks === 15
        ? t("~250 words")
        : x.marks === 20 &&
            x.year === 2011 &&
            (x.qNum.startsWith("1(") || x.qNum.startsWith("5("))
          ? t("~200 words")
          : x.marks === 20
            ? t("~250–300 words")
            : t("~300–400 words");

  const marksText = x.marksSplit
    ? `${x.marks} ${t("Marks")} (${x.marksSplit})`
    : `${x.marks} ${t("Marks")}`;

  return (
    <article className="m-q opt-q" ref={cardRef}>
      <div className="m-qy opt-qy">
        <span>{x.year}</span>
        <span className="m-no">Q{x.qNum}</span>
      </div>
      <div className="m-q-body">
        <div className="opt-meta-line">
          <span>{t(x.paper)}</span>
          <span aria-hidden="true">·</span>
          <span>{t(x.section)}</span>
          <span aria-hidden="true">·</span>
          <span className="opt-meta-strong">{marksText}</span>
          <span aria-hidden="true">·</span>
          <span>{wordGuide}</span>
          {x.qNum.startsWith("1(") || x.qNum.startsWith("5(") ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="opt-comp">{t("Compulsory")}</span>
            </>
          ) : null}
        </div>
        <div className="m-qt">{qText}</div>
        <div className="m-crumbs">
          <button
            type="button"
            className="m-chip"
            onClick={() => onFilterBreadcrumb({ sec: x.section })}
          >
            {t(x.section)}
          </button>
          <span className="m-sep" aria-hidden="true">
            ›
          </span>
          <button
            type="button"
            className="m-chip"
            onClick={() =>
              onFilterBreadcrumb({ unit: String(x.unitNum), sub: "" })
            }
          >
            {x.unitNum}. {unitText}
          </button>
          <span className="m-sep" aria-hidden="true">
            ›
          </span>
          <button
            type="button"
            className="m-chip"
            onClick={() =>
              onFilterBreadcrumb({
                unit: String(x.unitNum),
                sub: `${x.unitNum}|${x.subtheme}`
              })
            }
          >
            {subText}
          </button>
        </div>

        <div className="m-actions">
          <button
            type="button"
            className="m-gen-btn"
            disabled={Boolean(entry?.loading)}
            onClick={() => onGenerateForCard(x, false)}
          >
            {entry?.loading
              ? t("Fetching…")
              : entry?.answer
                ? entry.open
                  ? t("Hide Model Answer")
                  : t("Show Model Answer")
                : entry?.found === false
                  ? t("Search on ExamDay")
                  : t("Model Answer")}
          </button>

          {entry?.wordCount ? (
            <span className="m-actions-wc">
              {t("{count} words", { count: entry.wordCount })}
            </span>
          ) : null}

          {entry?.loading ? (
            <button
              type="button"
              className="m-cancel-btn"
              onClick={() => onCancelGeneration(cacheKey)}
            >
              {t("Cancel")}
            </button>
          ) : null}
        </div>

        {entry && entry.open ? (
          <div className="m-ans-panel" aria-live="polite">
            {entry.loading ? (
              <div className="m-ans-loading">
                {x.year === 2026
                  ? t("Generating 2026 model answer & diagram (Lukmaan IAS aligned)…")
                  : t("Searching ExamDay repository for authentic model answer & diagram…")}
              </div>
            ) : entry.found === false ? (
              <div className="m-ans-notfound">
                <div className="m-ans-notfound-text">
                  <strong>{t("No exact match in ExamDay repository")}</strong>
                  <p>
                    {translatedEntryError ||
                      t("This question could not be directly matched in ExamDay's indexed PYQ database.")}
                  </p>
                </div>
                {entry.searchUrl ? (
                  <a
                    href={entry.searchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="m-ans-notfound-link"
                  >
                    {t("Search Question on ExamDay ↗")}
                  </a>
                ) : null}
              </div>
            ) : entry.error ? (
              <div className="m-ans-err">
                <span>{translatedEntryError}</span>
                <div className="m-ans-err-acts">
                  {entry.searchUrl ? (
                    <a
                      href={entry.searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="m-ans-notfound-link"
                    >
                      {t("Open ExamDay ↗")}
                    </a>
                  ) : null}
                  <button
                    type="button"
                    className="m-ans-act"
                    onClick={() => onGenerateForCard(x, true)}
                  >
                    {t("Retry")}
                  </button>
                </div>
              </div>
            ) : entry.answer ? (
              <>
                <div className="m-ans-head">
                  <span className="m-ans-meta">
                    <span className="m-ans-badge">{t("ExamDay Solution")}</span>
                    {entry.meta?.paperLabel ? ` · ${t(entry.meta.paperLabel)}` : ""}
                    {entry.meta?.marksLabel ? ` · ${entry.meta.marksLabel}` : ""}
                  </span>
                  <div className="m-ans-tools">
                    {entry.sourceUrl ? (
                      <a
                        href={entry.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="m-ans-act m-ans-ext-link"
                        title="Open question on ExamDay in new tab"
                      >
                        {t("Source ↗")}
                      </a>
                    ) : null}
                    <button
                      type="button"
                      className="m-ans-act"
                      onClick={() => onCopyAnswer(cacheKey, translatedAnswer)}
                    >
                      {copiedKey === cacheKey ? t("Copied") : t("Copy")}
                    </button>
                    <button
                      type="button"
                      className="m-ans-act"
                      onClick={() => onGenerateForCard(x, true)}
                    >
                      {t("Refresh")}
                    </button>
                    <button
                      type="button"
                      className="m-ans-act"
                      onClick={() => onCollapseAnswer(cacheKey)}
                    >
                      {t("Collapse")}
                    </button>
                  </div>
                </div>
                <MarkdownAnswer
                  text={translatedAnswer}
                  sources={entry.sources}
                  sourceUrl={entry.sourceUrl}
                  sourceName="ExamDay (examday.ai) Model Answer"
                />
              </>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
};

export const OptionalView: React.FC = () => {
  const { apiBaseUrl, apiUrl } = useApiConfig();
  const { lang, t, tr } = useTranslation();

  const [paper, setPaper] = useState<OptionalPaperId>("Paper I");
  const [filters, setFilters] = useState<Record<OptFilterKey, string>>({
    yr: "",
    sec: "",
    unit: "",
    sub: "",
    marks: ""
  });
  const [query, setQuery] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [dlStatus, setDlStatus] = useState<{
    key: string;
    vars?: Record<string, string | number>;
  } | null>(null);

  const [answers, setAnswers] = useState<Record<string, ModelAnswerEntry>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [fetchingAllProgress, setFetchingAllProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);

  const barRef = useRef<HTMLDivElement | null>(null);
  const clearBtnRef = useRef<HTMLButtonElement | null>(null);
  const abortControllersRef = useRef<Record<string, AbortController>>({});
  const downloadAbortRef = useRef<AbortController | null>(null);
  const allFetchAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controllers = abortControllersRef.current;
    return () => {
      Object.values(controllers).forEach((c) => c.abort());
      downloadAbortRef.current?.abort();
      allFetchAbortRef.current?.abort();
    };
  }, []);

  const paper1Items: OptItem[] = useMemo(
    () => PA_QUESTIONS.filter((q) => q.paper === "Paper I").map(toOptItem),
    []
  );

  const paper2Items: OptItem[] = useMemo(
    () => PA_QUESTIONS.filter((q) => q.paper === "Paper II").map(toOptItem),
    []
  );

  const activeItems = paper === "Paper I" ? paper1Items : paper2Items;
  const activeUnits = paper === "Paper I" ? PA1_UNITS : PA2_UNITS;
  const activePatternRows =
    paper === "Paper I" ? PA_PATTERN_ROWS : PA2_PATTERN_ROWS;

  const handleSelectPaper = (nextPaper: OptionalPaperId) => {
    if (nextPaper === paper) return;
    setPaper(nextPaper);
    setFilters({ yr: "", sec: "", unit: "", sub: "", marks: "" });
    setDlStatus(null);
  };

  // Unit-wise count matrix across PA_YEARS x activeUnits
  const matrixData = useMemo(() => {
    const byYear = new Map<number, Map<number, number>>();
    const unitTotals = new Map<number, number>();
    const recentUnitTotals = new Map<number, number>();
    let recentGrandTotal = 0;

    for (const yr of PA_YEARS) {
      byYear.set(yr, new Map());
    }
    for (const u of activeUnits) {
      unitTotals.set(u.num, 0);
      recentUnitTotals.set(u.num, 0);
    }

    for (const item of activeItems) {
      const yrMap = byYear.get(item.year);
      if (yrMap) {
        yrMap.set(item.unitNum, (yrMap.get(item.unitNum) || 0) + 1);
      }
      unitTotals.set(item.unitNum, (unitTotals.get(item.unitNum) || 0) + 1);
      if (item.year >= 2020 && item.year <= 2026) {
        recentUnitTotals.set(
          item.unitNum,
          (recentUnitTotals.get(item.unitNum) || 0) + 1
        );
        recentGrandTotal += 1;
      }
    }

    const maxCell = Math.max(
      1,
      ...Array.from(byYear.values()).flatMap((m) => Array.from(m.values()))
    );

    return { byYear, unitTotals, recentUnitTotals, recentGrandTotal, maxCell };
  }, [activeItems, activeUnits]);

  const qLower = query.trim().toLowerCase();

  // Two-pass cascading filters for active paper
  const { effectiveFilters, selectOptions } = useMemo(() => {
    const f = { ...filters };
    const matches = (x: OptItem, skip: OptFilterKey | null) => {
      for (const k of OPT_KEYS) {
        if (k !== skip && f[k] && x.f[k] !== f[k]) return false;
      }
      if (!qLower) return true;
      if (x.hay.includes(qLower)) return true;
      if (lang !== "en") {
        const hayTx = `${tr(x.question)} ${tr(x.subtheme)} ${tr(x.unit)}`.toLowerCase();
        return hayTx.includes(qLower);
      }
      return false;
    };

    const opts = {} as Record<
      OptFilterKey,
      Array<{ value: string; label: string; count: number }>
    >;

    for (let pass = 0; pass < 2; pass++) {
      for (const k of OPT_KEYS) {
        const groups = new Map<string, OptItem[]>();
        for (const x of activeItems) {
          if (!matches(x, k)) continue;
          const v = x.f[k];
          let arr = groups.get(v);
          if (!arr) {
            arr = [];
            groups.set(v, arr);
          }
          arr.push(x);
        }
        if (f[k] && !groups.has(f[k])) f[k] = "";
        if (pass === 1) {
          const entries = Array.from(groups);
          if (k === "yr") {
            entries.sort((a, b) => Number(b[0]) - Number(a[0]));
          } else if (k === "unit") {
            entries.sort((a, b) => Number(a[0]) - Number(b[0]));
          } else if (k === "marks") {
            entries.sort((a, b) => Number(a[0]) - Number(b[0]));
          } else if (k === "sec") {
            entries.sort((a, b) => a[0].localeCompare(b[0]));
          } else {
            entries.sort(
              (a, b) =>
                a[1][0].unitNum - b[1][0].unitNum ||
                a[1][0].subtheme.localeCompare(b[1][0].subtheme)
            );
          }

          opts[k] = entries.map(([val, arr]) => {
            const first = arr[0];
            let label = val;
            if (k === "unit") {
              label = `${first.unitNum}. ${tr(first.unit)}`;
            } else if (k === "sub") {
              label = `${tr(first.subtheme)} (${first.unitNum}. ${tr(first.unit)})`;
            } else if (k === "marks") {
              label = `${val} ${t("Marks")}`;
            } else if (k === "sec") {
              label = t(val);
            }
            return { value: val, label, count: arr.length };
          });
        }
      }
    }

    return { effectiveFilters: f, selectOptions: opts };
  }, [filters, activeItems, qLower, lang, tr, t]);

  const filtered = useMemo(() => {
    return activeItems
      .filter((x) => {
        for (const k of OPT_KEYS) {
          if (effectiveFilters[k] && x.f[k] !== effectiveFilters[k]) return false;
        }
        if (!qLower) return true;
        if (x.hay.includes(qLower)) return true;
        if (lang !== "en") {
          const hayTx = `${tr(x.question)} ${tr(x.subtheme)} ${tr(x.unit)}`.toLowerCase();
          return hayTx.includes(qLower);
        }
        return false;
      })
      .sort((a, b) => b.year - a.year || a.order - b.order);
  }, [activeItems, effectiveFilters, qLower, lang, tr]);

  const groupedBySection = useMemo(() => {
    if (!effectiveFilters.yr) return null;
    const secA = filtered.filter((x) => x.section === "Section A");
    const secB = filtered.filter((x) => x.section === "Section B");
    const out: Array<{ key: string; name: string; subhead: string; items: OptItem[] }> = [];
    const yrStr = effectiveFilters.yr;
    if (secA.length) {
      const subheadA =
        yrStr === "2011"
          ? t("Q1 Compulsory (20M×3) · Q2–Q4 (60M each · 300M Paper)")
          : yrStr === "2012"
            ? t("Q1 Compulsory (12M×5) · Q2–Q4 (60M each · 300M Paper)")
            : paper === "Paper II"
              ? t("Q1 Compulsory (10M×5) · Q2–Q4 (20M / 20M / 10M)")
              : yrStr === "2013"
                ? t("Q1 Compulsory (10M×5) · Q2–Q4 (50M each)")
                : t("Q1 Compulsory (10M×5) · Q2–Q4 (20M / 15M / 15M)");
      out.push({
        key: "Section A",
        name: t("Section A"),
        subhead: subheadA,
        items: secA
      });
    }
    if (secB.length) {
      const subheadB =
        yrStr === "2011"
          ? t("Q5 Compulsory (20M×3) · Q6–Q8 (60M each · 300M Paper)")
          : yrStr === "2012"
            ? t("Q5 Compulsory (12M×5) · Q6–Q8 (60M each · 300M Paper)")
            : paper === "Paper II"
              ? t("Q5 Compulsory (10M×5) · Q6–Q8 (20M / 20M / 10M)")
              : yrStr === "2013"
                ? t("Q5 Compulsory (10M×5) · Q6–Q8 (50M each)")
                : t("Q5 Compulsory (10M×5) · Q6–Q8 (20M / 15M / 15M)");
      out.push({
        key: "Section B",
        name: t("Section B"),
        subhead: subheadB,
        items: secB
      });
    }
    return out;
  }, [filtered, effectiveFilters.yr, paper, t]);

  const active = OPT_KEYS.some((k) => effectiveFilters[k]) || Boolean(qLower);

  const handleClear = () => {
    setFilters({ yr: "", sec: "", unit: "", sub: "", marks: "" });
    setQuery("");
  };

  const handleBreadcrumb = (patch: Partial<Record<OptFilterKey, string>>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    clearBtnRef.current?.focus();
    barRef.current?.scrollIntoView({ block: "nearest" });
  };

  const handleMatrixCellClick = (yr: number | null, unitNum: number | null) => {
    setFilters((prev) => {
      const nextYr = yr === null ? "" : prev.yr === String(yr) && unitNum === null ? "" : String(yr);
      const nextUnit =
        unitNum === null
          ? ""
          : prev.unit === String(unitNum) && (yr === null || prev.yr === String(yr))
            ? ""
            : String(unitNum);
      return {
        ...prev,
        yr: nextYr,
        unit: nextUnit,
        sub: ""
      };
    });
    barRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const getCardCacheKey = (x: OptItem) => `${x.paper}|${x.year}|${x.qNum}`;

  const requestModelAnswer = async (x: OptItem, forceRegenerate = false) => {
    const cacheKey = getCardCacheKey(x);
    const existing = answers[cacheKey];
    if (existing?.answer && existing.open && !forceRegenerate) {
      setAnswers((prev) => ({
        ...prev,
        [cacheKey]: { ...existing, open: false }
      }));
      return;
    }
    if (existing?.answer && !existing.open && !forceRegenerate) {
      setAnswers((prev) => ({
        ...prev,
        [cacheKey]: { ...existing, open: true }
      }));
      return;
    }

    const prevCtrl = abortControllersRef.current[cacheKey];
    if (prevCtrl) prevCtrl.abort();
    const ctrl = new AbortController();
    abortControllersRef.current[cacheKey] = ctrl;

    setAnswers((prev) => ({
      ...prev,
      [cacheKey]: { loading: true, open: true }
    }));

    try {
      const res = await fetch(apiUrl("/api/mains-answer"), {
        method: "POST",
        credentials: "same-origin",
        signal: ctrl.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          question: x.question,
          paper: x.paper === "Paper I" ? "PA-1" : "PA-2",
          subject: x.unit,
          theme: x.unit,
          subTheme: x.subtheme,
          year: x.year,
          marksMode: String(x.marks),
          questionType: "optional",
          qNum: x.qNum
        })
      });

      const data = await res.json();
      if (ctrl.signal.aborted) return;

      if (!res.ok) {
        setAnswers((prev) => ({
          ...prev,
          [cacheKey]: {
            loading: false,
            open: true,
            error: data?.error || `Request failed (${res.status})`
          }
        }));
      } else if (data?.found === false) {
        setAnswers((prev) => ({
          ...prev,
          [cacheKey]: {
            loading: false,
            open: true,
            found: false,
            searchUrl: data.searchUrl,
            error: data.message
          }
        }));
      } else if (data?.answer) {
        setAnswers((prev) => ({
          ...prev,
          [cacheKey]: {
            loading: false,
            open: true,
            found: true,
            answer: data.answer,
            wordCount: data.wordCount || countWordsPreview(data.answer),
            sources: data.sources,
            sourceUrl: data.sourceUrl,
            meta: data.meta
          }
        }));
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setAnswers((prev) => ({
        ...prev,
        [cacheKey]: {
          loading: false,
          open: true,
          error: err instanceof Error ? err.message : "Could not fetch model answer."
        }
      }));
    } finally {
      delete abortControllersRef.current[cacheKey];
    }
  };

  const handleCancelGeneration = (cacheKey: string) => {
    const ctrl = abortControllersRef.current[cacheKey];
    if (ctrl) {
      ctrl.abort();
      delete abortControllersRef.current[cacheKey];
    }
    setAnswers((prev) => {
      const cur = prev[cacheKey];
      if (!cur) return prev;
      if (cur.answer) {
        return { ...prev, [cacheKey]: { ...cur, loading: false } };
      }
      const next = { ...prev };
      delete next[cacheKey];
      return next;
    });
  };

  const handleCopyAnswer = async (cacheKey: string, text?: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(cacheKey);
      setTimeout(() => setCopiedKey(null), 2500);
    } catch {
      // Ignore clipboard write error
    }
  };

  const handleCollapseAnswer = (cacheKey: string) => {
    setAnswers((prev) => {
      const cur = prev[cacheKey];
      if (!cur) return prev;
      return { ...prev, [cacheKey]: { ...cur, open: false } };
    });
  };

  const allFilteredExpanded = useMemo(() => {
    if (filtered.length <= 1) return false;
    return filtered.every((item) => {
      const cacheKey = getCardCacheKey(item);
      const entry = answers[cacheKey];
      return Boolean(
        entry &&
          !entry.loading &&
          entry.open &&
          (entry.answer || entry.found === false || entry.error)
      );
    });
  }, [filtered, answers]);

  const handleCancelFetchAll = () => {
    allFetchAbortRef.current?.abort();
    allFetchAbortRef.current = null;
    setFetchingAllProgress(null);
    setDlStatus({ key: "Fetch cancelled." });
    setAnswers((prev) => {
      const next = { ...prev };
      let changed = false;
      for (const [k, v] of Object.entries(next)) {
        if (v.loading) {
          if (v.answer) {
            next[k] = { ...v, loading: false };
          } else {
            delete next[k];
          }
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  };

  const handleToggleAllModelAnswers = async () => {
    if (filtered.length <= 1) return;
    if (fetchingAllProgress) {
      handleCancelFetchAll();
      return;
    }
    if (allFilteredExpanded) {
      setDlStatus(null);
      setAnswers((prev) => {
        const next = { ...prev };
        for (const item of filtered) {
          const cacheKey = getCardCacheKey(item);
          if (next[cacheKey]) {
            next[cacheKey] = { ...next[cacheKey], open: false };
          }
        }
        return next;
      });
      return;
    }

    const total = filtered.length;
    const missing: Array<{ item: OptItem; cacheKey: string }> = [];
    const initialUpdates: Record<string, ModelAnswerEntry> = {};
    let alreadyResolved = 0;

    for (const item of filtered) {
      const cacheKey = getCardCacheKey(item);
      const cur = answers[cacheKey];
      if (cur && !cur.loading && (cur.answer || cur.found === false)) {
        initialUpdates[cacheKey] = { ...cur, open: true };
        alreadyResolved += 1;
      } else {
        missing.push({ item, cacheKey });
        initialUpdates[cacheKey] = { loading: true, open: true };
      }
    }

    setAnswers((prev) => ({ ...prev, ...initialUpdates }));

    if (!missing.length) {
      setDlStatus({ key: "{total}/{total} fetched.", vars: { total } });
      return;
    }

    allFetchAbortRef.current?.abort();
    const controller = new AbortController();
    allFetchAbortRef.current = controller;

    let done = alreadyResolved;
    setFetchingAllProgress({ done, total });
    setDlStatus({ key: "{done}/{total} fetched…", vars: { done, total } });

    const queue = [...missing];
    const workers = Array.from(
      { length: Math.min(6, queue.length) },
      async () => {
        while (queue.length > 0) {
          if (controller.signal.aborted) break;
          const nextItem = queue.shift();
          if (!nextItem) break;
          const { item, cacheKey } = nextItem;
          try {
            const res = await fetch(apiUrl("/api/mains-answer"), {
              method: "POST",
              credentials: "same-origin",
              signal: controller.signal,
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
              },
              body: JSON.stringify({
                question: item.question,
                paper: item.paper === "Paper I" ? "PA-1" : "PA-2",
                subject: item.unit,
                theme: item.unit,
                subTheme: item.subtheme,
                year: item.year,
                marksMode: String(item.marks),
                questionType: "optional"
              })
            });

            const data = await res.json();
            if (controller.signal.aborted) break;

            let entry: ModelAnswerEntry;
            if (!res.ok) {
              entry = {
                loading: false,
                open: true,
                error: data?.error || `Request failed (${res.status})`
              };
            } else if (data?.found === false) {
              entry = {
                loading: false,
                open: true,
                found: false,
                searchUrl: data.searchUrl,
                error: data.message || "No exact match found."
              };
            } else if (data?.answer) {
              entry = {
                loading: false,
                open: true,
                found: true,
                answer: data.answer,
                wordCount: data.wordCount || countWordsPreview(data.answer),
                sources: data.sources,
                sourceUrl: data.sourceUrl,
                meta: data.meta
              };
            } else {
              entry = {
                loading: false,
                open: true,
                error: "Empty model answer received."
              };
            }

            setAnswers((prev) => ({ ...prev, [cacheKey]: entry }));
          } catch (err) {
            if (err instanceof DOMException && err.name === "AbortError") break;
            setAnswers((prev) => ({
              ...prev,
              [cacheKey]: {
                loading: false,
                open: true,
                error: err instanceof Error ? err.message : "Could not fetch model answer."
              }
            }));
          } finally {
            done += 1;
            if (!controller.signal.aborted) {
              const clamped = Math.min(done, total);
              setFetchingAllProgress({ done: clamped, total });
              setDlStatus({
                key: "{done}/{total} fetched…",
                vars: { done: clamped, total }
              });
            }
          }
        }
      }
    );

    try {
      await Promise.all(workers);
      if (!controller.signal.aborted) {
        setDlStatus({ key: "{total}/{total} fetched.", vars: { total } });
      }
    } finally {
      if (allFetchAbortRef.current === controller) {
        allFetchAbortRef.current = null;
        setFetchingAllProgress(null);
      }
    }
  };

  const handleDownloadPdf = async (includeAnswers: boolean) => {
    if (!filtered.length || downloading) return;
    setDownloading(true);
    downloadAbortRef.current?.abort();
    const controller = new AbortController();
    downloadAbortRef.current = controller;

    setDlStatus(
      includeAnswers
        ? {
            key: "Fetching {kind} ({done}/{total})...",
            vars: { kind: t("model answers"), done: 0, total: filtered.length }
          }
        : { key: "Preparing PDF..." }
    );

    try {
      await new Promise((r) => setTimeout(r, 30));
      const fetchedEntries = new Map<string, ModelAnswerEntry>();

      if (includeAnswers) {
        const missing: Array<{ item: OptItem; cacheKey: string }> = [];
        for (const item of filtered) {
          const cacheKey = getCardCacheKey(item);
          const cached = answers[cacheKey];
          if (cached && !cached.loading && (cached.answer || cached.found === false)) {
            fetchedEntries.set(cacheKey, cached);
          } else {
            missing.push({ item, cacheKey });
          }
        }

        let completed = filtered.length - missing.length;
        if (missing.length > 0) {
          const queue = [...missing];
          const workers = Array.from(
            { length: Math.min(6, queue.length) },
            async () => {
              while (queue.length > 0) {
                if (controller.signal.aborted) break;
                const next = queue.shift();
                if (!next) break;
                const { item, cacheKey } = next;
                try {
                  const res = await fetch(apiUrl("/api/mains-answer"), {
                    method: "POST",
                    credentials: "same-origin",
                    signal: controller.signal,
                    headers: {
                      "Content-Type": "application/json",
                      Accept: "application/json"
                    },
                    body: JSON.stringify({
                      question: item.question,
                      paper: item.paper === "Paper I" ? "PA-1" : "PA-2",
                      subject: item.unit,
                      theme: item.unit,
                      subTheme: item.subtheme,
                      year: item.year,
                      marksMode: String(item.marks),
                      questionType: "optional"
                    })
                  });
                  const data = await res.json();
                  if (res.ok && data?.found && data?.answer) {
                    const entry: ModelAnswerEntry = {
                      loading: false,
                      open: false,
                      found: true,
                      answer: data.answer,
                      wordCount: data.wordCount || countWordsPreview(data.answer),
                      sourceUrl: data.sourceUrl,
                      meta: data.meta
                    };
                    fetchedEntries.set(cacheKey, entry);
                  } else if (res.ok && data?.found === false) {
                    const entry: ModelAnswerEntry = {
                      loading: false,
                      open: false,
                      found: false,
                      error: data.message
                    };
                    fetchedEntries.set(cacheKey, entry);
                  }
                } catch {
                  // ignore
                } finally {
                  completed += 1;
                  if (!controller.signal.aborted) {
                    setDlStatus({
                      key: "Fetching {kind} ({done}/{total})...",
                      vars: {
                        kind: t("model answers"),
                        done: Math.min(completed, filtered.length),
                        total: filtered.length
                      }
                    });
                  }
                }
              }
            }
          );
          await Promise.all(workers);
        }
      }

      if (controller.signal.aborted) return;

      const yrs = Array.from(new Set(filtered.map((x) => x.year))).sort((a, b) => b - a);
      const yrLabel =
        yrs.length === 1
          ? String(yrs[0])
          : `${Math.min(...yrs)}\u2013${Math.max(...yrs)}`;
      const unitObj = effectiveFilters.unit
        ? activeUnits.find((u) => String(u.num) === effectiveFilters.unit)
        : null;
      const selection = [
        effectiveFilters.yr || yrLabel,
        effectiveFilters.sec || "",
        unitObj ? `${unitObj.num}. ${unitObj.name}` : "",
        effectiveFilters.marks ? `${effectiveFilters.marks} Marks` : "",
        qLower ? `Search: "${qLower}"` : ""
      ]
        .filter(Boolean)
        .join(" · ");

      const toPdfItem = (x: OptItem): OptionalPdfItem => {
        const entry = includeAnswers ? fetchedEntries.get(getCardCacheKey(x)) : undefined;
        return {
          y: x.year,
          qNum: x.qNum,
          p: x.paper,
          section: x.section,
          marks: x.marks,
          marksSplit: x.marksSplit,
          unitNum: x.unitNum,
          unit: x.unit,
          subtheme: x.subtheme,
          q: x.question,
          answer: entry?.answer,
          wordCount: entry?.wordCount,
          found: entry?.found
        };
      };

      const groups = groupedBySection
        ? groupedBySection.map((g) => ({
            head: { name: `${g.key}  (${g.subhead})` },
            items: g.items.map(toPdfItem)
          }))
        : [{ head: null, items: filtered.map(toPdfItem) }];

      let images;
      if (includeAnswers) {
        setDlStatus({ key: "Preparing PDF & loading diagrams..." });
        images = await preloadOptionalImages(
          groups,
          controller.signal,
          apiBaseUrl
        );
        if (controller.signal.aborted) return;
      }

      const paperFileSlug =
        paper === "Paper I"
          ? "UPSC-Optional-Public-Administration-Paper-1"
          : "UPSC-Optional-Public-Administration-Paper-2";
      const fileParts = [
        paperFileSlug,
        effectiveFilters.yr || yrLabel,
        effectiveFilters.sec ? effectiveFilters.sec.replace(/\s+/g, "-") : "",
        unitObj ? `Unit-${unitObj.num}` : "",
        effectiveFilters.marks ? `${effectiveFilters.marks}M` : "",
        includeAnswers ? "Answers" : ""
      ].filter(Boolean);
      const fileName = `${fileParts.join("-").replace(/[^A-Za-z0-9-]+/g, "-")}.pdf`;

      const paperTitle =
        paper === "Paper I"
          ? "PUBLIC ADMINISTRATION · PAPER I (ADMINISTRATIVE THEORY)"
          : "PUBLIC ADMINISTRATION · PAPER II (INDIAN ADMINISTRATION)";

      const branding = await preloadPdfBranding(apiBaseUrl);
      if (controller.signal.aborted) return;

      setDlStatus({ key: "Building PDF..." });
      const doc = buildOptional({
        title: ["UPSC CSE MAINS · OPTIONAL", paperTitle],
        selection,
        count: filtered.length,
        groups,
        includeAnswers,
        images,
        branding
      });
      await savePdf(fileName, doc);
      setDlStatus({ key: "Saved {fileName}", vars: { fileName } });
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") {
        setDlStatus({ key: "PDF download cancelled." });
        return;
      }
      const msg = e instanceof Error ? `: ${e.message}` : ".";
      setDlStatus({ key: "Could not save the PDF{msg}", vars: { msg } });
    } finally {
      if (downloadAbortRef.current === controller) {
        downloadAbortRef.current = null;
      }
      setDownloading(false);
    }
  };

  const translatedPa1Units = useTranslatedBatch(
    useMemo(() => PA1_UNITS.map((u) => u.name), []),
    "ui",
    paper === "Paper I"
  );

  const translatedPa2Units = useTranslatedBatch(
    useMemo(() => PA2_UNITS.map((u) => u.name), []),
    "ui",
    paper === "Paper II"
  );

  const translatedActiveUnits =
    paper === "Paper I" ? translatedPa1Units : translatedPa2Units;

  const dlMsgText = dlStatus ? t(dlStatus.key, dlStatus.vars) : "";

  return (
    <div
      className="view"
      id="view-optional"
      role="tabpanel"
      aria-labelledby="tab-optional"
    >
      <header className="opt-head">
        <div>
          <h2 className="vh">
            {t("UPSC Optional · Public Administration, 2011–2026")}
          </h2>
          <p className="lede">{t("optionalLede")}</p>
        </div>
        <div
          className="opt-paper-seg"
          role="group"
          aria-label={t("Public Administration Paper")}
        >
          <button
            type="button"
            className="opt-paper-btn"
            aria-pressed={paper === "Paper I"}
            onClick={() => handleSelectPaper("Paper I")}
          >
            {t("Paper I · Administrative Theory")} ({paper1Items.length})
          </button>
          <button
            type="button"
            className="opt-paper-btn"
            aria-pressed={paper === "Paper II"}
            onClick={() => handleSelectPaper("Paper II")}
          >
            {t("Paper II · Indian Administration")} ({paper2Items.length})
          </button>
        </div>
      </header>

      <section
        className="card"
        aria-label={
          paper === "Paper I"
            ? t("Paper I Unit-wise Question Distribution")
            : t("Paper II Unit-wise Question Distribution")
        }
      >
        <h2>
          {paper === "Paper I"
            ? t("Paper I (Administrative Theory) — Unit-wise Distribution, 2011–2026")
            : t("Paper II (Indian Administration) — Unit-wise Distribution, 2011–2026")}
        </h2>
        <div className="scroll">
          <table
            className={`grid-table opt-matrix${
              paper === "Paper II" ? " opt-matrix--wide" : ""
            }`}
          >
            <thead>
              <tr>
                <th className="year">{t("Year")}</th>
                {activeUnits.map((u, idx) => (
                  <th key={`${paper}-${u.num}`}>
                    <button
                      type="button"
                      className={`opt-th-btn${
                        effectiveFilters.unit === String(u.num) ? " is-active" : ""
                      }`}
                      onClick={() => handleMatrixCellClick(null, u.num)}
                      title={`${u.num}. ${translatedActiveUnits[idx] || u.name}`}
                    >
                      <span className="sub">
                        <span
                          className="dot"
                          style={{ background: u.color }}
                          aria-hidden="true"
                        />
                        <span>
                          {u.num}. {tr(u.shortName)}
                        </span>
                      </span>
                    </button>
                  </th>
                ))}
                <th className="tot">{t("Total")}</th>
              </tr>
            </thead>
            <tbody>
              {PA_YEARS.map((yr, rIdx) => {
                const yrMap = matrixData.byYear.get(yr);
                const rowOpen = effectiveFilters.yr === String(yr);
                return (
                  <tr
                    key={yr}
                    className={`row${rIdx % 2 === 1 ? " alt" : ""}${
                      rowOpen ? " open" : ""
                    }`}
                  >
                    <td className="year">
                      <button
                        type="button"
                        className="yrbtn"
                        onClick={() => handleMatrixCellClick(yr, null)}
                      >
                        <span className="chev" aria-hidden="true" />
                        <span>{yr}</span>
                      </button>
                    </td>
                    {activeUnits.map((u) => {
                      const cnt = yrMap?.get(u.num) || 0;
                      const isHl =
                        (effectiveFilters.yr === String(yr) &&
                          (!effectiveFilters.unit ||
                            effectiveFilters.unit === String(u.num))) ||
                        (!effectiveFilters.yr &&
                          effectiveFilters.unit === String(u.num));
                      const widthPct = cnt
                        ? Math.max(12, Math.round((cnt / matrixData.maxCell) * 100))
                        : 0;
                      return (
                        <td
                          key={`${paper}-${u.num}`}
                          className={isHl ? "hl" : undefined}
                          onClick={() => handleMatrixCellClick(yr, u.num)}
                        >
                          {cnt > 0 ? (
                            <div className="cell">
                              <div className="track">
                                <div
                                  className="fill"
                                  style={{
                                    width: `${widthPct}%`,
                                    background: u.color
                                  }}
                                />
                              </div>
                              <span className="num">{cnt}</span>
                            </div>
                          ) : (
                            <span className="none">–</span>
                          )}
                        </td>
                      );
                    })}
                    <td className="tot">
                      {yrMap
                        ? Array.from(yrMap.values()).reduce((s, v) => s + v, 0)
                        : 0}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td className="year">{t("Total")}</td>
                {activeUnits.map((u) => (
                  <td key={`${paper}-${u.num}`}>{matrixData.unitTotals.get(u.num) || 0}</td>
                ))}
                <td className="tot">{activeItems.length}</td>
              </tr>
              <tr className="sharerow">
                <td className="year">{t("Share")}</td>
                {activeUnits.map((u) => {
                  const tot = matrixData.unitTotals.get(u.num) || 0;
                  const pct = ((tot / activeItems.length) * 100).toFixed(1);
                  return <td key={`${paper}-${u.num}`}>{pct}%</td>;
                })}
                <td>100%</td>
              </tr>
              <tr>
                <td className="year">{t("Total")} (2020–2026)</td>
                {activeUnits.map((u) => (
                  <td key={`${paper}-${u.num}`}>
                    {matrixData.recentUnitTotals.get(u.num) || 0}
                  </td>
                ))}
                <td className="tot">{matrixData.recentGrandTotal}</td>
              </tr>
              <tr className="sharerow">
                <td className="year">{t("Share")} (2020–2026)</td>
                {activeUnits.map((u) => {
                  const tot = matrixData.recentUnitTotals.get(u.num) || 0;
                  const pct = matrixData.recentGrandTotal
                    ? ((tot / matrixData.recentGrandTotal) * 100).toFixed(1)
                    : "0.0";
                  return <td key={`${paper}-${u.num}`}>{pct}%</td>;
                })}
                <td>100%</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="note">{t("optionalMatrixNote")}</p>
      </section>

      <section
        className="card"
        aria-label={
          paper === "Paper I"
            ? t("Public Administration Paper I question explorer")
            : t("Public Administration Paper II question explorer")
        }
      >
        <div className="m-bar" ref={barRef}>
          <div className="m-filters">
            <label>
              {t("Year_label")}
              <select
                value={effectiveFilters.yr}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, yr: e.target.value }))
                }
              >
                <option value="">
                  {t("All years")} ({selectOptions.yr?.length || 0})
                </option>
                {(selectOptions.yr || []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} ({opt.count})
                  </option>
                ))}
              </select>
            </label>

            <label>
              {t("Section")}
              <select
                value={effectiveFilters.sec}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sec: e.target.value }))
                }
              >
                <option value="">
                  {t("All sections")} ({selectOptions.sec?.length || 0})
                </option>
                {(selectOptions.sec || []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} ({opt.count})
                  </option>
                ))}
              </select>
            </label>

            <label>
              {t("Syllabus Unit")}
              <select
                value={effectiveFilters.unit}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    unit: e.target.value,
                    sub: ""
                  }))
                }
              >
                <option value="">
                  {t("All units")} ({selectOptions.unit?.length || 0})
                </option>
                {(selectOptions.unit || []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} ({opt.count})
                  </option>
                ))}
              </select>
            </label>

            <label>
              {t("Sub-theme")}
              <select
                value={effectiveFilters.sub}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sub: e.target.value }))
                }
              >
                <option value="">
                  {t("All sub-themes")} ({selectOptions.sub?.length || 0})
                </option>
                {(selectOptions.sub || []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} ({opt.count})
                  </option>
                ))}
              </select>
            </label>

            <label>
              {t("Marks")}
              <select
                value={effectiveFilters.marks}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, marks: e.target.value }))
                }
              >
                <option value="">
                  {t("All marks")} ({selectOptions.marks?.length || 0})
                </option>
                {(selectOptions.marks || []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label} ({opt.count})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="m-row2">
            <input
              type="search"
              placeholder={
                paper === "Paper I"
                  ? t("Search questions, thinkers or Q# (e.g. Riggs, 1(a))")
                  : t("Search questions, commissions or Q# (e.g. Kautilya, ARC, 1(a))")
              }
              aria-label={t("Search questions")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="button"
              className="m-clear"
              ref={clearBtnRef}
              disabled={!active}
              onClick={handleClear}
            >
              {t("Clear filters")}
            </button>
            <span className="m-meta" role="status">
              {t("{filtered} of {total} questions", {
                filtered: filtered.length,
                total: activeItems.length
              })}
            </span>
          </div>
        </div>

        <div className="dl-bar">
          <button
            type="button"
            className="dl-btn"
            disabled={!filtered.length || downloading}
            onClick={() => handleDownloadPdf(false)}
          >
            {filtered.length
              ? t("Download Questions Only ({count})", { count: filtered.length })
              : t("Download Questions Only")}
          </button>
          <button
            type="button"
            className="dl-btn-sec"
            disabled={!filtered.length || downloading}
            onClick={() => handleDownloadPdf(true)}
          >
            {filtered.length
              ? t("Download Model Answers & Diagrams ({count})", { count: filtered.length })
              : t("Download Model Answers & Diagrams")}
          </button>
          {filtered.length > 1 ? (
            <button
              type="button"
              className="dl-btn-sec m-all-ans-btn"
              aria-pressed={allFilteredExpanded}
              onClick={handleToggleAllModelAnswers}
            >
              {fetchingAllProgress
                ? t("{label} ({done}/{total} fetched)…", {
                    label: t("All Model Answers"),
                    done: fetchingAllProgress.done,
                    total: fetchingAllProgress.total
                  })
                : allFilteredExpanded
                  ? t("Hide All Model Answers")
                  : t("All Model Answers")}
            </button>
          ) : null}
          {fetchingAllProgress ? (
            <button
              type="button"
              className="m-cancel-btn"
              onClick={handleCancelFetchAll}
            >
              {t("Cancel")}
            </button>
          ) : null}
          {downloading ? (
            <button
              type="button"
              className="m-cancel-btn"
              onClick={() => {
                downloadAbortRef.current?.abort();
                downloadAbortRef.current = null;
                setDownloading(false);
                setDlStatus({ key: "PDF download cancelled." });
              }}
            >
              {t("Cancel")}
            </button>
          ) : null}
          <span className="dl-msg" role="status">
            {dlMsgText}
          </span>
        </div>

        <details className="m-essay-patterns">
          <summary className="m-essay-patterns-sum">
            <span>
              {t("Paper I & II · UPSC Optional Exam Pattern & Marks Structure (250 Marks)")}
            </span>
            <span className="m-essay-patterns-hint">
              {t("8 Questions (2 Sections) · Attempt 5 (Q1 & Q5 Compulsory)")}
            </span>
          </summary>
          <div className="m-essay-table-wrap">
            <table className="m-ans-table m-essay-table">
              <thead>
                <tr>
                  <th>{t("Component")}</th>
                  <th>{t("Questions")}</th>
                  <th>{t("Marks")}</th>
                  <th>{t("Word Limit")}</th>
                  <th>{t("Requirement")}</th>
                </tr>
              </thead>
              <tbody>
                {activePatternRows.map((row) => (
                  <tr key={row.part}>
                    <td>
                      <strong>{t(row.part)}</strong>
                    </td>
                    <td>{row.questions}</td>
                    <td>{row.marks}</td>
                    <td>{row.wordLimit}</td>
                    <td>{t(row.rule)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>

        <div className="m-root">
          {!filtered.length ? (
            <p className="m-empty">
              {t("No questions match. Clear the filters or change the search.")}
            </p>
          ) : groupedBySection ? (
            groupedBySection.map((g) => (
              <section className="m-grp" key={g.key}>
                <h3 className="m-gh">
                  <b>
                    {effectiveFilters.yr} · {g.name}
                    <small className="m-gh-sub"> · {g.subhead}</small>
                  </b>
                  <span>
                    {g.items.length}{" "}
                    {g.items.length === 1 ? t("question") : t("questions")}
                  </span>
                </h3>
                {g.items.map((item) => (
                  <OptionalQuestionCard
                    key={getCardCacheKey(item)}
                    item={item}
                    entry={answers[getCardCacheKey(item)]}
                    copiedKey={copiedKey}
                    onFilterBreadcrumb={handleBreadcrumb}
                    onGenerateForCard={requestModelAnswer}
                    onCancelGeneration={handleCancelGeneration}
                    onCopyAnswer={handleCopyAnswer}
                    onCollapseAnswer={handleCollapseAnswer}
                  />
                ))}
              </section>
            ))
          ) : (
            filtered.map((item) => (
              <OptionalQuestionCard
                key={getCardCacheKey(item)}
                item={item}
                entry={answers[getCardCacheKey(item)]}
                copiedKey={copiedKey}
                onFilterBreadcrumb={handleBreadcrumb}
                onGenerateForCard={requestModelAnswer}
                onCancelGeneration={handleCancelGeneration}
                onCopyAnswer={handleCopyAnswer}
                onCollapseAnswer={handleCollapseAnswer}
              />
            ))
          )}
        </div>
      </section>
    </div>
  );
};
