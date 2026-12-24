import { jsPDF } from "jspdf";
import { resolveApiUrl } from "../contexts/ApiConfigContext";
import {
  drawPdfSanskritFooter,
  drawPdfWatermark,
  getCachedPdfBranding,
  type LoadedPdfBranding
} from "./pdfBranding";

type RGB = [number, number, number];

interface Block {
  h: number;
  draw: (x: number, y: number) => void;
}

export interface LoadedPdfImage {
  dataUrl: string;
  format: "JPEG" | "PNG";
  width: number;
  height: number;
}

export interface PrelimsPdfItem {
  n: number;
  year?: string;
  s: string;
  tp: string;
  mt: string;
  d: string;
  f: string;
  t: string;
  o: string[];
  a?: string;
  e?: string;
  img?: string;
  color: RGB;
}

export interface PrelimsPdfGroup {
  head: { name: string; color: RGB } | null;
  items: PrelimsPdfItem[];
}

export interface PrelimsPdfSpec {
  title: string[];
  selection: string;
  count: number;
  groups: PrelimsPdfGroup[];
  includeAnswers?: boolean;
  images?: Record<string, LoadedPdfImage | null>;
  branding?: LoadedPdfBranding | null;
}

export interface MainsPdfItem {
  y: number | null;
  no: number;
  p: string;
  s: string;
  th: string;
  st: string;
  q: string;
  g: number;
  dup: string;
  patternNote?: string;
  answer?: string;
  marks?: number | null;
  wordCount?: number;
  found?: boolean;
}

export interface MainsPdfGroup {
  head: { name: string } | null;
  items: MainsPdfItem[];
}

export interface MainsPdfSpec {
  title: string[];
  selection: string;
  count: number;
  groups: MainsPdfGroup[];
  includeAnswers?: boolean;
  images?: Record<string, LoadedPdfImage | null>;
  branding?: LoadedPdfBranding | null;
}

export interface OptionalPdfItem {
  y: number;
  qNum: string;
  p: string;
  section: string;
  marks: number;
  marksSplit?: string;
  unitNum: number;
  unit: string;
  subtheme: string;
  q: string;
  answer?: string;
  wordCount?: number;
  found?: boolean;
}

export interface OptionalPdfGroup {
  head: { name: string } | null;
  items: OptionalPdfItem[];
}

export interface OptionalPdfSpec {
  title: string[];
  selection: string;
  count: number;
  groups: OptionalPdfGroup[];
  includeAnswers?: boolean;
  images?: Record<string, LoadedPdfImage | null>;
  branding?: LoadedPdfBranding | null;
}

const MM = 0.3528;
const PW = 210;
const PH = 297;
const M = 14;
const CW = PW - 2 * M;
const TOP = 20;
const BOT = PH - 16;
const PAD = 3;
const LHF = 1.4;

const IMAGE_REGEX = /!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g;

const C = {
  ink: [22, 44, 73] as RGB,
  navy: [28, 53, 86] as RGB,
  muted: [90, 109, 133] as RGB,
  line: [216, 224, 236] as RGB,
  green: [27, 107, 74] as RGB,
  greenBg: [234, 246, 240] as RGB,
  blue: [29, 78, 137] as RGB,
  blueBg: [237, 243, 251] as RGB,
  purple: [91, 58, 168] as RGB,
  purpleBg: [239, 231, 251] as RGB,
  amber: [140, 98, 29] as RGB,
  amberBg: [251, 246, 236] as RGB,
  red: [180, 43, 35] as RGB,
  redBg: [253, 240, 239] as RGB,
  band: [241, 245, 250] as RGB,
  white: [255, 255, 255] as RGB
};

const PAPERC: Record<string, RGB> = {
  Essay: [153, 27, 102],
  "GS-1": [23, 105, 201],
  "GS-2": [91, 58, 168],
  "GS-3": [11, 122, 57],
  "GS-4": [184, 120, 0]
};

const DIFF: Record<string, [RGB, RGB | null]> = {
  Easy: [C.green, C.greenBg],
  Medium: [C.amber, C.amberBg],
  Hard: [C.red, C.redBg]
};

const KEEP = /[‘’“”–—…•†‡‰‹›€™ŒœŽžŠšŸƒˆ˜]/;
const REP: Record<string, string> = {
  "₹": "Rs ",
  "≥": ">=",
  "≤": "<=",
  "→": "->",
  "←": "<-",
  "↳": "-> ",
  "−": "-",
  "\u00a0": " ",
  "\u2009": " ",
  "\u200b": "",
  "≈": "~"
};

export function hex(h: string): RGB {
  let clean = String(h).trim().replace("#", "");
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((c) => c + c)
      .join("");
  }
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16)
  ];
}

function san(s: unknown): string {
  const str = String(s == null ? "" : s).normalize("NFC");
  let o = "";
  for (const ch of str) {
    if (REP[ch] !== undefined) o += REP[ch];
    else if (ch.charCodeAt(0) <= 255 || KEEP.test(ch)) o += ch;
    else {
      const b = ch.normalize("NFD")[0];
      o += b && b.charCodeAt(0) <= 255 ? b : "";
    }
  }
  return o;
}

