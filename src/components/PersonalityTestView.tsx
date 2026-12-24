import React, { useEffect, useRef, useState } from "react";
import { jsPDF } from "jspdf";
import {
  countFilledDafFields,
  createBlankDaf,
  createBlankEmploymentEntry,
  type DafEmploymentEntry,
  type DafFormState,
  UPSC_SERVICES_LIST,
  UPSC_ZONE_CADRES
} from "../data/dafSchema";
import { useApiConfig } from "../contexts/ApiConfigContext";
import { useTranslation } from "../contexts/TranslationContext";
import { downloadOfficialUpscDafPdf } from "../utils/officialDafPdf";
import {
  drawPdfSanskritFooter,
  drawPdfWatermark,
  preloadPdfBranding
} from "../utils/pdfBranding";

type PtStage = "daf" | "interview" | "evaluation";

interface BoardQuestion {
  questionNumber: number;
  boardMember: string;
  category: string;
  dafAnchor: string;
  question: string;
  boardTip: string;
}

interface TranscriptEntry extends BoardQuestion {
  candidateAnswer: string;
}

interface EvaluationParameter {
  name: string;
  score: number;
  maxScore: number;
  remark: string;
}

interface QuestionReview {
  questionNumber: number;
  question: string;
  rating: string;
  feedback: string;
  idealResponse: string;
}

interface PtEvaluationReport {
  estimatedScore: number;
  scoreBand: string;
  chairpersonVerdict: string;
  parameters: EvaluationParameter[];
  strengths: string[];
  improvementAreas: string[];
  dafBlindspots: string[];
  questionReviews: QuestionReview[];
}

const DAF_STORAGE_KEY = "lighthouse_upsc_daf_v1";

function loadSavedDaf(): { daf: DafFormState; hasSaved: boolean } {
  if (typeof window === "undefined") {
    return { daf: createBlankDaf(), hasSaved: false };
  }
  try {
    const raw = window.localStorage.getItem(DAF_STORAGE_KEY);
    if (!raw) return { daf: createBlankDaf(), hasSaved: false };
    const parsed = JSON.parse(raw) as Partial<DafFormState>;
    const blank = createBlankDaf();
    const merged: DafFormState = {
      ...blank,
      ...parsed,
      employmentEntries:
        Array.isArray(parsed.employmentEntries) && parsed.employmentEntries.length > 0
          ? parsed.employmentEntries.map((item) => ({
              ...createBlankEmploymentEntry(),
              ...(item || {})
            }))
          : [createBlankEmploymentEntry()]
    };
    return { daf: merged, hasSaved: true };
  } catch {
    return { daf: createBlankDaf(), hasSaved: false };
  }
}

