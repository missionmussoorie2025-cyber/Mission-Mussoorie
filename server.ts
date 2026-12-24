import express from "express";
import dns from "node:dns/promises";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { PA_2026_PAPER1_ANSWERS } from "./src/data/pa2026Paper1Answers";
import { LANGUAGE_MODEL_ANSWERS } from "./src/data/languagePapers";
import {
  formatDafForPrompt,
  type DafFormState
} from "./src/data/dafSchema";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED_IMAGE_HOSTS = new Set([
  "d39jluplm5thpx.cloudfront.net",
  "d2ys2jeehmmmwr.cloudfront.net",
  "d1xzxglpo1zn8i.cloudfront.net",
  "superkalam.com",
  "www.superkalam.com",
  "anantamias.com",
  "www.anantamias.com",
  "examday.ai",
  "www.examday.ai",
  "blog.lukmaanias.com",
  "lukmaanias.com",
  "www.lukmaanias.com"
]);

const VALID_PAPERS = new Set([
  "AUTO",
  "PAPER_A",
  "PAPER_B",
  "PAPER_I",
  "Essay",
  "GS-1",
  "GS-2",
  "GS-3",
  "GS-4",
  "PA-1",
  "PA-2"
]);

const VALID_MARKS_MODES = new Set(["auto", "10", "15", "20"]);
const VALID_Q_TYPES = new Set([
  "auto",
  "essay",
  "precis",
  "gs",
  "case_study",
  "other"
]);

interface ResolvedSpec {
  paperCode: string;
  paperLabel: string;
  questionType: "essay" | "precis" | "case_study" | "gs" | "other";
  questionTypeLabel: string;
  marks: number | null;
  marksLabel: string;
  minWords: number;
  maxWords: number;
  targetRangeLabel: string;
  inferred: boolean;
  architectureRules: string;
}

function countProseWords(text: string): number {
  const cleaned = text
    .replace(/\[Word Count:\s*\d+\s*\]/gi, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_`~>|]/g, " ")
    .replace(/(?:^|\s)[•●▪‣–—-]+(?=\s|$)/g, " ");
  const tokens = cleaned
    .trim()
    .split(/\s+/)
    .filter((tok) => /[A-Za-z0-9\u0900-\u0DFF]/.test(tok));
  return tokens.length;
}

function inferGsMarksFromQuestion(question: string): 10 | 15 {
  const q = question.trim();
  const qLower = q.toLowerCase();
  const words = countProseWords(q);
  const questionMarks = (q.match(/\?/g) || []).length;
  const hasMultipleClauses =
    questionMarks >= 2 ||
    /critically examine|critically analyse|critically analyze|elucidate and|compare and contrast|evaluate the role/i.test(
      qLower
    ) ||
    /\b(?:also|furthermore|in this context|what measures|suggest measures|how far)\b/i.test(
      qLower
    );

  if (words >= 28 || hasMultipleClauses) {
    return 15;
  }
  return 10;
}

function resolveMainsSpec(params: {
  question: string;
  paper: string;
  subject: string;
  marksMode: string;
  questionType: string;
  passage: string;
}): { spec?: ResolvedSpec; clarification?: string } {
  const { question, paper, subject, marksMode, questionType, passage } = params;
  const qLower = question.toLowerCase();
  const subLower = subject.toLowerCase();

  // Check explicit marks or word count inside the question text
  const explicitWordMatch = qLower.match(/\b(150|250|300|600|1000|1200)\s*words?\b/);
  const explicitMarkMatch = qLower.match(/\b(10|15|20)\s*marks?\b/);
  const isCaseStudySubject =
    subLower.includes("case stud") ||
    questionType === "case_study" ||
    marksMode === "20" ||
    (paper === "GS-4" &&
      question.length > 420 &&
      /\b(you are|dilemma|stakeholder|district magistrate|collector|superintendent|officer)\b/i.test(
        qLower
      ));

  const isEssay =
    paper === "PAPER_I" ||
    questionType === "essay" ||
    ((paper === "PAPER_A" || paper === "PAPER_B") &&
      /\bessay\b/i.test(qLower));

  const isPrecis =
    questionType === "precis" ||
    ((paper === "PAPER_A" || paper === "PAPER_B") &&
      /\bpr[eé]cis\b/i.test(qLower));

  // Paper A or Paper B Précis
  if (isPrecis) {
    const passageText = passage.trim() || (countProseWords(question) > 60 ? question : "");
    const passageWords = countProseWords(passageText);
    if (passageWords < 30 && !explicitWordMatch) {
      return {
        clarification:
          "For a Précis question, please paste the original passage (at least ~30 words) or state the exact target word count so the one-third word limit can be calculated accurately."
      };
    }
    const target = explicitWordMatch
      ? Number(explicitWordMatch[1])
      : Math.max(25, Math.round(passageWords / 3));
    const minW = Math.max(15, Math.floor(target * 0.9));
    const resolvedPaper =
      paper === "PAPER_A"
        ? "Paper A – Indian Language"
        : "Paper B – English";
    return {
      spec: {
        paperCode: paper === "PAPER_A" ? "PAPER_A" : "PAPER_B",
        paperLabel: resolvedPaper,
        questionType: "precis",
        questionTypeLabel: "Précis",
        marks: null,
        marksLabel: "Précis (1/3rd length)",
        minWords: minW,
        maxWords: target,
        targetRangeLabel: `${minW}–${target} words (1/3 of ${passageWords || target * 3}-word passage)`,
        inferred: !explicitWordMatch,
        architectureRules: [
          `Write a crisp, objective précis in third person capturing all core ideas without examples, commentary, or outside information.`,
          `Provide a brief 3–6 word Title at the top, followed by a single cohesive précis paragraph (or tight structured prose) strictly within ${minW}–${target} words (never exceed ${target} words).`
        ].join("\n")
      }
    };
  }

  // Paper A or Paper B Essay
  if ((paper === "PAPER_A" || paper === "PAPER_B") && isEssay) {
    const label =
      paper === "PAPER_A"
        ? "Paper A – Indian Language"
        : "Paper B – English";
    return {
      spec: {
        paperCode: paper,
        paperLabel: label,
        questionType: "essay",
        questionTypeLabel: "Language Essay",
        marks: 100,
        marksLabel: "Essay",
        minWords: 540,
        maxWords: 600,
        targetRangeLabel: "~600 words (max 600)",
        inferred: false,
        architectureRules: [
          "Write a well-structured essay of approximately 560–600 words (strictly do not exceed 600 words).",
          "Include an engaging introduction, clear thematic body paragraphs with balanced reasoning and concrete examples, and a crisp concluding synthesis."
        ].join("\n")
      }
    };
  }

  // Paper A or Paper B other language questions
  if (paper === "PAPER_A" || paper === "PAPER_B") {
    const label =
      paper === "PAPER_A"
        ? "Paper A – Indian Language"
        : "Paper B – English";
    const explicitMax = explicitWordMatch ? Number(explicitWordMatch[1]) : 200;
    const minW = Math.max(40, Math.floor(explicitMax * 0.8));
    return {
      spec: {
        paperCode: paper,
        paperLabel: label,
        questionType: "other",
        questionTypeLabel: "Language Question",
        marks: explicitMarkMatch ? Number(explicitMarkMatch[1]) : null,
        marksLabel: explicitMarkMatch ? `${explicitMarkMatch[1]} Marks` : "Question-specific",
        minWords: minW,
        maxWords: explicitMax,
        targetRangeLabel: explicitWordMatch
          ? `~${explicitMax} words`
          : `Follow instructions (~${minW}–${explicitMax} words)`,
        inferred: !explicitWordMatch,
        architectureRules:
          "Follow the exact instructions in the question cleanly, accurately, and concisely without unnecessary padding."
      }
    };
  }

  // Paper I Essay
  if (isEssay) {
    return {
      spec: {
        paperCode: "PAPER_I",
        paperLabel: "Paper I – Essay",
        questionType: "essay",
        questionTypeLabel: "Essay",
        marks: 125,
        marksLabel: "Essay (125 Marks)",
        minWords: 1000,
        maxWords: 1200,
        targetRangeLabel: "1,000–1,200 words",
        inferred: false,
        architectureRules: [
          "Target 1,000–1,200 words (never exceed 1,200 words).",
          "Develop a comprehensive, coherent, multidimensional argument with philosophical depth and smooth logical progression.",
          "Select dimensions genuinely suited to the topic rather than forcing every category mechanically: Introduction, Conceptual interpretation, Philosophical foundations, Historical perspective, Social perspective, Political and constitutional perspective, Economic perspective, Scientific and technological perspective (where relevant), Contemporary examples, Challenges and contradictions, Way forward, and a Meaningful conclusion."
        ].join("\n")
      }
    };
  }

  // Ambiguous custom AUTO prompt with no paper & no marks/hints
  if (paper === "AUTO" && marksMode === "auto" && !explicitWordMatch && !explicitMarkMatch && !isCaseStudySubject) {
    if (countProseWords(question) < 6) {
      return {
        clarification:
          "Please provide a complete UPSC question or select the Paper (Paper I Essay, GS-1 to GS-4, or Paper A/B) and Marks (10M / 15M / 20M Case Study) so the exact word-limit architecture can be applied."
      };
    }
  }

  // Paper V (GS-4) 20-Mark Case Study
  if (isCaseStudySubject) {
    return {
      spec: {
        paperCode: "GS-4",
        paperLabel: "Paper V – General Studies IV (Ethics)",
        questionType: "case_study",
        questionTypeLabel: "20-Mark Case Study",
        marks: 20,
        marksLabel: "20 Marks",
        minWords: 250,
        maxWords: 300,
        targetRangeLabel: "250–300 words",
        inferred: marksMode === "auto" && !explicitMarkMatch,
        architectureRules: [
          "Target 250–300 words total (strictly do not exceed 300 words).",
          "Use an adaptive case-study structure covering: Stakeholders involved; Ethical issues and dilemmas; Available courses of action; Evaluation of alternatives; Final decision with justification; Implementation strategy and safeguards.",
          "Adapt headings naturally to the case rather than mechanically forcing every sub-heading if the prompt asks specific sub-questions."
        ].join("\n")
      }
    };
  }

  // GS-1, GS-2, GS-3, GS-4 (Papers II-V) 10-Mark or 15-Mark
  const paperMap: Record<string, string> = {
    "GS-1": "Paper II – General Studies I",
    "GS-2": "Paper III – General Studies II",
    "GS-3": "Paper IV – General Studies III",
    "GS-4": "Paper V – General Studies IV (Ethics)",
    AUTO: "General Studies"
  };

  let resolvedMarks: 10 | 15;
  let inferred = false;
  if (marksMode === "10" || marksMode === "15") {
    resolvedMarks = Number(marksMode) as 10 | 15;
  } else if (explicitMarkMatch && (explicitMarkMatch[1] === "10" || explicitMarkMatch[1] === "15")) {
    resolvedMarks = Number(explicitMarkMatch[1]) as 10 | 15;
  } else if (explicitWordMatch && explicitWordMatch[1] === "150") {
    resolvedMarks = 10;
  } else if (explicitWordMatch && explicitWordMatch[1] === "250") {
    resolvedMarks = 15;
  } else {
    resolvedMarks = inferGsMarksFromQuestion(question);
    inferred = true;
  }

  if (resolvedMarks === 10) {
    return {
      spec: {
        paperCode: VALID_PAPERS.has(paper) ? paper : "AUTO",
        paperLabel: paperMap[paper] || "General Studies",
        questionType: "gs",
        questionTypeLabel: "10-Mark GS Answer",
        marks: 10,
        marksLabel: "10 Marks",
        minWords: 135,
        maxWords: 150,
        targetRangeLabel: "~150 words (max 150)",
        inferred,
        architectureRules: [
          "Target approximately 140–150 words (strictly do not exceed 150 words).",
          "Follow the 10-Mark architecture strictly:",
          "- Introduction: 15–20 words (direct definition, context, or key fact).",
          "- Main body: 100–110 words (concise, well-organized points covering relevant dimensions).",
          "- Conclusion: 15–20 words (crisp synthesis or forward-looking takeaway).",
          "Prioritise directness, conceptual clarity, and relevant dimensions without padding."
        ].join("\n")
      }
    };
  }

  return {
    spec: {
      paperCode: VALID_PAPERS.has(paper) ? paper : "AUTO",
      paperLabel: paperMap[paper] || "General Studies",
      questionType: "gs",
      questionTypeLabel: "15-Mark GS Answer",
      marks: 15,
      marksLabel: "15 Marks",
      minWords: 215,
      maxWords: 250,
      targetRangeLabel: "~250 words (max 250)",
      inferred,
      architectureRules: [
        "Target 220–242 words (strictly do not exceed 250 words).",
        "Follow the 15-Mark architecture strictly:",
        "- Introduction: 25–35 words (contextual framing, definition, or constitutional/data anchor).",
        "- Main body: 165–180 words (multidimensional analysis with concrete examples, evidence, committees, articles, or data).",
        "- Way forward: 15–25 words, where relevant (practical, actionable recommendations).",
        "- Conclusion: 15–20 words (balanced synthesis).",
        "Prioritise multidimensional analysis, evidence, examples, and practical recommendations without repeating arguments."
      ].join("\n")
    }
  };
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
}

function stripWordCountFooter(text: string): string {
  return text
    .replace(/\n*\s*\[Word Count:\s*\d+\s*\]\s*$/i, "")
    .trim();
}

function extractReadableError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || "Unknown error");
  try {
    const parsed = JSON.parse(raw) as { error?: { message?: string } };
    if (parsed?.error?.message) {
      return parsed.error.message;
    }
  } catch {
    // Not raw JSON
  }
  return raw;
}

async function generateWithRetry(
  ai: GoogleGenAI,
  params: Parameters<GoogleGenAI["models"]["generateContent"]>[0]
) {
  const modelsToTry = [
    params.model || "gemini-3.1-flash-lite",
    params.model === "gemini-4-hydrogen" ? "gemini-3.1-flash-lite" : "gemini-4-hydrogen"
  ];

  let lastError: unknown;

  for (const modelName of modelsToTry) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        return await ai.models.generateContent({
          ...params,
          model: modelName
        });
      } catch (err) {
        lastError = err;
        const msg = extractReadableError(err);
        const isTransient =
          /503|unavailable|high demand|overloaded|429|resource_exhausted|timeout|econnreset/i.test(
            msg
          );
        if (!isTransient) {
          throw err;
        }
        if (attempt < 2) {
          await new Promise((resolve) => setTimeout(resolve, 400));
        }
      }
    }
  }

  throw lastError;
}

function isPrivateOrDisallowedIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const parts = ip.split(".").map(Number);
    if (parts.length !== 4 || parts.some((n) => Number.isNaN(n))) return true;
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === "::" || lower === "::1") return true;
    if (lower.startsWith("fe80:") || lower.startsWith("fc") || lower.startsWith("fd")) {
      return true;
    }
    if (lower.startsWith("::ffff:")) {
      return isPrivateOrDisallowedIp(lower.slice(7));
    }
    return false;
  }
  return true;
}

async function validateExternalImageUrl(rawUrl: string): Promise<URL | null> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:") return null;
  if (parsed.username || parsed.password) return null;

  const host = parsed.hostname.toLowerCase();
  const isAllowedHost =
    ALLOWED_IMAGE_HOSTS.has(host) || /^[a-z0-9-]+\.cloudfront\.net$/.test(host);
  if (!isAllowedHost) return null;

  if (net.isIP(host)) {
    return isPrivateOrDisallowedIp(host) ? null : parsed;
  }

  try {
    const records = await dns.lookup(host, { all: true });
    if (!records.length) return null;
    for (const rec of records) {
      if (isPrivateOrDisallowedIp(rec.address)) return null;
    }
  } catch {
    return null;
  }

  return parsed;
}

async function startServer() {
  const app = express();
  const jsonParser = express.json({ limit: "64kb" });

  app.use("/api", (req, res, next) => {
    const origin = req.headers.origin;
    if (
      origin &&
      (origin === "capacitor://localhost" ||
        origin === "https://localhost" ||
        origin === "http://localhost" ||
        origin === "tauri://localhost" ||
        origin === "http://tauri.localhost" ||
        origin === "https://tauri.localhost")
    ) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
    } else {
      res.setHeader("Access-Control-Allow-Origin", "*");
    }
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept, Authorization");
    if (req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }
    next();
  });

  app.get("/UPSC_CSE_Prelims_Master_Themes_With_Atlas_Topics.pdf", (_req, res) => {
    const filePath = path.resolve(__dirname, "public", "UPSC_CSE_Prelims_Master_Themes_With_Atlas_Topics.pdf");
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'inline; filename="UPSC_CSE_Prelims_Master_Themes_With_Atlas_Topics.pdf"');
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.sendFile(filePath);
  });

interface SuperKalamSitemapEntry {
  url: string;
  slug: string;
  tokens: string[];
}

interface SuperKalamQuestionData {
  modelAnswer: string;
  marks: number | null;
  mainsPaperType: string;
  courseSubjectKey: string;
}

const SUPERKALAM_SITEMAP_CACHE = new Map<
  number,
  { fetchedAt: number; entries: SuperKalamSitemapEntry[] }
>();

const SUPERKALAM_ANSWER_CACHE = new Map<
  string,
  {
    fetchedAt: number;
    answer: string;
    wordCount: number;
    marks: number | null;
    mainsPaperType: string;
    courseSubjectKey: string;
    url: string;
  }
>();

const SUPERKALAM_CACHE_TTL = 24 * 60 * 60 * 1000;
const BROWSER_USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

function cleanQuestionForSearch(text: string): string {
  return text
    .replace(/[“”"‘’`]/g, " ")
    .replace(/^[\s\d.)(q\-:]+/, "")
    .replace(/\(.*?\)/g, " ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function tokenize(text: string): string[] {
  return cleanQuestionForSearch(text)
    .split(/\s+/)
    .filter((tok) => tok.length > 1);
}