const fc = (d: jsPDF, c: RGB) => d.setFillColor(c[0], c[1], c[2]);
const dc = (d: jsPDF, c: RGB) => d.setDrawColor(c[0], c[1], c[2]);
const tc = (d: jsPDF, c: RGB) => d.setTextColor(c[0], c[1], c[2]);
const font = (d: jsPDF, st: string, sz: number) => {
  d.setFont("helvetica", st);
  d.setFontSize(sz);
};

async function loadImageViaProxy(
  url: string,
  apiBaseUrl = ""
): Promise<LoadedPdfImage | null> {
  try {
    const endpoint = url.startsWith("/")
      ? resolveApiUrl(url, apiBaseUrl)
      : resolveApiUrl(`/api/image-proxy?url=${encodeURIComponent(url)}`, apiBaseUrl);
    const res = await fetch(endpoint);
    if (!res.ok) return null;
    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(blob);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("Image decode error"));
        el.src = objectUrl;
      });
      const w = img.naturalWidth || 1;
      const h = img.naturalHeight || 1;

      if (blob.type === "image/png" || blob.type === "image/jpeg") {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("FileReader failed"));
          reader.readAsDataURL(blob);
        });
        return {
          dataUrl,
          format: blob.type === "image/png" ? "PNG" : "JPEG",
          width: w,
          height: h
        };
      }

      // Normalize WebP / other image types to JPEG via canvas for jsPDF
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      return {
        dataUrl: canvas.toDataURL("image/jpeg", 0.92),
        format: "JPEG",
        width: w,
        height: h
      };
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    return null;
  }
}

async function preloadUrls(
  urls: string[],
  signal?: AbortSignal,
  apiBaseUrl = ""
): Promise<Record<string, LoadedPdfImage | null>> {
  const result: Record<string, LoadedPdfImage | null> = {};
  const queue = [...urls];
  const workers = Array.from({ length: Math.min(6, queue.length) }, async () => {
    while (queue.length > 0) {
      if (signal?.aborted) break;
      const url = queue.shift();
      if (!url) break;
      result[url] = await loadImageViaProxy(url, apiBaseUrl);
    }
  });
  await Promise.all(workers);
  return result;
}

export async function preloadPrelimsImages(
  groups: PrelimsPdfGroup[],
  apiBaseUrl = "",
  includeAnswers = true
): Promise<Record<string, LoadedPdfImage | null>> {
  const urls = new Set<string>();
  for (const g of groups) {
    for (const item of g.items) {
      if (item.img) {
        urls.add(item.img.trim());
      }
      if (!includeAnswers || !item.e) continue;
      IMAGE_REGEX.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = IMAGE_REGEX.exec(item.e)) !== null) {
        urls.add(m[2].trim());
      }
    }
  }
  return preloadUrls(Array.from(urls), undefined, apiBaseUrl);
}

export async function preloadMainsImages(
  groups: MainsPdfGroup[],
  signal?: AbortSignal,
  apiBaseUrl = ""
): Promise<Record<string, LoadedPdfImage | null>> {
  const urls = new Set<string>();
  for (const g of groups) {
    for (const item of g.items) {
      if (!item.answer) continue;
      IMAGE_REGEX.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = IMAGE_REGEX.exec(item.answer)) !== null) {
        urls.add(m[2].trim());
      }
    }
  }
  return preloadUrls(Array.from(urls), signal, apiBaseUrl);
}

export async function preloadOptionalImages(
  groups: OptionalPdfGroup[],
  signal?: AbortSignal,
  apiBaseUrl = ""
): Promise<Record<string, LoadedPdfImage | null>> {
  const urls = new Set<string>();
  for (const g of groups) {
    for (const item of g.items) {
      if (!item.answer) continue;
      IMAGE_REGEX.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = IMAGE_REGEX.exec(item.answer)) !== null) {
        urls.add(m[2].trim());
      }
    }
  }
  return preloadUrls(Array.from(urls), signal, apiBaseUrl);
}

function hang(
  d: jsPDF,
  label: string,
  text: string,
  w: number,
  size: number,
  style: string,
  indent: number,
  lc?: RGB,
  textc?: RGB
): Block[] {
  font(d, style, size);
  const ls: string[] = d.splitTextToSize(san(text), w - indent);
  const lh = size * MM * LHF;
  return ls.map((l, i) => ({
    h: lh,
    draw: (x, y) => {
      if (i === 0 && label) {
        font(d, "bold", size);
        tc(d, lc || C.muted);
        d.text(san(label), x, y + lh * 0.76);
      }
      font(d, style, size);
      tc(d, textc || C.ink);
      d.text(l, x + indent, y + lh * 0.76);
    }
  }));
}

