import React, { useEffect, useMemo, useRef, useState } from "react";
import { useApiConfig } from "../contexts/ApiConfigContext";
import {
  useInView,
  useTranslatedBatch,
  useTranslatedText,
  useTranslation
} from "../contexts/TranslationContext";
import {
  ESSAY_PATTERN_ERAS,
  getEssayPattern,
  getEssaySection,
  MD,
  PAPER_ORDER,
  SUBJ_ORDER
} from "../data/lighthouseMains";
import { LANGUAGE_PAPERS_QUESTIONS } from "../data/languagePapers";
import {
  buildMains,
  preloadMainsImages,
  savePdf,
  type MainsPdfItem
} from "../utils/lighthousePdf";
import { preloadPdfBranding } from "../utils/pdfBranding";
import { MarkdownAnswer } from "./MarkdownAnswer";

type FilterKey = "yr" | "paper" | "s" | "tk" | "sk";
type MarksChoice = "auto" | "10" | "15";

interface DlStatus {
  key: string;
  vars?: Record<string, string | number>;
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
  clarification?: string;
  error?: string;
  found?: boolean;
  searchUrl?: string;
  superKalamUrl?: string;
  source?: string;
  sourceUrl?: string;
}

const getQuestionKey = (x: {
  p: string;
  s: string;
  tn: number;
  y: number | null;
  n: number;
}) => `${x.p}|${x.s}|${x.tn}|${x.y ?? "ny"}|${x.n}`;

const detectQuestionMarkHint = (q: string, s: string): "20" | "10" | "15" | null => {
  if (s.toLowerCase().includes("case stud")) return "20";
  const lower = q.toLowerCase();
  if (/\b150\s*words?\b|\b10\s*marks?\b/.test(lower)) return "10";
  if (/\b250\s*words?\b|\b15\s*marks?\b/.test(lower)) return "15";
  if (/\b300\s*words?\b|\b20\s*marks?\b/.test(lower)) return "20";
  return null;
};

const countWordsPreview = (text: string): number =>
  text
    .trim()
    .split(/\s+/)
    .filter((tok) => /[A-Za-z0-9\u0900-\u0DFF]/.test(tok)).length;

interface MainsItem {
  p: string;
  s: string;
  tn: number;
  th: string;
  st: string;
  y: number | null;
  q: string;
  n: number;
  g: number;
  dup: string;
  f: Record<FilterKey, string>;
  hay: string;
  no: number;
}

const KEYS: FilterKey[] = ["yr", "paper", "s", "tk", "sk"];

const LABELS: Record<FilterKey, { labelKey: string; allKey: string }> = {
  yr: { labelKey: "Year_label", allKey: "All years" },
  paper: { labelKey: "Paper", allKey: "All papers" },
  s: { labelKey: "Subject", allKey: "All subjects" },
  tk: { labelKey: "Theme", allKey: "All themes" },
  sk: { labelKey: "Sub-theme", allKey: "All sub-themes" }
};

const so = (s: string) => SUBJ_ORDER.indexOf(s);
const po = (p: string) => {
  const idx = PAPER_ORDER.indexOf(p);
  return idx === -1 ? 999 : idx;
};

const sortYear = (a: MainsItem, b: MainsItem) =>
  Number(a.f.yr === "none") - Number(b.f.yr === "none") ||
  (b.y || 0) - (a.y || 0);

const CMP: Record<
  FilterKey,
  (a: [string, MainsItem[]], b: [string, MainsItem[]]) => number
> = {
  yr: (a, b) => sortYear(a[1][0], b[1][0]),
  paper: (a, b) => po(a[0]) - po(b[0]) || (a[0] < b[0] ? -1 : 1),
  s: (a, b) => so(a[0]) - so(b[0]),
  tk: (a, b) => so(a[1][0].s) - so(b[1][0].s) || a[1][0].tn - b[1][0].tn,
  sk: (a, b) =>
    so(a[1][0].s) - so(b[1][0].s) ||
    a[1][0].tn - b[1][0].tn ||
    b[1].length - a[1].length
};

const LAB: Record<FilterKey, (x: MainsItem) => string> = {
  yr: (x) => (x.y == null ? "No year" : String(x.y)),
  paper: (x) => x.p,
  s: (x) => x.s,
  tk: (x) => x.th,
  sk: (x) => x.st
};

interface MainsQuestionCardProps {
  item: MainsItem;
  marksChoice: MarksChoice | undefined;
  entry: ModelAnswerEntry | undefined;
  copiedKey: string | null;
  onApplyBreadcrumb: (x: MainsItem, level: number) => void;
  onMarksChange: (qKey: string, val: MarksChoice) => void;
  onGenerateForCard: (x: MainsItem, forceRegenerate?: boolean) => void;
  onCancelGeneration: (cacheKey: string) => void;
  onCopyAnswer: (cacheKey: string, text?: string) => void;
  onCollapseAnswer: (cacheKey: string) => void;
}