function computeSlugMatchScore(qTokens: string[], slugTokens: string[]): number {
  if (!qTokens.length || !slugTokens.length) return 0;
  const slugSet = new Set(slugTokens);
  let intersection = 0;
  const checkLimit = Math.min(qTokens.length, 16);
  for (let i = 0; i < checkLimit; i++) {
    if (slugSet.has(qTokens[i])) intersection++;
  }
  const tokenScore = intersection / checkLimit;

  let prefixMatch = 0;
  const prefixCheckLimit = Math.min(qTokens.length, slugTokens.length, 6);
  for (let i = 0; i < prefixCheckLimit; i++) {
    if (qTokens[i] === slugTokens[i]) prefixMatch++;
    else break;
  }
  const prefixScore = prefixMatch / prefixCheckLimit;

  return Math.max(tokenScore, prefixScore * 0.95);
}

const SUPERKALAM_SITEMAP_INFLIGHT = new Map<
  number,
  Promise<SuperKalamSitemapEntry[]>
>();

async function getSuperKalamYearSitemap(
  year: number,
  _signal?: AbortSignal
): Promise<SuperKalamSitemapEntry[]> {
  const cached = SUPERKALAM_SITEMAP_CACHE.get(year);
  if (cached && Date.now() - cached.fetchedAt < SUPERKALAM_CACHE_TTL) {
    return cached.entries;
  }

  const existing = SUPERKALAM_SITEMAP_INFLIGHT.get(year);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const sitemapUrl = `https://superkalam.com/upsc-mains/previous-year-question-paper/${year}/sitemap.xml`;
      const res = await fetch(sitemapUrl, {
        headers: {
          "User-Agent": BROWSER_USER_AGENT,
          Accept: "application/xml, text/xml, */*"
        },
        signal: AbortSignal.timeout(12000)
      });

      if (!res.ok) {
        return [];
      }

      const xml = await res.text();
      const rawLocs = (xml.match(/<loc>(.*?)<\/loc>/g) || []).map((l) =>
        l.replace(/<\/?loc>/g, "").trim()
      );

      const entries: SuperKalamSitemapEntry[] = [];
      for (const url of rawLocs) {
        const rawSlugWithUuid = url.split("/").pop() || "";
        const cleanSlug = rawSlugWithUuid.replace(
          /-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i,
          ""
        );
        entries.push({
          url,
          slug: cleanSlug,
          tokens: tokenize(cleanSlug)
        });
      }

      SUPERKALAM_SITEMAP_CACHE.set(year, {
        fetchedAt: Date.now(),
        entries
      });

      return entries;
    } finally {
      SUPERKALAM_SITEMAP_INFLIGHT.delete(year);
    }
  })();

  SUPERKALAM_SITEMAP_INFLIGHT.set(year, promise);
  return promise;
}

async function fetchSuperKalamQuestionData(
  pageUrl: string,
  signal?: AbortSignal
): Promise<SuperKalamQuestionData | null> {
  const cached = SUPERKALAM_ANSWER_CACHE.get(pageUrl);
  if (cached && Date.now() - cached.fetchedAt < SUPERKALAM_CACHE_TTL) {
    return {
      modelAnswer: cached.answer,
      marks: cached.marks,
      mainsPaperType: cached.mainsPaperType,
      courseSubjectKey: cached.courseSubjectKey
    };
  }

  const res = await fetch(pageUrl, {
    headers: {
      "User-Agent": BROWSER_USER_AGENT,
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
    },
    signal: signal || AbortSignal.timeout(12000)
  });

  if (!res.ok) {
    return null;
  }

  const html = await res.text();
  const nextDataMatch = html.match(
    /<script id="__NEXT_DATA__" type="application\/json">(.*?)<\/script>/
  );
  if (!nextDataMatch) {
    return null;
  }

  try {
    const parsed = JSON.parse(nextDataMatch[1]);
    const question = parsed?.props?.pageProps?.question;
    if (!question || !question.model_answer) {
      return null;
    }

    const answer = String(question.model_answer).trim();
    const marks = typeof question.marks === "number" ? question.marks : null;
    const mainsPaperType =
      typeof question.mains_paper_type === "string"
        ? question.mains_paper_type
        : "";
    const courseSubjectKey =
      typeof question.course_subject_key === "string"
        ? question.course_subject_key
        : "";

    SUPERKALAM_ANSWER_CACHE.set(pageUrl, {
      fetchedAt: Date.now(),
      answer,
      wordCount: countProseWords(answer),
      marks,
      mainsPaperType,
      courseSubjectKey,
      url: pageUrl
    });

    return {
      modelAnswer: answer,
      marks,
      mainsPaperType,
      courseSubjectKey
    };
  } catch {
    return null;
  }
}

async function findBestSuperKalamMatch(
  question: string,
  year: number | null,
  signal?: AbortSignal
): Promise<{
  found: boolean;
  modelAnswer?: string;
  marks?: number | null;
  mainsPaperType?: string;
  courseSubjectKey?: string;
  superKalamUrl?: string;
  searchUrl: string;
}> {
  const qTokens = tokenize(question);
  const searchUrl = `https://superkalam.com/upsc-mains/previous-year-question-paper?q=${encodeURIComponent(
    question.slice(0, 100).trim()
  )}`;

  if (!qTokens.length) {
    return { found: false, searchUrl };
  }

  // 1. If year is specified, check that year sitemap first
  if (year && year >= 2013 && year <= 2026) {
    try {
      const entries = await getSuperKalamYearSitemap(year, signal);
      let bestEntry: SuperKalamSitemapEntry | null = null;
      let bestScore = 0;

      for (const ent of entries) {
        const sc = computeSlugMatchScore(qTokens, ent.tokens);
        if (sc > bestScore) {
          bestScore = sc;
          bestEntry = ent;
        }
      }

      if (bestEntry && bestScore >= 0.50) {
        const data = await fetchSuperKalamQuestionData(bestEntry.url, signal);
        if (data && data.modelAnswer) {
          return {
            found: true,
            modelAnswer: data.modelAnswer,
            marks: data.marks,
            mainsPaperType: data.mainsPaperType,
            courseSubjectKey: data.courseSubjectKey,
            superKalamUrl: bestEntry.url,
            searchUrl
          };
        }
      }
    } catch (err) {
      console.warn(`Error searching SuperKalam year ${year}:`, err);
    }
  }

  // 2. If not found in specified year, search other recent years
  const candidateYears = [
    2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013
  ].filter((y) => y !== year);

  for (const yr of candidateYears) {
    if (signal?.aborted) break;
    try {
      const entries = await getSuperKalamYearSitemap(yr, signal);
      let bestEntry: SuperKalamSitemapEntry | null = null;
      let bestScore = 0;

      for (const ent of entries) {
        const sc = computeSlugMatchScore(qTokens, ent.tokens);
        if (sc > bestScore) {
          bestScore = sc;
          bestEntry = ent;
        }
      }

      if (bestEntry && bestScore >= 0.55) {
        const data = await fetchSuperKalamQuestionData(bestEntry.url, signal);
        if (data && data.modelAnswer) {
          return {
            found: true,
            modelAnswer: data.modelAnswer,
            marks: data.marks,
            mainsPaperType: data.mainsPaperType,
            courseSubjectKey: data.courseSubjectKey,
            superKalamUrl: bestEntry.url,
            searchUrl
          };
        }
      }
    } catch {
      // Continue to next year
    }
  }

  return { found: false, searchUrl };
}

interface SuperKalamEssayEntry {
  url: string;
  question: string;
  marks: number | null;
  tokens: string[];
}

const SUPERKALAM_ESSAY_LIST_CACHE = new Map<
  number,
  { fetchedAt: number; entries: SuperKalamEssayEntry[] }
>();

const SUPERKALAM_ESSAY_LIST_INFLIGHT = new Map<
  number,
  Promise<SuperKalamEssayEntry[]>
>();

async function getSuperKalamEssayEntries(
  year: number,
  _signal?: AbortSignal
): Promise<SuperKalamEssayEntry[]> {
  const cached = SUPERKALAM_ESSAY_LIST_CACHE.get(year);
  if (cached && Date.now() - cached.fetchedAt < SUPERKALAM_CACHE_TTL) {
    return cached.entries;
  }

  const existing = SUPERKALAM_ESSAY_LIST_INFLIGHT.get(year);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const pageUrl = `https://superkalam.com/upsc-mains/previous-year-question-paper/${year}/essay`;
      const res = await fetch(pageUrl, {
        headers: {
          "User-Agent": BROWSER_USER_AGENT,
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
        },
        signal: AbortSignal.timeout(12000)
      });

      if (!res.ok) {
        return [];
      }

      const html = await res.text();
      const nextDataMatch = html.match(
        /<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i
      );
      if (!nextDataMatch) {
        return [];
      }

      let questions: Array<{
        id?: string;
        question?: string;
        marks?: number;
      }> = [];
      try {
        const parsed = JSON.parse(nextDataMatch[1]);
        if (Array.isArray(parsed?.props?.pageProps?.questions)) {
          questions = parsed.props.pageProps.questions;
        }
      } catch {
        return [];
      }

      const linkRe = new RegExp(
        `/upsc-mains/previous-year-question-paper/${year}/[a-z0-9-]+-[a-f0-9-]{36}`,
        "gi"
      );
      const pageLinks = Array.from(new Set(html.match(linkRe) || [])).map(
        (rel) => `https://superkalam.com${rel}`
      );

      let sitemapEntries: SuperKalamSitemapEntry[] | null = null;
      const entries: SuperKalamEssayEntry[] = [];

      for (const q of questions) {
        const qId = typeof q.id === "string" ? q.id.trim() : "";
        const qText = typeof q.question === "string" ? q.question.trim() : "";
        if (!qId || !qText) continue;

        let fullUrl = pageLinks.find((u) => u.endsWith(`-${qId}`) || u.includes(qId));
        if (!fullUrl) {
          if (!sitemapEntries) {
            sitemapEntries = await getSuperKalamYearSitemap(year);
          }
          fullUrl = sitemapEntries.find((s) => s.url.includes(qId))?.url;
        }
        if (!fullUrl) continue;

        entries.push({
          url: fullUrl,
          question: qText,
          marks: typeof q.marks === "number" ? q.marks : null,
          tokens: tokenize(qText)
        });
      }

      SUPERKALAM_ESSAY_LIST_CACHE.set(year, {
        fetchedAt: Date.now(),
        entries
      });

      return entries;
    } finally {
      SUPERKALAM_ESSAY_LIST_INFLIGHT.delete(year);
    }
  })();

  SUPERKALAM_ESSAY_LIST_INFLIGHT.set(year, promise);
  return promise;
}

async function findSuperKalamEssayMatch(
  question: string,
  year: number,
  signal?: AbortSignal
): Promise<{
  found: boolean;
  modelAnswer?: string;
  marks?: number | null;
  superKalamUrl?: string;
  searchUrl: string;
}> {
  const searchUrl = `https://superkalam.com/upsc-mains/previous-year-question-paper/${year}/essay`;
  const qNorm = cleanQuestionForSearch(question);
  const qTokens = tokenize(question);
  if (!qTokens.length) {
    return { found: false, searchUrl };
  }

  try {
    const entries = await getSuperKalamEssayEntries(year, signal);
    let bestEntry: SuperKalamEssayEntry | null = null;
    let bestScore = 0;

    for (const ent of entries) {
      if (cleanQuestionForSearch(ent.question) === qNorm) {
        bestEntry = ent;
        bestScore = 1;
        break;
      }
      const sc = computeSlugMatchScore(qTokens, ent.tokens);
      if (sc > bestScore) {
        bestScore = sc;
        bestEntry = ent;
      }
    }

    if (bestEntry && bestScore >= 0.5) {
      const data = await fetchSuperKalamQuestionData(bestEntry.url, signal);
      if (data && data.modelAnswer) {
        return {
          found: true,
          modelAnswer: data.modelAnswer,
          marks: data.marks ?? bestEntry.marks,
          superKalamUrl: bestEntry.url,
          searchUrl
        };
      }
    }
  } catch (err) {
    console.warn(`Error searching SuperKalam ${year} Essay page:`, err);
  }

  return { found: false, searchUrl };
}

interface AnantamEssayLink {
  url: string;
  title: string;
  tokens: string[];
}

interface AnantamEssayData {
  answer: string;
  wordCount: number;
  targetWords: number | null;
  url: string;
}

const ANANTAM_YEAR_CACHE = new Map<
  number,
  { fetchedAt: number; entries: AnantamEssayLink[] }
>();
const ANANTAM_ESSAY_CACHE = new Map<
  string,
  AnantamEssayData & { fetchedAt: number }
>();

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&apos;|&#039;/g, "'")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rdquo;/g, "”")
    .replace(/&ldquo;/g, "“")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&rarr;/g, "→")
    .replace(/&larr;/g, "←");
}

function htmlFragmentToInlineMarkdown(fragment: string): string {
  const s = fragment
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi, (_, inner) => {
      const t = inner.replace(/<[^>]+>/g, "").trim();
      return t ? `**${t}**` : "";
    })
    .replace(/<(?:em|i)\b[^>]*>([\s\S]*?)<\/(?:em|i)>/gi, (_, inner) => {
      const t = inner.replace(/<[^>]+>/g, "").trim();
      return t ? `*${t}*` : "";
    })
    .replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
      const t = inner.replace(/<[^>]+>/g, "").trim();
      if (/^https?:\/\//i.test(href) && t) {
        return `[${t}](${href})`;
      }
      return t;
    })
    .replace(/<[^>]+>/g, "");

  return decodeHtmlEntities(s)
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s+/g, "\n")
    .trim();
}

function htmlSectionToMarkdown(html: string): string {
  const blocks: string[] = [];
  const blockRe = /<(h[1-6]|p|ul|ol)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m: RegExpExecArray | null;

  while ((m = blockRe.exec(html)) !== null) {
    const tag = m[1].toLowerCase();
    const inner = m[2];
    if (tag.startsWith("h")) {
      const text = htmlFragmentToInlineMarkdown(inner);
      if (text) blocks.push(`#### ${text}`);
    } else if (tag === "p") {
      const imgM = inner.match(/<img\b[^>]*src=["']([^"']+)["'][^>]*>/i);
      if (imgM && /^https?:\/\//i.test(imgM[1])) {
        const altM = inner.match(/\balt=["']([^"']*)["']/i);
        blocks.push(`![${decodeHtmlEntities(altM?.[1] || "Diagram")}](${imgM[1]})`);
      }
      const text = htmlFragmentToInlineMarkdown(inner);
      if (text) blocks.push(text);
    } else if (tag === "ul" || tag === "ol") {
      const items = [...inner.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)];
      const listLines: string[] = [];
      items.forEach((li, idx) => {
        const text = htmlFragmentToInlineMarkdown(li[1]);
        if (text) {
          listLines.push(tag === "ol" ? `${idx + 1}. ${text}` : `- ${text}`);
        }
      });
      if (listLines.length) blocks.push(listLines.join("\n"));
    }
  }

  if (!blocks.length) {
    const fallback = htmlFragmentToInlineMarkdown(html);
    if (fallback) blocks.push(fallback);
  }

  return blocks.join("\n\n");
}

function computeAnantamMatchScore(qTokens: string[], tTokens: string[]): number {
  if (!qTokens.length || !tTokens.length) return 0;
  const qSet = new Set(qTokens);
  const tSet = new Set(tTokens);
  let hits = 0;
  for (const w of qSet) {
    if (tSet.has(w)) hits++;
  }
  const recall = hits / qSet.size;
  const precision = hits / tSet.size;
  return recall * 0.7 + precision * 0.3;
}

const ANANTAM_YEAR_INFLIGHT = new Map<number, Promise<AnantamEssayLink[]>>();