function tableBlocks(d: jsPDF, rows: string[][], w: number, size: number): Block[] {
  const n = Math.max(...rows.map((r) => r.length));
  font(d, "normal", size);
  const nat: number[] = [];
  for (let c = 0; c < n; c++) {
    nat.push(Math.max(...rows.map((r) => d.getTextWidth(san(r[c] || "")))) + 5);
  }
  const tot = nat.reduce((a, b) => a + b, 0);
  const k = tot > w ? w / tot : 1;
  const cw = nat.map((v) => v * k);
  const lh = size * MM * LHF;

  return rows.map((r, ri) => {
    font(d, ri === 0 ? "bold" : "normal", size);
    const cells: string[][] = cw.map((wd, c) =>
      d.splitTextToSize(san(r[c] || ""), wd - 3)
    );
    const h = Math.max(...cells.map((a) => a.length)) * lh + 2;
    return {
      h,
      draw: (x, y) => {
        let off = 0;
        cw.forEach((wd, c) => {
          if (ri === 0) {
            fc(d, C.band);
            d.rect(x + off, y, wd, h, "F");
          }
          dc(d, C.line);
          d.setLineWidth(0.2);
          d.rect(x + off, y, wd, h, "S");
          font(d, ri === 0 ? "bold" : "normal", size);
          tc(d, C.ink);
          cells[c].forEach((l, li) =>
            d.text(l, x + off + 1.5, y + 1 + li * lh + lh * 0.76)
          );
          off += wd;
        });
      }
    };
  });
}

function stemBlocks(d: jsPDF, stem: string, w: number, size: number): Block[] {
  const out: Block[] = [];
  const L = String(stem).split("\n");
  let i = 0;
  while (i < L.length) {
    const l = L[i];
    if (!l.trim()) {
      i++;
      continue;
    }
    if (l.indexOf("\t") >= 0) {
      const rows: string[][] = [];
      while (i < L.length && L[i].indexOf("\t") >= 0) {
        rows.push(L[i].split("\t").map((s) => s.trim()));
        i++;
      }
      tableBlocks(d, rows, w - 2, size - 0.5).forEach((b) => out.push(b));
      out.push({ h: 1, draw: () => {} });
      continue;
    }
    const m = l.match(/^\s*(\d+\.|[IVX]+\.|\([a-z]\))\s+(.*)$/);
    const blocks = m
      ? hang(d, m[1], m[2], w, size, "normal", 6, C.muted, C.ink)
      : hang(d, "", l, w, size, "normal", 0, C.muted, C.ink);
    blocks.forEach((b) => out.push(b));
    i++;
  }
  return out;
}

function stripBoldMarkers(str: string): string {
  return str.replace(/\*\*([^*]+)\*\*/g, "$1");
}

function explanationBlocks(
  d: jsPDF,
  explanation: string,
  w: number,
  images?: Record<string, LoadedPdfImage | null>
): Block[] {
  const out: Block[] = [];
  const normalized = String(explanation || "")
    .replace(/\r\n/g, "\n")
    .replace(/(!\[[^\]]*\]\(https?:\/\/[^\s)]+\))/g, "\n\n$1\n\n")
    .replace(/\s+\*\s+(?=[A-Z0-9])/g, "\n- ")
    .replace(/([^\n])\s*(\*\*Statement\s+\d+)/g, "$1\n\n$2")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const rawBlocks = normalized.split(/\n{2,}/);

  for (const rawBlock of rawBlocks) {
    const lines = rawBlock
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    for (const line of lines) {
      const imgMatch = line.match(/^!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)$/);
      if (imgMatch) {
        const alt = imgMatch[1].trim() || "Explanation diagram";
        const url = imgMatch[2].trim();
        const loaded = images?.[url];
        if (loaded) {
          const maxW = Math.min(w - 6, 125);
          const maxH = 88;
          let imgW = maxW;
          let imgH = imgW * (loaded.height / loaded.width);
          if (imgH > maxH) {
            imgH = maxH;
            imgW = imgH * (loaded.width / loaded.height);
          }
          const capH = 4.2;
          const boxPad = 1.5;
          const totalH = imgH + 2 * boxPad + capH + 2;
          out.push({
            h: totalH,
            draw: (px, y) => {
              fc(d, C.white);
              dc(d, C.line);
              d.setLineWidth(0.25);
              d.roundedRect(px, y + 0.5, imgW + 2 * boxPad, imgH + 2 * boxPad, 1, 1, "FD");
              d.addImage(
                loaded.dataUrl,
                loaded.format,
                px + boxPad,
                y + 0.5 + boxPad,
                imgW,
                imgH,
                undefined,
                "FAST"
              );
              font(d, "normal", 8);
              tc(d, C.muted);
              d.text(san(`Diagram: ${alt}`), px, y + imgH + 2 * boxPad + 3.6);
            }
          });
        } else {
          hang(d, "", `[Diagram: ${alt}]`, w, 9, "italic", 0, C.muted, C.muted).forEach(
            (b) => out.push(b)
          );
        }
        continue;
      }

      if (/^[-*•]\s+/.test(line)) {
        const cleanBullet = stripBoldMarkers(line.replace(/^[-*•]\s+/, ""));
        hang(d, "•", cleanBullet, w, 9.5, "normal", 5, C.muted, C.ink).forEach(
          (b) => out.push(b)
        );
      } else {
        // Bold lead-in pattern like "**Statement 1 is correct:** Rest..."
        const leadMatch = line.match(/^\*\*([^*]+)\*\*\s*(.*)$/);
        if (leadMatch) {
          const lead = leadMatch[1].trim();
          const body = stripBoldMarkers(leadMatch[2] || "").trim();
          const full = body ? `${lead} ${body}` : lead;
          hang(d, "", full, w, 9.5, "normal", 0, C.ink, C.ink).forEach((b) =>
            out.push(b)
          );
        } else {
          hang(
            d,
            "",
            stripBoldMarkers(line),
            w,
            9.5,
            "normal",
            0,
            C.ink,
            C.ink
          ).forEach((b) => out.push(b));
        }
      }
    }
    out.push({ h: 1.5, draw: () => {} });
  }

  return out;
}