const MainsQuestionCard: React.FC<MainsQuestionCardProps> = ({
  item: x,
  marksChoice,
  entry,
  copiedKey,
  onApplyBreadcrumb,
  onMarksChange,
  onGenerateForCard,
  onCancelGeneration,
  onCopyAnswer,
  onCollapseAnswer
}) => {
  const { t } = useTranslation();
  const [cardRef, inView] = useInView("350px 0px");

  const qKey = getQuestionKey(x);
  const isEssayPaper = x.p === "Essay";
  const isGsPaper = /^GS-[1-4]$/.test(x.p);
  const isSitePaper = isGsPaper || isEssayPaper;
  const essayPattern = isEssayPaper ? getEssayPattern(x.y) : null;
  const hint = isEssayPaper ? null : detectQuestionMarkHint(x.q, x.s);
  const selectedMarks: MarksChoice =
    hint === "10" || hint === "15" ? hint : marksChoice || "auto";
  const activeMarksParam = isSitePaper ? "site" : (hint ?? selectedMarks);
  const cacheKey = `${qKey}:${activeMarksParam}`;

  const cardBatchInputs = useMemo(() => {
    const arr = [x.q, x.th, x.st];
    if (x.dup) arr.push(x.dup);
    if (essayPattern?.shortBadge) arr.push(essayPattern.shortBadge);
    return arr;
  }, [x.q, x.th, x.st, x.dup, essayPattern?.shortBadge]);

  const translatedCardBatch = useTranslatedBatch(cardBatchInputs, "question", inView);
  const qText = translatedCardBatch[0];
  const thText = translatedCardBatch[1];
  const stText = translatedCardBatch[2];
  let nextIdx = 3;
  const dupText = x.dup ? translatedCardBatch[nextIdx++] : "";
  const essayBadgeText = essayPattern?.shortBadge
    ? translatedCardBatch[nextIdx++]
    : "";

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

  const translatedClarification = useTranslatedText(
    entry?.clarification,
    "ui",
    Boolean(entry?.open && entry?.clarification)
  );

  const renderQText = (q: string) => {
    if (q.length <= 450) return <div className="m-qt">{q}</div>;
    let cut = q.lastIndexOf(" ", 380);
    if (cut < 200) cut = 380;
    return (
      <>
        <div className="m-qt">{q.slice(0, cut)} …</div>
        <details className="m-full">
          <summary>{t("Read full case")}</summary>
          <div className="m-qt">{q}</div>
        </details>
      </>
    );
  };

  return (
    <article className="m-q" ref={cardRef}>
      <div className="m-qy">
        {x.y == null ? "–" : x.y}
        <span className="m-no">#{x.no}</span>
      </div>
      <div className="m-q-body">
        {renderQText(qText)}
        <div className="m-crumbs">
          <button
            type="button"
            className="m-chip"
            onClick={() => onApplyBreadcrumb(x, 0)}
          >
            {t(x.p)}
          </button>
          {!isEssayPaper ? (
            <>
              <span className="m-sep">›</span>
              <button
                type="button"
                className="m-chip"
                onClick={() => onApplyBreadcrumb(x, 1)}
              >
                {t(x.s)}
              </button>
            </>
          ) : null}
          <span className="m-sep">›</span>
          <button
            type="button"
            className="m-chip"
            onClick={() => onApplyBreadcrumb(x, 2)}
          >
            {thText}
          </button>
          <span className="m-sep">›</span>
          <button
            type="button"
            className="m-chip"
            onClick={() => onApplyBreadcrumb(x, 3)}
          >
            {stText}
            {x.g ? " *" : ""}
          </button>
          {dupText ? <span className="m-chip dup">{dupText}</span> : null}
        </div>

        <div className="m-actions">
          {isEssayPaper && essayPattern ? (
            <span className="m-spec-note">{essayBadgeText}</span>
          ) : !isGsPaper ? (
            hint === "20" ? (
              <span className="m-spec-note">{t("20 Marks · 250–300 words")}</span>
            ) : hint === "10" || hint === "15" ? (
              <span className="m-spec-note">
                {t("{hint} Marks · {words}", {
                  hint,
                  words: hint === "10" ? t("~150 words") : t("~250 words")
                })}
              </span>
            ) : (
              <div
                className="m-marks-seg"
                role="group"
                aria-label="Target answer length"
              >
                {(
                  [
                    ["auto", t("Auto")],
                    ["10", t("10M · 150w")],
                    ["15", t("15M · 250w")]
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className="vbtn"
                    aria-pressed={selectedMarks === val}
                    onClick={() => onMarksChange(qKey, val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )
          ) : null}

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
                  ? isEssayPaper
                    ? t("Hide Model Essay")
                    : t("Hide Model Answer")
                  : isEssayPaper
                    ? t("Show Model Essay")
                    : t("Show Model Answer")
                : entry?.found === false
                  ? isEssayPaper
                    ? x.y === 2026
                      ? t("SuperKalam 2026 Essays")
                      : x.y !== null && x.y < 2013
                        ? t("Not Available")
                        : t("AnantamIAS Archive")
                    : t("Search on SuperKalam")
                  : isEssayPaper
                    ? t("Model Essay")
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
          (() => {
            const isPre2013Essay = isEssayPaper && x.y !== null && x.y < 2013;
            const isSuperKalamEssay =
              isEssayPaper &&
              (x.y === 2026 ||
                Boolean(entry.source?.toLowerCase().includes("superkalam")));
            const isAnantamEssay =
              isEssayPaper && !isSuperKalamEssay && !isPre2013Essay;
            return (
              <div className="m-ans-panel" aria-live="polite">
                {entry.loading ? (
                  <div className="m-ans-loading">
                    {isSuperKalamEssay
                      ? t("Fetching 2026 model essay from SuperKalam…")
                      : isAnantamEssay
                        ? t("Fetching model essay, outline & anchors from AnantamIAS…")
                        : t(
                            "Searching SuperKalam repository for authentic model answer & diagram…"
                          )}
                  </div>
                ) : entry.found === false ? (
                  <div className="m-ans-notfound">
                    <div className="m-ans-notfound-text">
                      <strong>
                        {isPre2013Essay
                          ? t("Model essay not available for 2007–2012")
                          : isSuperKalamEssay
                            ? t("No exact match in SuperKalam 2026 Essay archive")
                            : isAnantamEssay
                              ? t("Not available in AnantamIAS Essay archive")
                              : t("No exact match in SuperKalam repository")}
                      </strong>
                      <p>
                        {translatedEntryError ||
                          (isPre2013Essay
                            ? t("Model essays are available from 2013 onwards.")
                            : isSuperKalamEssay
                              ? t("This 2026 Essay topic could not be matched on SuperKalam.")
                              : isAnantamEssay
                                ? t(
                                    "Model essays are available for 2013–2025 (AnantamIAS) and 2026 (SuperKalam)."
                                  )
                                : t(
                                    "This question could not be directly matched in SuperKalam's indexed PYQ database."
                                  ))}
                      </p>
                    </div>
                    {!isPre2013Essay && entry.searchUrl ? (
                      <a
                        href={entry.searchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="m-ans-notfound-link"
                      >
                        {isSuperKalamEssay
                          ? t("Browse 2026 Essays on SuperKalam ↗")
                          : isAnantamEssay
                            ? t("Browse Essay PYQs on AnantamIAS ↗")
                            : t("Search Question on SuperKalam ↗")}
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
                          {isAnantamEssay
                            ? t("Open AnantamIAS ↗")
                            : t("Search on SuperKalam ↗")}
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
                ) : entry.clarification ? (
                  <div className="m-ans-clarify">{translatedClarification}</div>
                ) : entry.answer ? (
                  <>
                    <div className="m-ans-head">
                      <span className="m-ans-meta">
                        <span className="m-ans-badge">
                          {isSuperKalamEssay
                            ? t("SuperKalam Model Essay")
                            : isAnantamEssay
                              ? t("AnantamIAS Model Essay")
                              : t("SuperKalam Solution")}
                        </span>
                        {entry.meta?.paperLabel ? ` · ${t(entry.meta.paperLabel)}` : ""}
                        {entry.meta?.marksLabel ? ` · ${entry.meta.marksLabel}` : ""}
                      </span>
                      <div className="m-ans-tools">
                        {entry.sourceUrl || entry.superKalamUrl ? (
                          <a
                            href={entry.sourceUrl || entry.superKalamUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="m-ans-act m-ans-ext-link"
                            title={
                              isAnantamEssay
                                ? "Open essay on AnantamIAS in new tab"
                                : isSuperKalamEssay
                                  ? "Open essay on SuperKalam in new tab"
                                  : "Open question on SuperKalam in new tab"
                            }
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
                      superKalamUrl={entry.superKalamUrl}
                      sourceUrl={entry.sourceUrl}
                      sourceName={
                        isSuperKalamEssay
                          ? "SuperKalam (superkalam.com) Model Essay"
                          : isAnantamEssay
                            ? "AnantamIAS (anantamias.com) Model Essay"
                            : "SuperKalam (superkalam.com) Question Solution"
                      }
                    />
                  </>
                ) : null}
              </div>
            );
          })()
        ) : null}
      </div>
    </article>
  );
};

export const MainsView: React.FC = () => {
  const { apiBaseUrl, apiUrl } = useApiConfig();
  const { lang, t, tr, requestTranslations } = useTranslation();

  const items: MainsItem[] = useMemo(
    () =>
      [...MD, ...LANGUAGE_PAPERS_QUESTIONS].map((a) => ({
        p: a[0],
        s: a[1],
        tn: a[2],
        th: a[3],
        st: a[4],
        y: a[5],
        q: a[6],
        n: a[7],
        g: a[8],
        dup: a[9],
        f: {
          yr: a[5] == null ? "none" : String(a[5]),
          paper: a[0],
          s: a[1],
          tk: `${a[1]}|${a[2]}`,
          sk: `${a[1]}|${a[2]}|${a[4]}`
        },
        hay: `${a[6]} ${a[4]} ${a[3]} ${a[1]}`.toLowerCase(),
        no: 0
      })),
    []
  );

  const [filters, setFilters] = useState<Record<FilterKey, string>>({
    yr: "",
    paper: "",
    s: "",
    tk: "",
    sk: ""
  });
  const [query, setQuery] = useState("");
  const [dlStatus, setDlStatus] = useState<DlStatus | null>(null);
  const [downloading, setDownloading] = useState(false);

  const [marksChoices, setMarksChoices] = useState<Record<string, MarksChoice>>({});
  const [answers, setAnswers] = useState<Record<string, ModelAnswerEntry>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [fetchingAllProgress, setFetchingAllProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);

  const clearBtnRef = useRef<HTMLButtonElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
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

  const qLower = query.trim().toLowerCase();

  // Two-pass self-consistent cascading filter state
  const { effectiveFilters, selectOptions } = useMemo(() => {
    const f = { ...filters };
    const matches = (x: MainsItem, skip: FilterKey | null) => {
      for (const k of KEYS) {
        if (k !== skip && f[k] && x.f[k] !== f[k]) return false;
      }
      if (!qLower) return true;
      if (x.hay.includes(qLower)) return true;
      if (lang !== "en") {
        const hayTx = `${tr(x.q)} ${tr(x.st)} ${tr(x.th)} ${t(x.s)}`.toLowerCase();
        return hayTx.includes(qLower);
      }
      return false;
    };

    const opts = {} as Record<
      FilterKey,
      Array<{ value: string; label: string; rawName: string; extra?: string; count: number }>
    >;

    for (let pass = 0; pass < 2; pass++) {
      for (const k of KEYS) {
        const groups = new Map<string, MainsItem[]>();
        for (const x of items) {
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
          const count: Record<string, number> = {};
          groups.forEach((arr) => {
            const l = LAB[k](arr[0]);
            count[l] = (count[l] || 0) + 1;
          });
          const full = (g: [string, MainsItem[]]) => {
            const x = g[1][0];
            let l = LAB[k](x);
            if (k === "sk") {
              l = `${x.st} (${x.th} \u2014 ${x.s})`;
            } else if (count[l] > 1) {
              l += ` \u00b7 ${k === "tk" ? x.s : x.th}`;
            }
            return l;
          };
          const sorted = Array.from(groups).sort(
            k === "yr" || k === "paper"
              ? CMP[k]
              : (a, b) => full(a).localeCompare(full(b)) || CMP[k](a, b)
          );
          opts[k] = sorted.map((g) => {
            const x = g[1][0];
            return {
              value: g[0],
              label: full(g),
              rawName: LAB[k](x),
              extra: k === "sk" ? `${x.th} — ${t(x.s)}` : count[LAB[k](x)] > 1 ? (k === "tk" ? t(x.s) : tr(x.th)) : undefined,
              count: g[1].length
            };
          });
        }
      }
    }
    return { effectiveFilters: f, selectOptions: opts };
  }, [filters, items, qLower, lang, tr, t]);

  // Translate small theme/sub-theme dropdown sets automatically when narrowed
  useEffect(() => {
    if (lang === "en") return;
    const toQueue: Array<{ text: string; kind: "ui" }> = [];
    if (selectOptions.tk.length <= 45) {
      selectOptions.tk.forEach((o) => toQueue.push({ text: o.rawName, kind: "ui" }));
    }
    if (selectOptions.sk.length <= 45) {
      selectOptions.sk.forEach((o) => toQueue.push({ text: o.rawName, kind: "ui" }));
    }
    if (toQueue.length > 0) {
      requestTranslations(toQueue);
    }
  }, [lang, selectOptions.tk, selectOptions.sk, requestTranslations]);

  const translateDropdownOptions = (k: FilterKey) => {
    if (lang === "en" || (k !== "tk" && k !== "sk")) return;
    const opts = selectOptions[k] || [];
    if (!opts.length) return;
    requestTranslations(
      opts.slice(0, 120).map((o) => ({ text: o.rawName, kind: "ui" as const }))
    );
  };

  const formatOptionLabel = (
    k: FilterKey,
    opt: { value: string; label: string; rawName: string; count: number }
  ) => {
    if (k === "yr") {
      return opt.rawName === "No year" ? t("No year") : opt.rawName;
    }
    if (k === "paper" || k === "s") {
      return t(opt.rawName);
    }
    if (lang === "en") return opt.label;
    const translatedBase = tr(opt.rawName);
    if (k === "sk") {
      const parts = opt.value.split("|");
      const subj = parts[0] || "";
      const matchItem = items.find((it) => it.f.sk === opt.value);
      if (matchItem) {
        return `${translatedBase} (${tr(matchItem.th)} — ${t(subj)})`;
      }
    }
    if (opt.label.includes(" · ")) {
      const suffix = opt.label.split(" · ").slice(1).join(" · ");
      return `${translatedBase} · ${t(suffix)}`;
    }
    return translatedBase;
  };

  const filtered = useMemo(() => {
    const list = items
      .filter((x) => {
        for (const k of KEYS) {
          if (effectiveFilters[k] && x.f[k] !== effectiveFilters[k]) return false;
        }
        if (!qLower) return true;
        if (x.hay.includes(qLower)) return true;
        if (lang !== "en") {
          const hayTx = `${tr(x.q)} ${tr(x.st)} ${tr(x.th)} ${t(x.s)}`.toLowerCase();
          return hayTx.includes(qLower);
        }
        return false;
      })
      .sort(
        (a, b) =>
          sortYear(a, b) ||
          po(a.p) - po(b.p) ||
          so(a.s) - so(b.s) ||
          (a.p === "Essay" ? a.n - b.n : a.tn - b.tn || a.n - b.n)
      )
      .map((x, idx) => ({ ...x, no: idx + 1 }));
    return list;
  }, [items, effectiveFilters, qLower, lang, tr, t]);

  const gsFiltered = useMemo(
    () => filtered.filter((x) => x.p !== "Essay"),
    [filtered]
  );

  const onlyEssayView = filtered.length > 0 && gsFiltered.length === 0;

  const showEssayPatterns =
    effectiveFilters.paper === "Essay" || onlyEssayView;

  const active = KEYS.some((k) => effectiveFilters[k]) || Boolean(qLower);

  const groupedByYear = useMemo(() => {
    if (!effectiveFilters.yr) return null;
    const gs = new Map<string, MainsItem[]>();
    filtered.forEach((x) => {
      const k =
        x.p === "Essay"
          ? `${x.p}|${getEssaySection(x.y, x.n)}`
          : `${x.p}|${x.s}`;
      let arr = gs.get(k);
      if (!arr) {
        arr = [];
        gs.set(k, arr);
      }
      arr.push(x);
    });
    return Array.from(gs).map((e) => {
      const first = e[1][0];
      const isEssay = first.p === "Essay";
      const pattern = isEssay ? getEssayPattern(first.y) : null;
      return {
        key: e[0],
        paper: first.p,
        subjectOrSection: isEssay ? getEssaySection(first.y, first.n) : first.s,
        subhead: pattern ? pattern.shortBadge : "",
        items: e[1]
      };
    });
  }, [filtered, effectiveFilters.yr]);

  // Translate Essay pattern table cells & subheads when shown
  const essayPatternInputs = useMemo(() => {
    if (!showEssayPatterns) return [];
    const list: string[] = [];
    for (const row of ESSAY_PATTERN_ERAS) {
      list.push(row.pattern, row.marks, row.wordLimit, row.choice);
    }
    if (effectiveFilters.yr) {
      list.push(getEssayPattern(Number(effectiveFilters.yr) || null).instruction);
    }
    return list;
  }, [showEssayPatterns, effectiveFilters.yr]);

  const translatedEssayPatterns = useTranslatedBatch(
    essayPatternInputs,
    "ui",
    showEssayPatterns
  );

  const handleSelectChange = (k: FilterKey, val: string) => {
    setFilters((prev) => ({ ...prev, [k]: val }));
  };

  const handleClear = () => {
    setFilters({ yr: "", paper: "", s: "", tk: "", sk: "" });
    setQuery("");
  };

  const applyBreadcrumb = (x: MainsItem, level: number) => {
    setFilters((prev) => ({
      ...prev,
      paper: x.p,
      s: level >= 1 ? x.s : "",
      tk: level >= 2 ? x.f.tk : "",
      sk: level >= 3 ? x.f.sk : ""
    }));
    clearBtnRef.current?.focus();
    barRef.current?.scrollIntoView({ block: "nearest" });
  };

  const getCardCacheKey = (x: MainsItem) => {
    const qKey = getQuestionKey(x);
    const hint = detectQuestionMarkHint(x.q, x.s);
    const isSitePaper = /^GS-[1-4]$/.test(x.p) || x.p === "Essay";
    const selectedMarks = isSitePaper
      ? "auto"
      : hint ?? (marksChoices[qKey] || "auto");
    return `${qKey}:${isSitePaper ? "site" : selectedMarks}`;
  };

  const handleCancelDownload = () => {
    downloadAbortRef.current?.abort();
    downloadAbortRef.current = null;
    setDownloading(false);
    setDlStatus({ key: "PDF download cancelled." });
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
  }, [filtered, answers, marksChoices]);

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
    const missing: Array<{ item: MainsItem; cacheKey: string }> = [];
    const initialUpdates: Record<string, ModelAnswerEntry> = {};
    let alreadyResolved = 0;

    for (const item of filtered) {
      const cacheKey = getCardCacheKey(item);
      const cur = answers[cacheKey];
      if (cur && !cur.loading && (cur.answer || cur.found === false)) {
        initialUpdates[cacheKey] = { ...cur, open: true };
        alreadyResolved += 1;
      } else if (item.p === "Essay" && item.y !== null && item.y < 2013) {
        initialUpdates[cacheKey] = {
          loading: false,
          open: true,
          found: false,
          error: "Model essays are available from 2013 onwards."
        };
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
                question: item.q,
                paper: item.p,
                subject: item.s,
                theme: item.th,
                subTheme: item.st,
                year: item.y,
                marksMode: "auto",
                questionType:
                  item.p === "Essay"
                    ? "essay"
                    : detectQuestionMarkHint(item.q, item.s) === "20"
                      ? "case_study"
                      : "gs"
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
                source: data.source,
                searchUrl: data.searchUrl,
                error:
                  data.message ||
                  (item.p === "Essay"
                    ? "Not found in AnantamIAS's 2013–2025 Essay archive."
                    : "No exact match found in SuperKalam's indexed database for this question.")
              };
            } else if (data?.answer) {
              entry = {
                loading: false,
                open: true,
                found: true,
                answer: data.answer,
                wordCount: data.wordCount || countWordsPreview(data.answer),
                sources: data.sources,
                source: data.source,
                sourceUrl: data.sourceUrl,
                superKalamUrl: data.superKalamUrl,
                searchUrl: data.searchUrl,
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
            if (err instanceof DOMException && err.name === "AbortError") {
              break;
            }
            setAnswers((prev) => ({
              ...prev,
              [cacheKey]: {
                loading: false,
                open: true,
                error:
                  err instanceof Error
                    ? err.message
                    : "Could not fetch model answer."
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

  const handleDownload = async (includeAnswers: boolean) => {
    if (!filtered.length || downloading) return;

    const papersRaw = Array.from(new Set(filtered.map((x) => x.p))).sort(
      (a, b) => po(a) - po(b) || (a < b ? -1 : 1)
    );
    const onlyEssay = papersRaw.length === 1 && papersRaw[0] === "Essay";
    const hasEssay = papersRaw.includes("Essay");
    const papers = papersRaw.map((p) => (p === "Essay" ? "Essay" : p.replace("GS-", "")));
    const paperLine = onlyEssay
      ? "PAPER I · ESSAY"
      : papers.length === 1
        ? `PAPER ${papers[0]}`
        : `PAPERS ${
            papers.length > 2
              ? `${papers.slice(0, -1).join(", ")} & ${papers[papers.length - 1]}`
              : papers.join(" & ")
          }`;
    const yrs = filtered.map((x) => x.y).filter((y): y is number => y != null);
    const range = yrs.length
      ? Math.min(...yrs) === Math.max(...yrs)
        ? String(yrs[0])
        : `${Math.min(...yrs)}\u2013${Math.max(...yrs)}`
      : "";
    const onlyYear =
      !effectiveFilters.paper &&
      !effectiveFilters.s &&
      !effectiveFilters.tk &&
      !effectiveFilters.sk &&
      !qLower;

    const subjectHeader = onlyEssay
      ? "PAPER I · ESSAY"
      : hasEssay
        ? "ESSAY & GENERAL STUDIES"
        : "GENERAL STUDIES";

    let title: string[];
    let selection = "";
    if (onlyYear) {
      title = [
        `UPSC CSE MAINS ${
          effectiveFilters.yr === "none"
            ? "(YEAR NOT STATED)"
            : effectiveFilters.yr || range
        }`,
        subjectHeader,
        paperLine
      ];
    } else if (onlyEssay) {
      const yrNum = effectiveFilters.yr ? Number(effectiveFilters.yr) : null;
      const essaySub =
        yrNum && !Number.isNaN(yrNum)
          ? getEssayPattern(yrNum).shortBadge
          : range
            ? `TOPICS (${range})`
            : "PREVIOUS YEAR TOPICS";
      title = ["UPSC CSE MAINS", "PAPER I · ESSAY", essaySub];
      const x0 = filtered[0];
      const path = [
        effectiveFilters.tk ? x0.th : "",
        effectiveFilters.sk ? x0.st : ""
      ]
        .filter(Boolean)
        .join(" > ");
      selection = [
        effectiveFilters.yr || "",
        path,
        qLower ? `Search: \u201c${qLower}\u201d` : ""
      ]
        .filter(Boolean)
        .join(" \u00b7 ");
    } else {
      title = ["UPSC CSE MAINS", subjectHeader, paperLine];
      const x0 = filtered[0];
      const path = [
        effectiveFilters.paper ? x0.p : "",
        effectiveFilters.s ? x0.s : "",
        effectiveFilters.tk ? x0.th : "",
        effectiveFilters.sk ? x0.st : ""
      ]
        .filter(Boolean)
        .join(" > ");
      selection = [
        effectiveFilters.yr
          ? effectiveFilters.yr === "none"
            ? "Year not stated"
            : effectiveFilters.yr
          : "",
        path,
        qLower ? `Search: \u201c${qLower}\u201d` : ""
      ]
        .filter(Boolean)
        .join(" \u00b7 ");
    }

    const rawName = onlyYear
      ? `UPSC-CSE-Mains-${effectiveFilters.yr || "All-Years"}-${papers.join("-")}`
      : `UPSC-CSE-Mains-${[
          effectiveFilters.yr,
          effectiveFilters.paper,
          effectiveFilters.s !== effectiveFilters.paper ? effectiveFilters.s : "",
          effectiveFilters.tk,
          effectiveFilters.sk,
          qLower ? `search-${qLower}` : ""
        ]
          .filter(Boolean)
          .join("-")}`;
    const suffix = includeAnswers ? "-Answers" : "";
    const fileName = `${rawName
      .replace(/[^A-Za-z0-9]+/g, "-")
      .replace(/-+$/, "")
      .slice(0, 112)}${suffix}.pdf`;

    downloadAbortRef.current?.abort();
    const controller = new AbortController();
    downloadAbortRef.current = controller;

    setDownloading(true);
    setDlStatus(
      includeAnswers
        ? {
            key: "Fetching {kind} ({done}/{total})...",
            vars: {
              kind: onlyEssayView ? t("model essays") : t("model answers"),
              done: 0,
              total: filtered.length
            }
          }
        : { key: "Preparing PDF..." }
    );

    try {
      await new Promise((r) => setTimeout(r, 30));

      const fetchedEntries = new Map<string, ModelAnswerEntry>();

      if (includeAnswers) {
        const missing: Array<{ item: MainsItem; cacheKey: string }> = [];
        for (const item of filtered) {
          const cacheKey = getCardCacheKey(item);
          const cached = answers[cacheKey];
          if (cached && !cached.loading && (cached.answer || cached.found === false)) {
            fetchedEntries.set(cacheKey, cached);
          } else if (item.p === "Essay" && item.y !== null && item.y < 2013) {
            fetchedEntries.set(cacheKey, {
              loading: false,
              open: false,
              found: false,
              error: "Model essays are available from 2013 onwards."
            });
          } else {
            missing.push({ item, cacheKey });
          }
        }

        let completed = filtered.length - missing.length;
        if (missing.length > 0) {
          setDlStatus({
            key: "Fetching {kind} ({done}/{total})...",
            vars: {
              kind: onlyEssayView ? t("model essays") : t("model answers"),
              done: completed,
              total: filtered.length
            }
          });
          const queue = [...missing];
          const newEntries: Record<string, ModelAnswerEntry> = {};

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
                      question: item.q,
                      paper: item.p,
                      subject: item.s,
                      theme: item.th,
                      subTheme: item.st,
                      year: item.y,
                      marksMode: "auto",
                      questionType:
                        item.p === "Essay"
                          ? "essay"
                          : detectQuestionMarkHint(item.q, item.s) === "20"
                            ? "case_study"
                            : "gs"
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
                      source: data.source,
                      sourceUrl: data.sourceUrl,
                      superKalamUrl: data.superKalamUrl,
                      searchUrl: data.searchUrl,
                      meta: data.meta
                    };
                    fetchedEntries.set(cacheKey, entry);
                    newEntries[cacheKey] = entry;
                  } else if (res.ok && data?.found === false) {
                    const entry: ModelAnswerEntry = {
                      loading: false,
                      open: false,
                      found: false,
                      source: data.source,
                      searchUrl: data.searchUrl,
                      error: data.message
                    };
                    fetchedEntries.set(cacheKey, entry);
                    newEntries[cacheKey] = entry;
                  }
                } catch {
                  // Ignore single-item error unless aborted
                } finally {
                  completed += 1;
                  if (!controller.signal.aborted) {
                    setDlStatus({
                      key: "Fetching {kind} ({done}/{total})...",
                      vars: {
                        kind: onlyEssayView ? t("model essays") : t("model answers"),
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

          if (controller.signal.aborted) return;

          if (Object.keys(newEntries).length > 0) {
            setAnswers((prev) => {
              const merged = { ...prev };
              for (const [k, v] of Object.entries(newEntries)) {
                merged[k] = { ...v, open: prev[k]?.open ?? false };
              }
              return merged;
            });
          }
        }
      }

      if (controller.signal.aborted) return;

      const toPdfItem = (item: MainsItem): MainsPdfItem => {
        const patternNote =
          item.p === "Essay"
            ? `${getEssaySection(item.y, item.n)} · ${getEssayPattern(item.y).shortBadge}`
            : undefined;
        if (!includeAnswers) {
          return { ...item, patternNote };
        }
        const entry = fetchedEntries.get(getCardCacheKey(item));
        return {
          ...item,
          patternNote,
          answer: entry?.answer,
          marks: entry?.meta?.marks ?? null,
          wordCount: entry?.wordCount,
          found: entry?.found
        };
      };

      const groups = groupedByYear
        ? groupedByYear.map((g) => ({
            head: {
              name: g.subhead
                ? `${g.paper} · ${g.subjectOrSection}  (${g.subhead})`
                : `${g.paper} · ${g.subjectOrSection}`
            },
            items: g.items.map(toPdfItem)
          }))
        : [{ head: null, items: filtered.map(toPdfItem) }];

      let images;
      if (includeAnswers) {
        setDlStatus({ key: "Preparing PDF & loading diagrams..._mains" });
        images = await preloadMainsImages(groups, controller.signal, apiBaseUrl);
        if (controller.signal.aborted) return;
      }

      const branding = await preloadPdfBranding(apiBaseUrl);
      if (controller.signal.aborted) return;

      setDlStatus({ key: "Building PDF..." });
      const doc = buildMains({
        title,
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

  const handleCancelGeneration = (cacheKey: string) => {
    const controller = abortControllersRef.current[cacheKey];
    if (controller) {
      controller.abort();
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

  const requestModelAnswer = async (params: {
    cacheKey: string;
    question: string;
    paper: string;
    subject?: string;
    theme?: string;
    subTheme?: string;
    year?: number | null;
    marksMode: string;
    questionType?: string;
    passage?: string;
  }) => {
    const prevController = abortControllersRef.current[params.cacheKey];
    if (prevController) {
      prevController.abort();
    }
    const controller = new AbortController();
    abortControllersRef.current[params.cacheKey] = controller;

    const updateEntry = (entry: ModelAnswerEntry) => {
      setAnswers((prev) => ({ ...prev, [params.cacheKey]: entry }));
    };

    updateEntry({ loading: true, open: true });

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
          question: params.question,
          paper: params.paper,
          subject: params.subject || "",
          theme: params.theme || "",
          subTheme: params.subTheme || "",
          year: params.year ?? null,
          marksMode: params.marksMode,
          questionType: params.questionType || "auto",
          passage: params.passage || ""
        })
      });

      const rawText = await res.text();
      let data: {
        status?: string;
        found?: boolean;
        message?: string;
        error?: string;
        answer?: string;
        wordCount?: number;
        sources?: Array<{ title: string; uri: string }>;
        source?: string;
        sourceUrl?: string;
        superKalamUrl?: string;
        searchUrl?: string;
        meta?: ModelAnswerMeta;
      } | null = null;

      try {
        data = rawText ? JSON.parse(rawText) : null;
      } catch {
        if (rawText.trimStart().startsWith("<")) {
          throw new Error(
            `The server returned an HTML page instead of JSON (HTTP ${res.status}). Refresh the preview tab and try again.`
          );
        }
        throw new Error(
          `Unexpected server response (HTTP ${res.status}). Please try again.`
        );
      }

      if (!res.ok) {
        throw new Error(data?.error || `Request failed (${res.status})`);
      }

      if (data?.found === false) {
        updateEntry({
          loading: false,
          open: true,
          found: false,
          source: data.source,
          searchUrl: data.searchUrl,
          error:
            data.message ||
            (params.paper === "Essay" || params.questionType === "essay"
              ? "Not found in AnantamIAS's 2013–2025 Essay archive."
              : "No exact match found in SuperKalam's indexed database for this question.")
        });
        return;
      }

      if (data?.status === "clarification") {
        updateEntry({
          loading: false,
          open: true,
          clarification: data.message
        });
        return;
      }

      if (!data?.answer) {
        throw new Error("Empty model answer received. Please try again.");
      }

      updateEntry({
        loading: false,
        open: true,
        found: true,
        answer: data.answer,
        wordCount: data.wordCount || countWordsPreview(data.answer),
        sources: data.sources,
        source: data.source,
        sourceUrl: data.sourceUrl,
        superKalamUrl: data.superKalamUrl,
        searchUrl: data.searchUrl,
        meta: data.meta
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      updateEntry({
        loading: false,
        open: true,
        error:
          err instanceof Error
            ? err.message
            : "Could not generate model answer."
      });
    } finally {
      if (abortControllersRef.current[params.cacheKey] === controller) {
        delete abortControllersRef.current[params.cacheKey];
      }
    }
  };

  const handleCopyAnswer = async (key: string, text?: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((cur) => (cur === key ? null : cur));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleGenerateForCard = (x: MainsItem, forceRegenerate = false) => {
    const qKey = getQuestionKey(x);
    const isEssayPaper = x.p === "Essay";
    const hint = isEssayPaper ? null : detectQuestionMarkHint(x.q, x.s);
    const isSitePaper = /^GS-[1-4]$/.test(x.p) || isEssayPaper;
    const selectedMarks = isSitePaper
      ? "auto"
      : hint ?? (marksChoices[qKey] || "auto");
    const cacheKey = `${qKey}:${isSitePaper ? "site" : selectedMarks}`;
    const existing = answers[cacheKey];

    if (
      !forceRegenerate &&
      existing &&
      !existing.loading &&
      (existing.answer || existing.found === false)
    ) {
      setAnswers((prev) => ({
        ...prev,
        [cacheKey]: { ...existing, open: !existing.open }
      }));
      return;
    }

    if (existing?.loading) return;

    void requestModelAnswer({
      cacheKey,
      question: x.q,
      paper: x.p,
      subject: x.s,
      theme: x.th,
      subTheme: x.st,
      year: x.y,
      marksMode: selectedMarks,
      questionType: isEssayPaper ? "essay" : hint === "20" ? "case_study" : "gs"
    });
  };

  const handleMarksChange = (qKey: string, val: MarksChoice) => {
    setMarksChoices((prev) => ({ ...prev, [qKey]: val }));
  };

  const handleCollapseAnswer = (cacheKey: string) => {
    setAnswers((prev) => {
      const cur = prev[cacheKey];
      if (!cur) return prev;
      return { ...prev, [cacheKey]: { ...cur, open: false } };
    });
  };

  const renderCard = (x: MainsItem) => {
    const qKey = getQuestionKey(x);
    const isEssayPaper = x.p === "Essay";
    const isGsPaper = /^GS-[1-4]$/.test(x.p);
    const isSitePaper = isGsPaper || isEssayPaper;
    const hint = isEssayPaper ? null : detectQuestionMarkHint(x.q, x.s);
    const selectedMarks: MarksChoice =
      hint === "10" || hint === "15" ? hint : marksChoices[qKey] || "auto";
    const activeMarksParam = isSitePaper ? "site" : (hint ?? selectedMarks);
    const cacheKey = `${qKey}:${activeMarksParam}`;

    return (
      <MainsQuestionCard
        key={qKey}
        item={x}
        marksChoice={marksChoices[qKey]}
        entry={answers[cacheKey]}
        copiedKey={copiedKey}
        onApplyBreadcrumb={applyBreadcrumb}
        onMarksChange={handleMarksChange}
        onGenerateForCard={handleGenerateForCard}
        onCancelGeneration={handleCancelGeneration}
        onCopyAnswer={handleCopyAnswer}
        onCollapseAnswer={handleCollapseAnswer}
      />
    );
  };

  const qLabel = filtered.length
    ? t("Download Questions Only ({count})", { count: filtered.length })
    : t("Download Questions Only");
  const aLabel = filtered.length
    ? onlyEssayView
      ? t("Download Model Essays ({count})", { count: filtered.length })
      : t("Download Model Answers & Diagrams ({count})", { count: filtered.length })
    : onlyEssayView
      ? t("Download Model Essays")
      : t("Download Model Answers & Diagrams");

  const dlMsgText = dlStatus ? t(dlStatus.key, dlStatus.vars) : "";

  return (
    <div
      className="view"
      id="view-mains"
      role="tabpanel"
      aria-labelledby="tab-mains"
    >
      <header>
        <h2 className="vh">{t("UPSC Mains: Previous Year Questions, 2007–2026")}</h2>
        <p className="lede">{t("mainsLede")}</p>
      </header>

      <section className="card" aria-label={t("Mains question explorer")}>
        <div className="m-bar" ref={barRef}>
          <div className="m-filters">
            {KEYS.map((k) => {
              const opts = selectOptions[k] || [];
              return (
                <label key={k}>
                  {t(LABELS[k].labelKey)}
                  <select
                    value={effectiveFilters[k]}
                    onFocus={() => translateDropdownOptions(k)}
                    onMouseDown={() => translateDropdownOptions(k)}
                    onChange={(e) => handleSelectChange(k, e.target.value)}
                  >
                    <option value="">
                      {t(LABELS[k].allKey)} ({opts.length})
                    </option>
                    {opts.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {formatOptionLabel(k, opt)} ({opt.count})
                      </option>
                    ))}
                  </select>
                </label>
              );
            })}
          </div>
          <div className="m-row2">
            <input
              type="search"
              placeholder={t("Search questions")}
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
                total: items.length
              })}
            </span>
          </div>
        </div>

        <div className="dl-bar">
          <button
            type="button"
            className="dl-btn"
            disabled={!filtered.length || downloading}
            onClick={() => handleDownload(false)}
          >
            {qLabel}
          </button>
          <button
            type="button"
            className="dl-btn-sec"
            disabled={!filtered.length || downloading}
            onClick={() => handleDownload(true)}
          >
            {aLabel}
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
                    label: onlyEssayView
                      ? t("All Model Essays")
                      : t("All Model Answers"),
                    done: fetchingAllProgress.done,
                    total: fetchingAllProgress.total
                  })
                : allFilteredExpanded
                  ? onlyEssayView
                    ? t("Hide All Model Essays")
                    : t("Hide All Model Answers")
                  : onlyEssayView
                    ? t("All Model Essays")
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
              onClick={handleCancelDownload}
            >
              {t("Cancel")}
            </button>
          ) : null}
          <span className="dl-msg" role="status">
            {dlMsgText}
          </span>
        </div>

        {showEssayPatterns ? (
          <details
            className="m-essay-patterns"
            open={effectiveFilters.paper === "Essay" && !effectiveFilters.yr}
          >
            <summary className="m-essay-patterns-sum">
              <span>
                {t("Paper I · Essay — Marks & Pattern Evolution (2007–2026)")}
              </span>
              <span className="m-essay-patterns-hint">
                {effectiveFilters.yr
                  ? translatedEssayPatterns[ESSAY_PATTERN_ERAS.length * 4] ||
                    getEssayPattern(Number(effectiveFilters.yr) || null).instruction
                  : t("5 pattern eras across 20 years (138 topics)")}
              </span>
            </summary>
            <div className="m-essay-table-wrap">
              <table className="m-ans-table m-essay-table">
                <thead>
                  <tr>
                    <th>{t("Years")}</th>
                    <th>{t("Section Structure")}</th>
                    <th>{t("Marks")}</th>
                    <th>{t("Word Limit")}</th>
                    <th>{t("Requirement")}</th>
                  </tr>
                </thead>
                <tbody>
                  {ESSAY_PATTERN_ERAS.map((row, rIdx) => {
                    const base = rIdx * 4;
                    return (
                      <tr key={row.era}>
                        <td>
                          <strong>{row.era}</strong>
                        </td>
                        <td>{translatedEssayPatterns[base] || row.pattern}</td>
                        <td>{translatedEssayPatterns[base + 1] || row.marks}</td>
                        <td>{translatedEssayPatterns[base + 2] || row.wordLimit}</td>
                        <td>{translatedEssayPatterns[base + 3] || row.choice}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </details>
        ) : null}

        <div className="m-root">
          {!filtered.length ? (
            <p className="m-empty">
              {t("No questions match. Clear the filters or change the search.")}
            </p>
          ) : groupedByYear ? (
            groupedByYear.map((g) => (
              <section className="m-grp" key={g.key}>
                <h3 className="m-gh">
                  <b>
                    {t(g.paper)} · {t(g.subjectOrSection)}
                    {g.subhead ? (
                      <small className="m-gh-sub"> · {tr(g.subhead)}</small>
                    ) : null}
                  </b>
                  <span>
                    {g.items.length}{" "}
                    {g.items.length === 1 ? t("question") : t("questions")}
                  </span>
                </h3>
                {g.items.map(renderCard)}
              </section>
            ))
          ) : (
            filtered.map(renderCard)
          )}
        </div>

        <div className="dl-bar">
          <button
            type="button"
            className="dl-btn"
            disabled={!filtered.length || downloading}
            onClick={() => handleDownload(false)}
          >
            {qLabel}
          </button>
          <button
            type="button"
            className="dl-btn-sec"
            disabled={!filtered.length || downloading}
            onClick={() => handleDownload(true)}
          >
            {aLabel}
          </button>
          {downloading ? (
            <button
              type="button"
              className="m-cancel-btn"
              onClick={handleCancelDownload}
            >
              {t("Cancel")}
            </button>
          ) : null}
          <span className="dl-msg" role="status">
            {dlMsgText}
          </span>
        </div>
      </section>
    </div>
  );
};