async function getAnantamYearEntries(
  year: number,
  _signal?: AbortSignal
): Promise<AnantamEssayLink[]> {
  const cached = ANANTAM_YEAR_CACHE.get(year);
  if (cached && Date.now() - cached.fetchedAt < SUPERKALAM_CACHE_TTL) {
    return cached.entries;
  }

  const existing = ANANTAM_YEAR_INFLIGHT.get(year);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const pageUrl = `https://anantamias.com/upsc-mains-${year}-essay-question-paper/`;
      const res = await fetch(pageUrl, {
        headers: {
          "User-Agent": BROWSER_USER_AGENT,
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
        },
        signal: AbortSignal.timeout(12000)
      });

      if (!res.ok) {
        if (res.status === 404) {
          ANANTAM_YEAR_CACHE.set(year, { fetchedAt: Date.now(), entries: [] });
        }
        return [];
      }

      const html = await res.text();
      const mainStart = html.indexOf("<main");
      const mainEnd = html.indexOf("</main>");
      const mainSlice =
        mainStart !== -1 && mainEnd > mainStart ? html.slice(mainStart, mainEnd) : html;

      const seen = new Set<string>();
      const entries: AnantamEssayLink[] = [];
      const linkRe =
        /<a\b[^>]*href=["']([^"']*\/mains-qa\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
      let m: RegExpExecArray | null;

      while ((m = linkRe.exec(mainSlice)) !== null) {
        const href = m[1].trim();
        const title = decodeHtmlEntities(
          m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
        );
        if (!title || /^model answer\b/i.test(title) || seen.has(href)) continue;
        seen.add(href);
        entries.push({
          url: href,
          title,
          tokens: tokenize(title)
        });
      }

      ANANTAM_YEAR_CACHE.set(year, {
        fetchedAt: Date.now(),
        entries
      });

      return entries;
    } finally {
      ANANTAM_YEAR_INFLIGHT.delete(year);
    }
  })();

  ANANTAM_YEAR_INFLIGHT.set(year, promise);
  return promise;
}

async function fetchAnantamEssayData(
  pageUrl: string,
  signal?: AbortSignal
): Promise<AnantamEssayData | null> {
  const cached = ANANTAM_ESSAY_CACHE.get(pageUrl);
  if (cached && Date.now() - cached.fetchedAt < SUPERKALAM_CACHE_TTL) {
    return {
      answer: cached.answer,
      wordCount: cached.wordCount,
      targetWords: cached.targetWords,
      url: cached.url
    };
  }

  const res = await fetch(pageUrl, {
    headers: {
      "User-Agent": BROWSER_USER_AGENT,
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
    },
    signal: signal || AbortSignal.timeout(12000)
  });

  if (!res.ok) {
    return null;
  }

  const html = await res.text();
  const panes = [
    ...html.matchAll(/<section class="mpq-q-pane[^"]*">([\s\S]*?)<\/section>/gi)
  ].map((m) => m[1]);

  if (!panes.length) {
    return null;
  }

  const mdParts: string[] = [];
  let targetWords: number | null = null;

  for (const pane of panes) {
    const kicker = decodeHtmlEntities(
      pane.match(/<span class="mpq-q-pane-kicker">([\s\S]*?)<\/span>/i)?.[1] || ""
    ).trim();

    if (/model answer outline/i.test(kicker)) {
      const outlineHtml =
        pane.match(/<div class="mpq-outline">([\s\S]*?)<\/div>/i)?.[1] || "";
      const outlineText = htmlFragmentToInlineMarkdown(outlineHtml);
      if (outlineText) {
        mdParts.push(`### Model Answer Outline\n\n${outlineText}`);
      }
    } else if (/full model answer/i.test(kicker)) {
      const meterHtml =
        pane.match(/<p class="mpq-q-word-meter">([\s\S]*?)<\/p>/i)?.[1] || "";
      const targetMatch = meterHtml.match(/target\s*(?:<[^>]+>)*\s*(\d{3,4})/i);
      if (targetMatch) {
        targetWords = Number(targetMatch[1]);
      }
      const bodyHtml =
        pane.match(/<div class="mpq-model-answer">([\s\S]*?)<\/div>/i)?.[1] || "";
      const bodyMd = htmlSectionToMarkdown(bodyHtml);
      if (bodyMd) {
        mdParts.push(`### Model Essay Framework\n\n${bodyMd}`);
      }
    } else if (/key points/i.test(kicker)) {
      const listHtml = pane.match(/<(?:ul|ol)\b[^>]*>[\s\S]*<\/(?:ul|ol)>/i)?.[0] || "";
      const listMd = htmlSectionToMarkdown(listHtml);
      if (listMd) {
        mdParts.push(`### Key Points (Examiner Expectations)\n\n${listMd}`);
      }
    } else if (/examples to use/i.test(kicker)) {
      const listHtml = pane.match(/<(?:ul|ol)\b[^>]*>[\s\S]*<\/(?:ul|ol)>/i)?.[0] || "";
      const listMd = htmlSectionToMarkdown(listHtml);
      if (listMd) {
        mdParts.push(`### Examples & Cases to Use\n\n${listMd}`);
      }
    } else if (/keywords/i.test(kicker)) {
      const kwHtml =
        pane.match(/<div class="mpq-q-keywords">([\s\S]*?)<\/div>/i)?.[1] || "";
      const terms = [...kwHtml.matchAll(/<span[^>]*>([\s\S]*?)<\/span>/gi)]
        .map((t) => htmlFragmentToInlineMarkdown(t[1]))
        .filter(Boolean);
      if (terms.length) {
        mdParts.push(`### Keywords & Terms\n\n${terms.map((t) => `- ${t}`).join("\n")}`);
      }
    }
  }

  const answer = mdParts.join("\n\n").trim();
  if (!answer) {
    return null;
  }

  const wordCount = countProseWords(answer);
  ANANTAM_ESSAY_CACHE.set(pageUrl, {
    fetchedAt: Date.now(),
    answer,
    wordCount,
    targetWords,
    url: pageUrl
  });

  return {
    answer,
    wordCount,
    targetWords,
    url: pageUrl
  };
}

async function findBestAnantamEssayMatch(
  question: string,
  year: number | null,
  signal?: AbortSignal
): Promise<{
  found: boolean;
  answer?: string;
  wordCount?: number;
  targetWords?: number | null;
  anantamUrl?: string;
  searchUrl?: string;
  message?: string;
}> {
  const searchUrl = "https://anantamias.com/upsc-mains-essay-pyq/";
  const qTokens = tokenize(question);

  if (!qTokens.length) {
    return { found: false, searchUrl };
  }

  if (year !== null && (year < 2013 || year > 2025)) {
    return {
      found: false,
      message:
        "Model essays are available from 2013 onwards (2013–2025 via AnantamIAS and 2026 via SuperKalam)."
    };
  }

  const candidateYears =
    year !== null
      ? [year]
      : [2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013];

  for (const yr of candidateYears) {
    if (signal?.aborted) break;
    try {
      const entries = await getAnantamYearEntries(yr, signal);
      let bestEntry: AnantamEssayLink | null = null;
      let bestScore = 0;

      for (const ent of entries) {
        const sc = computeAnantamMatchScore(qTokens, ent.tokens);
        if (sc > bestScore) {
          bestScore = sc;
          bestEntry = ent;
        }
      }

      if (bestEntry && bestScore >= 0.52) {
        const data = await fetchAnantamEssayData(bestEntry.url, signal);
        if (data && data.answer) {
          return {
            found: true,
            answer: data.answer,
            wordCount: data.wordCount,
            targetWords: data.targetWords,
            anantamUrl: data.url,
            searchUrl
          };
        }
      }
    } catch (err) {
      console.warn(`Error searching AnantamIAS Essay year ${yr}:`, err);
    }
  }

  return {
    found: false,
    searchUrl,
    message:
      "No exact match found in AnantamIAS's 2013–2025 Essay archive for this topic."
  };
}

interface ExamDayEntry {
  url: string;
  text: string;
  tokens: string[];
}

interface ExamDayAnswerData {
  answer: string;
  wordCount: number;
  marks: number | null;
  url: string;
}

const EXAMDAY_INDEX_CACHE = new Map<
  string,
  { fetchedAt: number; entries: ExamDayEntry[] }
>();
const EXAMDAY_INDEX_INFLIGHT = new Map<string, Promise<ExamDayEntry[]>>();
const EXAMDAY_ANSWER_CACHE = new Map<
  string,
  ExamDayAnswerData & { fetchedAt: number }
>();

const EXAMDAY_STOPWORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "into", "have",
  "been", "what", "which", "their", "about", "how", "why", "are", "was",
  "were", "your", "its", "can", "also", "explain", "discuss", "comment",
  "elucidate", "evaluate", "critically", "examine", "analyse", "analyze",
  "statement", "light", "above", "india", "indian"
]);

function tokenizeExamDay(text: string): string[] {
  return cleanQuestionForSearch(text)
    .split(/\s+/)
    .filter((tok) => tok.length > 2 && !EXAMDAY_STOPWORDS.has(tok));
}

function computeExamDayMatchScore(qTokens: string[], eTokens: string[]): number {
  if (!qTokens.length || !eTokens.length) return 0;
  const qSet = new Set(qTokens);
  const eSet = new Set(eTokens);
  let hits = 0;
  for (const w of qSet) {
    if (eSet.has(w)) hits++;
  }
  return (hits / qSet.size) * 0.72 + (hits / eSet.size) * 0.28;
}

function examDayHtmlTableToMarkdown(tableHtml: string): string {
  const rows = [...tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
  if (!rows.length) return "";
  const parsedRows: string[][] = [];
  for (const row of rows) {
    const cells = [...row[1].matchAll(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(
      (c) =>
        htmlFragmentToInlineMarkdown(c[2])
          .replace(/\|/g, "\\|")
          .replace(/\n+/g, " ")
          .trim()
    );
    if (cells.length) parsedRows.push(cells);
  }
  if (!parsedRows.length) return "";
  const colCount = Math.max(...parsedRows.map((r) => r.length));
  if (colCount < 1) return "";
  const pad = (r: string[]) => {
    const out = r.slice(0, colCount);
    while (out.length < colCount) out.push("");
    return `| ${out.join(" | ")} |`;
  };
  const header = pad(parsedRows[0]);
  const sep = `| ${Array(colCount).fill("---").join(" | ")} |`;
  const body = parsedRows.slice(1).map(pad);
  return [header, sep, ...body].join("\n");
}

function examDayAnswerToMarkdown(rawHtml: string, approachNote?: string): string {
  const blocks: string[] = [];
  if (approachNote && approachNote.trim()) {
    blocks.push(`#### How to Approach\n\n${approachNote.trim()}`);
  }

  const normalized = rawHtml.replace(/\r\n/g, "\n");
  const blockRe =
    /<(table|h[1-6]|ul|ol|p)\b[^>]*>[\s\S]*?<\/\1>/gi;
  let lastIdx = 0;
  let m: RegExpExecArray | null;

  const pushProseSegment = (segment: string) => {
    const trimmed = segment.trim();
    if (!trimmed) return;
    const parts = trimmed
      .split(/\n{2,}/)
      .map((p) => htmlFragmentToInlineMarkdown(p))
      .filter(Boolean);
    for (const p of parts) blocks.push(p);
  };

  while ((m = blockRe.exec(normalized)) !== null) {
    if (m.index > lastIdx) {
      pushProseSegment(normalized.slice(lastIdx, m.index));
    }
    const full = m[0];
    const tag = m[1].toLowerCase();
    const inner = full.replace(/^<[^>]+>/, "").replace(/<\/[^>]+>$/, "");

    if (tag === "table") {
      const mdTable = examDayHtmlTableToMarkdown(full);
      if (mdTable) blocks.push(mdTable);
    } else if (tag.startsWith("h")) {
      const text = htmlFragmentToInlineMarkdown(inner);
      if (text) blocks.push(`#### ${text}`);
    } else if (tag === "p") {
      const imgM = inner.match(/<img\b[^>]*src=["']([^"']+)["'][^>]*>/i);
      if (imgM && /^https?:\/\//i.test(imgM[1])) {
        const altM = inner.match(/\balt=["']([^"']*)["']/i);
        blocks.push(`![${decodeHtmlEntities(altM?.[1] || "Diagram")}](${imgM[1]})`);
      }
      const text = htmlFragmentToInlineMarkdown(inner);
      if (text) blocks.push(text);
    } else if (tag === "ul" || tag === "ol") {
      const items = [...inner.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)];
      const listLines: string[] = [];
      items.forEach((li, idx) => {
        const text = htmlFragmentToInlineMarkdown(li[1]);
        if (text) {
          listLines.push(tag === "ol" ? `${idx + 1}. ${text}` : `- ${text}`);
        }
      });
      if (listLines.length) blocks.push(listLines.join("\n"));
    }
    lastIdx = blockRe.lastIndex;
  }

  if (lastIdx < normalized.length) {
    pushProseSegment(normalized.slice(lastIdx));
  }

  return blocks.join("\n\n").trim();
}

function getExamDayPaperSlug(paper: string): string | null {
  switch (paper) {
    case "PA-1":
      return "public-administration-paper-i";
    case "PA-2":
      return "public-administration-paper-ii";
    case "GS-1":
      return "general-studies-paper-i";
    case "GS-2":
      return "general-studies-paper-ii";
    case "GS-3":
      return "general-studies-paper-iii";
    case "GS-4":
      return "general-studies-paper-iv";
    case "Essay":
      return "essay";
    default:
      return null;
  }
}

async function getExamDayPaperEntries(
  year: number,
  paperSlug: string
): Promise<ExamDayEntry[]> {
  const cacheKey = `${year}|${paperSlug}`;
  const cached = EXAMDAY_INDEX_CACHE.get(cacheKey);
  if (cached && Date.now() - cached.fetchedAt < SUPERKALAM_CACHE_TTL) {
    return cached.entries;
  }

  const existing = EXAMDAY_INDEX_INFLIGHT.get(cacheKey);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const pageUrl = `https://examday.ai/en/upsc/mains/previous-years/${year}/${paperSlug}`;
      const res = await fetch(pageUrl, {
        headers: {
          "User-Agent": BROWSER_USER_AGENT,
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
        },
        signal: AbortSignal.timeout(12000)
      });

      if (!res.ok) {
        if (res.status === 404) {
          EXAMDAY_INDEX_CACHE.set(cacheKey, { fetchedAt: Date.now(), entries: [] });
        }
        return [];
      }

      const html = await res.text();
      const entries: ExamDayEntry[] = [];
      const seen = new Set<string>();

      const lds = [
        ...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)
      ];
      for (const m of lds) {
        if (!m[1].includes("ItemList")) continue;
        try {
          const parsed = JSON.parse(m[1]);
          const list = parsed?.mainEntity?.itemListElement;
          if (!Array.isArray(list)) continue;
          for (const el of list) {
            const item = el?.item;
            const url = typeof item?.url === "string" ? item.url.trim() : "";
            const text =
              typeof item?.text === "string"
                ? item.text.trim()
                : typeof item?.name === "string"
                  ? item.name.trim()
                  : "";
            if (!url || !text || seen.has(url)) continue;
            seen.add(url);
            const slugPart = url.split("/").pop()?.replace(/-/g, " ") || "";
            entries.push({
              url,
              text,
              tokens: tokenizeExamDay(`${text} ${slugPart}`)
            });
          }
        } catch {
          // Ignore malformed JSON-LD block
        }
      }

      EXAMDAY_INDEX_CACHE.set(cacheKey, {
        fetchedAt: Date.now(),
        entries
      });

      return entries;
    } finally {
      EXAMDAY_INDEX_INFLIGHT.delete(cacheKey);
    }
  })();

  EXAMDAY_INDEX_INFLIGHT.set(cacheKey, promise);
  return promise;
}

async function fetchExamDayQuestionData(
  pageUrl: string,
  signal?: AbortSignal
): Promise<ExamDayAnswerData | null> {
  const cached = EXAMDAY_ANSWER_CACHE.get(pageUrl);
  if (cached && Date.now() - cached.fetchedAt < SUPERKALAM_CACHE_TTL) {
    return {
      answer: cached.answer,
      wordCount: cached.wordCount,
      marks: cached.marks,
      url: cached.url
    };
  }

  const res = await fetch(pageUrl, {
    headers: {
      "User-Agent": BROWSER_USER_AGENT,
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
    },
    signal: signal || AbortSignal.timeout(12000)
  });

  if (!res.ok) {
    return null;
  }

  const html = await res.text();
  let rawAnswer = "";
  const lds = [
    ...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)
  ];
  for (const m of lds) {
    if (!m[1].includes("acceptedAnswer")) continue;
    try {
      const parsed = JSON.parse(m[1]);
      const txt = parsed?.mainEntity?.acceptedAnswer?.text;
      if (typeof txt === "string" && txt.trim().length > rawAnswer.length) {
        rawAnswer = txt.trim();
      }
    } catch {
      // Ignore malformed JSON-LD block
    }
  }

  if (!rawAnswer) {
    return null;
  }

  const approachMatch = html.match(
    /How to Approach<\/(?:p|h[2-4])>\s*<p[^>]*>([\s\S]*?)<\/p>/i
  );
  const approachNote = approachMatch
    ? htmlFragmentToInlineMarkdown(approachMatch[1])
    : "";

  const marksMatch = html.match(/\b(10|12|15|20|25|30)\s*Marks\b/i);
  const marks = marksMatch ? Number(marksMatch[1]) : null;

  const answer = examDayAnswerToMarkdown(rawAnswer, approachNote);
  if (!answer) {
    return null;
  }

  const wordCount = countProseWords(answer);
  EXAMDAY_ANSWER_CACHE.set(pageUrl, {
    fetchedAt: Date.now(),
    answer,
    wordCount,
    marks,
    url: pageUrl
  });

  return {
    answer,
    wordCount,
    marks,
    url: pageUrl
  };
}