function stripMarkdownInline(str: string): string {
  return str
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

function mainsAnswerBlocks(
  d: jsPDF,
  answer: string,
  w: number,
  images?: Record<string, LoadedPdfImage | null>
): Block[] {
  const out: Block[] = [];
  const lines = String(answer || "")
    .replace(/\r\n/g, "\n")
    .replace(/(!\[[^\]]*\]\(https?:\/\/[^\s)]+\))/g, "\n$1\n")
    .split("\n");

  let i = 0;
  while (i < lines.length) {
    const raw = lines[i].trim();
    if (!raw) {
      i++;
      continue;
    }

    if (/^\[Word Count:\s*\d+\s*\]$/i.test(raw)) {
      i++;
      continue;
    }

    // Diagram image: ![Alt](https://...)
    const imgMatch = raw.match(/^!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)$/);
    if (imgMatch) {
      const alt = imgMatch[1].trim() || "Model Answer Diagram";
      const url = imgMatch[2].trim();
      const loaded = images?.[url];
      if (loaded) {
        const maxW = Math.min(w - 4, 130);
        const maxH = 92;
        let imgW = maxW;
        let imgH = imgW * (loaded.height / loaded.width);
        if (imgH > maxH) {
          imgH = maxH;
          imgW = imgH * (loaded.width / loaded.height);
        }
        const capH = 4.2;
        const boxPad = 1.5;
        const totalH = imgH + 2 * boxPad + capH + 2.5;
        out.push({
          h: totalH,
          draw: (px, y) => {
            fc(d, C.white);
            dc(d, C.line);
            d.setLineWidth(0.25);
            d.roundedRect(px, y + 0.5, imgW + 2 * boxPad, imgH + 2 * boxPad, 1, 1, "FD");
            d.addImage(
              loaded.dataUrl,
              loaded.format,
              px + boxPad,
              y + 0.5 + boxPad,
              imgW,
              imgH,
              undefined,
              "FAST"
            );
            font(d, "normal", 8);
            tc(d, C.muted);
            d.text(san(`Diagram: ${alt}`), px, y + imgH + 2 * boxPad + 3.6);
          }
        });
      } else {
        hang(d, "", `[Diagram: ${alt}]`, w, 9, "italic", 0, C.muted, C.muted).forEach((b) =>
          out.push(b)
        );
      }
      i++;
      continue;
    }

    // Markdown table: | col1 | col2 |
    if (raw.startsWith("|") && /\|[.,;]?$/.test(raw)) {
      const tableLines: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (!cur.startsWith("|") || !/\|[.,;]?$/.test(cur)) break;
        tableLines.push(cur.replace(/[.,;]+$/, ""));
        i++;
      }
      if (tableLines.length >= 2) {
        const parsedRows: string[][] = [];
        tableLines.forEach((rowLine, idx) => {
          if (idx === 1 && /^\|?[\s\-:|]+\|?$/.test(rowLine)) return;
          const cells = rowLine
            .split("|")
            .map((c) => stripMarkdownInline(c.trim()))
            .filter((_, cIdx, arr) => cIdx > 0 && cIdx < arr.length - 1);
          if (cells.length) parsedRows.push(cells);
        });
        if (parsedRows.length >= 1) {
          out.push({ h: 1.2, draw: () => {} });
          tableBlocks(d, parsedRows, w - 2, 8.8).forEach((b) => out.push(b));
          out.push({ h: 1.8, draw: () => {} });
        }
        continue;
      }
    }

    // Markdown heading (#, ##, ###, ####)
    const headingMatch = raw.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const cleanHeading = stripMarkdownInline(headingMatch[2]);
      out.push({ h: 1.8, draw: () => {} });
      hang(d, "", cleanHeading, w, 10, "bold", 0, C.ink, C.ink).forEach((b) =>
        out.push(b)
      );
      out.push({ h: 0.8, draw: () => {} });
      i++;
      continue;
    }

    // Standalone bold subheading line like **Introduction**
    if (/^\*\*[^*]{2,90}\*\*:?$/.test(raw)) {
      const cleanHeading = raw.replace(/^\*\*|\*\*:?$/g, "").replace(/:$/, "");
      out.push({ h: 1.6, draw: () => {} });
      hang(d, "", cleanHeading, w, 9.8, "bold", 0, C.ink, C.ink).forEach((b) =>
        out.push(b)
      );
      out.push({ h: 0.6, draw: () => {} });
      i++;
      continue;
    }

    // Unordered list item
    const bulletMatch = raw.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      const cleanBullet = stripMarkdownInline(bulletMatch[1]);
      hang(d, "•", cleanBullet, w, 9.5, "normal", 4.8, C.muted, C.ink).forEach((b) =>
        out.push(b)
      );
      out.push({ h: 0.6, draw: () => {} });
      i++;
      continue;
    }

    // Ordered list item
    const orderedMatch = raw.match(/^(\d+[.)])\s+(.+)$/);
    if (orderedMatch) {
      const cleanItem = stripMarkdownInline(orderedMatch[2]);
      hang(d, orderedMatch[1], cleanItem, w, 9.5, "normal", 6.2, C.muted, C.ink).forEach(
        (b) => out.push(b)
      );
      out.push({ h: 0.6, draw: () => {} });
      i++;
      continue;
    }

    // Paragraph (collect consecutive plain lines)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        /^#{1,4}\s+/.test(cur) ||
        /^[-*•]\s+/.test(cur) ||
        /^\d+[.)]\s+/.test(cur) ||
        /^!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)$/.test(cur) ||
        (cur.startsWith("|") && /\|[.,;]?$/.test(cur)) ||
        /^\*\*[^*]{2,90}\*\*:?$/.test(cur) ||
        /^\[Word Count:\s*\d+\s*\]$/i.test(cur)
      ) {
        break;
      }
      paraLines.push(stripMarkdownInline(cur));
      i++;
    }

    if (paraLines.length > 0) {
      hang(d, "", paraLines.join(" "), w, 9.5, "normal", 0, C.ink, C.ink).forEach(
        (b) => out.push(b)
      );
      out.push({ h: 1.4, draw: () => {} });
    }
  }

  return out;
}

