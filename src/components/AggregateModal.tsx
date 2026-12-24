import React, { useState } from "react";
import { useTranslation } from "../contexts/TranslationContext";
import type { PrelimsQuestion } from "../data/lighthousePrelims";
import {
  buildPrelims,
  hex,
  preloadPrelimsImages,
  savePdf
} from "../utils/lighthousePdf";
import { preloadPdfBranding } from "../utils/pdfBranding";
import { PrelimsQuestionCard, type YearState } from "./PrelimsView";
import type { ExplanationImage } from "./ExplanationBlock";

type OptionLetter = "A" | "B" | "C" | "D";

interface Props {
  paper: "gs" | "csat";
  mode: "all" | "recent";
  subjectKey: string | null;
  subjects: Record<string, [string, string]>;
  groups: Array<[string, string[]]>;
  name2Key: Record<string, string>;
  activeData: Record<string, Partial<Record<string, number>>>;
  activeQData: Record<string, PrelimsQuestion[]>;
  years: string[];
  recentYears: string[];
  apiBaseUrl: string;
  pdfPrefix: string;
  pdfPaperLines: string[];
  marksCorrect: number;
  marksWrong: number;
  onClose: () => void;
  onImageClick: (img: ExplanationImage) => void;
}

export const AggregateModal: React.FC<Props> = ({
  paper,
  mode,
  subjectKey,
  subjects,
  groups: activeGroups,
  name2Key,
  activeQData,
  years,
  recentYears,
  apiBaseUrl,
  pdfPrefix,
  pdfPaperLines,
  marksCorrect,
  marksWrong,
  onClose,
  onImageClick
}) => {
  const { t } = useTranslation();
  const targetYears = mode === "recent" ? recentYears : years;

  const [view, setView] = useState<"paper" | "subject">("paper");
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, Record<number, OptionLetter>>
  >({});
  const [openExps, setOpenExps] = useState<
    Record<string, Record<number, boolean>>
  >({});
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [dlStatus, setDlStatus] = useState<{
    key: string;
    vars?: Record<string, string | number>;
  } | null>(null);

  const handleSelectOption = (
    y: string,
    q: PrelimsQuestion,
    letter: OptionLetter
  ) => {
    setSelectedOptions((prev) => {
      const yearMap = prev[y] || {};
      const cur = yearMap[q.n];
      const nextYearMap = { ...yearMap };
      if (cur === letter) {
        delete nextYearMap[q.n];
      } else {
        nextYearMap[q.n] = letter;
      }
      return { ...prev, [y]: nextYearMap };
    });
    setOpenExps((prev) => {
      const yearMap = prev[y] || {};
      const cur = selectedOptions[y]?.[q.n];
      const nextYearMap = { ...yearMap };
      if (cur === letter) {
        delete nextYearMap[q.n];
      } else if (q.a || q.e) {
        nextYearMap[q.n] = true;
      }
      return { ...prev, [y]: nextYearMap };
    });
  };

  const handleToggleExp = (y: string, qNum: number) => {
    setOpenExps((prev) => {
      const yearMap = prev[y] || {};
      const currentlyVisible =
        yearMap[qNum] !== undefined ? yearMap[qNum] : showAllAnswers;
      return { ...prev, [y]: { ...yearMap, [qNum]: !currentlyVisible } };
    });
  };

  const handleToggleShowAll = () => {
    setShowAllAnswers((prev) => !prev);
    setOpenExps({});
  };

  const resetAttempts = () => {
    setSelectedOptions({});
    setOpenExps({});
    setShowAllAnswers(false);
  };

  // Collect all matching questions across target years
  const aggregateItems: Array<{ year: string; q: PrelimsQuestion }> = [];
  targetYears.forEach((y) => {
    const qs = activeQData[y];
    if (!qs) return;
    qs.forEach((q) => {
      const sk = name2Key[q.s];
      if (subjectKey === null || sk === subjectKey) {
        aggregateItems.push({ year: y, q });
      }
    });
  });

  aggregateItems.sort((a, b) => {
    if (a.year !== b.year) return Number(b.year) - Number(a.year);
    return a.q.n - b.q.n;
  });

  const selCount = aggregateItems.length;
  const hasAnyAnswers = aggregateItems.some((item) => Boolean(item.q.a));
  const selHasAnswers = aggregateItems.some((item) =>
    Boolean(item.q.a || item.q.e)
  );

  // Compute live attempt stats across aggregate items
  let attempted = 0;
  let correct = 0;
  let incorrect = 0;
  let netMarks = 0;
  for (const { year, q } of aggregateItems) {
    const pick = selectedOptions[year]?.[q.n];
    if (pick) {
      attempted++;
      if (q.a) {
        if (pick === q.a) {
          correct++;
          netMarks += marksCorrect;
        } else {
          incorrect++;
          if (!(paper === "csat" && q.s === "Decision Making")) {
            netMarks -= marksWrong;
          }
        }
      }
    }
  }

  const handleDownload = async (includeAnswers: boolean) => {
    if (!aggregateItems.length) return;

    const styleRoot =
      document.querySelector(".lighthouse-embed-root") ||
      document.documentElement;
    const computed = getComputedStyle(styleRoot);

    const getColor = (k: string) => {
      const token = subjects[k]?.[1];
      const val = token ? computed.getPropertyValue(token) : "";
      return hex(val.trim() || "#1c3556");
    };

    const mk = ({ year, q }: { year: string; q: PrelimsQuestion }) => ({
      ...q,
      year,
      color: getColor(name2Key[q.s])
    });

    const pdfGroups =
      view === "subject" && subjectKey === null
        ? activeGroups
            .map(([name, gKs]) => ({
              head: { name, color: getColor(gKs[0]) },
              items: aggregateItems
                .filter((item) => gKs.includes(name2Key[item.q.s]))
                .map(mk)
            }))
            .filter((g) => g.items.length > 0)
        : [{ head: null, items: aggregateItems.map(mk) }];

    const rangeLabel = mode === "recent" ? "2020-2026" : "2011-2026";
    const subjectLabel = subjectKey ? subjects[subjectKey][0] : "All Subjects";
    const title = [`UPSC CSE PRELIMS (${rangeLabel})`, ...pdfPaperLines];
    const selection = `${rangeLabel.replace("-", "–")} · ${subjectLabel}`;
    const suffix = includeAnswers ? "-Answers" : "";
    const safeSubject = subjectKey
      ? subjectLabel.replace(/[^A-Za-z0-9]+/g, "-")
      : "All";
    const fileName = `${pdfPrefix}-${rangeLabel}-${safeSubject}${suffix}.pdf`;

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
        title,
        selection,
        count: aggregateItems.length,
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

  const titleText =
    mode === "recent"
      ? subjectKey
        ? t("2020–2026 · {subject} ({count} questions)", {
            subject: t(subjects[subjectKey][0]),
            count: aggregateItems.length
          })
        : t("2020–2026 · All Questions ({count})", {
            count: aggregateItems.length
          })
      : subjectKey
        ? t("All Years (2011–2026) · {subject} ({count} questions)", {
            subject: t(subjects[subjectKey][0]),
            count: aggregateItems.length
          })
        : t("All Years (2011–2026) · All Questions ({count})", {
            count: aggregateItems.length
          });

  const qLabel = selCount
    ? t("Download Questions Only ({count})", { count: selCount })
    : t("Download Questions Only");
  const aLabel = selCount
    ? t("Download Answers & Explanations ({count})", { count: selCount })
    : t("Download Answers & Explanations");
  const dlStatusText = dlStatus ? t(dlStatus.key, dlStatus.vars) : "";

  const renderCard = ({ year, q }: { year: string; q: PrelimsQuestion }) => {
    const ySel = selectedOptions[year] || {};
    const yExp = openExps[year] || {};
    const st: YearState = {
      all: false,
      subjects: subjectKey ? [subjectKey] : Object.keys(subjects),
      view,
      selected: ySel,
      openExp: yExp,
      showAllAnswers,
      downloading,
      dlStatus
    };

    return (
      <div key={`${year}-${q.n}`} className="agg-card">
        <div className="agg-card-head">
          <span className="agg-yr-badge">
            {year} · Q{q.n}
          </span>
          <span className="agg-subj">{t(q.s)}</span>
        </div>
        <PrelimsQuestionCard
          year={year}
          q={q}
          st={st}
          subjects={subjects}
          name2Key={name2Key}
          onSelectOption={handleSelectOption}
          onToggleExplanation={handleToggleExp}
          onImageClick={onImageClick}
        />
      </div>
    );
  };

  return (
    <div
      className="agg-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="agg-dialog">
        <div className="agg-head">
          <div>
            <h2 className="agg-title">{titleText}</h2>
            <p className="agg-sub">
              {t("Viewing combined questions across multiple years together.")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("Close")}
            className="settings-close-btn"
          >
            ✕
          </button>
        </div>

        <div className="agg-toolbar">
          <div className="q-tools" style={{ marginTop: 0 }}>
            {subjectKey === null && (
              <div
                className="q-view"
                role="group"
                aria-label={t("Order of questions")}
              >
                <span>{t("Order")}</span>
                <button
                  type="button"
                  className="vbtn"
                  aria-pressed={view === "paper"}
                  onClick={() => setView("paper")}
                >
                  {t("Year order")}
                </button>
                <button
                  type="button"
                  className="vbtn"
                  aria-pressed={view === "subject"}
                  onClick={() => setView("subject")}
                >
                  {t("By subject")}
                </button>
              </div>
            )}

            {hasAnyAnswers && selCount > 0 && (
              <button
                type="button"
                className="vbtn"
                aria-pressed={showAllAnswers}
                onClick={handleToggleShowAll}
              >
                {showAllAnswers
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
                      {t("Incorrect: {count}", { count: incorrect })}
                    </span>
                    <span className="q-score-muted">
                      {t("Net: {score}", {
                        score: netMarks.toFixed(2).replace(/\.00$/, "")
                      })}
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
                  onClick={resetAttempts}
                >
                  {t("Reset")}
                </button>
              </div>
            )}
          </div>

          <div className="dl-bar" style={{ marginTop: 0 }}>
            <button
              type="button"
              className="dl-btn"
              disabled={!selCount || downloading}
              onClick={() => handleDownload(false)}
            >
              {qLabel}
            </button>
            <button
              type="button"
              className="dl-btn-sec"
              disabled={!selCount || !selHasAnswers || downloading}
              onClick={() => handleDownload(true)}
            >
              {aLabel}
            </button>
            {dlStatusText && (
              <span className="dl-msg" role="status">
                {dlStatusText}
              </span>
            )}
          </div>
        </div>

        <div className="agg-body">
          {aggregateItems.length === 0 ? (
            <p className="agg-empty">
              {t("No questions found for this selection.")}
            </p>
          ) : view === "subject" && subjectKey === null ? (
            activeGroups.map(([name, gKs]) => {
              const list = aggregateItems.filter((item) =>
                gKs.includes(name2Key[item.q.s])
              );
              if (!list.length) return null;
              return (
                <section className="q-grp" key={name}>
                  <h3 className="q-gh">
                    <i
                      style={{
                        backgroundColor: `var(${subjects[gKs[0]][1]})`
                      }}
                    />
                    {t(name)}{" "}
                    <span>
                      {list.length}{" "}
                      {list.length === 1 ? t("question") : t("questions")}
                    </span>
                  </h3>
                  <div className="space-y-4">{list.map(renderCard)}</div>
                </section>
              );
            })
          ) : (
            aggregateItems.map(renderCard)
          )}
        </div>

        <div className="agg-foot">
          <div className="dl-bar" style={{ margin: 0 }}>
            <button
              type="button"
              className="dl-btn"
              disabled={!selCount || downloading}
              onClick={() => handleDownload(false)}
            >
              {qLabel}
            </button>
            <button
              type="button"
              className="dl-btn-sec"
              disabled={!selCount || !selHasAnswers || downloading}
              onClick={() => handleDownload(true)}
            >
              {aLabel}
            </button>
            {dlStatusText && (
              <span className="dl-msg" role="status">
                {dlStatusText}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="agg-close-btn"
          >
            {t("Close")}
          </button>
        </div>
      </div>
    </div>
  );
};
