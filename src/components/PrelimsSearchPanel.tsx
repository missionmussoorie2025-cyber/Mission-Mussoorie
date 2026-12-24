import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { useTranslation } from "../contexts/TranslationContext";
import { CSAT_QDATA, CSAT_SUBJECTS } from "../data/csatPrelims";
import {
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
import type { ExplanationImage } from "./ExplanationBlock";
import {
  PrelimsQuestionCard,
  type OptionLetter,
  type YearState
} from "./PrelimsView";

export type PrelimsPaperId = "gs" | "csat";

interface SearchResultItem {
  paperId: PrelimsPaperId;
  year: string;
  q: PrelimsQuestion;
}

interface PrelimsSearchPanelProps {
  activePaper: PrelimsPaperId;
  apiBaseUrl: string;
  getYearState: (paperId: PrelimsPaperId, year: string) => YearState;
  onSelectOption: (
    paperId: PrelimsPaperId,
    year: string,
    q: PrelimsQuestion,
    letter: OptionLetter
  ) => void;
  onToggleExplanation: (
    paperId: PrelimsPaperId,
    year: string,
    qNum: number
  ) => void;
  onImageClick: (img: ExplanationImage) => void;
}

function buildName2Key(subjects: Record<string, [string, string]>) {
  const map: Record<string, string> = {};
  Object.keys(subjects).forEach((k) => {
    map[subjects[k][0]] = k;
  });
  return map;
}

const GS_NAME2KEY = buildName2Key(GS_SUBJECTS);
const CSAT_NAME2KEY = buildName2Key(CSAT_SUBJECTS);

const PAGE_BATCH = 20;

export const PrelimsSearchPanel: React.FC<PrelimsSearchPanelProps> = ({
  activePaper,
  apiBaseUrl,
  getYearState,
  onSelectOption,
  onToggleExplanation,
  onImageClick
}) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<"current" | "both">("current");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [yearFilter, setYearFilter] = useState<string>("all");
  const [visibleLimit, setVisibleLimit] = useState(PAGE_BATCH);
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [dlStatus, setDlStatus] = useState<{
    key: string;
    vars?: Record<string, string | number>;
  } | null>(null);

  // Build searchable corpus cleanly for both papers
  const allIndexedItems = useMemo(() => {
    const items: Array<SearchResultItem & { haystack: string }> = [];

    const addFromPaper = (
      paperId: PrelimsPaperId,
      qdata: Record<string, PrelimsQuestion[]>
    ) => {
      Object.entries(qdata).forEach(([year, qs]) => {
        if (!Array.isArray(qs)) return;
        qs.forEach((q) => {
          const haystack = [
            year,
            `q${q.n}`,
            String(q.n),
            q.s,
            q.tp,
            q.mt,
            q.d,
            q.f,
            q.t,
            ...(q.o || []),
            q.e || ""
          ]
            .join(" ")
            .toLowerCase();
          items.push({ paperId, year, q, haystack });
        });
      });
    };

    addFromPaper("gs", GS_QDATA);
    addFromPaper("csat", CSAT_QDATA);

    items.sort((a, b) => {
      if (a.year !== b.year) return Number(b.year) - Number(a.year);
      if (a.paperId !== b.paperId) return a.paperId === "gs" ? -1 : 1;
      return a.q.n - b.q.n;
    });

    return items;
  }, []);

  const targetPapers = useMemo<PrelimsPaperId[]>(
    () => (scope === "both" ? ["gs", "csat"] : [activePaper]),
    [scope, activePaper]
  );

  const availableSubjects = useMemo(() => {
    const set = new Set<string>();
    if (targetPapers.includes("gs")) {
      Object.values(GS_SUBJECTS).forEach(([label]) => set.add(label));
    }
    if (targetPapers.includes("csat")) {
      Object.values(CSAT_SUBJECTS).forEach(([label]) => set.add(label));
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [targetPapers]);

  const availableYears = useMemo(() => {
    const set = new Set<string>();
    allIndexedItems.forEach((item) => {
      if (targetPapers.includes(item.paperId)) {
        set.add(item.year);
      }
    });
    return Array.from(set).sort((a, b) => Number(b) - Number(a));
  }, [allIndexedItems, targetPapers]);

  const effectiveSubjectFilter =
    subjectFilter === "all" || availableSubjects.includes(subjectFilter)
      ? subjectFilter
      : "all";

  const isSearchActive =
    query.trim().length > 0 ||
    effectiveSubjectFilter !== "all" ||
    yearFilter !== "all";

  const matches = useMemo<SearchResultItem[]>(() => {
    if (!isSearchActive) return [];
    const terms = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    return allIndexedItems.filter((item) => {
      if (!targetPapers.includes(item.paperId)) return false;
      if (yearFilter !== "all" && item.year !== yearFilter) return false;
      if (effectiveSubjectFilter !== "all" && item.q.s !== effectiveSubjectFilter) {
        return false;
      }
      if (terms.length > 0) {
        for (const term of terms) {
          if (!item.haystack.includes(term)) return false;
        }
      }
      return true;
    });
  }, [
    isSearchActive,
    query,
    allIndexedItems,
    targetPapers,
    yearFilter,
    effectiveSubjectFilter
  ]);

  const distinctYearsMatched = useMemo(() => {
    const yrs = new Set<string>();
    matches.forEach((m) => yrs.add(m.year));
    return yrs.size;
  }, [matches]);

  const hasAnyAnswers = useMemo(
    () => matches.some((m) => Boolean(m.q.a || m.q.e)),
    [matches]
  );

  const visibleMatches = useMemo(
    () => matches.slice(0, visibleLimit),
    [matches, visibleLimit]
  );

  const handleClear = () => {
    setQuery("");
    setSubjectFilter("all");
    setYearFilter("all");
    setVisibleLimit(PAGE_BATCH);
    setDlStatus(null);
  };

  const handleDownloadPdf = async (includeAnswers: boolean) => {
    if (!matches.length) return;

    const styleRoot =
      document.querySelector(".lighthouse-embed-root") ||
      document.documentElement;
    const computed = getComputedStyle(styleRoot);

    const getColor = (paperId: PrelimsPaperId, subjName: string) => {
      const subjects: Record<string, [string, string]> =
        paperId === "gs" ? GS_SUBJECTS : CSAT_SUBJECTS;
      const n2k = paperId === "gs" ? GS_NAME2KEY : CSAT_NAME2KEY;
      const k = n2k[subjName];
      const token = k ? subjects[k]?.[1] : undefined;
      const val = token ? computed.getPropertyValue(token) : "";
      return hex(val.trim() || "#1c3556");
    };

    const items = matches.map(({ paperId, year, q }) => ({
      ...q,
      year,
      color: getColor(paperId, q.s)
    }));

    const pdfGroups = [{ head: null, items }];
    const scopeTitle =
      scope === "both"
        ? "GS PAPER I & CSAT (PAPER II)"
        : activePaper === "gs"
          ? "GENERAL STUDIES PAPER I"
          : "CSAT (PAPER II)";

    const queryLabel = query.trim() ? `“${query.trim()}”` : "Filtered PYQs";
    const selectionParts = [queryLabel];
    if (effectiveSubjectFilter !== "all") selectionParts.push(effectiveSubjectFilter);
    if (yearFilter !== "all") selectionParts.push(yearFilter);

    const safeSlug = (query.trim() || effectiveSubjectFilter || "Search")
      .replace(/[^A-Za-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 32) || "Search";
    const fileName = `UPSC-Prelims-Search-${safeSlug}${includeAnswers ? "-Answers" : ""}.pdf`;

    setDownloading(true);
    setDlStatus({
      key: includeAnswers
        ? "Preparing PDF & loading diagrams..."
        : "Preparing PDF..."
    });

    try {
      await new Promise((r) => setTimeout(r, 30));
      const [images, branding] = await Promise.all([
        preloadPrelimsImages(pdfGroups, apiBaseUrl, includeAnswers),
        preloadPdfBranding(apiBaseUrl)
      ]);
      const doc = buildPrelims({
        title: ["UPSC CSE PRELIMS · SEARCH", scopeTitle],
        selection: selectionParts.join(" · "),
        count: items.length,
        groups: pdfGroups,
        includeAnswers,
        images,
        branding
      });
      await savePdf(fileName, doc);
      setDownloading(false);
      setDlStatus({ key: "Saved {fileName}", vars: { fileName } });
    } catch (e) {
      const msg = e instanceof Error ? `: ${e.message}` : ".";
      setDownloading(false);
      setDlStatus({ key: "Could not save the PDF{msg}", vars: { msg } });
    }
  };

  return (
    <section
      className="prelims-search-card card"
      aria-label={t("Search Prelims questions")}
    >
      <div className="prelims-search-bar">
        <div className="prelims-search-input-wrap">
          <Search className="prelims-search-icon" size={17} aria-hidden="true" />
          <input
            type="search"
            className="prelims-search-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleLimit(PAGE_BATCH);
              setDlStatus(null);
            }}
            placeholder={t(
              "Search questions, topics, options, explanations, or year (e.g. monetary policy, 2023 Q12)..."
            )}
            aria-label={t("Search Prelims questions")}
          />
          {query && (
            <button
              type="button"
              className="prelims-search-clear"
              onClick={() => {
                setQuery("");
                setVisibleLimit(PAGE_BATCH);
              }}
              aria-label={t("Clear search")}
              title={t("Clear search")}
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="prelims-search-filters">
          <select
            className="prelims-search-select"
            value={scope}
            onChange={(e) => {
              setScope(e.target.value as "current" | "both");
              setVisibleLimit(PAGE_BATCH);
            }}
            aria-label={t("Search paper scope")}
          >
            <option value="current">
              {activePaper === "gs"
                ? t("Paper I · GS Only")
                : t("Paper II · CSAT Only")}
            </option>
            <option value="both">{t("Both Papers (GS + CSAT)")}</option>
          </select>

          <select
            className="prelims-search-select"
            value={effectiveSubjectFilter}
            onChange={(e) => {
              setSubjectFilter(e.target.value);
              setVisibleLimit(PAGE_BATCH);
            }}
            aria-label={t("Filter by subject")}
          >
            <option value="all">{t("All Subjects")}</option>
            {availableSubjects.map((subj) => (
              <option key={subj} value={subj}>
                {t(subj)}
              </option>
            ))}
          </select>

          <select
            className="prelims-search-select"
            value={yearFilter}
            onChange={(e) => {
              setYearFilter(e.target.value);
              setVisibleLimit(PAGE_BATCH);
            }}
            aria-label={t("Filter by year")}
          >
            <option value="all">{t("All Years (2011–2026)")}</option>
            {availableYears.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>

          {isSearchActive && (
            <button
              type="button"
              className="vbtn"
              onClick={handleClear}
            >
              {t("Reset")}
            </button>
          )}
        </div>
      </div>

      {isSearchActive && (
        <div className="prelims-search-results">
          <div className="prelims-search-meta">
            <div className="prelims-search-count" role="status">
              {matches.length === 0
                ? t("No matching questions found.")
                : t("Found {count} questions across {years} years", {
                    count: matches.length,
                    years: distinctYearsMatched
                  })}
            </div>

            {matches.length > 0 && (
              <div className="prelims-search-actions">
                {hasAnyAnswers && (
                  <button
                    type="button"
                    className="vbtn"
                    aria-pressed={showAllAnswers}
                    onClick={() => setShowAllAnswers((v) => !v)}
                  >
                    {showAllAnswers
                      ? t("Hide all explanations")
                      : t("Show all answers & explanations")}
                  </button>
                )}

                <button
                  type="button"
                  className="dl-btn"
                  style={{ minHeight: "34px", padding: "0 12px", fontSize: "13px" }}
                  disabled={downloading}
                  onClick={() => handleDownloadPdf(false)}
                >
                  {t("PDF Questions ({count})", { count: matches.length })}
                </button>

                {hasAnyAnswers && (
                  <button
                    type="button"
                    className="dl-btn-sec"
                    style={{ minHeight: "34px", padding: "0 12px", fontSize: "13px" }}
                    disabled={downloading}
                    onClick={() => handleDownloadPdf(true)}
                  >
                    {t("PDF with Answers")}
                  </button>
                )}

                {dlStatus && (
                  <span className="dl-msg" role="status">
                    {t(dlStatus.key, dlStatus.vars)}
                  </span>
                )}
              </div>
            )}
          </div>

          {matches.length > 0 && (
            <>
              <div className="qs">
                {visibleMatches.map(({ paperId, year, q }) => {
                  const baseSt = getYearState(paperId, year);
                  const mergedSt: YearState = showAllAnswers
                    ? { ...baseSt, showAllAnswers: true }
                    : baseSt;
                  const subjects = paperId === "gs" ? GS_SUBJECTS : CSAT_SUBJECTS;
                  const n2k = paperId === "gs" ? GS_NAME2KEY : CSAT_NAME2KEY;
                  const paperTag =
                    scope === "both"
                      ? paperId === "gs"
                        ? "GS"
                        : "CSAT"
                      : undefined;

                  return (
                    <PrelimsQuestionCard
                      key={`${paperId}-${year}-${q.n}`}
                      year={year}
                      q={q}
                      st={mergedSt}
                      subjects={subjects}
                      name2Key={n2k}
                      showYearBadge
                      paperLabel={paperTag}
                      onSelectOption={(yr, question, letter) =>
                        onSelectOption(paperId, yr, question, letter)
                      }
                      onToggleExplanation={(yr, qNum) =>
                        onToggleExplanation(paperId, yr, qNum)
                      }
                      onImageClick={onImageClick}
                    />
                  );
                })}
              </div>

              {matches.length > visibleLimit && (
                <div className="prelims-search-more">
                  <button
                    type="button"
                    className="dl-btn-sec"
                    onClick={() => setVisibleLimit((prev) => prev + 25)}
                  >
                    {t("Show 25 more ({remaining} remaining)", {
                      remaining: matches.length - visibleLimit
                    })}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
};