function pill(
  d: jsPDF,
  x: number,
  y: number,
  h: number,
  text: string,
  size: number,
  fg: RGB,
  bg?: RGB | null,
  bd?: RGB | null
): number {
  font(d, "bold", size);
  const t = san(text);
  const wd = d.getTextWidth(t) + 4;
  if (bg) {
    fc(d, bg);
    d.roundedRect(x, y, wd, h, h / 2, h / 2, bd ? "FD" : "F");
  } else if (bd) {
    dc(d, bd);
    d.setLineWidth(0.25);
    d.roundedRect(x, y, wd, h, h / 2, h / 2, "S");
  }
  if (bd && bg) {
    dc(d, bd);
    d.setLineWidth(0.25);
    d.roundedRect(x, y, wd, h, h / 2, h / 2, "FD");
  }
  tc(d, fg);
  d.text(t, x + 2, y + h * 0.7);
  return wd;
}

interface PillItem {
  text: string;
  fg: RGB;
  bg: RGB;
  bd?: RGB;
}

function pillRows(d: jsPDF, items: PillItem[], w: number, size: number): Block[] {
  const h = 4.6;
  const gap = 2;
  const rows: Array<PillItem[] | Block> = [];
  let row: PillItem[] = [];
  let used = 0;

  const flush = () => {
    if (row.length) rows.push(row);
    row = [];
    used = 0;
  };

  items.forEach((it) => {
    font(d, "bold", size);
    const need = d.getTextWidth(san(it.text)) + 4;
    if (need > w) {
      flush();
      const ls: string[] = d.splitTextToSize(san(it.text), w - 4);
      const lh = size * MM * LHF;
      const bh = ls.length * lh + 1.6;
      rows.push({
        h: bh + gap,
        draw: (x, y) => {
          fc(d, it.bg);
          d.roundedRect(x, y, w, bh, 1.6, 1.6, "F");
          font(d, "bold", size);
          tc(d, it.fg);
          ls.forEach((l, i) => d.text(l, x + 2, y + 0.8 + i * lh + lh * 0.76));
        }
      });
      return;
    }
    if (used + need > w && row.length) flush();
    row.push(it);
    used += need + gap;
  });
  flush();

  return rows.map((r) => {
    if (!Array.isArray(r)) return r;
    return {
      h: h + gap,
      draw: (x, y) => {
        let off = 0;
        r.forEach((it) => {
          off += pill(d, x + off, y, h, it.text, size, it.fg, it.bg, it.bd) + gap;
        });
      }
    };
  });
}

class Writer {
  d: jsPDF;
  y: number;
  constructor(d: jsPDF) {
    this.d = d;
    this.y = TOP;
  }
  page() {
    this.d.addPage();
    this.y = TOP;
  }
  need(h: number) {
    if (this.y + h > BOT) this.page();
  }
  card(blocks: Block[], bar: RGB) {
    const d = this.d;
    const total = blocks.reduce((s, b) => s + b.h, 0) + 2 * PAD;
    if (
      (total <= BOT - TOP && this.y + total > BOT) ||
      (blocks.length > 0 && this.y + blocks[0].h + 2 * PAD > BOT)
    ) {
      this.page();
    }
    let seg = this.y;
    let y = this.y + PAD;
    const x0 = M + PAD + 1.2;
    const close = () => {
      const h = y + PAD - seg;
      if (h <= 2 * PAD) return;
      dc(d, C.line);
      d.setLineWidth(0.3);
      d.roundedRect(M, seg, CW, h, 1.5, 1.5, "S");
      fc(d, bar);
      d.rect(M, seg + 0.4, 1.4, h - 0.8, "F");
    };
    blocks.forEach((b) => {
      if (y + b.h + PAD > BOT) {
        close();
        this.page();
        seg = this.y;
        y = this.y + PAD;
      }
      b.draw(x0, y);
      y += b.h;
    });
    close();
    this.y = y + PAD + 3;
  }
  heading(text: string, count: number, bg: RGB, fg: RGB) {
    const d = this.d;
    this.need(34);
    fc(d, bg);
    d.roundedRect(M, this.y, CW, 8, 1.5, 1.5, "F");
    font(d, "bold", 11);
    tc(d, fg);
    d.text(san(text), M + 3, this.y + 5.5);
    font(d, "normal", 9);
    const t = count + (count === 1 ? " question" : " questions");
    d.text(t, M + CW - 3 - d.getTextWidth(t), this.y + 5.4);
    this.y += 11.5;
  }
}