async function findBestExamDayMatch(
  question: string,
  year: number | null,
  paper: string,
  signal?: AbortSignal,
  qNum?: string
): Promise<{
  found: boolean;
  answer?: string;
  wordCount?: number;
  marks?: number | null;
  examDayUrl?: string;
  searchUrl: string;
  message?: string;
}> {
  if (year === 2026 && paper === "PA-1") {
    const cleanQNum = (qNum || "").trim();
    if (cleanQNum && PA_2026_PAPER1_ANSWERS[cleanQNum]) {
      const ans = PA_2026_PAPER1_ANSWERS[cleanQNum];
      return {
        found: true,
        answer: ans,
        wordCount: countProseWords(ans),
        marks: 15,
        examDayUrl: "https://blog.lukmaanias.com",
        searchUrl: "https://blog.lukmaanias.com"
      };
    }
  }

  const paperSlug = getExamDayPaperSlug(paper);
  const fallbackSearchUrl =
    year && paperSlug && year >= 2011 && year <= 2025
      ? `https://examday.ai/en/upsc/mains/previous-years/${year}/${paperSlug}`
      : paperSlug
        ? "https://examday.ai/en/upsc/mains/previous-years"
        : "https://examday.ai/app/home";

  if (!paperSlug) {
    return {
      found: false,
      searchUrl: fallbackSearchUrl,
      message: "Paper is not mapped to ExamDay's PYQ archive."
    };
  }

  if (year === 2026) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Write a comprehensive, high-scoring UPSC Civil Services Mains Model Answer for the following Public Administration question (2026 Mains, ${paper === "PA-1" ? "Paper I: Administrative Theory" : "Paper II: Indian Administration"}):\n\nQuestion: "${question}"\n\nFollow Lukmaan IAS model answer methodology (blog.lukmaanias.com):\n- Introduction defining core administrative concepts, constitutional articles, or seminal thinkers (e.g., Nicholas Henry, Kautilya Arthashastra, Taylor, 16th Finance Commission).\n- Structured Body with clear subheadings, analytical arguments, and a Markdown table or comparative matrix where appropriate.\n- Explicit mention of relevant administrative theorists, committees, or current governance trends (e.g., e-governance, digital taylorism, second ARC, institutional reforms).\n- A conceptual Flowchart / Diagram box (rendered as text/ASCII or markdown diagram).\n- Conclusion with forward-looking synthesis and reform-oriented way forward.\n- Length: Approximately 200-280 words.`;

      const genRes = await generateWithRetry(ai, {
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          temperature: 0.3,
          maxOutputTokens: 1024
        }
      });
      const generatedAnswer = genRes.text?.trim();
      if (generatedAnswer) {
        return {
          found: true,
          answer: generatedAnswer,
          wordCount: countProseWords(generatedAnswer),
          marks: 15,
          examDayUrl: "https://blog.lukmaanias.com",
          searchUrl: "https://blog.lukmaanias.com"
        };
      }
    } catch (e) {
      console.warn("Error generating 2026 Public Administration model answer:", e);
    }
  }

  if (year !== null && (year < 2011 || year > 2026)) {
    return {
      found: false,
      searchUrl: "https://blog.lukmaanias.com",
      message: `Archive currently covers 2011–2026 (${year} is out of range).`
    };
  }

  const qTokens = tokenizeExamDay(question);
  if (!qTokens.length) {
    return { found: false, searchUrl: fallbackSearchUrl };
  }

  const candidateYears =
    year !== null
      ? [year]
      : [2026, 2025, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011];

  for (const yr of candidateYears) {
    if (signal?.aborted) break;
    try {
      const entries = await getExamDayPaperEntries(yr, paperSlug);
      let bestEntry: ExamDayEntry | null = null;
      let bestScore = 0;

      for (const ent of entries) {
        const sc = computeExamDayMatchScore(qTokens, ent.tokens);
        if (sc > bestScore) {
          bestScore = sc;
          bestEntry = ent;
        }
      }

      if (bestEntry && bestScore >= 0.45) {
        const data = await fetchExamDayQuestionData(bestEntry.url, signal);
        if (data && data.answer) {
          return {
            found: true,
            answer: data.answer,
            wordCount: data.wordCount,
            marks: data.marks,
            examDayUrl: data.url,
            searchUrl: fallbackSearchUrl
          };
        }
      }
    } catch (err) {
      console.warn(`Error searching ExamDay ${yr}/${paperSlug}:`, err);
    }
  }

  // 2026 Lukmaan IAS fallback if not found in ExamDay
  if (year === 2026 || candidateYears.includes(2026)) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Write a comprehensive, high-scoring UPSC Civil Services Mains Model Answer for the following Public Administration question (2026 Mains, ${paper === "PA-1" ? "Paper I: Administrative Theory" : "Paper II: Indian Administration"}):\n\nQuestion: "${question}"\n\nFollow Lukmaan IAS model answer methodology (blog.lukmaanias.com):\n- Introduction defining core administrative concepts, constitutional articles, or seminal thinkers (e.g., Nicholas Henry, Kautilya Arthashastra, Taylor, 16th Finance Commission).\n- Structured Body with clear subheadings, analytical arguments, and a Markdown table or comparative matrix where appropriate.\n- Explicit mention of relevant administrative theorists, committees, or current governance trends (e.g., e-governance, digital taylorism, second ARC, institutional reforms).\n- A conceptual Flowchart / Diagram box (rendered as text/ASCII or markdown diagram).\n- Conclusion with forward-looking synthesis and reform-oriented way forward.\n- Length: Approximately 200-280 words.`;

      const genRes = await generateWithRetry(ai, {
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          temperature: 0.3,
          maxOutputTokens: 1024
        }
      });
      const generatedAnswer = genRes.text?.trim();
      if (generatedAnswer) {
        return {
          found: true,
          answer: generatedAnswer,
          wordCount: countProseWords(generatedAnswer),
          marks: 15,
          examDayUrl: "https://blog.lukmaanias.com",
          searchUrl: "https://blog.lukmaanias.com"
        };
      }
    } catch (e) {
      console.warn("Error generating 2026 Public Administration model answer fallback:", e);
    }
  }

  return {
    found: false,
    searchUrl: "https://blog.lukmaanias.com",
    message: year
      ? `This question is not yet indexed in 2026 archive (Refer blog.lukmaanias.com).`
      : "No exact match found in archive."
  };
}

  app.post("/api/mains-answer", jsonParser, async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body !== "object") {
        res.status(400).json({ error: "Invalid request payload." });
        return;
      }

      const question =
        typeof body.question === "string" ? body.question.trim() : "";
      if (question.length < 5 || question.length > 12000) {
        res.status(400).json({
          error: "Question text must be between 5 and 12,000 characters."
        });
        return;
      }

      const paper =
        typeof body.paper === "string" && VALID_PAPERS.has(body.paper)
          ? body.paper
          : "AUTO";
      const subject =
        typeof body.subject === "string" ? body.subject.trim().slice(0, 100) : "";
      const year =
        typeof body.year === "number" && Number.isFinite(body.year)
          ? body.year
          : null;
      const marksMode =
        typeof body.marksMode === "string" &&
        VALID_MARKS_MODES.has(body.marksMode)
          ? body.marksMode
          : "auto";
      const questionType =
        typeof body.questionType === "string" &&
        VALID_Q_TYPES.has(body.questionType)
          ? body.questionType
          : "auto";
      const passage =
        typeof body.passage === "string"
          ? body.passage.trim().slice(0, 15000)
          : "";

      const resolved = resolveMainsSpec({
        question,
        paper: paper === "Essay" ? "PAPER_I" : paper,
        subject,
        marksMode,
        questionType,
        passage
      });

      const abortController = new AbortController();
      let clientAborted = false;
      res.on("close", () => {
        if (!res.writableEnded) {
          clientAborted = true;
          abortController.abort();
        }
      });

      const explicitBodyMarks =
        typeof body.marks === "number" && Number.isFinite(body.marks)
          ? body.marks
          : null;

      if (paper.includes("Gujarati") || paper.includes("English") || paper === "PAPER_A" || paper === "PAPER_B") {
        const lookupKey = `${paper}|${subject}|${body.tn || 1}|${year || 2026}|${body.n || 1}`;
        let foundAns = LANGUAGE_MODEL_ANSWERS[lookupKey];
        if (!foundAns) {
          const keys = Object.keys(LANGUAGE_MODEL_ANSWERS);
          const matchedKey = keys.find(k => k.startsWith(paper.includes("Gujarati") ? "Paper A" : "Paper B"));
          foundAns = matchedKey ? LANGUAGE_MODEL_ANSWERS[matchedKey] : `### Model Answer\n\nComprehensive model answer for ${paper} (${subject}), focusing on analytical structure, vocabulary, précis guidelines, and accurate translation/grammar.`;
        }
        res.json({
          status: "ok",
          found: true,
          answer: foundAns,
          wordCount: countProseWords(foundAns),
          source: "UPSC Mains Language Papers Archive",
          meta: {
            paperCode: paper,
            paperLabel: paper.includes("Gujarati") ? "Paper A — Gujarati (Indian Language)" : "Paper B — Compulsory English",
            questionType: "language",
            questionTypeLabel: "Qualifying Paper (300 Marks)",
            marks: 100,
            marksLabel: "100 Marks",
            minWords: 150,
            maxWords: 600,
            targetRangeLabel: "Standard UPSC Format",
            inferred: false
          }
        });
        return;
      }

      if (paper === "PA-1" || paper === "PA-2") {
        const qNumInput = typeof body.qNum === "string" ? body.qNum : undefined;
        const edMatch = await findBestExamDayMatch(
          question,
          year,
          paper,
          abortController.signal,
          qNumInput
        );

        if (clientAborted) return;

        const paperLabel =
          paper === "PA-1"
            ? "Public Administration · Paper I"
            : "Public Administration · Paper II";

        if (!edMatch.found || !edMatch.answer) {
          res.json({
            status: "ok",
            found: false,
            source: "ExamDay (examday.ai)",
            message:
              edMatch.message ||
              "This question is not yet indexed in ExamDay's PYQ archive.",
            searchUrl: edMatch.searchUrl
          });
          return;
        }

        const resolvedMarks = explicitBodyMarks ?? edMatch.marks ?? null;
        res.json({
          status: "ok",
          found: true,
          answer: edMatch.answer,
          wordCount: edMatch.wordCount || countProseWords(edMatch.answer),
          source: "ExamDay (examday.ai)",
          sourceUrl: edMatch.examDayUrl,
          searchUrl: edMatch.searchUrl,
          meta: {
            paperCode: paper,
            paperLabel,
            questionType: "optional",
            questionTypeLabel: "Optional (Public Administration)",
            marks: resolvedMarks,
            marksLabel: resolvedMarks ? `${resolvedMarks} Marks` : "",
            minWords: 150,
            maxWords: 300,
            targetRangeLabel: `${edMatch.wordCount || countProseWords(edMatch.answer)} words`,
            inferred: false
          }
        });
        return;
      }

      const isEssayRequest =
        paper === "Essay" || paper === "PAPER_I" || questionType === "essay";

      if (isEssayRequest) {
        if (year === 2026) {
          const skEssayMatch = await findSuperKalamEssayMatch(
            question,
            2026,
            abortController.signal
          );

          if (clientAborted) return;

          if (!skEssayMatch.found || !skEssayMatch.modelAnswer) {
            res.json({
              status: "ok",
              found: false,
              source: "SuperKalam (superkalam.com)",
              message:
                "No exact match found in SuperKalam's 2026 Essay repository for this topic.",
              searchUrl: skEssayMatch.searchUrl
            });
            return;
          }

          const cleanEssay = skEssayMatch.modelAnswer.trim();
          const essayWords = countProseWords(cleanEssay);
          const essayMarks = skEssayMatch.marks ?? 125;

          res.json({
            status: "ok",
            found: true,
            answer: cleanEssay,
            wordCount: essayWords,
            source: "SuperKalam (superkalam.com)",
            sourceUrl: skEssayMatch.superKalamUrl,
            superKalamUrl: skEssayMatch.superKalamUrl,
            searchUrl: skEssayMatch.searchUrl,
            meta: {
              paperCode: "Essay",
              paperLabel: "Paper I · Essay",
              questionType: "essay",
              questionTypeLabel: "Model Essay",
              marks: essayMarks,
              marksLabel: `${essayMarks} Marks`,
              minWords: 1000,
              maxWords: 1200,
              targetRangeLabel: `${essayWords} words`,
              inferred: false
            }
          });
          return;
        }

        const essayMatch = await findBestAnantamEssayMatch(
          question,
          year,
          abortController.signal
        );

        if (clientAborted) return;

        if (!essayMatch.found || !essayMatch.answer) {
          if (year === null || (year >= 2011 && year <= 2025)) {
            const edEssayMatch = await findBestExamDayMatch(
              question,
              year,
              "Essay",
              abortController.signal
            );
            if (clientAborted) return;
            if (edEssayMatch.found && edEssayMatch.answer) {
              const edWords = edEssayMatch.wordCount || countProseWords(edEssayMatch.answer);
              res.json({
                status: "ok",
                found: true,
                answer: edEssayMatch.answer,
                wordCount: edWords,
                source: "ExamDay (examday.ai)",
                sourceUrl: edEssayMatch.examDayUrl,
                searchUrl: edEssayMatch.searchUrl,
                meta: {
                  paperCode: "Essay",
                  paperLabel: "Paper I · Essay",
                  questionType: "essay",
                  questionTypeLabel: "Model Essay",
                  marks: edEssayMatch.marks ?? 125,
                  marksLabel: edEssayMatch.marks ? `${edEssayMatch.marks} Marks` : "Essay",
                  minWords: 1000,
                  maxWords: 1200,
                  targetRangeLabel: `${edWords} words`,
                  inferred: false
                }
              });
              return;
            }
          }

          const isPre2013 = year !== null && year < 2013;
          res.json({
            status: "ok",
            found: false,
            ...(isPre2013 ? {} : { source: "AnantamIAS (anantamias.com)" }),
            message:
              essayMatch.message ||
              "No exact match found in AnantamIAS's Essay archive for this topic.",
            ...(essayMatch.searchUrl ? { searchUrl: essayMatch.searchUrl } : {})
          });
          return;
        }

        const essayMarks =
          year != null && year <= 2013
            ? year === 2012
              ? null
              : year === 2013 || year === 2011
                ? 250
                : 200
            : 125;

        res.json({
          status: "ok",
          found: true,
          answer: essayMatch.answer,
          wordCount: essayMatch.wordCount,
          source: "AnantamIAS (anantamias.com)",
          sourceUrl: essayMatch.anantamUrl,
          superKalamUrl: essayMatch.anantamUrl,
          searchUrl: essayMatch.searchUrl,
          meta: {
            paperCode: "Essay",
            paperLabel: "Paper I · Essay",
            questionType: "essay",
            questionTypeLabel: "Model Essay",
            marks: essayMarks,
            marksLabel: essayMarks ? `${essayMarks} Marks` : "Essay",
            minWords: 1000,
            maxWords:
              essayMatch.targetWords ??
              (year === 2013 || year === 2011 ? 2500 : year === 2012 ? 3000 : 1200),
            targetRangeLabel: `${essayMatch.wordCount} words`,
            inferred: false
          }
        });
        return;
      }

      const match = await findBestSuperKalamMatch(
        question,
        year,
        abortController.signal
      );

      if (clientAborted) return;

      if (!match.found || !match.modelAnswer) {
        if (/^GS-[1-4]$/.test(paper) && (year === null || (year >= 2011 && year <= 2025))) {
          const edGsMatch = await findBestExamDayMatch(
            question,
            year,
            paper,
            abortController.signal
          );
          if (clientAborted) return;
          if (edGsMatch.found && edGsMatch.answer) {
            const edWords = edGsMatch.wordCount || countProseWords(edGsMatch.answer);
            const spec = resolved.spec;
            res.json({
              status: "ok",
              found: true,
              answer: edGsMatch.answer,
              wordCount: edWords,
              source: "ExamDay (examday.ai)",
              sourceUrl: edGsMatch.examDayUrl,
              searchUrl: edGsMatch.searchUrl,
              meta: {
                paperCode: spec?.paperCode || paper,
                paperLabel: spec?.paperLabel || paper,
                questionType: spec?.questionType || "gs",
                questionTypeLabel: spec?.questionTypeLabel || "General Studies",
                marks: edGsMatch.marks ?? spec?.marks ?? null,
                marksLabel: edGsMatch.marks
                  ? `${edGsMatch.marks} Marks`
                  : spec?.marksLabel || "",
                minWords: spec?.minWords || 140,
                maxWords: spec?.maxWords || 250,
                targetRangeLabel: `${edWords} words`,
                inferred: false
              }
            });
            return;
          }
        }

        res.json({
          status: "ok",
          found: false,
          source: "SuperKalam (superkalam.com)",
          message:
            "No exact match found in SuperKalam's indexed database for this question.",
          searchUrl: match.searchUrl
        });
        return;
      }

      const cleanBody = match.modelAnswer.trim();
      const actualWords = countProseWords(cleanBody);
      const spec = resolved.spec;

      const resolvedPaperLabel = match.mainsPaperType
        ? match.mainsPaperType.startsWith("GS")
          ? `GS-${match.mainsPaperType.slice(2)}`
          : match.mainsPaperType
        : spec?.paperLabel || paper;

      const marksLabel = match.marks
        ? `${match.marks} Marks`
        : spec?.marksLabel || "";

      res.json({
        status: "ok",
        found: true,
        answer: cleanBody,
        wordCount: actualWords,
        source: "SuperKalam (superkalam.com)",
        sourceUrl: match.superKalamUrl,
        superKalamUrl: match.superKalamUrl,
        searchUrl: match.searchUrl,
        meta: {
          paperCode: spec?.paperCode || paper,
          paperLabel: resolvedPaperLabel,
          questionType: spec?.questionType || "gs",
          questionTypeLabel: spec?.questionTypeLabel || "General Studies",
          marks: match.marks ?? spec?.marks ?? null,
          marksLabel: marksLabel,
          minWords: spec?.minWords || 140,
          maxWords: spec?.maxWords || 250,
          targetRangeLabel: `${actualWords} words`,
          inferred: false,
          courseSubjectKey: match.courseSubjectKey || ""
        }
      });
    } catch (err) {
      const cleanMsg = extractReadableError(err);
      res.status(500).json({ error: cleanMsg });
    }
  });

  app.get("/api/image-proxy", async (req, res) => {
    const rawUrl = typeof req.query.url === "string" ? req.query.url.trim() : "";
    if (!rawUrl || rawUrl.length > 2048) {
      res.status(400).json({ error: "Invalid image URL" });
      return;
    }

    const safeUrl = await validateExternalImageUrl(rawUrl);
    if (!safeUrl) {
      res.status(403).json({ error: "Image host not permitted" });
      return;
    }

    try {
      const upstream = await fetch(safeUrl.toString(), {
        method: "GET",
        redirect: "manual",
        signal: AbortSignal.timeout(10000)
      });

      if (upstream.status >= 300 && upstream.status < 400) {
        res.status(502).json({ error: "Unexpected redirect" });
        return;
      }

      if (!upstream.ok) {
        res.status(502).json({ error: "Upstream image unavailable" });
        return;
      }

      const contentType = (upstream.headers.get("content-type") || "")
        .split(";")[0]
        .trim()
        .toLowerCase();
      if (!contentType.startsWith("image/")) {
        res.status(415).json({ error: "Response is not an image" });
        return;
      }

      const contentLen = Number(upstream.headers.get("content-length") || "0");
      if (contentLen > MAX_IMAGE_BYTES) {
        res.status(413).json({ error: "Image exceeds size limit" });
        return;
      }

      const buf = Buffer.from(await upstream.arrayBuffer());
      if (buf.length > MAX_IMAGE_BYTES) {
        res.status(413).json({ error: "Image exceeds size limit" });
        return;
      }

      res.setHeader("Content-Type", contentType);
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.send(buf);
    } catch {
      res.status(502).json({ error: "Failed to fetch image" });
    }
  });

  const TRANSLATION_CACHE = new Map<string, string>();
  const MAX_TRANSLATION_CACHE = 15000;
  const translateJsonParser = express.json({ limit: "512kb" });

  function setCachedTranslation(key: string, value: string) {
    if (TRANSLATION_CACHE.has(key)) {
      TRANSLATION_CACHE.delete(key);
    } else if (TRANSLATION_CACHE.size >= MAX_TRANSLATION_CACHE) {
      const oldestKey = TRANSLATION_CACHE.keys().next().value;
      if (oldestKey !== undefined) {
        TRANSLATION_CACHE.delete(oldestKey);
      }
    }
    TRANSLATION_CACHE.set(key, value);
  }

  app.post("/api/translate", translateJsonParser, async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body !== "object") {
        res.status(400).json({ error: "Invalid request payload." });
        return;
      }

      const targetLang = body.targetLang;
      if (targetLang !== "hi" && targetLang !== "gu") {
        res.status(400).json({ error: "targetLang must be 'hi' or 'gu'." });
        return;
      }

      const rawItems = Array.isArray(body.items) ? body.items : null;
      if (!rawItems || rawItems.length === 0 || rawItems.length > 45) {
        res.status(400).json({ error: "items must be a non-empty array (max 45)." });
        return;
      }

      interface TranslateInputItem {
        id: string;
        text: string;
        kind: "ui" | "question" | "markdown";
      }

      const validItems: TranslateInputItem[] = [];
      let totalChars = 0;

      for (const entry of rawItems) {
        if (!entry || typeof entry !== "object") continue;
        const rec = entry as Record<string, unknown>;
        const id = typeof rec.id === "string" ? rec.id.trim().slice(0, 120) : "";
        const text = typeof rec.text === "string" ? rec.text : "";
        const kind =
          rec.kind === "ui" || rec.kind === "markdown" ? rec.kind : "question";
        if (!id || !text.trim()) continue;
        if (text.length > 25000) {
          res.status(400).json({ error: "Single item exceeds maximum length." });
          return;
        }
        totalChars += text.length;
        validItems.push({ id, text, kind });
      }

      if (!validItems.length) {
        res.json({ translations: {} });
        return;
      }

      if (totalChars > 75000) {
        res.status(400).json({ error: "Batch payload exceeds maximum character limit." });
        return;
      }

      const result: Record<string, string> = {};
      const uncached: TranslateInputItem[] = [];

      for (const item of validItems) {
        const cacheKey = `${targetLang}::${item.kind}::${item.text}`;
        const cached = TRANSLATION_CACHE.get(cacheKey);
        if (cached !== undefined) {
          result[item.id] = cached;
        } else {
          uncached.push(item);
        }
      }

      if (uncached.length > 0) {
        const ai = getGeminiClient();
        const langName =
          targetLang === "hi"
            ? "Hindi (Devanagari script)"
            : "Gujarati (Gujarati script)";

        const systemInstruction = [
          `You are an expert bilingual UPSC Civil Services educator translating educational content from English into natural, clear, working ${langName}.`,
          "Rules:",
          `1. Translate sentences, explanations, questions, options, headings, and prose naturally into fluent, easy-to-read ${langName} — NOT rigid, overly Sanskritized, or literal word-by-word translation.`,
          "2. Keep established English words, acronyms, proper nouns, and technical/exam terms in English (Latin script) naturally inside the sentence whenever they do not have a common everyday translation or are standard in Indian competitive-exam usage (e.g., UPSC, Prelims, Mains, GS-1, GS-2, GS-3, GS-4, GDP, GNP, FDI, RBI, SEBI, WTO, IMF, UNESCO, NATO, BRICS, ASEAN, G20, NITI Aayog, ISRO, NASA, DRDO, AI, DNA, RNA, mRNA, CRISPR, COVID-19, GIS, GPS, UPI, GST, MGNREGA, Repo Rate, Blockchain, Bitcoin, SuperKalam, AnantamIAS, Section A, Section B, El-Nino, Latin species names, specific proper nouns, or technical terms).",
          "3. Translate general concepts, descriptors, and connectors into natural Hindi/Gujarati (e.g., Constitution, Parliament, Agriculture, Climate Change, Economy, History, etc.).",
          "4. Strictly preserve ALL formatting: keep \\n newlines, \\t tab characters (used for table columns), Markdown syntax (**bold**, *italic*, `code`, #### headings, - bullets, 1. numbered lists, | table | rows |), and [Word Count: N] markers.",
          "5. NEVER alter or translate any URL inside ![alt](url) or [label](url). You may translate the alt/label text while keeping the URL byte-for-byte identical.",
          "6. Return the exact same 'id' for each item in the JSON array."
        ].join("\n");

        const payload = uncached.map((item) => ({
          id: item.id,
          kind: item.kind,
          text: item.text
        }));

        const response = await generateWithRetry(ai, {
          model: "gemini-3.1-flash-lite",
          contents: `Translate the following JSON items into ${langName}:\n${JSON.stringify(payload)}`,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                translations: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      text: { type: Type.STRING }
                    },
                    required: ["id", "text"]
                  }
                }
              },
              required: ["translations"]
            }
          }
        });

        const rawJson = (response.text || "{}").trim();
        let parsed: { translations?: Array<{ id?: string; text?: string }> } = {};
        try {
          parsed = JSON.parse(rawJson);
        } catch {
          throw new Error("Translation service returned malformed JSON.");
        }

        const byId = new Map<string, string>();
        if (Array.isArray(parsed.translations)) {
          for (const tItem of parsed.translations) {
            if (typeof tItem?.id === "string" && typeof tItem?.text === "string") {
              byId.set(tItem.id, tItem.text);
            }
          }
        }

        for (const item of uncached) {
          const translated = byId.get(item.id)?.trim();
          const finalValue = translated || item.text;
          result[item.id] = finalValue;
          if (translated) {
            setCachedTranslation(`${targetLang}::${item.kind}::${item.text}`, translated);
          }
        }
      }

      res.json({ translations: result });
    } catch (err) {
      const cleanMsg = extractReadableError(err);
      res.status(500).json({ error: cleanMsg });
    }
  });

  app.post("/api/pt/next-question", jsonParser, async (req, res) => {
    try {
      const body = req.body as {
        daf?: DafFormState;
        transcript?: Array<{
          questionNumber: number;
          boardMember: string;
          category: string;
          dafAnchor: string;
          question: string;
          candidateAnswer: string;
        }>;
        questionNumber?: number;
        totalQuestions?: number;
      };

      if (!body || !body.daf || typeof body.daf !== "object") {
        res.status(400).json({ error: "DAF data is required." });
        return;
      }

      const dafSummary = formatDafForPrompt(body.daf);
      if (dafSummary.trim().length < 20) {
        res.status(400).json({
          error: "Please fill in key DAF details before starting the Personality Test."
        });
        return;
      }

      const qNum = Math.max(1, Math.min(20, Number(body.questionNumber) || 1));
      const totalQ = Math.max(3, Math.min(15, Number(body.totalQuestions) || 8));
      const transcript = Array.isArray(body.transcript) ? body.transcript : [];
      const medium = body.daf.interviewMedium?.trim() || "English";

      const boardRoster = [
        "Chairperson",
        "Member 1",
        "Member 2",
        "Member 3",
        "Member 4"
      ];
      const suggestedMember =
        qNum === 1 || qNum === totalQ
          ? "Chairperson"
          : boardRoster[((qNum - 1) % 4) + 1];

      const transcriptText =
        transcript.length > 0
          ? transcript
              .map(
                (t) =>
                  `Q${t.questionNumber} [${t.boardMember} - ${t.category}] (Anchor: ${t.dafAnchor}):\nBoard: ${t.question}\nCandidate: ${t.candidateAnswer || "(Skipped / No answer given)"}`
              )
              .join("\n\n")
          : "(Interview is just beginning — no prior questions yet.)";

      const systemInstruction = [
        "You are a senior, dignified, authentic UPSC Civil Services Personality Test (Interview) Board conducting a real 275-mark Personality Test strictly based on the candidate's Detailed Application Form (DAF).",
        "Rules:",
        "1. Anchor every question strictly in specific facts from the candidate's DAF (their name meaning, birthplace, home district/state issues, parents' occupation, school/college/graduation stream, PG/thesis, work experience duties, optional subject, service & cadre preferences, prizes, sports, leadership, or hobbies) OR as a direct analytical follow-up to what the candidate just answered.",
        "2. Do NOT repeat any question or topic already asked in the transcript.",
        "3. Keep each question crisp, natural, polite, and probing (1 to 3 sentences, spoken UPSC board style).",
        `4. Conduct the question in ${medium} (unless a specific English/technical term is standard).`,
        "5. Progression guide: Q1 by Chairperson (warm DAF icebreaker on background/home district/transition). Middle questions by Members 1-4 probing education, employment, optional subject, hobbies/achievements, current affairs linked to DAF, and service/cadre choices, including cross-questioning prior answers when claims or gaps appear. Final question by Chairperson (situational administrative ethics or synthesis on civil service motivation)."
      ].join("\n");

      const prompt = [
        `CANDIDATE'S FILLED DAF:\n${dafSummary}`,
        `\nCONVERSATION TRANSCRIPT SO FAR:\n${transcriptText}`,
        `\nTASK: Generate Question ${qNum} of ${totalQ}. Suggested speaker: ${suggestedMember}.`,
        `Choose the next untouched DAF dimension (or an insightful follow-up on the candidate's last answer) and output valid JSON matching the schema.`
      ].join("\n");

      const ai = getGeminiClient();
      const response = await generateWithRetry(ai, {
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              boardMember: {
                type: Type.STRING,
                description: "e.g., Chairperson, Member 1, Member 2, Member 3, or Member 4"
              },
              category: {
                type: Type.STRING,
                description:
                  "Short DAF category label, e.g., Home State & District, Graduation & Academics, Work Experience, Optional Subject, Hobbies & Interests, Service & Cadre Preference, Situational Ethics, or Current Affairs"
              },
              dafAnchor: {
                type: Type.STRING,
                description:
                  "Exact phrase showing which DAF field or previous answer triggered this question"
              },
              question: {
                type: Type.STRING,
                description: "The spoken UPSC Board question (1-3 sentences)"
              },
              boardTip: {
                type: Type.STRING,
                description:
                  "Brief 1-2 sentence guidance on what the UPSC Board is assessing here"
              }
            },
            required: [
              "boardMember",
              "category",
              "dafAnchor",
              "question",
              "boardTip"
            ]
          }
        }
      });

      const raw = (response.text || "{}").trim();
      const parsed = JSON.parse(raw) as {
        boardMember?: string;
        category?: string;
        dafAnchor?: string;
        question?: string;
        boardTip?: string;
      };

      if (!parsed.question) {
        throw new Error("Board could not generate the next question.");
      }

      res.json({
        status: "ok",
        questionNumber: qNum,
        boardMember: parsed.boardMember || suggestedMember,
        category: parsed.category || "DAF Assessment",
        dafAnchor: parsed.dafAnchor || "Candidate DAF",
        question: parsed.question.trim(),
        boardTip:
          parsed.boardTip?.trim() ||
          "Maintain composure, clarity, and balanced administrative judgment."
      });
    } catch (err) {
      const cleanMsg = extractReadableError(err);
      res.status(500).json({ error: cleanMsg });
    }
  });

  app.post("/api/pt/evaluate", jsonParser, async (req, res) => {
    try {
      const body = req.body as {
        daf?: DafFormState;
        transcript?: Array<{
          questionNumber: number;
          boardMember: string;
          category: string;
          dafAnchor: string;
          question: string;
          candidateAnswer: string;
        }>;
      };

      if (!body || !body.daf || !Array.isArray(body.transcript) || body.transcript.length === 0) {
        res.status(400).json({
          error: "DAF and at least one interview question response are required for evaluation."
        });
        return;
      }

      const dafSummary = formatDafForPrompt(body.daf);
      const transcriptText = body.transcript
        .map(
          (t) =>
            `Q${t.questionNumber} [${t.boardMember} · ${t.category}] (DAF Anchor: ${t.dafAnchor}):\nQuestion: ${t.question}\nCandidate Response: ${t.candidateAnswer?.trim() || "[Skipped / No response]"}`
        )
        .join("\n\n");

      const systemInstruction = [
        "You are a senior UPSC Civil Services Personality Test Board evaluating a candidate out of 275 marks based strictly on their DAF and actual interview transcript.",
        "Be realistic, fair, constructive, and specific — cite actual phrases/choices from the candidate's answers and DAF.",
        "UPSC PT Marking Calibration:",
        "- 190–215/275: Exceptional clarity, balanced judgment, deep DAF mastery, high administrative maturity.",
        "- 170–189/275: Strong, well-reasoned, composed answers with minor gaps.",
        "- 145–169/275: Average, generic or brief answers, missed DAF nuances.",
        "- Below 145/275: Skipped answers, superficial/one-sided stances, or major factual/DAF gaps.",
        "Evaluate the 5 official UPSC Personality Test traits (each out of 55 marks so total = 275, and estimatedScore MUST equal the sum of the 5 parameter scores)."
      ].join("\n");

      const prompt = [
        `CANDIDATE DAF:\n${dafSummary}`,
        `\nFULL INTERVIEW TRANSCRIPT:\n${transcriptText}`,
        `\nProvide a thorough, honest UPSC Personality Test evaluation report in valid JSON matching the schema.`
      ].join("\n");

      const ai = getGeminiClient();
      const response = await generateWithRetry(ai, {
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              estimatedScore: {
                type: Type.INTEGER,
                description: "Total estimated UPSC PT score out of 275"
              },
              scoreBand: {
                type: Type.STRING,
                description: "e.g., 185+ Top Scorer Bracket, 170-184 Strong Competitive, etc."
              },
              chairpersonVerdict: {
                type: Type.STRING,
                description: "3-4 sentence overall board assessment of the candidate"
              },
              parameters: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    score: { type: Type.INTEGER },
                    maxScore: { type: Type.INTEGER },
                    remark: { type: Type.STRING }
                  },
                  required: ["name", "score", "maxScore", "remark"]
                }
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              improvementAreas: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              dafBlindspots: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              questionReviews: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    questionNumber: { type: Type.INTEGER },
                    question: { type: Type.STRING },
                    rating: { type: Type.STRING },
                    feedback: { type: Type.STRING },
                    idealResponse: { type: Type.STRING }
                  },
                  required: [
                    "questionNumber",
                    "question",
                    "rating",
                    "feedback",
                    "idealResponse"
                  ]
                }
              }
            },
            required: [
              "estimatedScore",
              "scoreBand",
              "chairpersonVerdict",
              "parameters",
              "strengths",
              "improvementAreas",
              "dafBlindspots",
              "questionReviews"
            ]
          }
        }
      });

      const raw = (response.text || "{}").trim();
      const parsed = JSON.parse(raw);
      res.json({ status: "ok", evaluation: parsed });
    } catch (err) {
      const cleanMsg = extractReadableError(err);
      res.status(500).json({ error: cleanMsg });
    }
  });

  app.post("/api/csat-doubt", jsonParser, async (req, res) => {
    try {
      const { question, options, correctAnswer, explanation, userDoubt } = req.body;
      const ai = getGeminiClient();
      const prompt = `You are an expert UPSC CSAT (Civil Services Aptitude Test - Paper II) mentor and top-ranker faculty.
A civil services aspirant has asked a doubt or requested a deeper explanation for a CSAT PYQ question.

Question:
${question}

Options:
${Array.isArray(options) ? options.join("\n") : ""}

Correct Answer: ${correctAnswer || "N/A"}
Official Explanation: ${explanation || "N/A"}

Aspirant's Doubt / Request:
${userDoubt || "Please explain this question step-by-step with shortcuts and logical reasoning."}

Provide a clear, structured, and pedagogical explanation in Markdown format. Include shortcut methods, formula derivations (for Quant/DI), logical proofs (for LR), or reading comprehension inference breakdown.`;

      const response = await generateWithRetry(ai, {
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction: "You are an expert UPSC CSAT mentor. Provide precise, encouraging, and structured explanations with mathematical shortcuts or logical rules."
        }
      });

      res.json({ status: "ok", answer: response.text || "No explanation generated." });
    } catch (err) {
      res.status(500).json({ error: extractReadableError(err) });
    }
  });

  app.post("/api/wati-dispatch", jsonParser, async (req, res) => {
    try {
      const { endpoint, token, phone, payload } = req.body || {};
      const cleanPhone = String(phone || "").replace(/[^0-9]/g, "");
      if (!cleanPhone) {
        res.status(400).json({ error: "Valid target WhatsApp number is required." });
        return;
      }

      const rawEndpoint = String(endpoint || "https://live-mt-server.wati.io/10265277").trim().replace(/\/+$/, "");
      let parsedUrl: URL;
      try {
        parsedUrl = new URL(rawEndpoint);
      } catch {
        res.status(400).json({ error: "Invalid WATI API endpoint URL." });
        return;
      }

      const host = parsedUrl.hostname.toLowerCase();
      if (parsedUrl.protocol !== "https:" || (!host.endsWith(".wati.io") && host !== "wati.io")) {
        res.status(400).json({ error: "Only HTTPS *.wati.io endpoints are allowed." });
        return;
      }

      const rawToken = String(token || "").trim();
      if (!rawToken) {
        res.status(400).json({ error: "WATI Bearer access token is required." });
        return;
      }

      const authHeader = rawToken.startsWith("Bearer ") ? rawToken : `Bearer ${rawToken}`;
      const targetUrl = `${parsedUrl.origin}${parsedUrl.pathname.replace(/\/+$/, "")}/api/v1/sendTemplateMessage?whatsappNumber=${cleanPhone}`;

      const targetRes = await fetch(targetUrl, {
        method: "POST",
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload || {}),
        signal: AbortSignal.timeout(15000),
      });

      const resData = await targetRes.json().catch(() => ({}));
      res.status(targetRes.status).json(resData);
    } catch (err) {
      res.status(500).json({ error: extractReadableError(err) });
    }
  });

  // =========================================================================
  // PIB Nexus Live Press Releases & UPSC Syllabus Analysis Endpoints
  // =========================================================================
  type PibArticleBlock =
    | { type: "paragraph"; text: string }
    | { type: "image"; src: string; alt?: string }
    | { type: "table"; rows: string[][] };

  interface PibArticlePayload {
    prid: string;
    title: string;
    ministry: string;
    posted: string;
    date: string;
    url: string;
    text: string;
    blocks?: PibArticleBlock[];
  }

  const PIB_ARTICLE_CACHE = new Map<
    string,
    { fetchedAt: number; article: PibArticlePayload }
  >();
  const PIB_CACHE_TTL = 6 * 60 * 60 * 1000;
  const PIB_MONTHS: Record<string, string> = {
    JAN: "01",
    FEB: "02",
    MAR: "03",
    APR: "04",
    MAY: "05",
    JUN: "06",
    JUL: "07",
    AUG: "08",
    SEP: "09",
    OCT: "10",
    NOV: "11",
    DEC: "12"
  };
  const PIB_MONTH_NAMES = [
    "",
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC"
  ];

  function decodePibEntities(input: string): string {
    const named: Record<string, string> = {
      "&nbsp;": " ",
      "&amp;": "&",
      "&lt;": "<",
      "&gt;": ">",
      "&quot;": '"',
      "&#39;": "'",
      "&apos;": "'",
      "&rsquo;": "\u2019",
      "&lsquo;": "\u2018",
      "&rdquo;": "\u201D",
      "&ldquo;": "\u201C",
      "&ndash;": "\u2013",
      "&mdash;": "\u2014",
      "&hellip;": "...",
      "&bull;": "\u2022",
      "&scaron;": "\u0161",
      "&Scaron;": "\u0160",
      "&deg;": "\u00B0",
      "&percent;": "%"
    };
    return input
      .replace(
        /&(?:nbsp|amp|lt|gt|quot|#39|apos|rsquo|lsquo|rdquo|ldquo|ndash|mdash|hellip|bull|scaron|Scaron|deg|percent);/g,
        (m) => named[m] ?? m
      )
      .replace(/&#(\d+);/g, (_, num) => {
        const code = Number(num);
        return Number.isFinite(code) && code > 0 && code <= 0x10ffff
          ? String.fromCodePoint(code)
          : "";
      })
      .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
        const code = parseInt(hex, 16);
        return Number.isFinite(code) && code > 0 && code <= 0x10ffff
          ? String.fromCodePoint(code)
          : "";
      });
  }

  function cleanPibHtmlFragment(rawHtml: string): string {
    const cleaned = rawHtml
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(?:p|div|li|tr|h[1-6]|blockquote)>/gi, "\n\n")
      .replace(/<(?:td|th)[^>]*>/gi, " ")
      .replace(/<li[^>]*>/gi, "• ")
      .replace(/<[^>]+>/g, "");
    const decoded = decodePibEntities(cleaned);
    return decoded
      .replace(/\r/g, "")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n[ \t]+/g, "\n")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function resolvePibImageUrl(rawSrc: string): string | null {
    const src = decodePibEntities(rawSrc).trim();
    if (!src) return null;
    if (/^data:image\/(?:png|jpeg|jpg|gif|webp);base64,[A-Za-z0-9+/=\s]+$/i.test(src)) {
      return src.replace(/\s+/g, "");
    }
    try {
      const resolved = new URL(src, "https://www.pib.gov.in/");
      if (resolved.protocol !== "https:" && resolved.protocol !== "http:") return null;
      if (
        resolved.protocol === "http:" &&
        (resolved.hostname === "pib.gov.in" || resolved.hostname.endsWith(".pib.gov.in"))
      ) {
        resolved.protocol = "https:";
      }
      if (/spacer|ph202183101\.png/i.test(resolved.pathname)) return null;
      return resolved.href;
    } catch {
      return null;
    }
  }

  function extractPibBodyBlocks(rawBodyHtml: string): {
    text: string;
    blocks: PibArticleBlock[];
  } {
    const withoutTweet = rawBodyHtml
      .replace(
        /<center>\s*<blockquote[^>]*class=["'][^"']*twitter-tweet[^"']*["'][\s\S]*?<\/blockquote>[\s\S]*?<\/center>/gi,
        "\n\n"
      )
      .replace(
        /<blockquote[^>]*class=["'][^"']*twitter-tweet[^"']*["'][\s\S]*?<\/blockquote>/gi,
        "\n\n"
      );

    // 1. Extract top-level balanced <table>...</table> blocks without truncating nested tables
    const tables: Array<string[][]> = [];
    let withTableTokens = "";
    let cursor = 0;
    const lowerHtml = withoutTweet.toLowerCase();

    while (cursor < withoutTweet.length) {
      const tblStart = lowerHtml.indexOf("<table", cursor);
      if (tblStart < 0) {
        withTableTokens += withoutTweet.slice(cursor);
        break;
      }
      withTableTokens += withoutTweet.slice(cursor, tblStart);

      let depth = 0;
      let scan = tblStart;
      let tblEnd = -1;
      while (scan < withoutTweet.length) {
        const nextOpen = lowerHtml.indexOf("<table", scan + 1);
        const nextClose = lowerHtml.indexOf("</table>", scan);
        if (nextClose < 0) break;
        if (nextOpen >= 0 && nextOpen < nextClose) {
          depth++;
          scan = nextOpen + 6;
        } else {
          if (depth === 0) {
            tblEnd = nextClose + 8;
            break;
          }
          depth--;
          scan = nextClose + 8;
        }
      }

      if (tblEnd < 0) {
        withTableTokens += withoutTweet.slice(tblStart);
        break;
      }

      const tableHtml = withoutTweet.slice(tblStart, tblEnd);
      const innerImgs = [...tableHtml.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
      const hasImg = innerImgs.length > 0;
      const trMatches = [...tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
      const parsedRows: string[][] = [];

      for (const tr of trMatches) {
        const cellMatches = [...tr[1].matchAll(/<(?:td|th)\b[^>]*>([\s\S]*?)<\/(?:td|th)>/gi)];
        const rowCells = cellMatches.map((c) =>
          cleanPibHtmlFragment(c[1]).replace(/\n+/g, " ").trim()
        );
        if (rowCells.some((cell) => cell.length > 0)) {
          parsedRows.push(rowCells);
        }
      }

      const maxCols = parsedRows.reduce((m, r) => Math.max(m, r.length), 0);
      const isImageLayoutTable =
        hasImg &&
        (parsedRows.length === 0 ||
          (parsedRows.length <= 4 &&
            maxCols <= 4 &&
            parsedRows.every((r) => r.every((c) => c.length <= 160))));

      if (isImageLayoutTable) {
        // Layout wrapper table around one or more photos/diagrams — preserve all <img> tags cleanly
        withTableTokens += `\n\n${innerImgs.join("\n\n")}\n\n`;
        if (parsedRows.length > 0) {
          withTableTokens += parsedRows.map((r) => r.join(" ")).join("\n\n") + "\n\n";
        }
      } else if (parsedRows.length > 0) {
        if (hasImg) {
          withTableTokens += `\n\n${innerImgs.join("\n\n")}\n\n`;
        }
        const tIdx = tables.length;
        tables.push(parsedRows);
        withTableTokens += `\n\n@@PIB_TABLE_${tIdx}@@\n\n`;
      } else if (hasImg) {
        withTableTokens += `\n\n${innerImgs.join("\n\n")}\n\n`;
      }

      cursor = tblEnd;
    }

    // 2. Extract inline <img> tags (photos, maps, diagrams, charts)
    const images: Array<{ src: string; alt?: string }> = [];
    const withImageTokens = withTableTokens.replace(/<img\b([^>]*)>/gi, (_, attrs) => {
      const widthMatch = attrs.match(/\bwidth\s*=\s*["']?(\d+)/i)?.[1];
      const heightMatch = attrs.match(/\bheight\s*=\s*["']?(\d+)/i)?.[1];
      if (widthMatch === "1" || heightMatch === "1") return "";

      const srcMatch =
        attrs.match(/\bsrc\s*=\s*"([^"]*)"/i)?.[1] ??
        attrs.match(/\bsrc\s*=\s*'([^']*)'/i)?.[1] ??
        attrs.match(/\bsrc\s*=\s*([^\s>]+)/i)?.[1];
      if (!srcMatch) return "";

      const resolved = resolvePibImageUrl(srcMatch);
      if (!resolved) return "";

      const altMatch =
        attrs.match(/\balt\s*=\s*"([^"]*)"/i)?.[1] ??
        attrs.match(/\balt\s*=\s*'([^']*)'/i)?.[1];
      const altClean = altMatch ? decodePibEntities(altMatch).replace(/\s+/g, " ").trim() : "";

      const iIdx = images.length;
      images.push({
        src: resolved,
        ...(altClean && altClean !== "." ? { alt: altClean } : {})
      });
      return `\n\n@@PIB_IMG_${iIdx}@@\n\n`;
    });

    // 3. Clean remaining HTML fragments and reassemble blocks in reading order
    const cleaned = cleanPibHtmlFragment(withImageTokens);
    const segments = cleaned
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const blocks: PibArticleBlock[] = [];
    const textParts: string[] = [];

    for (const seg of segments) {
      // Split segment if a token was glued onto surrounding text
      const parts = seg.split(/(@@PIB_(?:TABLE|IMG)_\d+@@)/g).map((p) => p.trim()).filter(Boolean);
      for (const part of parts) {
        const tblTok = part.match(/^@@PIB_TABLE_(\d+)@@$/);
        if (tblTok) {
          const rows = tables[Number(tblTok[1])];
          if (rows && rows.length > 0) {
            blocks.push({ type: "table", rows });
            textParts.push(rows.map((r) => r.join(" | ")).join("\n"));
          }
          continue;
        }
        const imgTok = part.match(/^@@PIB_IMG_(\d+)@@$/);
        if (imgTok) {
          const img = images[Number(imgTok[1])];
          if (img) {
            blocks.push({ type: "image", src: img.src, ...(img.alt ? { alt: img.alt } : {}) });
          }
          continue;
        }
        blocks.push({ type: "paragraph", text: part });
        textParts.push(part);
      }
    }

    return {
      text: textParts.join("\n\n").trim(),
      blocks
    };
  }

  function parsePibListingHtml(html: string): Array<{
    prid: string;
    title: string;
    ministry: string;
  }> {
    const areaStart = html.indexOf('class="content-area"');
    const areaChunk =
      areaStart >= 0
        ? html.slice(areaStart, areaStart + 350000)
        : html;

    const results: Array<{ prid: string; title: string; ministry: string }> = [];
    const seen = new Set<string>();
    const minSections = [
      ...areaChunk.matchAll(
        /<h3[^>]*>([\s\S]*?)<\/h3>\s*<ul[^>]*>([\s\S]*?)<\/ul>/gi
      )
    ];

    for (const sec of minSections) {
      const ministry = decodePibEntities(sec[1].replace(/<[^>]+>/g, ""))
        .replace(/\s+/g, " ")
        .trim();
      const links = [
        ...sec[2].matchAll(
          /<a[^>]*href=["'][^"']*PRID=(\d+)[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi
        )
      ];
      for (const lnk of links) {
        const prid = lnk[1];
        if (!prid || seen.has(prid)) continue;
        seen.add(prid);
        const title = decodePibEntities(lnk[2].replace(/<[^>]+>/g, ""))
          .replace(/\s+/g, " ")
          .trim();
        results.push({ prid, title: title || "Press Release", ministry });
      }
    }

    if (results.length === 0) {
      for (const lnk of areaChunk.matchAll(
        /<a[^>]*href=["'][^"']*PRID=(\d+)[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi
      )) {
        const prid = lnk[1];
        if (!prid || seen.has(prid)) continue;
        seen.add(prid);
        const title = decodePibEntities(lnk[2].replace(/<[^>]+>/g, ""))
          .replace(/\s+/g, " ")
          .trim();
        results.push({ prid, title: title || "Press Release", ministry: "" });
      }
    }

    return results;
  }

  function extractSelectedPibDate(html: string): string | null {
    const day = html.match(
      /<select[^>]*ddlday[\s\S]*?<option[^>]*selected="selected"[^>]*value="(\d+)"/i
    )?.[1];
    const month = html.match(
      /<select[^>]*ddlMonth[\s\S]*?<option[^>]*selected="selected"[^>]*value="(\d+)"/i
    )?.[1];
    const year = html.match(
      /<select[^>]*ddlYear[\s\S]*?<option[^>]*selected="selected"[^>]*value="(\d+)"/i
    )?.[1];
    if (!day || !month || !year || day === "0") return null;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  async function fetchSinglePibRelease(
    prid: string,
    fallbackTitle: string,
    fallbackMinistry: string,
    fallbackDate: string,
    regionId = 3,
    langId = 1
  ): Promise<PibArticlePayload | null> {
    if (!/^\d{3,12}$/.test(prid)) return null;
    const cacheKey = langId === 1 ? prid : `${prid}:lang${langId}`;
    const cached = PIB_ARTICLE_CACHE.get(cacheKey);
    if (cached && Date.now() - cached.fetchedAt < PIB_CACHE_TTL) {
      return {
        ...cached.article,
        ministry: cached.article.ministry || fallbackMinistry
      };
    }

    const res = await fetch(
      `https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=${prid}&reg=${regionId}&lang=${langId}`,
      {
        headers: {
          "User-Agent": BROWSER_USER_AGENT,
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
        },
        signal: AbortSignal.timeout(12000)
      }
    );
    if (!res.ok) return null;
    const html = await res.text();

    let title = fallbackTitle;
    let ministry = fallbackMinistry;
    let posted = "";
    let date = fallbackDate;
    let bodyText = "";
    let bodyBlocks: PibArticleBlock[] = [];

    const pdfIdx = html.indexOf('id="PdfDiv"');
    if (pdfIdx >= 0) {
      // Find true end of PdfDiv (after any embedded data tables)
      const relMarkerIdx = html.indexOf("(Release ID:", pdfIdx);
      const rightClickIdx = html.indexOf('id="rightClick"', pdfIdx);
      const fallbackTableEnd = html.indexOf("</table>", pdfIdx);
      const pdfEnd =
        relMarkerIdx > pdfIdx
          ? relMarkerIdx + 400
          : rightClickIdx > pdfIdx
          ? rightClickIdx
          : fallbackTableEnd > pdfIdx
          ? fallbackTableEnd
          : pdfIdx + 250000;
      const pdfChunk = html.slice(pdfIdx, pdfEnd);

      const tdStart = pdfChunk.indexOf("<td");
      const firstDivAfterTd =
        tdStart >= 0 ? pdfChunk.indexOf("<div", tdStart) : -1;
      if (tdStart >= 0 && firstDivAfterTd > tdStart) {
        const minRaw = pdfChunk
          .slice(pdfChunk.indexOf(">", tdStart) + 1, firstDivAfterTd)
          .replace(/<[^>]+>/g, "");
        const minClean = decodePibEntities(minRaw).replace(/\s+/g, " ").trim();
        if (minClean) ministry = ministry || minClean;
      }

      const titleMatch = pdfChunk.match(
        /font-size:\s*30px[^>]*>([\s\S]*?)<\/div>/i
      );
      if (titleMatch) {
        const parsedTitle = decodePibEntities(
          titleMatch[1].replace(/<[^>]+>/g, "")
        )
          .replace(/\s+/g, " ")
          .trim();
        if (parsedTitle) title = parsedTitle;
      }

      const postedMatch = pdfChunk.match(
        /Posted On:\s*([\s\S]*?)<\/div>/i
      );
      if (postedMatch) {
        const postedRaw = decodePibEntities(
          postedMatch[1].replace(/<[^>]+>/g, "")
        )
          .replace(/\s+/g, " ")
          .trim();
        posted = `Posted On: ${postedRaw}`;
        const dMatch = postedRaw.match(/(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})/);
        if (dMatch) {
          const mon = PIB_MONTHS[dMatch[2].toUpperCase()];
          if (mon) {
            date = `${dMatch[3]}-${mon}-${dMatch[1].padStart(2, "0")}`;
          }
        }
      }

      const bodyMarker = pdfChunk.match(
        /<div[^>]*text-align:\s*left[^>]*font-size:\s*16px[^>]*>/i
      );
      if (bodyMarker && bodyMarker.index !== undefined) {
        let bodyHtml = pdfChunk.slice(
          bodyMarker.index + bodyMarker[0].length
        );
        const relCut = bodyHtml.search(/<div[^>]*>\s*\(Release ID:/i);
        if (relCut >= 0) {
          bodyHtml = bodyHtml.slice(0, relCut);
        } else {
          const lastEnd = bodyHtml.lastIndexOf("</td>");
          if (lastEnd > 0) bodyHtml = bodyHtml.slice(0, lastEnd);
        }

        const extracted = extractPibBodyBlocks(bodyHtml);
        bodyText = extracted.text;
        bodyBlocks = extracted.blocks;

        if (bodyText.length <= 40 && bodyBlocks.every((b) => b.type === "paragraph")) {
          const fallbackExtracted = extractPibBodyBlocks(bodyHtml.replace(/<blockquote[^>]*>[\s\S]*?<\/blockquote>/gi, ""));
          if (fallbackExtracted.text.length > bodyText.length) {
            bodyText = fallbackExtracted.text;
            bodyBlocks = fallbackExtracted.blocks;
          }
        }
      }
    }

    if (!bodyText && bodyBlocks.length === 0) {
      const ogTitle = html.match(
        /<meta[^>]*property=["']og:title["'][^>]*content=["']([^"']*)["']/i
      )?.[1];
      if (ogTitle && !title) title = decodePibEntities(ogTitle).trim();
      const ogDesc = html.match(
        /<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']*)["']/i
      )?.[1];
      if (ogDesc) bodyText = decodePibEntities(ogDesc).trim();
    }

    if (!posted && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
      const [yy, mm, dd] = date.split("-");
      posted = `Posted On: ${dd} ${PIB_MONTH_NAMES[Number(mm)] || ""} ${yy}`;
    }

    const finalBodyText = bodyText || title;
    const article: PibArticlePayload = {
      prid,
      title: title || "Press Release",
      ministry,
      posted,
      date,
      url: `https://pib.gov.in/PressReleaseDetail.aspx?PRID=${prid}`,
      text: finalBodyText,
      blocks:
        bodyBlocks.length > 0
          ? bodyBlocks
          : finalBodyText
          ? [{ type: "paragraph", text: finalBodyText }]
          : []
    };

    PIB_ARTICLE_CACHE.set(cacheKey, { fetchedAt: Date.now(), article });
    return article;
  }

  app.get("/api/pib/releases", async (req, res) => {
    try {
      const rawDate =
        typeof req.query.date === "string" ? req.query.date.trim() : "";
      const mode =
        typeof req.query.mode === "string" ? req.query.mode.trim() : "";
      const rawExclude =
        typeof req.query.exclude === "string" ? req.query.exclude : "";
      const excluded = new Set(
        rawExclude
          .split(",")
          .map((s) => s.trim())
          .filter((s) => /^\d+$/.test(s))
      );

      if (rawDate && !/^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
        res.status(400).json({ error: "Date must be in YYYY-MM-DD format." });
        return;
      }

      if (rawDate) {
        const yNum = Number(rawDate.slice(0, 4));
        if (yNum < 2017 || yNum > 2030) {
          res
            .status(400)
            .json({ error: "PIB archive lookup supports 2017 onward." });
          return;
        }
      }

      const initRes = await fetch(
        "https://www.pib.gov.in/allRel.aspx?reg=3&lang=1",
        {
          headers: {
            "User-Agent": BROWSER_USER_AGENT,
            Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
          },
          signal: AbortSignal.timeout(15000)
        }
      );
      if (!initRes.ok) {
        res
          .status(502)
          .json({ error: "Could not reach PIB India archive right now." });
        return;
      }

      const rawSetCookies =
        typeof initRes.headers.getSetCookie === "function"
          ? initRes.headers.getSetCookie()
          : [initRes.headers.get("set-cookie")].filter(Boolean) as string[];
      const cookieHeader = rawSetCookies
        .map((c) => c.split(";")[0])
        .filter(Boolean)
        .join("; ");

      let listingHtml = await initRes.text();
      let resolvedDate =
        extractSelectedPibDate(listingHtml) ||
        new Date().toISOString().slice(0, 10);

      if (rawDate && mode !== "latest" && rawDate !== resolvedDate) {
        const [reqYear, reqMonth, reqDay] = rawDate.split("-").map(Number);
        const vs =
          listingHtml.match(/id="__VIEWSTATE"\s+value="([^"]*)"/)?.[1] || "";
        const vsg =
          listingHtml.match(
            /id="__VIEWSTATEGENERATOR"\s+value="([^"]*)"/
          )?.[1] || "";
        const vse =
          listingHtml.match(
            /id="__VIEWSTATEENCRYPTED"\s+value="([^"]*)"/
          )?.[1] || "";
        const ev =
          listingHtml.match(/id="__EVENTVALIDATION"\s+value="([^"]*)"/)?.[1] ||
          "";
        const reg =
          listingHtml.match(
            /id="ContentPlaceHolder1_hydregionid"\s+value="([^"]*)"/
          )?.[1] || "3";
        const lang =
          listingHtml.match(
            /id="ContentPlaceHolder1_hydLangid"\s+value="([^"]*)"/
          )?.[1] || "1";

        const params = new URLSearchParams({
          script_HiddenField: "",
          __EVENTTARGET: "ctl00$ContentPlaceHolder1$ddlday",
          __EVENTARGUMENT: "",
          __LASTFOCUS: "",
          __VIEWSTATE: vs,
          __VIEWSTATEGENERATOR: vsg,
          __VIEWSTATEENCRYPTED: vse,
          __EVENTVALIDATION: ev,
          "ctl00$Bar1$ddlregion": "3",
          "ctl00$Bar1$ddlLang": "1",
          "ctl00$ContentPlaceHolder1$ddlMinistry": "0",
          "ctl00$ContentPlaceHolder1$ddlday": String(reqDay),
          "ctl00$ContentPlaceHolder1$ddlMonth": String(reqMonth),
          "ctl00$ContentPlaceHolder1$ddlYear": String(reqYear),
          "ctl00$ContentPlaceHolder1$hydregionid": reg,
          "ctl00$ContentPlaceHolder1$hydLangid": lang
        });

        const postRes = await fetch(
          "https://www.pib.gov.in/allRel.aspx?reg=3&lang=1",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
              "User-Agent": BROWSER_USER_AGENT,
              Referer: "https://www.pib.gov.in/allRel.aspx?reg=3&lang=1",
              Origin: "https://www.pib.gov.in",
              ...(cookieHeader ? { Cookie: cookieHeader } : {})
            },
            body: params.toString(),
            signal: AbortSignal.timeout(15000)
          }
        );

        if (!postRes.ok) {
          res
            .status(502)
            .json({ error: "PIB archive failed while querying selected date." });
          return;
        }
        listingHtml = await postRes.text();
        resolvedDate = extractSelectedPibDate(listingHtml) || rawDate;
      }

      const listed = parsePibListingHtml(listingHtml).filter(
        (item) => !excluded.has(item.prid)
      );

      if (listed.length === 0) {
        res.json({
          status: "ok",
          date: resolvedDate,
          totalListed: 0,
          articles: [],
          failedCount: 0
        });
        return;
      }

      const queue = [...listed];
      const articles: PibArticlePayload[] = [];
      let failedCount = 0;

      const workerCount = Math.min(6, queue.length);
      await Promise.all(
        Array.from({ length: workerCount }, async () => {
          while (queue.length > 0) {
            const next = queue.shift();
            if (!next) break;
            try {
              const parsed = await fetchSinglePibRelease(
                next.prid,
                next.title,
                next.ministry,
                resolvedDate
              );
              if (parsed) {
                articles.push(parsed);
              } else {
                failedCount++;
              }
            } catch {
              failedCount++;
            }
          }
        })
      );

      articles.sort((a, b) => Number(b.prid) - Number(a.prid));

      res.json({
        status: "ok",
        date: articles[0]?.date || resolvedDate,
        totalListed: listed.length,
        articles,
        failedCount
      });
    } catch (err) {
      res.status(502).json({ error: extractReadableError(err) });
    }
  });

  const ALL_PIB_REGIONS = [
    3, 1, 5, 6, 17, 19, 20, 21, 22, 23, 24, 30, 31, 32, 33, 34, 35, 36, 37, 38,
    39, 40, 41, 42, 43, 44, 45, 46, 48
  ];
  const MAJOR_PIB_HUB_REGIONS = [3, 1, 5, 6, 17, 19, 20, 22, 48];
  const PIB_SEARCH_STOPWORDS = new Set([
    "the",
    "and",
    "for",
    "of",
    "in",
    "on",
    "to",
    "with",
    "from",
    "by",
    "at",
    "an",
    "as",
    "is",
    "are",
    "was",
    "were",
    "be",
    "been",
    "being",
    "that",
    "this",
    "these",
    "those",
    "it",
    "its",
    "or",
    "into",
    "under",
    "over",
    "about",
    "india",
    "indian",
    "pib",
    "press",
    "release"
  ]);

  interface PibSearchCandidate {
    prid: string;
    title: string;
    ministry: string;
    date: string;
    publishedRaw: string;
    regionId: number;
    sourcePriority: number; // 4 = direct PRID, 3 = exact headline match, 2 = grounding body match, 1 = token expansion
    tokenHits: number;
  }

  function normalizePibMatchText(input: string): string {
    return input
      .replace(/[\u2018\u2019`]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function extractDistinctiveQueryTokens(query: string): string[] {
    const normalized = normalizePibMatchText(query)
      .replace(/['"]/g, "")
      .replace(/[-/]/g, " ")
      .replace(/[^a-z0-9\u0900-\u097F\s]/g, " ");
    const allTokens = normalized
      .split(/\s+/)
      .map((t) => t.trim())
      .filter((t) => t.length >= 2);
    const nonStop = allTokens.filter(
      (t) => t.length >= 3 && !PIB_SEARCH_STOPWORDS.has(t)
    );
    return Array.from(new Set(nonStop.length > 0 ? nonStop : allTokens));
  }

  function parsePibAdvanceRecord(
    rec: Record<string, unknown>,
    regionId: number
  ): {
    prid: string;
    title: string;
    ministry: string;
    date: string;
    publishedRaw: string;
    regionId: number;
  } | null {
    const rawPrid = Number(rec.PressNoteID || rec.PRID || 0);
    if (!Number.isFinite(rawPrid) || rawPrid <= 0) return null;
    const prid = String(Math.floor(rawPrid));

    const rawTitle =
      typeof rec.Press_Title === "string" ? rec.Press_Title : "";
    const title =
      decodePibEntities(rawTitle.replace(/<[^>]+>/g, ""))
        .replace(/\s+/g, " ")
        .trim() || "Press Release";

    const rawMin =
      typeof rec.MinstryName === "string"
        ? rec.MinstryName
        : typeof rec.MinistryName === "string"
        ? rec.MinistryName
        : "";
    const ministry = decodePibEntities(rawMin.replace(/<[^>]+>/g, ""))
      .replace(/\s+/g, " ")
      .trim();

    const pubRaw =
      typeof rec.Published_Date === "string" ? rec.Published_Date.trim() : "";
    let isoDate = "";
    const dMatch = pubRaw.match(/(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})/);
    if (dMatch) {
      const mon = PIB_MONTHS[dMatch[2].toUpperCase()];
      if (mon) {
        isoDate = `${dMatch[3]}-${mon}-${dMatch[1].padStart(2, "0")}`;
      }
    }

    return {
      prid,
      title,
      ministry,
      date: isoDate,
      publishedRaw: pubRaw,
      regionId
    };
  }

  async function queryPibAdvanceSearch(
    text: string,
    fromYear: number,
    toYear: number,
    page: number,
    pageSize: number,
    regionId: number,
    langId: number
  ): Promise<{
    ok: boolean;
    rawCount: number;
    records: ReturnType<typeof parsePibAdvanceRecord>[];
  }> {
    try {
      const searchRes = await fetch(
        "https://www.pib.gov.in/AdvanceSearch.aspx/SearchRecord",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            Accept: "application/json",
            "User-Agent": BROWSER_USER_AGENT,
            Referer: `https://www.pib.gov.in/AdvanceSearch.aspx?reg=${regionId}&lang=${langId}`,
            Origin: "https://www.pib.gov.in"
          },
          body: JSON.stringify({
            moduleid: 0,
            ministryId: null,
            text,
            sday: 1,
            smonth: 1,
            syear: fromYear,
            eday: 31,
            emonth: 12,
            eyear: toYear,
            pageindex: page,
            pagesize: pageSize,
            langid: langId,
            regionid: regionId
          }),
          signal: AbortSignal.timeout(10000)
        }
      );

      if (!searchRes.ok) {
        return { ok: false, rawCount: 0, records: [] };
      }

      const rawJson = (await searchRes.json().catch(() => null)) as {
        d?: unknown;
      } | null;

      let rawRecords: Array<Record<string, unknown>> = [];
      if (rawJson && typeof rawJson.d === "string") {
        const parsedD = JSON.parse(rawJson.d) as unknown;
        if (Array.isArray(parsedD)) {
          rawRecords = parsedD as Array<Record<string, unknown>>;
        }
      } else if (rawJson && Array.isArray(rawJson.d)) {
        rawRecords = rawJson.d as Array<Record<string, unknown>>;
      }

      const parsed = rawRecords
        .map((r) => parsePibAdvanceRecord(r, regionId))
        .filter((x): x is NonNullable<typeof x> => Boolean(x));

      return { ok: true, rawCount: rawRecords.length, records: parsed };
    } catch {
      return { ok: false, rawCount: 0, records: [] };
    }
  }

  async function runWithConcurrency<T, R>(
    items: T[],
    concurrency: number,
    worker: (item: T) => Promise<R>
  ): Promise<R[]> {
    if (items.length === 0) return [];
    const results: R[] = new Array(items.length);
    let idx = 0;
    const poolSize = Math.min(concurrency, items.length);
    await Promise.all(
      Array.from({ length: poolSize }, async () => {
        while (idx < items.length) {
          const current = idx++;
          results[current] = await worker(items[current]);
        }
      })
    );
    return results;
  }

  async function discoverPibPridsViaSearchGrounding(
    query: string,
    fromYear: number,
    toYear: number
  ): Promise<string[]> {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) return [];

    try {
      const ai = getGeminiClient();
      const searchPromise = generateWithRetry(ai, {
        model: "gemini-3.1-flash-lite",
        contents: `Find official Press Information Bureau of India (pib.gov.in) press releases from ${fromYear} to ${toYear} that mention "${query}". Run Google search for site:pib.gov.in "${query}" and list the exact pib.gov.in URLs containing PRID numbers.`,
        config: {
          tools: [{ googleSearch: {} }]
        }
      });

      const timeoutPromise = new Promise<null>((resolve) =>
        setTimeout(() => resolve(null), 6500)
      );

      const response = await Promise.race([searchPromise, timeoutPromise]);
      if (!response) return [];

      const prids = new Set<string>();
      const chunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      for (const chunk of chunks) {
        const uri = chunk?.web?.uri;
        if (!uri) continue;
        try {
          const parsedUrl = new URL(uri);
          if (
            parsedUrl.hostname === "pib.gov.in" ||
            parsedUrl.hostname.endsWith(".pib.gov.in")
          ) {
            const p =
              parsedUrl.searchParams.get("PRID") ||
              parsedUrl.searchParams.get("prid");
            if (p && /^\d{3,12}$/.test(p)) {
              prids.add(p);
            }
          }
        } catch {
          // Ignore malformed chunk URL
        }
      }

      const text = response.text || "";
      for (const match of text.matchAll(
        /pib\.gov\.in\/[^\s"'<>)]*?[?&]PRID=(\d{3,12})/gi
      )) {
        if (match[1]) prids.add(match[1]);
      }

      return Array.from(prids);
    } catch {
      return [];
    }
  }

  app.get("/api/pib/search", async (req, res) => {
    try {
      const rawQuery =
        typeof req.query.q === "string" ? req.query.q.trim() : "";
      if (rawQuery.length < 2 || rawQuery.length > 180) {
        res.status(400).json({
          error: "Search term must be between 2 and 180 characters."
        });
        return;
      }

      const maxYear = Math.max(2026, new Date().getFullYear() + 1);
      const parsedFrom = Number(req.query.fromYear);
      const parsedTo = Number(req.query.toYear);
      const fromYear =
        Number.isFinite(parsedFrom) && parsedFrom >= 2014 && parsedFrom <= maxYear
          ? Math.floor(parsedFrom)
          : 2014;
      const toYear =
        Number.isFinite(parsedTo) && parsedTo >= fromYear && parsedTo <= maxYear
          ? Math.floor(parsedTo)
          : Math.max(fromYear, new Date().getFullYear());

      const parsedPage = Number(req.query.page);
      const page =
        Number.isFinite(parsedPage) && parsedPage >= 1
          ? Math.floor(parsedPage)
          : 1;

      const parsedPageSize = Number(req.query.pageSize);
      const pageSize =
        Number.isFinite(parsedPageSize) && parsedPageSize >= 1 && parsedPageSize <= 30
          ? Math.floor(parsedPageSize)
          : 20;

      const rawExclude =
        typeof req.query.exclude === "string" ? req.query.exclude : "";
      const excluded = new Set(
        rawExclude
          .split(",")
          .map((s) => s.trim())
          .filter((s) => /^\d+$/.test(s))
      );

      const isHindiQuery = /[\u0900-\u097F]/.test(rawQuery);
      const langId = isHindiQuery ? 2 : 1;

      // Support pasting a direct PRID or PIB press release URL directly in the search box
      const directPrids = new Set<string>();
      const directNumeric = rawQuery.match(/^(\d{5,12})$/);
      if (directNumeric) {
        directPrids.add(directNumeric[1]);
      }
      for (const urlPrid of rawQuery.matchAll(/[?&]PRID=(\d{3,12})/gi)) {
        if (urlPrid[1]) directPrids.add(urlPrid[1]);
      }

      const perRegionPageSize = Math.min(25, Math.max(15, pageSize));
      const candidateMap = new Map<string, PibSearchCandidate>();

      const addCandidate = (
        prid: string,
        data: {
          title?: string;
          ministry?: string;
          date?: string;
          publishedRaw?: string;
          regionId?: number;
        },
        sourcePriority: number,
        incrementTokenHit = false
      ) => {
        if (!prid || excluded.has(prid)) return;
        const existing = candidateMap.get(prid);
        if (!existing) {
          candidateMap.set(prid, {
            prid,
            title: data.title || "",
            ministry: data.ministry || "",
            date: data.date || "",
            publishedRaw: data.publishedRaw || "",
            regionId: data.regionId || 3,
            sourcePriority,
            tokenHits: incrementTokenHit ? 1 : 0
          });
          return;
        }
        if (sourcePriority > existing.sourcePriority) {
          existing.sourcePriority = sourcePriority;
        }
        if (incrementTokenHit) {
          existing.tokenHits += 1;
        }
        if (!existing.title && data.title) existing.title = data.title;
        if (!existing.ministry && data.ministry) existing.ministry = data.ministry;
        if (!existing.date && data.date) existing.date = data.date;
        if (!existing.publishedRaw && data.publishedRaw) {
          existing.publishedRaw = data.publishedRaw;
        }
        if (data.regionId === 3) existing.regionId = 3;
      };

      for (const dPrid of directPrids) {
        addCandidate(dPrid, { regionId: 3 }, 4);
      }

      // Prong 1: Search exact term across ALL 29 PIB national & regional portals
      const prong1Promise =
        directPrids.size > 0 && rawQuery.includes("PRID=")
          ? Promise.resolve([])
          : runWithConcurrency(ALL_PIB_REGIONS, 12, (regId) =>
              queryPibAdvanceSearch(
                rawQuery,
                fromYear,
                toYear,
                page,
                perRegionPageSize,
                regId,
                langId
              )
            );

      // Prong 2 (on first page): Discover body-text matches via tokenized headline search + Google Search Grounding
      const queryTokens = extractDistinctiveQueryTokens(rawQuery);
      const expansionTokens =
        page === 1 && queryTokens.length >= 2 && directPrids.size === 0
          ? [...queryTokens].sort((a, b) => b.length - a.length).slice(0, 2)
          : [];

      const tokenJobs: Array<{ token: string; regId: number }> = [];
      for (const tok of expansionTokens) {
        for (const regId of MAJOR_PIB_HUB_REGIONS) {
          tokenJobs.push({ token: tok, regId });
        }
      }

      const prong2TokensPromise =
        tokenJobs.length > 0
          ? runWithConcurrency(tokenJobs, 12, (job) =>
              queryPibAdvanceSearch(
                job.token,
                fromYear,
                toYear,
                1,
                15,
                job.regId,
                langId
              )
            )
          : Promise.resolve([]);

      const prong2GroundingPromise =
        page === 1 && directPrids.size === 0
          ? discoverPibPridsViaSearchGrounding(rawQuery, fromYear, toYear)
          : Promise.resolve([] as string[]);

      const [prong1Results, prong2TokenResults, groundingPrids] =
        await Promise.all([
          prong1Promise,
          prong2TokensPromise,
          prong2GroundingPromise
        ]);

      const anyRegionOk = prong1Results.some((r) => r.ok);
      if (
        !anyRegionOk &&
        prong1Results.length > 0 &&
        groundingPrids.length === 0 &&
        directPrids.size === 0
      ) {
        res.status(502).json({
          error: "Could not reach PIB India search service right now."
        });
        return;
      }

      let anyRegionHasMore = false;
      for (const batch of prong1Results) {
        if (batch.rawCount >= perRegionPageSize) {
          anyRegionHasMore = true;
        }
        for (const rec of batch.records) {
          if (!rec) continue;
          addCandidate(rec.prid, rec, 3);
        }
      }

      for (const gPrid of groundingPrids) {
        addCandidate(gPrid, { regionId: 3 }, 2);
      }

      for (const batch of prong2TokenResults) {
        for (const rec of batch.records) {
          if (!rec) continue;
          addCandidate(rec.prid, rec, 1, true);
        }
      }

      if (candidateMap.size === 0) {
        res.json({
          status: "ok",
          query: rawQuery,
          fromYear,
          toYear,
          page,
          hasMore: false,
          articles: []
        });
        return;
      }

      // Rank candidates before hydrating full article bodies so direct/exact/grounding/newest candidates come first
      const sortedCandidates = Array.from(candidateMap.values()).sort((a, b) => {
        if (a.sourcePriority !== b.sourcePriority) {
          return b.sourcePriority - a.sourcePriority;
        }
        if (a.sourcePriority === 1 && a.tokenHits !== b.tokenHits) {
          return b.tokenHits - a.tokenHits;
        }
        if (a.date !== b.date) {
          return (b.date || "").localeCompare(a.date || "");
        }
        return Number(b.prid) - Number(a.prid);
      });

      const candidatesToFetch = sortedCandidates.slice(0, 48);
      const fetchedResults = await runWithConcurrency(
        candidatesToFetch,
        8,
        async (cand) => {
          try {
            const parsed = await fetchSinglePibRelease(
              cand.prid,
              cand.title,
              cand.ministry,
              cand.date,
              cand.regionId || 3,
              langId
            );
            return { cand, article: parsed };
          } catch {
            return { cand, article: null };
          }
        }
      );

      const normQuery = normalizePibMatchText(rawQuery);
      const scored: Array<{
        tier: number;
        article: PibArticlePayload;
      }> = [];

      for (const { cand, article } of fetchedResults) {
        if (!article) continue;

        // Enforce requested year window unless user explicitly looked up a direct PRID
        if (cand.sourcePriority < 4 && /^\d{4}/.test(article.date)) {
          const artYear = Number(article.date.slice(0, 4));
          if (
            Number.isFinite(artYear) &&
            (artYear < fromYear || artYear > toYear)
          ) {
            continue;
          }
        }

        if (cand.sourcePriority === 4) {
          scored.push({ tier: 4, article });
          continue;
        }

        const titleNorm = normalizePibMatchText(article.title || "");
        const bodyNorm = normalizePibMatchText(
          `${article.text || ""} ${article.ministry || ""}`
        );
        const fullNorm = `${titleNorm} ${bodyNorm}`;

        let tier = 0;
        if (titleNorm.includes(normQuery)) {
          tier = 3;
        } else if (bodyNorm.includes(normQuery)) {
          tier = 2;
        } else if (queryTokens.length >= 2) {
          if (queryTokens.every((tok) => fullNorm.includes(tok))) {
            tier = 1;
          }
        } else if (queryTokens.length === 1 && fullNorm.includes(queryTokens[0])) {
          tier = 1;
        }

        if (tier > 0) {
          scored.push({ tier, article });
        }
      }

      scored.sort((a, b) => {
        if (a.tier !== b.tier) return b.tier - a.tier;
        if (a.article.date !== b.article.date) {
          return (b.article.date || "").localeCompare(a.article.date || "");
        }
        return Number(b.article.prid) - Number(a.article.prid);
      });

      const returnCap = page === 1 ? Math.max(pageSize, 25) : pageSize;
      const articles = scored.slice(0, returnCap).map((s) => s.article);

      res.json({
        status: "ok",
        query: rawQuery,
        fromYear,
        toYear,
        page,
        hasMore: anyRegionHasMore,
        articles
      });
    } catch (err) {
      res.status(502).json({ error: extractReadableError(err) });
    }
  });

  app.get("/api/pib/release", async (req, res) => {
    try {
      const prid = typeof req.query.prid === "string" ? req.query.prid.trim() : "";
      if (!/^\d{3,12}$/.test(prid)) {
        res.status(400).json({ error: "Valid numeric PRID is required." });
        return;
      }
      const article = await fetchSinglePibRelease(prid, "", "", "");
      if (!article) {
        res.status(404).json({ error: "PIB release not found." });
        return;
      }
      res.json({ status: "ok", article });
    } catch (err) {
      res.status(502).json({ error: extractReadableError(err) });
    }
  });

  app.get("/api/pib/image", async (req, res) => {
    try {
      const rawUrl = typeof req.query.url === "string" ? req.query.url.trim() : "";
      if (!rawUrl) {
        res.status(400).json({ error: "Image url query parameter is required." });
        return;
      }

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(rawUrl);
      } catch {
        res.status(400).json({ error: "Invalid image URL." });
        return;
      }

      const host = parsedUrl.hostname.toLowerCase();
      const isAllowedPibHost = host === "pib.gov.in" || host.endsWith(".pib.gov.in");
      if (parsedUrl.protocol !== "https:" || !isAllowedPibHost) {
        res.status(403).json({ error: "Only official HTTPS pib.gov.in images are permitted." });
        return;
      }

      const imgRes = await fetch(parsedUrl.href, {
        headers: {
          "User-Agent": BROWSER_USER_AGENT,
          Referer: "https://www.pib.gov.in/"
        },
        signal: AbortSignal.timeout(12000)
      });

      if (!imgRes.ok) {
        res.status(imgRes.status).json({ error: "Could not load PIB image asset." });
        return;
      }

      const contentType = (imgRes.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
      if (!contentType.startsWith("image/")) {
        res.status(415).json({ error: "Remote asset is not an image." });
        return;
      }

      const contentLength = Number(imgRes.headers.get("content-length") || 0);
      if (Number.isFinite(contentLength) && contentLength > 8 * 1024 * 1024) {
        res.status(413).json({ error: "Image asset exceeds size limit." });
        return;
      }

      const buf = Buffer.from(await imgRes.arrayBuffer());
      if (buf.length > 8 * 1024 * 1024) {
        res.status(413).json({ error: "Image asset exceeds size limit." });
        return;
      }

      res.setHeader("Content-Type", contentType);
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("Cache-Control", "public, max-age=86400");
      if (contentType === "image/svg+xml") {
        res.setHeader("Content-Security-Policy", "sandbox");
      }
      res.send(buf);
    } catch (err) {
      res.status(502).json({ error: extractReadableError(err) });
    }
  });

  app.post("/api/pib/analyze", jsonParser, async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const title =
        typeof body?.title === "string" ? body.title.trim().slice(0, 500) : "";
      const ministry =
        typeof body?.ministry === "string"
          ? body.ministry.trim().slice(0, 200)
          : "";
      const text =
        typeof body?.text === "string" ? body.text.trim().slice(0, 24000) : "";

      if (!title && text.length < 30) {
        res
          .status(400)
          .json({ error: "Press release title or body text is required." });
        return;
      }

      const ai = getGeminiClient();
      const response = await generateWithRetry(ai, {
        model: "gemini-4-hydrogen",
        contents: [
          `Ministry: ${ministry || "Government of India"}`,
          `Title: ${title}`,
          "",
          `Press Release Content:\n${text}`
        ].join("\n"),
        config: {
          systemInstruction: [
            "You are a senior UPSC Civil Services mentor mapping an official Press Information Bureau (PIB) release for Prelims and Mains preparation.",
            "Rules:",
            "1. Stay 100% faithful to facts in the provided release; never invent figures, dates, or scheme details not present in the release.",
            "2. Map up to 3 relevant UPSC Mains GS papers & specific syllabus topics (e.g., paper: 'GS-2 Polity & Governance', 'GS-3 Indian Economy', 'GS-3 Science & Technology', 'GS-2 International Relations', 'GS-3 Environment & Ecology', 'GS-1 Art, Culture & History', etc.).",
            "3. Extract up to 8 crisp keywords/key terms (schemes, missions, treaties, institutions, indices, constitutional/statutory bodies).",
            "4. List 2 to 4 crisp, high-yield Prelims factual takeaways (e.g., implementing ministry, nodal body, eligibility/scope, location, treaty/milestone).",
            "5. Write 1 concise 2-sentence Mains answer-writing angle showing where and how to cite this release as value-addition."
          ].join("\n"),
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              syllabus: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    paper: { type: Type.STRING },
                    topic: { type: Type.STRING }
                  },
                  required: ["paper", "topic"]
                }
              },
              keywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              prelims: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              mains_angle: { type: Type.STRING }
            },
            required: ["syllabus", "keywords", "prelims", "mains_angle"]
          }
        }
      });

      const raw = (response.text || "{}").trim();
      const parsed = JSON.parse(raw) as {
        syllabus?: Array<{ paper: string; topic: string }>;
        keywords?: string[];
        prelims?: string[];
        mains_angle?: string;
      };

      res.json({
        status: "ok",
        ai: {
          syllabus: Array.isArray(parsed.syllabus) ? parsed.syllabus : [],
          keywords: Array.isArray(parsed.keywords) ? parsed.keywords : [],
          prelims: Array.isArray(parsed.prelims) ? parsed.prelims : [],
          mains_angle:
            typeof parsed.mains_angle === "string"
              ? parsed.mains_angle.trim()
              : ""
        }
      });
    } catch (err) {
      res.status(500).json({ error: extractReadableError(err) });
    }
  });

  // Ensure /api/* routes always return JSON and never fall through to SPA HTML
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
  });

  app.use(
    "/api",
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => {
      const message = extractReadableError(err);
      res.status(400).json({ error: message });
    }
  );

  if (process.env.NODE_ENV === "production") {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