export const PersonalityTestView: React.FC = () => {
  const { apiBaseUrl, apiUrl } = useApiConfig();
  const { t } = useTranslation();
  const initialRef = useRef<{ daf: DafFormState; hasSaved: boolean } | null>(null);
  if (!initialRef.current) {
    initialRef.current = loadSavedDaf();
  }

  const [stage, setStage] = useState<PtStage>("daf");
  const [daf, setDaf] = useState<DafFormState>(initialRef.current.daf);
  const [hasSavedDaf, setHasSavedDaf] = useState<boolean>(initialRef.current.hasSaved);
  const [isDirty, setIsDirty] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [openSections, setOpenSections] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true,
    7: true,
    8: true,
    9: true
  });

  // Interview state
  const [totalQuestions, setTotalQuestions] = useState<number>(8);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<BoardQuestion | null>(null);
  const [draftAnswer, setDraftAnswer] = useState<string>("");
  const [showTip, setShowTip] = useState<boolean>(false);
  const [loadingQuestion, setLoadingQuestion] = useState<boolean>(false);
  const [loadingEvaluation, setLoadingEvaluation] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [failedAction, setFailedAction] = useState<"question" | "evaluate" | null>(
    null
  );

  // Evaluation state
  const [evaluation, setEvaluation] = useState<PtEvaluationReport | null>(null);

  const answerInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (stage === "interview" && currentQuestion && !loadingQuestion) {
      answerInputRef.current?.focus();
    }
  }, [stage, currentQuestion, loadingQuestion]);

  const filledCount = countFilledDafFields(daf);

  const updateField = <K extends keyof DafFormState>(key: K, value: DafFormState[K]) => {
    setDaf((prev) => ({ ...prev, [key]: value }));
    setIsDirty(true);
    setConfirmReset(false);
    if (notice) setNotice(null);
  };

  const updateEmploymentField = (
    idx: number,
    key: keyof DafEmploymentEntry,
    value: string
  ) => {
    setDaf((prev) => {
      const next = prev.employmentEntries.map((entry, i) =>
        i === idx ? { ...entry, [key]: value } : entry
      );
      return { ...prev, employmentEntries: next };
    });
    setIsDirty(true);
    setConfirmReset(false);
    if (notice) setNotice(null);
  };

  const addEmploymentRow = () => {
    setDaf((prev) => ({
      ...prev,
      employmentEntries: [...prev.employmentEntries, createBlankEmploymentEntry()]
    }));
    setIsDirty(true);
  };

  const removeEmploymentRow = (idx: number) => {
    setDaf((prev) => {
      if (prev.employmentEntries.length <= 1) {
        return { ...prev, employmentEntries: [createBlankEmploymentEntry()] };
      }
      return {
        ...prev,
        employmentEntries: prev.employmentEntries.filter((_, i) => i !== idx)
      };
    });
    setIsDirty(true);
  };

  const toggleAllSections = (expand: boolean) => {
    setOpenSections({
      1: expand,
      2: expand,
      3: expand,
      4: expand,
      5: expand,
      6: expand,
      7: expand,
      8: expand,
      9: expand
    });
  };

  const saveDafToStorage = (formState: DafFormState): boolean => {
    try {
      window.localStorage.setItem(DAF_STORAGE_KEY, JSON.stringify(formState));
      setHasSavedDaf(true);
      setIsDirty(false);
      return true;
    } catch {
      return false;
    }
  };

  const handleSaveDaf = () => {
    setConfirmReset(false);
    const saved = saveDafToStorage(daf);
    if (saved) {
      setNotice({
        type: "ok",
        text: `DAF saved locally (${filledCount} fields recorded). You can continue editing or submit for your Personality Test.`
      });
    } else {
      setNotice({
        type: "err",
        text: "Could not persist DAF to browser storage. Please check storage permissions."
      });
    }
  };

  const handleConfirmReset = () => {
    const blank = createBlankDaf();
    setDaf(blank);
    setIsDirty(false);
    setHasSavedDaf(false);
    setConfirmReset(false);
    setTranscript([]);
    setCurrentQuestion(null);
    setDraftAnswer("");
    setEvaluation(null);
    setApiError(null);
    try {
      window.localStorage.removeItem(DAF_STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
    setNotice({
      type: "ok",
      text: "DAF form has been reset to a blank UPSC template."
    });
  };

  const fetchNextQuestion = async (
    currentDaf: DafFormState,
    currentTranscript: TranscriptEntry[],
    qNumber: number,
    targetTotal: number
  ) => {
    setLoadingQuestion(true);
    setApiError(null);
    setFailedAction(null);
    setShowTip(false);

    try {
      const resp = await fetch(apiUrl("/api/pt/next-question"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          daf: currentDaf,
          transcript: currentTranscript,
          questionNumber: qNumber,
          totalQuestions: targetTotal
        })
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data?.error || "Failed to fetch next board question.");
      }
      setCurrentQuestion({
        questionNumber: data.questionNumber || qNumber,
        boardMember: data.boardMember || "Board Member",
        category: data.category || "DAF Assessment",
        dafAnchor: data.dafAnchor || "Candidate DAF",
        question: data.question,
        boardTip: data.boardTip || ""
      });
      setDraftAnswer("");
    } catch (err) {
      setFailedAction("question");
      setApiError(
        err instanceof Error ? err.message : "Could not reach Personality Test Board."
      );
    } finally {
      setLoadingQuestion(false);
    }
  };

  const fetchFinalEvaluation = async (
    currentDaf: DafFormState,
    completedTranscript: TranscriptEntry[]
  ) => {
    setLoadingEvaluation(true);
    setApiError(null);
    setFailedAction(null);

    try {
      const resp = await fetch(apiUrl("/api/pt/evaluate"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          daf: currentDaf,
          transcript: completedTranscript
        })
      });
      const data = await resp.json();
      if (!resp.ok || !data?.evaluation) {
        throw new Error(data?.error || "Failed to generate Personality Test evaluation.");
      }
      setEvaluation(data.evaluation as PtEvaluationReport);
      setStage("evaluation");
    } catch (err) {
      setFailedAction("evaluate");
      setApiError(
        err instanceof Error ? err.message : "Failed to evaluate interview transcript."
      );
    } finally {
      setLoadingEvaluation(false);
    }
  };

  const handleSubmitDafForPt = async () => {
    setConfirmReset(false);
    if (filledCount < 3) {
      setNotice({
        type: "err",
        text: "Please fill at least 3 key DAF fields (such as Name, Home State/District, Graduation, Optional Subject, or Hobbies) before submitting for Personality Test."
      });
      return;
    }
    saveDafToStorage(daf);
    setNotice(null);
    setTranscript([]);
    setCurrentQuestion(null);
    setDraftAnswer("");
    setEvaluation(null);
    setApiError(null);
    setStage("interview");
    await fetchNextQuestion(daf, [], 1, totalQuestions);
  };

  const handleSubmitAnswer = async (isPass = false) => {
    if (!currentQuestion || loadingQuestion || loadingEvaluation) return;

    const cleanAnswer = isPass
      ? "Sorry Sir/Madam, I am not aware of this at the moment."
      : draftAnswer.trim();

    if (!isPass && !cleanAnswer) {
      setApiError("Please type your response or click Pass if you are unsure.");
      return;
    }

    setApiError(null);
    const updatedTranscript: TranscriptEntry[] = [
      ...transcript,
      {
        ...currentQuestion,
        candidateAnswer: cleanAnswer
      }
    ];
    setTranscript(updatedTranscript);
    setDraftAnswer("");

    if (currentQuestion.questionNumber >= totalQuestions) {
      setCurrentQuestion(null);
      await fetchFinalEvaluation(daf, updatedTranscript);
    } else {
      await fetchNextQuestion(
        daf,
        updatedTranscript,
        currentQuestion.questionNumber + 1,
        totalQuestions
      );
    }
  };

  const handleEndEarlyAndEvaluate = async () => {
    if (loadingQuestion || loadingEvaluation) return;
    let finalTranscript = [...transcript];
    if (currentQuestion && draftAnswer.trim()) {
      finalTranscript = [
        ...finalTranscript,
        {
          ...currentQuestion,
          candidateAnswer: draftAnswer.trim()
        }
      ];
      setTranscript(finalTranscript);
      setDraftAnswer("");
    }
    if (finalTranscript.length === 0) {
      setApiError("Please answer at least one board question before requesting evaluation.");
      return;
    }
    setCurrentQuestion(null);
    await fetchFinalEvaluation(daf, finalTranscript);
  };

  const handleDownloadPdf = async () => {
    if (!evaluation) return;
    const branding = await preloadPdfBranding(apiBaseUrl);
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();
    const margin = 44;
    const maxW = pageW - margin * 2;
    let y = branding ? 96 : 52;

    if (branding) {
      doc.addImage(
        branding.headerLogo.dataUrl,
        branding.headerLogo.format,
        (pageW - 56) / 2,
        24,
        56,
        56,
        undefined,
        "FAST"
      );
    }

    const ensureSpace = (needed = 24) => {
      if (y + needed > pageH - 52) {
        doc.addPage();
        y = 56;
      }
    };

    const writeLines = (
      text: string,
      size = 10.5,
      bold = false,
      gapAfter = 6,
      indent = 0
    ) => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);
      const lines = doc.splitTextToSize(text, maxW - indent) as string[];
      for (const line of lines) {
        ensureSpace(size + 5);
        doc.text(line, margin + indent, y);
        y += size + 4;
      }
      y += gapAfter;
    };

    writeLines("UPSC CSE Personality Test — DAF Evaluation Report", 16, true, 4);
    writeLines(
      `Candidate: ${daf.fullName || "Candidate"} | Home: ${
        [daf.homeDistrict, daf.homeState].filter(Boolean).join(", ") || "—"
      } | Optional: ${daf.optionalSubject || "—"}`,
      10,
      false,
      10
    );

    writeLines(
      `Estimated Score: ${evaluation.estimatedScore} / 275 (${evaluation.scoreBand})`,
      13,
      true,
      6
    );
    writeLines(evaluation.chairpersonVerdict, 10.5, false, 12);

    writeLines("Trait-Wise Assessment", 12, true, 6);
    evaluation.parameters.forEach((p) => {
      writeLines(`${p.name}: ${p.score} / ${p.maxScore}`, 10.5, true, 2);
      writeLines(p.remark, 10, false, 6, 10);
    });

    const addBulletGroup = (title: string, items: string[]) => {
      if (!items?.length) return;
      writeLines(title, 12, true, 4);
      items.forEach((item) => writeLines(`• ${item}`, 10, false, 3, 8));
      y += 6;
    };

    addBulletGroup("Key Strengths", evaluation.strengths);
    addBulletGroup("Areas for Improvement", evaluation.improvementAreas);
    addBulletGroup("DAF Blindspots to Prepare", evaluation.dafBlindspots);

    writeLines("Question-by-Question Board Review", 12, true, 6);
    evaluation.questionReviews.forEach((rev) => {
      const matched = transcript.find((t) => t.questionNumber === rev.questionNumber);
      writeLines(`Q${rev.questionNumber} [${rev.rating}]: ${rev.question}`, 10.5, true, 3);
      if (matched) {
        writeLines(`Your Answer: ${matched.candidateAnswer}`, 10, false, 3, 8);
      }
      writeLines(`Board Feedback: ${rev.feedback}`, 10, false, 3, 8);
      writeLines(`Ideal Approach: ${rev.idealResponse}`, 10, false, 9, 8);
    });

    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      drawPdfWatermark(doc, branding, pageW, pageH, 360);
      if (p > 1) {
        let headX = margin;
        if (branding) {
          doc.addImage(
            branding.headerLogo.dataUrl,
            branding.headerLogo.format,
            margin,
            12,
            24,
            24,
            undefined,
            "FAST"
          );
          headX = margin + 30;
        }
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8.5);
        doc.setTextColor(90, 109, 133);
        doc.text(
          "UPSC CSE Personality Test — DAF Evaluation Report",
          headX,
          27
        );
        doc.setDrawColor(216, 224, 236);
        doc.setLineWidth(0.6);
        doc.line(margin, 39, pageW - margin, 39);
      }
      drawPdfSanskritFooter(doc, branding, pageW, pageH - 22, 118);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(90, 109, 133);
      doc.text(`Page ${p} of ${totalPages}`, pageW - margin, pageH - 19, {
        align: "right"
      });
    }

    const safeName = (daf.fullName || "candidate")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_");
    doc.save(`upsc_pt_evaluation_${safeName}.pdf`);
  };

  const wordCount = draftAnswer.trim()
    ? draftAnswer.trim().split(/\s+/).length
    : 0;

  return (
    <section
      id="view-personality"
      className="view"
      role="tabpanel"
      aria-labelledby="tab-personality"
    >
      <h2 className="vh">{t("UPSC Personality Test (Interview)")}</h2>
      <p className="lede">{t("ptLede")}</p>

      <div className="card">
        {/* Stage Switcher */}
        <div
          className="pt-stage-bar"
          role="navigation"
          aria-label={t("Personality Test stages")}
        >
          <button
            type="button"
            className={`pt-stage-pill${stage === "daf" ? " is-active" : ""}`}
            onClick={() => setStage("daf")}
          >
            {t("1. UPSC DAF Form ({count} filled)", { count: filledCount })}
          </button>
          <button
            type="button"
            className={`pt-stage-pill${stage === "interview" ? " is-active" : ""}`}
            disabled={!currentQuestion && transcript.length === 0 && !loadingQuestion}
            onClick={() => setStage("interview")}
          >
            {t("2. Board Interview ({done}/{total})", {
              done: transcript.length,
              total: totalQuestions
            })}
          </button>
          <button
            type="button"
            className={`pt-stage-pill${stage === "evaluation" ? " is-active" : ""}`}
            disabled={!evaluation}
            onClick={() => evaluation && setStage("evaluation")}
          >
            {t("3. Board Evaluation")}
            {evaluation ? ` (${evaluation.estimatedScore}/275)` : ""}
          </button>
        </div>

        {/* STAGE 1: COMPLETE BLANK / SAVED UPSC DAF FORM */}
        {stage === "daf" && (
          <>
            <div className="pt-toolbar">
              <div className="pt-toolbar-meta">
                <span>
                  <strong>{filledCount}</strong> {t("fields completed")}
                </span>
                {hasSavedDaf && !isDirty && (
                  <span className="pt-status-ok">{t("Saved in browser")}</span>
                )}
                {isDirty && <span className="tag">{t("Unsaved changes")}</span>}
                <label style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span>{t("Board Questions:")}</span>
                  <select
                    className="pt-select-sm"
                    value={totalQuestions}
                    onChange={(e) => setTotalQuestions(Number(e.target.value))}
                    aria-label={t("Number of board questions")}
                  >
                    <option value={6}>{t("6 Questions (Quick)")}</option>
                    <option value={8}>{t("8 Questions (Standard)")}</option>
                    <option value={10}>{t("10 Questions (Full Board)")}</option>
                  </select>
                </label>
              </div>

              <div className="pt-actions">
                <button
                  type="button"
                  className="pt-btn-ghost"
                  onClick={() => {
                    const anyClosed = Object.values(openSections).some((v) => !v);
                    toggleAllSections(anyClosed);
                  }}
                >
                  {Object.values(openSections).some((v) => !v)
                    ? t("Expand All")
                    : t("Collapse All")}
                </button>
                <button
                  type="button"
                  className="pt-btn-ghost"
                  onClick={() =>
                    void downloadOfficialUpscDafPdf({
                      includeCandidateData: false,
                      apiBaseUrl
                    })
                  }
                  title="Download blank 11-page official UPSC CSE DAF format (Photo & Signature left blank)"
                >
                  {t("Download Blank DAF PDF")}
                </button>
                {filledCount > 0 && (
                  <button
                    type="button"
                    className="pt-btn-ghost"
                    onClick={() =>
                      void downloadOfficialUpscDafPdf({
                        daf,
                        includeCandidateData: true,
                        apiBaseUrl
                      })
                    }
                    title="Download your entered DAF details in official 11-page UPSC format (Photo & Signature left blank)"
                  >
                    {t("Download My DAF PDF")}
                  </button>
                )}
                <button type="button" className="dl-btn-sec" onClick={handleSaveDaf}>
                  {t("Save DAF")}
                </button>
                {!confirmReset ? (
                  <button
                    type="button"
                    className="pt-btn-danger"
                    onClick={() => setConfirmReset(true)}
                  >
                    {t("Reset Form")}
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      className="pt-btn-danger"
                      onClick={handleConfirmReset}
                    >
                      {t("Confirm Reset")}
                    </button>
                    <button
                      type="button"
                      className="pt-btn-ghost"
                      onClick={() => setConfirmReset(false)}
                    >
                      {t("Cancel")}
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="dl-btn"
                  onClick={handleSubmitDafForPt}
                >
                  {t("Submit DAF & Start PT")}
                </button>
              </div>
            </div>

            {notice && (
              <div className={`pt-notice ${notice.type}`} role="status">
                {notice.text}
              </div>
            )}

            <datalist id="upsc-services-list">
              {UPSC_SERVICES_LIST.map((svc) => (
                <option key={svc} value={svc} />
              ))}
            </datalist>

            <div className="pt-daf-sections">
              {/* Section 1 */}
              <details
                className="pt-daf-sec"
                open={openSections[1]}
                onToggle={(e) => {
                  const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                  setOpenSections((prev) => ({ ...prev, 1: isOpen }));
                }}
              >
                <summary className="pt-daf-sec-head">
                  <span className="pt-daf-sec-title">
                    {t("1. Candidate Identity & Exam Particulars (DAF-I)")}
                  </span>
                  <span className="pt-daf-sec-sub">
                    {t("Name, DOB, Medium, Attempt & Previous UPSC History")}
                  </span>
                </summary>
                <div className="pt-daf-grid">
                  <label className="pt-field">
                    Full Name (as in Matriculation Certificate)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder="e.g., Aarav Patel"
                    />
                  </label>
                  <label className="pt-field">
                    UPSC Roll Number (Optional)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.rollNumber}
                      onChange={(e) => updateField("rollNumber", e.target.value)}
                      placeholder="e.g., 0812345"
                    />
                  </label>
                  <label className="pt-field">
                    Date of Birth
                    <input
                      className="pt-input"
                      type="date"
                      value={daf.dob}
                      onChange={(e) => updateField("dob", e.target.value)}
                    />
                  </label>
                  <label className="pt-field">
                    Gender
                    <select
                      className="pt-select"
                      value={daf.gender}
                      onChange={(e) => updateField("gender", e.target.value)}
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Transgender">Transgender</option>
                    </select>
                  </label>
                  <label className="pt-field">
                    Marital Status
                    <select
                      className="pt-select"
                      value={daf.maritalStatus}
                      onChange={(e) => updateField("maritalStatus", e.target.value)}
                    >
                      <option value="">Select marital status</option>
                      <option value="Unmarried">Unmarried</option>
                      <option value="Married">Married</option>
                      <option value="Divorced / Widowed">Divorced / Widowed</option>
                    </select>
                  </label>
                  <label className="pt-field">
                    Mother Tongue
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.motherTongue}
                      onChange={(e) => updateField("motherTongue", e.target.value)}
                      placeholder="e.g., Gujarati, Hindi, Tamil"
                    />
                  </label>
                  <label className="pt-field">
                    Citizenship
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.citizenship}
                      onChange={(e) => updateField("citizenship", e.target.value)}
                      placeholder="e.g., Citizen of India"
                    />
                  </label>
                  <label className="pt-field">
                    Category
                    <select
                      className="pt-select"
                      value={daf.category}
                      onChange={(e) => updateField("category", e.target.value)}
                    >
                      <option value="">Select category</option>
                      <option value="General">General</option>
                      <option value="EWS">EWS</option>
                      <option value="OBC (NCL)">OBC (NCL)</option>
                      <option value="SC">SC</option>
                      <option value="ST">ST</option>
                    </select>
                  </label>
                  <label className="pt-field">
                    PwBD Status
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.pwbdStatus}
                      onChange={(e) => updateField("pwbdStatus", e.target.value)}
                      placeholder="e.g., No / Category details"
                    />
                  </label>
                  <label className="pt-field">
                    Mains Examination Medium
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.mainsMedium}
                      onChange={(e) => updateField("mainsMedium", e.target.value)}
                      placeholder="e.g., English, Hindi, Gujarati"
                    />
                  </label>
                  <label className="pt-field">
                    Personality Test (Interview) Medium
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.interviewMedium}
                      onChange={(e) => updateField("interviewMedium", e.target.value)}
                      placeholder="e.g., English, Hindi, Gujarati"
                    />
                  </label>
                  <label className="pt-field">
                    Mains Examination Centre
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.mainsCentre}
                      onChange={(e) => updateField("mainsCentre", e.target.value)}
                      placeholder="e.g., Ahmedabad, Delhi"
                    />
                  </label>
                  <label className="pt-field">
                    Number of Attempts Already Made
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.attemptNumber}
                      onChange={(e) => updateField("attemptNumber", e.target.value)}
                      placeholder="e.g., 1st Attempt / 3rd Attempt"
                    />
                  </label>
                  <label className="pt-field pt-field--wide">
                    Previous UPSC CSE / Other Exams Appeared &amp; Selections (if any)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.previousUpscHistory}
                      onChange={(e) =>
                        updateField("previousUpscHistory", e.target.value)
                      }
                      placeholder="e.g., CSE 2024 Mains, GPSC Class-1 Selected, or None"
                    />
                  </label>
                </div>
              </details>

              {/* Section 2 */}
              <details
                className="pt-daf-sec"
                open={openSections[2]}
                onToggle={(e) => {
                  const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                  setOpenSections((prev) => ({ ...prev, 2: isOpen }));
                }}
              >
                <summary className="pt-daf-sec-head">
                  <span className="pt-daf-sec-title">
                    {t("2. Native Place, Domicile & Address (DAF-I)")}
                  </span>
                  <span className="pt-daf-sec-sub">
                    {t("Birthplace, Home State, Home District & Socio-Economic Context")}
                  </span>
                </summary>
                <div className="pt-daf-grid">
                  <label className="pt-field">
                    Place of Birth (Village/Town &amp; District)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.birthPlace}
                      onChange={(e) => updateField("birthPlace", e.target.value)}
                      placeholder="e.g., Anand, Gujarat"
                    />
                  </label>
                  <label className="pt-field">
                    Home State / UT
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.homeState}
                      onChange={(e) => updateField("homeState", e.target.value)}
                      placeholder="e.g., Gujarat"
                    />
                  </label>
                  <label className="pt-field">
                    Home District
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.homeDistrict}
                      onChange={(e) => updateField("homeDistrict", e.target.value)}
                      placeholder="e.g., Vadodara"
                    />
                  </label>
                  <label className="pt-field">
                    Domicile Background
                    <select
                      className="pt-select"
                      value={daf.domicileBackground}
                      onChange={(e) => updateField("domicileBackground", e.target.value)}
                    >
                      <option value="">Select background</option>
                      <option value="Rural">Rural</option>
                      <option value="Semi-Urban / Town">Semi-Urban / Town</option>
                      <option value="Urban / Metro">Urban / Metro</option>
                    </select>
                  </label>
                  <label className="pt-field pt-field--wide">
                    Present / Correspondence Address (City &amp; State)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.correspondenceAddress}
                      onChange={(e) =>
                        updateField("correspondenceAddress", e.target.value)
                      }
                      placeholder="e.g., Old Rajinder Nagar, New Delhi"
                    />
                  </label>
                  <label className="pt-field pt-field--wide">
                    Permanent Home Address
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.permanentAddress}
                      onChange={(e) => updateField("permanentAddress", e.target.value)}
                      placeholder="Town / Taluka / District / State"
                    />
                  </label>
                </div>
              </details>

              {/* Section 3 */}
              <details
                className="pt-daf-sec"
                open={openSections[3]}
                onToggle={(e) => {
                  const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                  setOpenSections((prev) => ({ ...prev, 3: isOpen }));
                }}
              >
                <summary className="pt-daf-sec-head">
                  <span className="pt-daf-sec-title">
                    {t("3. Parental & Family Particulars (DAF-I)")}
                  </span>
                  <span className="pt-daf-sec-sub">
                    {t("Father, Mother, Occupations, Income & Family Details")}
                  </span>
                </summary>
                <div className="pt-daf-grid">
                  <label className="pt-field">
                    Father&apos;s Name
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.fatherName}
                      onChange={(e) => updateField("fatherName", e.target.value)}
                    />
                  </label>
                  <label className="pt-field">
                    Father&apos;s Status
                    <select
                      className="pt-select"
                      value={daf.fatherStatus}
                      onChange={(e) => updateField("fatherStatus", e.target.value)}
                    >
                      <option value="">Select status</option>
                      <option value="Serving">Serving</option>
                      <option value="Retired">Retired</option>
                      <option value="Self-Employed / Business / Agriculture">
                        Self-Employed / Business / Agriculture
                      </option>
                      <option value="Deceased">Deceased</option>
                    </select>
                  </label>
                  <label className="pt-field">
                    Father&apos;s Academic Qualification
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.fatherQualification}
                      onChange={(e) =>
                        updateField("fatherQualification", e.target.value)
                      }
                      placeholder="e.g., B.Sc., M.A."
                    />
                  </label>
                  <label className="pt-field">
                    Father&apos;s Profession / Service &amp; Post
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.fatherProfession}
                      onChange={(e) => updateField("fatherProfession", e.target.value)}
                      placeholder="e.g., State Govt Teacher / Farmer / Engineer"
                    />
                  </label>
                  <label className="pt-field">
                    Annual Family Income (Approximate)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.fatherAnnualIncome}
                      onChange={(e) =>
                        updateField("fatherAnnualIncome", e.target.value)
                      }
                      placeholder="e.g., Rs. 8 Lakhs"
                    />
                  </label>
                  <label className="pt-field">
                    Mother&apos;s Name
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.motherName}
                      onChange={(e) => updateField("motherName", e.target.value)}
                    />
                  </label>
                  <label className="pt-field">
                    Mother&apos;s Academic Qualification
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.motherQualification}
                      onChange={(e) =>
                        updateField("motherQualification", e.target.value)
                      }
                      placeholder="e.g., B.A., Higher Secondary"
                    />
                  </label>
                  <label className="pt-field">
                    Mother&apos;s Profession / Occupation
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.motherProfession}
                      onChange={(e) => updateField("motherProfession", e.target.value)}
                      placeholder="e.g., Homemaker / School Principal"
                    />
                  </label>
                  <label className="pt-field">
                    Spouse Details (if married)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.spouseDetails}
                      onChange={(e) => updateField("spouseDetails", e.target.value)}
                      placeholder="Name & Occupation (if applicable)"
                    />
                  </label>
                  <label className="pt-field">
                    Siblings Details
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.siblingsDetails}
                      onChange={(e) => updateField("siblingsDetails", e.target.value)}
                      placeholder="e.g., 1 younger sister (Software Engineer)"
                    />
                  </label>
                </div>
              </details>

              {/* Section 4 */}
              <details
                className="pt-daf-sec"
                open={openSections[4]}
                onToggle={(e) => {
                  const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                  setOpenSections((prev) => ({ ...prev, 4: isOpen }));
                }}
              >
                <summary className="pt-daf-sec-head">
                  <span className="pt-daf-sec-title">
                    {t("4. Educational Qualifications — 10th to Post-Graduation (DAF-I)")}
                  </span>
                  <span className="pt-daf-sec-sub">
                    {t("Boards, Institutes, Streams, Passing Years, Marks & Gap Years")}
                  </span>
                </summary>
                <div className="pt-daf-grid">
                  <label className="pt-field">
                    10th (Matriculation) School &amp; Board
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.tenthBoard}
                      onChange={(e) => updateField("tenthBoard", e.target.value)}
                      placeholder="e.g., CBSE / GSEB"
                    />
                  </label>
                  <label className="pt-field">
                    10th Year of Passing
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.tenthYear}
                      onChange={(e) => updateField("tenthYear", e.target.value)}
                      placeholder="e.g., 2016"
                    />
                  </label>
                  <label className="pt-field">
                    10th Percentage / CGPA
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.tenthMarks}
                      onChange={(e) => updateField("tenthMarks", e.target.value)}
                      placeholder="e.g., 94.2% / 9.8 CGPA"
                    />
                  </label>

                  <label className="pt-field">
                    12th (Higher Secondary) School, Board &amp; Stream
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.twelfthBoard}
                      onChange={(e) => updateField("twelfthBoard", e.target.value)}
                      placeholder="e.g., CBSE (PCM / Humanities)"
                    />
                  </label>
                  <label className="pt-field">
                    12th Year of Passing
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.twelfthYear}
                      onChange={(e) => updateField("twelfthYear", e.target.value)}
                      placeholder="e.g., 2018"
                    />
                  </label>
                  <label className="pt-field">
                    12th Percentage / CGPA
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.twelfthMarks}
                      onChange={(e) => updateField("twelfthMarks", e.target.value)}
                      placeholder="e.g., 91.6%"
                    />
                  </label>

                  <label className="pt-field">
                    Graduation Degree
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.gradDegree}
                      onChange={(e) => updateField("gradDegree", e.target.value)}
                      placeholder="e.g., B.Tech / B.A. (Hons) / B.Sc. / MBBS"
                    />
                  </label>
                  <label className="pt-field">
                    Graduation Branch / Subjects
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.gradStream}
                      onChange={(e) => updateField("gradStream", e.target.value)}
                      placeholder="e.g., Mechanical Engineering / Political Science"
                    />
                  </label>
                  <label className="pt-field">
                    College &amp; University
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.gradCollege}
                      onChange={(e) => updateField("gradCollege", e.target.value)}
                      placeholder="e.g., NIT Surat / Delhi University"
                    />
                  </label>
                  <label className="pt-field">
                    Graduation Year
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.gradYear}
                      onChange={(e) => updateField("gradYear", e.target.value)}
                      placeholder="e.g., 2022"
                    />
                  </label>
                  <label className="pt-field">
                    Graduation Marks / CGPA
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.gradMarks}
                      onChange={(e) => updateField("gradMarks", e.target.value)}
                      placeholder="e.g., 8.45 CGPA"
                    />
                  </label>
                  <label className="pt-field">
                    Post-Graduation / Higher Degree (if any)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.pgDegree}
                      onChange={(e) => updateField("pgDegree", e.target.value)}
                      placeholder="e.g., M.A. Public Policy / M.Tech / None"
                    />
                  </label>
                  <label className="pt-field">
                    PG Specialization / Dissertation Topic
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.pgSpecialization}
                      onChange={(e) => updateField("pgSpecialization", e.target.value)}
                      placeholder="e.g., Rural Governance / None"
                    />
                  </label>
                  <label className="pt-field">
                    PG University &amp; Year
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.pgCollege}
                      onChange={(e) => updateField("pgCollege", e.target.value)}
                      placeholder="e.g., JNU (2024)"
                    />
                  </label>
                  <label className="pt-field pt-field--wide">
                    Academic Gap / Stream Transition Explanation (if any)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.gapExplanation}
                      onChange={(e) => updateField("gapExplanation", e.target.value)}
                      placeholder="e.g., Full-time UPSC preparation since 2022 after B.Tech"
                    />
                  </label>
                </div>
              </details>

              {/* Section 5 */}
              <details
                className="pt-daf-sec"
                open={openSections[5]}
                onToggle={(e) => {
                  const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                  setOpenSections((prev) => ({ ...prev, 5: isOpen }));
                }}
              >
                <summary className="pt-daf-sec-head">
                  <span className="pt-daf-sec-title">
                    {t("5. Employment & Work Experience (DAF-I)")}
                  </span>
                  <span className="pt-daf-sec-sub">
                    {t("Organizations, Designations, Duration, Duties & Reason for Leaving")}
                  </span>
                </summary>
                <div className="pt-daf-grid">
                  <label className="pt-field">
                    Have You Ever Been Employed?
                    <select
                      className="pt-select"
                      value={daf.hasWorkExperience}
                      onChange={(e) => updateField("hasWorkExperience", e.target.value)}
                    >
                      <option value="">Select employment status</option>
                      <option value="No (Fresher)">No (Fresher)</option>
                      <option value="Yes — Currently Employed">
                        Yes — Currently Employed
                      </option>
                      <option value="Yes — Previously Employed">
                        Yes — Previously Employed
                      </option>
                    </select>
                  </label>
                  <div className="pt-field" style={{ justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      className="pt-btn-ghost"
                      style={{ alignSelf: "flex-start" }}
                      onClick={addEmploymentRow}
                    >
                      + Add Employment Row
                    </button>
                  </div>
                </div>

                <div className="pt-emp-list">
                  {daf.employmentEntries.map((entry, idx) => (
                    <div key={idx} className="pt-emp-card">
                      <div className="pt-emp-card-head">
                        <span>Employment Entry #{idx + 1}</span>
                        <button
                          type="button"
                          className="pt-btn-ghost"
                          style={{ minHeight: 30, padding: "0 10px", fontSize: 12 }}
                          onClick={() => removeEmploymentRow(idx)}
                        >
                          {daf.employmentEntries.length > 1 ? "Remove" : "Clear Row"}
                        </button>
                      </div>
                      <div className="pt-daf-grid" style={{ padding: 0 }}>
                        <label className="pt-field">
                          Organization / Department
                          <input
                            className="pt-input"
                            type="text"
                            value={entry.organization}
                            onChange={(e) =>
                              updateEmploymentField(idx, "organization", e.target.value)
                            }
                            placeholder="e.g., Infosys / ONGC / State Govt"
                          />
                        </label>
                        <label className="pt-field">
                          Designation / Post
                          <input
                            className="pt-input"
                            type="text"
                            value={entry.designation}
                            onChange={(e) =>
                              updateEmploymentField(idx, "designation", e.target.value)
                            }
                            placeholder="e.g., Systems Engineer / Analyst"
                          />
                        </label>
                        <label className="pt-field">
                          Duration (From – To)
                          <input
                            className="pt-input"
                            type="text"
                            value={entry.duration}
                            onChange={(e) =>
                              updateEmploymentField(idx, "duration", e.target.value)
                            }
                            placeholder="e.g., Jul 2021 – May 2023"
                          />
                        </label>
                        <label className="pt-field">
                          Nature of Duties
                          <input
                            className="pt-input"
                            type="text"
                            value={entry.natureOfDuties}
                            onChange={(e) =>
                              updateEmploymentField(idx, "natureOfDuties", e.target.value)
                            }
                            placeholder="Key responsibilities & domain"
                          />
                        </label>
                        <label className="pt-field pt-field--wide">
                          Reason for Leaving / Current Status
                          <input
                            className="pt-input"
                            type="text"
                            value={entry.reasonForLeaving}
                            onChange={(e) =>
                              updateEmploymentField(idx, "reasonForLeaving", e.target.value)
                            }
                            placeholder="e.g., Resigned for full-time CSE preparation / On EOL"
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </details>

              {/* Section 6 */}
              <details
                className="pt-daf-sec"
                open={openSections[6]}
                onToggle={(e) => {
                  const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                  setOpenSections((prev) => ({ ...prev, 6: isOpen }));
                }}
              >
                <summary className="pt-daf-sec-head">
                  <span className="pt-daf-sec-title">
                    {t("6. Optional Subject & Indian Language Paper (DAF-I)")}
                  </span>
                  <span className="pt-daf-sec-sub">
                    {t("Mains Optional Choice & Eighth Schedule Language Paper")}
                  </span>
                </summary>
                <div className="pt-daf-grid">
                  <label className="pt-field">
                    Optional Subject (Mains Paper VI &amp; VII)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.optionalSubject}
                      onChange={(e) => updateField("optionalSubject", e.target.value)}
                      placeholder="e.g., Public Administration, PSIR, Geography, Sociology"
                    />
                  </label>
                  <label className="pt-field">
                    Compulsory Indian Language (Paper A)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.indianLanguagePaper}
                      onChange={(e) =>
                        updateField("indianLanguagePaper", e.target.value)
                      }
                      placeholder="e.g., Gujarati, Hindi, Marathi, Tamil"
                    />
                  </label>
                  <label className="pt-field pt-field--wide">
                    Why Did You Choose This Optional Subject?
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.optionalReason}
                      onChange={(e) => updateField("optionalReason", e.target.value)}
                      placeholder="e.g., Relevance to administrative governance & personal interest"
                    />
                  </label>
                </div>
              </details>

              {/* Section 7 */}
              <details
                className="pt-daf-sec"
                open={openSections[7]}
                onToggle={(e) => {
                  const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                  setOpenSections((prev) => ({ ...prev, 7: isOpen }));
                }}
              >
                <summary className="pt-daf-sec-head">
                  <span className="pt-daf-sec-title">
                    {t("7. Order of Service Preferences (DAF-II)")}
                  </span>
                  <span className="pt-daf-sec-sub">
                    {t("Top 5 All India / Central Services & Service Motivation")}
                  </span>
                </summary>
                <div className="pt-daf-grid">
                  <label className="pt-field">
                    1st Service Preference
                    <input
                      className="pt-input"
                      list="upsc-services-list"
                      value={daf.pref1}
                      onChange={(e) => updateField("pref1", e.target.value)}
                      placeholder="e.g., Indian Administrative Service (IAS)"
                    />
                  </label>
                  <label className="pt-field">
                    2nd Service Preference
                    <input
                      className="pt-input"
                      list="upsc-services-list"
                      value={daf.pref2}
                      onChange={(e) => updateField("pref2", e.target.value)}
                      placeholder="e.g., Indian Foreign Service (IFS)"
                    />
                  </label>
                  <label className="pt-field">
                    3rd Service Preference
                    <input
                      className="pt-input"
                      list="upsc-services-list"
                      value={daf.pref3}
                      onChange={(e) => updateField("pref3", e.target.value)}
                      placeholder="e.g., Indian Police Service (IPS)"
                    />
                  </label>
                  <label className="pt-field">
                    4th Service Preference
                    <input
                      className="pt-input"
                      list="upsc-services-list"
                      value={daf.pref4}
                      onChange={(e) => updateField("pref4", e.target.value)}
                      placeholder="e.g., Indian Revenue Service (Income Tax)"
                    />
                  </label>
                  <label className="pt-field">
                    5th Service Preference
                    <input
                      className="pt-input"
                      list="upsc-services-list"
                      value={daf.pref5}
                      onChange={(e) => updateField("pref5", e.target.value)}
                      placeholder="e.g., Indian Audit & Accounts Service (IA&AS)"
                    />
                  </label>
                  <label className="pt-field">
                    Subsequent Preferences (6th onwards)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.otherServicePrefs}
                      onChange={(e) => updateField("otherServicePrefs", e.target.value)}
                      placeholder="e.g., IRMS, IPoS, DANICS"
                    />
                  </label>
                  <label className="pt-field pt-field--wide">
                    Brief Reason for Top Service Preferences
                    <textarea
                      className="pt-textarea"
                      rows={2}
                      value={daf.serviceMotivation}
                      onChange={(e) => updateField("serviceMotivation", e.target.value)}
                      placeholder="Why are you prioritizing your 1st and 2nd service choices?"
                    />
                  </label>
                </div>
              </details>

              {/* Section 8 */}
              <details
                className="pt-daf-sec"
                open={openSections[8]}
                onToggle={(e) => {
                  const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                  setOpenSections((prev) => ({ ...prev, 8: isOpen }));
                }}
              >
                <summary className="pt-daf-sec-head">
                  <span className="pt-daf-sec-title">
                    {t("8. Zone & State Cadre Preferences (DAF-II — IAS / IPS)")}
                  </span>
                  <span className="pt-daf-sec-sub">
                    {t("Home Cadre Option & Zone I–V Top Cadre Choices")}
                  </span>
                </summary>
                <div className="pt-daf-grid">
                  <label className="pt-field">
                    Opting for Home State Cadre?
                    <select
                      className="pt-select"
                      value={daf.optHomeCadre}
                      onChange={(e) => updateField("optHomeCadre", e.target.value)}
                    >
                      <option value="">Select choice</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </label>
                  <label className="pt-field">
                    Zone I First Cadre Preference
                    <select
                      className="pt-select"
                      value={daf.zone1Pref}
                      onChange={(e) => updateField("zone1Pref", e.target.value)}
                    >
                      <option value="">Select Zone I cadre</option>
                      {UPSC_ZONE_CADRES.zone1.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="pt-field">
                    Zone II First Cadre Preference
                    <select
                      className="pt-select"
                      value={daf.zone2Pref}
                      onChange={(e) => updateField("zone2Pref", e.target.value)}
                    >
                      <option value="">Select Zone II cadre</option>
                      {UPSC_ZONE_CADRES.zone2.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="pt-field">
                    Zone III First Cadre Preference
                    <select
                      className="pt-select"
                      value={daf.zone3Pref}
                      onChange={(e) => updateField("zone3Pref", e.target.value)}
                    >
                      <option value="">Select Zone III cadre</option>
                      {UPSC_ZONE_CADRES.zone3.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="pt-field">
                    Zone IV First Cadre Preference
                    <select
                      className="pt-select"
                      value={daf.zone4Pref}
                      onChange={(e) => updateField("zone4Pref", e.target.value)}
                    >
                      <option value="">Select Zone IV cadre</option>
                      {UPSC_ZONE_CADRES.zone4.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="pt-field">
                    Zone V First Cadre Preference
                    <select
                      className="pt-select"
                      value={daf.zone5Pref}
                      onChange={(e) => updateField("zone5Pref", e.target.value)}
                    >
                      <option value="">Select Zone V cadre</option>
                      {UPSC_ZONE_CADRES.zone5.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="pt-field pt-field--wide">
                    Overall Top 5 Cadre Order &amp; Rationale
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.topCadres}
                      onChange={(e) => updateField("topCadres", e.target.value)}
                      placeholder="e.g., 1. Gujarat, 2. Maharashtra, 3. Rajasthan, 4. AGMUT, 5. Karnataka"
                    />
                  </label>
                </div>
              </details>

              {/* Section 9 */}
              <details
                className="pt-daf-sec"
                open={openSections[9]}
                onToggle={(e) => {
                  const isOpen = (e.currentTarget as HTMLDetailsElement).open;
                  setOpenSections((prev) => ({ ...prev, 9: isOpen }));
                }}
              >
                <summary className="pt-daf-sec-head">
                  <span className="pt-daf-sec-title">
                    {t("9. Prizes, Sports, Leadership, Hobbies & Extra-Curriculars (DAF-I & II)")}
                  </span>
                  <span className="pt-daf-sec-sub">
                    {t("Key Personal Anchors Heavily Probed by the UPSC Board")}
                  </span>
                </summary>
                <div className="pt-daf-grid">
                  <label className="pt-field pt-field--wide">
                    Prizes / Medals / Scholarships / Academic Distinctions
                    <textarea
                      className="pt-textarea"
                      rows={2}
                      value={daf.prizesScholarships}
                      onChange={(e) => updateField("prizesScholarships", e.target.value)}
                      placeholder="e.g., NTSE Scholar, Institute Silver Medal, Merit Scholarship"
                    />
                  </label>
                  <label className="pt-field pt-field--wide">
                    Sports / Games / NCC / NSS Participation &amp; Distinctions
                    <textarea
                      className="pt-textarea"
                      rows={2}
                      value={daf.sportsNcc}
                      onChange={(e) => updateField("sportsNcc", e.target.value)}
                      placeholder="e.g., Inter-NIT Badminton, NCC 'C' Certificate, Marathon running"
                    />
                  </label>
                  <label className="pt-field pt-field--wide">
                    Positions of Leadership / Distinction in School, College or Work
                    <textarea
                      className="pt-textarea"
                      rows={2}
                      value={daf.leadershipPositions}
                      onChange={(e) =>
                        updateField("leadershipPositions", e.target.value)
                      }
                      placeholder="e.g., Hostel General Secretary, Placement Coordinator, Team Lead"
                    />
                  </label>
                  <label className="pt-field pt-field--wide">
                    Hobbies &amp; Extra-Curricular Interests (Exact DAF Entries)
                    <textarea
                      className="pt-textarea"
                      rows={2}
                      value={daf.hobbies}
                      onChange={(e) => updateField("hobbies", e.target.value)}
                      placeholder="e.g., Reading non-fiction, Trekking in Western Ghats, Sketching, Cooking regional cuisine"
                    />
                  </label>
                  <label className="pt-field">
                    Favourite Books / Authors / Thinkers
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.booksAuthors}
                      onChange={(e) => updateField("booksAuthors", e.target.value)}
                      placeholder="e.g., Amartya Sen, Zaverchand Meghani, Sapiens"
                    />
                  </label>
                  <label className="pt-field">
                    Social Work / Volunteering (if any)
                    <input
                      className="pt-input"
                      type="text"
                      value={daf.socialVolunteering}
                      onChange={(e) => updateField("socialVolunteering", e.target.value)}
                      placeholder="e.g., Weekend teaching with NGO, Blood donation camp organizer"
                    />
                  </label>
                </div>
              </details>
            </div>

            <div className="pt-toolbar pt-toolbar--bottom">
              <div className="pt-toolbar-meta">
                <span>{t("ptSubmitHint")}</span>
              </div>
              <div className="pt-actions">
                <button
                  type="button"
                  className="pt-btn-ghost"
                  onClick={() =>
                    void downloadOfficialUpscDafPdf({
                      includeCandidateData: false,
                      apiBaseUrl
                    })
                  }
                >
                  {t("Download Blank DAF PDF")}
                </button>
                {filledCount > 0 && (
                  <button
                    type="button"
                    className="pt-btn-ghost"
                    onClick={() =>
                      void downloadOfficialUpscDafPdf({
                        daf,
                        includeCandidateData: true,
                        apiBaseUrl
                      })
                    }
                  >
                    {t("Download My DAF PDF")}
                  </button>
                )}
                <button type="button" className="dl-btn-sec" onClick={handleSaveDaf}>
                  {t("Save DAF")}
                </button>
                <button
                  type="button"
                  className="dl-btn"
                  onClick={handleSubmitDafForPt}
                >
                  {t("Submit DAF & Start PT")}
                </button>
              </div>
            </div>
          </>
        )}

        {/* STAGE 2: ONE-BY-ONE BOARD INTERVIEW */}
        {stage === "interview" && (
          <div className="pt-room">
            <div className="pt-progress-wrap">
              <div className="pt-progress-top">
                <span>
                  {loadingEvaluation
                    ? t("UPSC Board is compiling your final 275-mark evaluation...")
                    : currentQuestion
                      ? t("Board Question {n} of {total}", {
                          n: currentQuestion.questionNumber,
                          total: totalQuestions
                        })
                      : t("Completed {done} of {total} Questions", {
                          done: transcript.length,
                          total: totalQuestions
                        })}
                </span>
                <div className="pt-actions">
                  <button
                    type="button"
                    className="pt-btn-ghost"
                    style={{ minHeight: 34, fontSize: 12.5 }}
                    onClick={() => setStage("daf")}
                    disabled={loadingEvaluation}
                  >
                    {t("Edit DAF")}
                  </button>
                  <button
                    type="button"
                    className="dl-btn-sec"
                    style={{ minHeight: 34, fontSize: 12.5 }}
                    disabled={
                      loadingQuestion ||
                      loadingEvaluation ||
                      (transcript.length === 0 && !draftAnswer.trim())
                    }
                    onClick={handleEndEarlyAndEvaluate}
                  >
                    {t("End & Evaluate Now")}
                  </button>
                </div>
              </div>
              <div className="pt-progress-track">
                <div
                  className="pt-progress-fill"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(
                        ((currentQuestion
                          ? currentQuestion.questionNumber - 1
                          : transcript.length) /
                          totalQuestions) *
                          100
                      )
                    )}%`
                  }}
                />
              </div>
            </div>

            <div className="q-tags" style={{ margin: 0 }}>
              {daf.fullName && (
                <span className="tag" data-no-translate>
                  {daf.fullName}
                </span>
              )}
              {(daf.homeDistrict || daf.homeState) && (
                <span className="tag">
                  {[daf.homeDistrict, daf.homeState].filter(Boolean).join(", ")}
                </span>
              )}
              {daf.optionalSubject && (
                <span className="tag">
                  {t("Optional: {subject}", { subject: daf.optionalSubject })}
                </span>
              )}
              {daf.pref1 && (
                <span className="tag">
                  {t("1st Pref: {pref}", { pref: daf.pref1 })}
                </span>
              )}
            </div>

            {/* Completed Q&A History */}
            {transcript.length > 0 && (
              <div
                className="pt-history-list"
                aria-label={t("Completed interview questions")}
              >
                {transcript.map((item) => (
                  <div key={item.questionNumber} className="pt-history-item">
                    <div className="pt-history-q">
                      Q{item.questionNumber} · {item.boardMember} ({item.category}):{" "}
                      {item.question}
                    </div>
                    <div className="pt-history-a">
                      <strong>{t("Your Response:")}</strong> {item.candidateAnswer}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* API Error Banner with Retry */}
            {apiError && (
              <div className="pt-notice err" style={{ margin: 0 }} role="alert">
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10
                  }}
                >
                  <span>{apiError}</span>
                  <button
                    type="button"
                    className="pt-btn-ghost"
                    style={{ minHeight: 32, padding: "0 12px", fontSize: 12.5 }}
                    onClick={() => {
                      if (
                        failedAction === "evaluate" ||
                        (!currentQuestion && transcript.length >= totalQuestions)
                      ) {
                        fetchFinalEvaluation(daf, transcript);
                      } else if (failedAction === "question" || !currentQuestion) {
                        fetchNextQuestion(
                          daf,
                          transcript,
                          transcript.length + 1,
                          totalQuestions
                        );
                      } else {
                        setApiError(null);
                      }
                    }}
                  >
                    {t("Retry")}
                  </button>
                </div>
              </div>
            )}

            {/* Loading State */}
            {(loadingQuestion || loadingEvaluation) && (
              <div className="pt-board-card">
                <p className="pt-board-q" style={{ color: "var(--muted)" }}>
                  {loadingEvaluation
                    ? t(
                        "The UPSC Board is reviewing your DAF alignment and complete transcript to prepare your 275-mark evaluation..."
                      )
                    : t(
                        "Board Member is reviewing your DAF & prior responses to frame Question {n}...",
                        { n: transcript.length + 1 }
                      )}
                </p>
              </div>
            )}

            {/* Active Question Card */}
            {!loadingQuestion && !loadingEvaluation && currentQuestion && (
              <div className="pt-board-card">
                <div className="pt-board-meta">
                  <span className="pt-speaker-badge">{currentQuestion.boardMember}</span>
                  <span className="tag">{currentQuestion.category}</span>
                  <span className="pt-anchor-tag">
                    {t("DAF Anchor:")} {currentQuestion.dafAnchor}
                  </span>
                </div>

                <p className="pt-board-q">{currentQuestion.question}</p>

                <div>
                  <button
                    type="button"
                    className="pt-btn-ghost"
                    style={{ minHeight: 30, padding: "0 10px", fontSize: 12.5 }}
                    onClick={() => setShowTip((v) => !v)}
                  >
                    {showTip
                      ? t("Hide Board Focus")
                      : t("Show Board Assessment Focus")}
                  </button>
                  {showTip && currentQuestion.boardTip && (
                    <div className="pt-tip-box" style={{ marginTop: 8 }}>
                      <strong>{t("What the Board is testing:")}</strong>{" "}
                      {currentQuestion.boardTip}
                    </div>
                  )}
                </div>

                <label className="pt-field">
                  <span>
                    {t("Your Spoken Response ({count} {unit})", {
                      count: wordCount,
                      unit: wordCount === 1 ? t("word") : t("words")
                    })}
                  </span>
                  <textarea
                    ref={answerInputRef}
                    className="pt-textarea"
                    rows={5}
                    value={draftAnswer}
                    onChange={(e) => {
                      setDraftAnswer(e.target.value);
                      if (apiError) setApiError(null);
                    }}
                    placeholder={t(
                      "Type your balanced, crisp, conversational response as you would speak before the UPSC Board..."
                    )}
                  />
                </label>

                <div
                  className="pt-actions"
                  style={{ justifyContent: "space-between" }}
                >
                  <button
                    type="button"
                    className="pt-btn-ghost"
                    onClick={() => handleSubmitAnswer(true)}
                  >
                    {t("Pass (\"Sorry, I am not aware\")")}
                  </button>
                  <button
                    type="button"
                    className="dl-btn"
                    onClick={() => handleSubmitAnswer(false)}
                  >
                    {currentQuestion.questionNumber >= totalQuestions
                      ? t("Finish & Get Board Evaluation")
                      : t("Submit Answer & Next Question")}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STAGE 3: FINAL BOARD EVALUATION */}
        {stage === "evaluation" && evaluation && (
          <div className="pt-eval-wrap">
            <div className="pt-score-hero">
              <div>
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    color: "var(--sel-fg)"
                  }}
                >
                  {t("Estimated UPSC Personality Test Score")}
                </div>
                <div className="pt-score-num">
                  {evaluation.estimatedScore} <span>/ 275</span>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--sel-fg)" }}>
                  {evaluation.scoreBand}
                </div>
              </div>
              <div style={{ flex: "1 1 320px" }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    marginBottom: 4,
                    color: "var(--fg)"
                  }}
                >
                  {t("Chairperson's Summary Assessment")}
                </div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--fg)" }}>
                  {evaluation.chairpersonVerdict}
                </p>
              </div>
            </div>

            <div>
              <h3 style={{ margin: "0 0 10px", fontSize: 16 }}>
                {t("Official UPSC PT Trait Breakdown")}
              </h3>
              <div className="pt-param-grid">
                {evaluation.parameters.map((param, idx) => {
                  const pct = Math.min(
                    100,
                    Math.max(0, Math.round((param.score / (param.maxScore || 55)) * 100))
                  );
                  return (
                    <div key={idx} className="pt-param-card">
                      <div className="pt-param-top">
                        <span>{param.name}</span>
                        <span>
                          {param.score} / {param.maxScore}
                        </span>
                      </div>
                      <div className="pt-progress-track">
                        <div
                          className="pt-progress-fill"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.45 }}>
                        {param.remark}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-diag-grid">
              <div className="pt-diag-card">
                <h4>{t("Key Strengths")}</h4>
                <ul>
                  {evaluation.strengths.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-diag-card">
                <h4>{t("Areas for Improvement")}</h4>
                <ul>
                  {evaluation.improvementAreas.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-diag-card">
                <h4>{t("DAF Blindspots to Prepare")}</h4>
                <ul>
                  {evaluation.dafBlindspots.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 style={{ margin: "0 0 10px", fontSize: 16 }}>
                {t("Question-by-Question Review & Ideal Approach")}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {evaluation.questionReviews.map((rev) => {
                  const matched = transcript.find(
                    (entry) => entry.questionNumber === rev.questionNumber
                  );
                  return (
                    <div key={rev.questionNumber} className="pt-review-card">
                      <div className="pt-board-meta">
                        <span className="pt-speaker-badge">Q{rev.questionNumber}</span>
                        <span className="tag">{rev.rating}</span>
                        {matched && (
                          <span className="pt-anchor-tag">
                            {matched.boardMember} · {matched.category}
                          </span>
                        )}
                      </div>
                      <div style={{ fontWeight: 600, fontSize: 15, color: "var(--fg)" }}>
                        {rev.question}
                      </div>
                      {matched && (
                        <div style={{ fontSize: 13.5, color: "var(--muted)" }}>
                          <strong>{t("Your Response:")}</strong> {matched.candidateAnswer}
                        </div>
                      )}
                      <div style={{ fontSize: 13.5, color: "var(--fg)" }}>
                        <strong>{t("Board Feedback:")}</strong> {rev.feedback}
                      </div>
                      <div className="pt-ideal-box">
                        <strong>{t("Ideal UPSC Board Response:")}</strong>{" "}
                        {rev.idealResponse}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-actions" style={{ justifyContent: "space-between", paddingTop: 6 }}>
              <div className="pt-actions">
                <button
                  type="button"
                  className="dl-btn"
                  onClick={handleSubmitDafForPt}
                >
                  {t("Retake PT with Same DAF")}
                </button>
                <button
                  type="button"
                  className="dl-btn-sec"
                  onClick={() => setStage("daf")}
                >
                  {t("Edit DAF")}
                </button>
              </div>
              <button
                type="button"
                className="pt-btn-ghost"
                onClick={handleDownloadPdf}
              >
                {t("Download Evaluation PDF")}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