function titleBlock(
  d: jsPDF,
  W: Writer,
  lines: string[],
  selection: string,
  countText: string,
  branding?: LoadedPdfBranding | null
) {
  const effectiveBranding = branding ?? getCachedPdfBranding();
  let y = 20;
  if (effectiveBranding) {
    const logoSize = 22;
    d.addImage(
      effectiveBranding.headerLogo.dataUrl,
      effectiveBranding.headerLogo.format,
      (PW - logoSize) / 2,
      9,
      logoSize,
      logoSize,
      undefined,
      "FAST"
    );
    y = 36;
  }
  lines.forEach((l, i) => {
    font(d, "bold", i === 0 ? 18 : 13.5);
    tc(d, i === 0 ? C.navy : C.ink);
    d.text(san(l), PW / 2, y, { align: "center" });
    y += i === 0 ? 8 : 6.8;
  });
  if (selection) {
    font(d, "bold", 10.5);
    const ls: string[] = d.splitTextToSize(san(selection), CW - 24);
    const lh = 10.5 * MM * 1.4;
    const bh = ls.length * lh + 4;
    const mw = Math.min(CW - 8, Math.max(...ls.map((l) => d.getTextWidth(l))) + 12);
    fc(d, C.blueBg);
    dc(d, C.blue);
    d.setLineWidth(0.3);
    d.roundedRect((PW - mw) / 2, y - 1, mw, bh, 2, 2, "FD");
    tc(d, C.blue);
    ls.forEach((l, i) => d.text(l, PW / 2, y + 1 + i * lh + lh * 0.7, { align: "center" }));
    y += bh + 3;
  }
  fc(d, C.navy);
  d.rect(M + 30, y, CW - 60, 0.8, "F");
  y += 5;
  font(d, "normal", 9);
  tc(d, C.muted);
  d.text(san(countText), PW / 2, y, { align: "center" });
  W.y = y + 8;
}

function finish(d: jsPDF, lines: string[], branding?: LoadedPdfBranding | null) {
  const effectiveBranding = branding ?? getCachedPdfBranding();
  const n = d.getNumberOfPages();
  const head = san(lines.join("  |  "));
  for (let i = 1; i <= n; i++) {
    d.setPage(i);
    drawPdfWatermark(d, effectiveBranding, PW, PH, 136);
    if (i > 1) {
      let textX = M;
      let maxTextW = CW - 30;
      if (effectiveBranding) {
        const iconSize = 8.5;
        d.addImage(
          effectiveBranding.headerLogo.dataUrl,
          effectiveBranding.headerLogo.format,
          M,
          4.2,
          iconSize,
          iconSize,
          undefined,
          "FAST"
        );
        textX = M + iconSize + 2.5;
        maxTextW = CW - iconSize - 32;
      }
      font(d, "normal", 8);
      tc(d, C.muted);
      d.text(d.splitTextToSize(head, maxTextW)[0], textX, 10.2);
      dc(d, C.line);
      d.setLineWidth(0.2);
      d.line(M, 13.5, PW - M, 13.5);
    }
    drawPdfSanskritFooter(d, effectiveBranding, PW, PH - 7.5, 42);
    font(d, "normal", 8);
    tc(d, C.muted);
    d.text("Page " + i + " of " + n, PW - M, PH - 6.8, { align: "right" });
  }
}

export function buildPrelims(spec: PrelimsPdfSpec): jsPDF {
  const d = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const W = new Writer(d);
  const inner = CW - 2 * PAD - 2.4;
  titleBlock(
    d,
    W,
    spec.title,
    spec.selection,
    spec.count + (spec.count === 1 ? " question" : " questions"),
    spec.branding
  );
  spec.groups.forEach((g) => {
    if (g.head) W.heading(g.head.name, g.items.length, g.head.color, C.ink);
    g.items.forEach((x) => {
      const col = x.color;
      const b: Block[] = [];
      b.push({
        h: 6.4,
        draw: (px, y) => {
          font(d, "bold", 11);
          tc(d, C.ink);
          const qLabel = x.year ? `${x.year} · Q${x.n}` : `Q${x.n}`;
          d.text(san(qLabel), px, y + 4.4);
          let off = d.getTextWidth(san(qLabel)) + 3;
          off += pill(d, px + off, y + 0.4, 4.8, x.s, 8, C.ink, col) + 2;
          const df = DIFF[x.d] || [C.muted, null];
          off += pill(d, px + off, y + 0.4, 4.8, x.d, 8, df[0], df[1]) + 2;
          pill(d, px + off, y + 0.4, 4.8, x.f, 8, C.muted, null, C.line);
        }
      });
      const tp = hang(d, "", x.tp + "  >  " + x.mt, inner, 9.5, "bold", 0, C.blue, C.blue);
      tp.forEach((t) => b.push(t));
      b.push({ h: 1.2, draw: () => {} });
      stemBlocks(d, x.t, inner, 10.5).forEach((t) => b.push(t));
      if (x.img) {
        const loadedQImg = spec.images?.[x.img.trim()];
        if (loadedQImg) {
          const maxW = Math.min(inner - 6, 125);
          const maxH = 88;
          let imgW = maxW;
          let imgH = imgW * (loadedQImg.height / loadedQImg.width);
          if (imgH > maxH) {
            imgH = maxH;
            imgW = imgH * (loadedQImg.width / loadedQImg.height);
          }
          const boxPad = 1.5;
          b.push({ h: 1.5, draw: () => {} });
          b.push({
            h: imgH + 2 * boxPad + 2,
            draw: (px, y) => {
              fc(d, C.white);
              dc(d, C.line);
              d.setLineWidth(0.25);
              d.roundedRect(px, y + 0.5, imgW + 2 * boxPad, imgH + 2 * boxPad, 1, 1, "FD");
              d.addImage(
                loadedQImg.dataUrl,
                loadedQImg.format,
                px + boxPad,
                y + 0.5 + boxPad,
                imgW,
                imgH,
                undefined,
                "FAST"
              );
            }
          });
        }
      }
      b.push({ h: 1.2, draw: () => {} });
      x.o.forEach((o, i) =>
        hang(d, "ABCD"[i] + ".", o, inner - 4, 10, "normal", 6, C.muted, C.ink).forEach((t) =>
          b.push({ h: t.h, draw: (px, y) => t.draw(px + 4, y) })
        )
      );

      if (spec.includeAnswers && (x.a || x.e)) {
        b.push({
          h: 2.5,
          draw: (px, y) => {
            dc(d, C.line);
            d.setLineWidth(0.2);
            d.line(px, y + 1.4, px + inner, y + 1.4);
          }
        });
        if (x.a) {
          b.push({
            h: 6.4,
            draw: (px, y) => {
              pill(
                d,
                px,
                y + 0.6,
                5,
                `Correct Answer: ${x.a}`,
                8.5,
                C.green,
                C.greenBg,
                C.green
              );
            }
          });
        }
        if (x.e) {
          b.push({ h: 1, draw: () => {} });
          explanationBlocks(d, x.e, inner, spec.images).forEach((t) => b.push(t));
        }
      }

      W.card(b, col);
    });
  });
  finish(d, spec.title.concat(spec.selection ? [spec.selection] : []), spec.branding);
  return d;
}

export function buildMains(spec: MainsPdfSpec): jsPDF {
  const d = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const W = new Writer(d);
  const gut = 17;
  const fullInner = CW - 2 * PAD - 2.4;
  const inner = fullInner - gut;
  titleBlock(
    d,
    W,
    spec.title,
    spec.selection,
    spec.count + (spec.count === 1 ? " question" : " questions"),
    spec.branding
  );
  spec.groups.forEach((g) => {
    if (g.head) W.heading(g.head.name, g.items.length, C.navy, C.white);
    g.items.forEach((x) => {
      const bar = PAPERC[x.p] || C.navy;
      const b: Block[] = [];
      const q = stemBlocks(d, x.q, inner, 10.5);
      const qh = q.reduce((a, t) => a + t.h, 0);
      q.forEach((t, i) =>
        b.push(
          i === 0
            ? {
                h: t.h,
                draw: (px, y) => {
                  font(d, "bold", 13);
                  tc(d, bar);
                  d.text(x.y == null ? "-" : String(x.y), px, y + 4.2);
                  font(d, "normal", 8.5);
                  tc(d, C.muted);
                  d.text("#" + x.no, px, y + 8.6);
                  t.draw(px + gut, y);
                }
              }
            : { h: t.h, draw: (px, y) => t.draw(px + gut, y) }
        )
      );
      b.push({ h: Math.max(1.2, 10.5 - qh + 1.2), draw: () => {} });
      const pills: PillItem[] = [
        { text: x.p, fg: C.white, bg: bar },
        { text: x.s, fg: C.green, bg: C.greenBg },
        { text: x.th, fg: C.purple, bg: C.purpleBg },
        { text: x.st + (x.g ? " *" : ""), fg: C.amber, bg: C.amberBg }
      ];
      if (x.dup) pills.push({ text: x.dup, fg: C.blue, bg: C.blueBg });
      if (x.patternNote) pills.push({ text: x.patternNote, fg: C.ink, bg: C.band });
      pillRows(d, pills, inner, 8).forEach((r) =>
        b.push({ h: r.h, draw: (px, y) => r.draw(px + gut, y) })
      );

      if (spec.includeAnswers) {
        b.push({
          h: 2.8,
          draw: (px, y) => {
            dc(d, C.line);
            d.setLineWidth(0.2);
            d.line(px, y + 1.4, px + fullInner, y + 1.4);
          }
        });

        if (x.answer) {
          const metaParts = [x.p === "Essay" ? "Model Essay" : "Model Answer"];
          if (x.marks) metaParts.push(`${x.marks} Marks`);
          if (x.wordCount) metaParts.push(`${x.wordCount} words`);
          const metaLabel = metaParts.join("  |  ");

          b.push({
            h: 6.4,
            draw: (px, y) => {
              pill(
                d,
                px,
                y + 0.6,
                4.8,
                metaLabel,
                8,
                C.purple,
                C.purpleBg,
                C.purple
              );
            }
          });
          b.push({ h: 1.2, draw: () => {} });
          mainsAnswerBlocks(d, x.answer, fullInner, spec.images).forEach((blk) =>
            b.push(blk)
          );
        } else {
          hang(
            d,
            "",
            x.p === "Essay"
              ? "Model essay not available in the 2013–2026 archive for this topic."
              : "Model answer not available in SuperKalam repository for this question.",
            fullInner,
            9,
            "italic",
            0,
            C.muted,
            C.muted
          ).forEach((blk) => b.push(blk));
        }
      }

      W.card(b, bar);
    });
  });
  finish(d, spec.title.concat(spec.selection ? [spec.selection] : []), spec.branding);
  return d;
}

export function buildOptional(spec: OptionalPdfSpec): jsPDF {
  const d = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const W = new Writer(d);
  const gut = 21;
  const fullInner = CW - 2 * PAD - 2.4;
  const inner = fullInner - gut;
  titleBlock(
    d,
    W,
    spec.title,
    spec.selection,
    spec.count + (spec.count === 1 ? " question" : " questions"),
    spec.branding
  );
  spec.groups.forEach((g) => {
    if (g.head) W.heading(g.head.name, g.items.length, C.navy, C.white);
    g.items.forEach((x) => {
      const bar: RGB = x.p === "Paper I" ? [23, 105, 201] : [91, 58, 168];
      const b: Block[] = [];
      const q = stemBlocks(d, x.q, inner, 10.5);
      const qh = q.reduce((a, t) => a + t.h, 0);
      q.forEach((t, i) =>
        b.push(
          i === 0
            ? {
                h: t.h,
                draw: (px, y) => {
                  font(d, "bold", 12.5);
                  tc(d, bar);
                  d.text(String(x.y), px, y + 4.2);
                  font(d, "bold", 9);
                  tc(d, C.muted);
                  d.text("Q" + x.qNum, px, y + 8.8);
                  t.draw(px + gut, y);
                }
              }
            : { h: t.h, draw: (px, y) => t.draw(px + gut, y) }
        )
      );
      b.push({ h: Math.max(1.2, 10.5 - qh + 1.2), draw: () => {} });
      const marksLabel = x.marksSplit ? `${x.marksSplit}M` : `${x.marks} Marks`;
      const pills: PillItem[] = [
        { text: x.p, fg: C.white, bg: bar },
        { text: x.section, fg: C.blue, bg: C.blueBg },
        { text: marksLabel, fg: C.ink, bg: C.band },
        { text: `${x.unitNum}. ${x.unit}`, fg: C.purple, bg: C.purpleBg },
        { text: x.subtheme, fg: C.amber, bg: C.amberBg }
      ];
      pillRows(d, pills, inner, 8).forEach((r) =>
        b.push({ h: r.h, draw: (px, y) => r.draw(px + gut, y) })
      );

      if (spec.includeAnswers) {
        b.push({
          h: 2.8,
          draw: (px, y) => {
            dc(d, C.line);
            d.setLineWidth(0.2);
            d.line(px, y + 1.4, px + fullInner, y + 1.4);
          }
        });

        if (x.answer) {
          const metaParts = ["Model Answer"];
          if (x.marks) metaParts.push(`${x.marks} Marks`);
          if (x.wordCount) metaParts.push(`${x.wordCount} words`);
          const metaLabel = metaParts.join("  |  ");

          b.push({
            h: 6.4,
            draw: (px, y) => {
              pill(
                d,
                px,
                y + 0.6,
                4.8,
                metaLabel,
                8,
                C.purple,
                C.purpleBg,
                C.purple
              );
            }
          });
          b.push({ h: 1.2, draw: () => {} });
          mainsAnswerBlocks(d, x.answer, fullInner, spec.images).forEach((blk) =>
            b.push(blk)
          );
        } else {
          hang(
            d,
            "",
            "Model answer not available in ExamDay repository for this question.",
            fullInner,
            9,
            "italic",
            0,
            C.muted,
            C.muted
          ).forEach((blk) => b.push(blk));
        }
      }

      W.card(b, bar);
    });
  });
  finish(d, spec.title.concat(spec.selection ? [spec.selection] : []), spec.branding);
  return d;
}

export async function savePdf(name: string, d: jsPDF): Promise<void> {
  const blob = d.output("blob");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
