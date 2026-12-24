import { jsPDF } from 'jspdf';
import { resolveApiUrl } from '../../contexts/ApiConfigContext';

export interface PibSyllabusMapping {
  paper: string;
  topic: string;
}

export interface PibAnalysis {
  cat: string;
  rest: string[];
  syl: PibSyllabusMapping[];
  terms: string[];
}

export interface PibAiAnalysis {
  syllabus?: PibSyllabusMapping[];
  keywords?: string[];
  prelims?: string[];
  mains_angle?: string;
}

export type PibArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'image'; src: string; alt?: string }
  | { type: 'table'; rows: string[][] };

export interface PibArticle {
  prid: string;
  title: string;
  ministry: string;
  posted: string;
  date: string;
  url: string;
  text: string;
  blocks?: PibArticleBlock[];
  ai?: PibAiAnalysis;
}

export type PibStore = Record<string, PibArticle[]>;

export const PIB_RULES: Array<[string, string, string, string]> = [
  [
    'International Relations',
    'GS-2 International Relations',
    'Bilateral, regional & global groupings and agreements',
    'bilateral|joint statement|ambassador|summit|MoU|diplomatic|BRICS|G20|ASEAN|Quad|visit of|Prime Minister of'
  ],
  [
    'Economy',
    'GS-3 Indian Economy',
    'Growth, inflation, banking, budgeting, investment',
    'GDP|inflation|RBI|bank|fiscal|GST|budget|tax|export|import|MSME|investment|FDI|trade'
  ],
  [
    'Agriculture',
    'GS-3 Agriculture',
    'Agri-inputs, MSP, food processing, PDS',
    'farmer|agricultur|crop|MSP|kisan|fertili[sz]er|irrigation|fisher|dairy'
  ],
  [
    'Environment',
    'GS-3 Environment & Ecology',
    'Conservation, climate change, biodiversity, pollution',
    'climate|forest|wildlife|biodiversity|emission|pollution|renewable|solar|tiger|wetland|carbon'
  ],
  [
    'Science & Tech',
    'GS-3 Science & Technology',
    'Space, IT, biotech, nuclear, AI, indigenisation',
    'ISRO|space|satellite|artificial intelligence|quantum|semiconductor|biotech|nuclear|DRDO|innovation'
  ],
  [
    'Security & Defence',
    'GS-3 Internal Security',
    'Security challenges, defence, border management',
    'defence|army|navy|air force|border|terror|cyber|missile|security'
  ],
  [
    'Polity & Governance',
    'GS-2 Polity & Governance',
    'Constitution, government policies, e-governance, bodies',
    'Constitution|Parliament|Supreme Court|election|Cabinet|Bill|scheme|Yojana|Mission|governance|digital'
  ],
  [
    'Social Justice & Health',
    'GS-2 Social Justice',
    'Welfare schemes, health, education, vulnerable sections',
    'health|hospital|education|women|child|tribal|Scheduled|welfare|nutrition|disabilit|skill'
  ],
  [
    'Infrastructure',
    'GS-3 Infrastructure',
    'Energy, ports, roads, railways, airports',
    'railway|highway|road|port\\b|airport|metro|infrastructure|power|energy'
  ],
  [
    'History & Culture',
    'GS-1 Art, Culture & History',
    'Heritage, culture, personalities',
    'heritage|culture|temple|festival|freedom|jayanti|museum|UNESCO'
  ]
];

export const PIB_STORE_KEY = 'pibn';
export const PIB_REMOVED_KEY = 'pibn_rm';

export function loadPibStore(): PibStore {
  try {
    const raw = localStorage.getItem(PIB_STORE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function savePibStore(store: PibStore): void {
  try {
    localStorage.setItem(PIB_STORE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadRemovedPrids(): Set<string> {
  try {
    const raw = localStorage.getItem(PIB_REMOVED_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set<string>();
  }
}

export function saveRemovedPrid(prid: string): void {
  try {
    const current = loadRemovedPrids();
    current.add(prid);
    localStorage.setItem(PIB_REMOVED_KEY, JSON.stringify([...current]));
  } catch {
    // Ignore storage quota errors
  }
}

export function analysePibArticle(article: PibArticle): PibAnalysis {
  const hay = `${article.title} ${article.ministry} ${article.text}`;
  const scored = PIB_RULES.map((rule) => {
    const matches = hay.match(new RegExp(`\\b(?:${rule[3]})`, 'gi')) || [];
    return { rule, count: matches.length };
  })
    .filter((x) => x.count > 0)
    .sort((a, b) => b.count - a.count);

  const matchedTerms = [
    ...new Set(
      hay.match(
        /\b[A-Z]{3,}[a-z]*\b|\b(?:[A-Z][a-z]+ ){1,3}(?:Yojana|Mission|Scheme|Act|Abhiyan|Programme)\b/g
      ) || []
    )
  ].slice(0, 8);

  const primary = scored[0] ? scored[0].rule[0] : 'General';
  const rest = scored.slice(1, 3).map((x) => x.rule[0]);
  const syl = scored.slice(0, 3).map((x) => ({
    paper: x.rule[1],
    topic: x.rule[2]
  }));

  return {
    cat: primary,
    rest,
    syl,
    terms: matchedTerms
  };
}

export const LBSNAA_MOTTO = 'शीलं परं भूषणम्';

/**
 * Creates a high-DPI transparent PNG data URL rendering the Sanskrit motto
 * in Devanagari script with the official #0f5757 gazette teal color.
 */
export async function getSanskritMottoDataUrl(): Promise<{
  dataUrl: string;
  widthMm: number;
  heightMm: number;
}> {
  if (typeof document === 'undefined') {
    return { dataUrl: '', widthMm: 44, heightMm: 6.8 };
  }
  try {
    if (document.fonts) {
      if (typeof document.fonts.load === 'function') {
        await document.fonts.load('700 56px "Noto Sans Devanagari"', LBSNAA_MOTTO);
      }
      await document.fonts.ready;
    }
  } catch {
    // Continue with system font fallback
  }

  const canvas = document.createElement('canvas');
  const fontPx = 56;
  const paddingX = 32;
  const canvasHeight = 96;

  const measureCtx = canvas.getContext('2d');
  if (!measureCtx) return { dataUrl: '', widthMm: 44, heightMm: 6.8 };

  measureCtx.font = `700 ${fontPx}px "Noto Sans Devanagari", "Noto Sans", sans-serif`;
  const textWidth = Math.ceil(measureCtx.measureText(LBSNAA_MOTTO).width);
  canvas.width = Math.max(360, textWidth + paddingX * 2);
  canvas.height = canvasHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) return { dataUrl: '', widthMm: 44, heightMm: 6.8 };

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#0f5757';
  ctx.font = `700 ${fontPx}px "Noto Sans Devanagari", "Noto Sans", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(LBSNAA_MOTTO, canvas.width / 2, canvas.height / 2);

  // Match 11pt bold visual scale (~3.88mm em-height -> 6.65mm canvas height)
  const heightMm = 6.65;
  const widthMm = (canvas.width / canvas.height) * heightMm;

  return {
    dataUrl: canvas.toDataURL('image/png'),
    widthMm,
    heightMm
  };
}

export function isPibSignatureLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed || trimmed.length > 40) return false;
  if (/[a-z]/.test(trimmed)) return false;
  return /^[A-Z0-9/\-. ,&()]{2,}$/.test(trimmed) && trimmed.includes('/');
}

export function getGazetteParagraphs(text: string): string[] {
  const normalizedBody = text.replace(/\n(\*{3,})\n/g, '\n\n$1\n\n');
  return normalizedBody
    .split(/\n\s*\n/)
    .map((para) =>
      para
        .split('\n')
        .filter((line) => !isPibSignatureLine(line))
        .join('\n')
        .trim()
    )
    .filter(
      (p) =>
        p.length > 0 &&
        !/Release ID|Visitor Counter|min read|^Share$|^\d+ words/i.test(p)
    );
}

export function getProxiedPibImageUrl(src: string): string {
  if (!src) return '';
  if (src.startsWith('data:image/')) return src;
  try {
    const u = new URL(src);
    const host = u.hostname.toLowerCase();
    if (u.protocol === 'https:' && (host === 'pib.gov.in' || host.endsWith('.pib.gov.in'))) {
      return resolveApiUrl(`/api/pib/image?url=${encodeURIComponent(src)}`);
    }
  } catch {
    // Ignore invalid URL
  }
  return src;
}

export function getArticleDisplayBlocks(
  article: PibArticle,
  stripSignatures = false
): PibArticleBlock[] {
  const sourceBlocks: PibArticleBlock[] =
    article.blocks && article.blocks.length > 0
      ? article.blocks
      : article.text
          .replace(/\n(\*{3,})\n/g, '\n\n$1\n\n')
          .split(/\n\s*\n/)
          .map((t) => ({ type: 'paragraph' as const, text: t }));

  const out: PibArticleBlock[] = [];
  for (const blk of sourceBlocks) {
    if (blk.type === 'paragraph') {
      const cleaned = stripSignatures
        ? blk.text
            .split('\n')
            .filter((line) => !isPibSignatureLine(line))
            .join('\n')
            .trim()
        : blk.text.trim();
      if (
        cleaned.length > 0 &&
        !/Release ID|Visitor Counter|min read|^Share$|^\d+ words/i.test(cleaned)
      ) {
        out.push({ type: 'paragraph', text: cleaned });
      }
    } else if (blk.type === 'image' && blk.src) {
      out.push(blk);
    } else if (blk.type === 'table' && blk.rows.length > 0) {
      out.push(blk);
    }
  }
  return out;
}

async function loadImageForPdf(src: string): Promise<{
  dataUrl: string;
  widthPx: number;
  heightPx: number;
} | null> {
  if (typeof document === 'undefined') return null;
  const resolvedSrc = getProxiedPibImageUrl(src);
  if (!resolvedSrc) return null;

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timer = setTimeout(() => resolve(null), 9000);

    img.onload = () => {
      clearTimeout(timer);
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve(null);
          return;
        }
        const maxDim = 1800;
        const scale = Math.min(1, maxDim / Math.max(w, h));
        const cw = Math.max(1, Math.round(w * scale));
        const ch = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(img, 0, 0, cw, ch);
        resolve({
          dataUrl: canvas.toDataURL('image/png'),
          widthPx: w,
          heightPx: h
        });
      } catch {
        resolve(null);
      }
    };

    img.onerror = () => {
      clearTimeout(timer);
      resolve(null);
    };

    img.src = resolvedSrc;
  });
}

/**
 * Generate a PDF document of the official press release matching the exact
 * A4 gazette structure, fonts, spacing, alignment, inline images/charts/tables,
 * and 'शीलं परं भूषणम्' in Sanskrit centered at the middle bottom with no extra footer details.
 */
export async function generatePibPdf(article: PibArticle): Promise<void> {
  const doc = new jsPDF({
    unit: 'mm',
    format: 'a4',
    orientation: 'portrait'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let currentY = 22;

  function drawGazetteBorder() {
    doc.setDrawColor(15, 87, 87);
    doc.setLineWidth(0.6);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20);
    doc.setLineWidth(0.2);
    doc.rect(11.2, 11.2, pageWidth - 22.4, pageHeight - 22.4);
  }

  drawGazetteBorder();

  // Ministry Header
  if (article.ministry) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(50, 60, 75);
    const minLines = doc.splitTextToSize(article.ministry.toUpperCase(), contentWidth);
    doc.text(minLines, pageWidth / 2, currentY, { align: 'center' });
    currentY += minLines.length * 5 + 3;
  }

  // PIB Banner
  doc.setFont('times', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(15, 87, 87);
  doc.text('PRESS INFORMATION BUREAU', pageWidth / 2, currentY, { align: 'center' });
  currentY += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 110, 125);
  doc.text('GOVERNMENT OF INDIA', pageWidth / 2, currentY, { align: 'center' });
  currentY += 8;

  // Release Title
  doc.setFont('times', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(20, 25, 35);
  const titleLines = doc.splitTextToSize(article.title, contentWidth);
  doc.text(titleLines, pageWidth / 2, currentY, { align: 'center' });
  currentY += titleLines.length * 6.5 + 4;

  // Posted On Date Line
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(100, 110, 125);
  const postedText = article.posted
    ? /^Posted On:/i.test(article.posted)
      ? article.posted
      : `Posted On: ${article.posted}`
    : `Posted On: ${article.date} by PIB Delhi`;
  doc.text(postedText, pageWidth / 2, currentY, { align: 'center' });
  currentY += 8;

  // Horizontal Separator
  doc.setDrawColor(181, 194, 204);
  doc.setLineWidth(0.3);
  doc.line(margin + 20, currentY, pageWidth - margin - 20, currentY);
  currentY += 7;

  // Body Content Blocks (paragraphs, inline images/diagrams/charts, tables)
  doc.setFont('times', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(25, 30, 40);

  const blocks = getArticleDisplayBlocks(article, true);
  const bottomThreshold = pageHeight - 28;
  const maxPageBodyHeight = bottomThreshold - 22;

  for (const blk of blocks) {
    if (blk.type === 'paragraph') {
      const para = blk.text;
      const isStars = /^\*+$/.test(para);

      if (isStars) {
        if (currentY + 8 > bottomThreshold) {
          doc.addPage();
          drawGazetteBorder();
          currentY = 22;
        }
        doc.setFont('times', 'bold');
        doc.setFontSize(10.5);
        doc.setTextColor(25, 30, 40);
        doc.text('***', pageWidth / 2, currentY, { align: 'center' });
        currentY += 6;
        doc.setFont('times', 'normal');
        continue;
      }

      doc.setFont('times', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(25, 30, 40);

      const lines = doc.splitTextToSize(para, contentWidth);
      const paraHeight = lines.length * 4.5;

      if (currentY + paraHeight > bottomThreshold) {
        doc.addPage();
        drawGazetteBorder();
        currentY = 22;
      }

      doc.text(lines, margin, currentY);
      currentY += paraHeight + 5;
    } else if (blk.type === 'image') {
      const loadedImg = await loadImageForPdf(blk.src);
      if (!loadedImg) continue;

      const naturalWidthMm = (loadedImg.widthPx / 96) * 25.4;
      let targetWidth = Math.min(contentWidth, Math.max(60, naturalWidthMm));
      let targetHeight = targetWidth * (loadedImg.heightPx / loadedImg.widthPx);

      if (targetHeight > maxPageBodyHeight - 6) {
        const shrink = (maxPageBodyHeight - 6) / targetHeight;
        targetHeight *= shrink;
        targetWidth *= shrink;
      }

      if (currentY + targetHeight > bottomThreshold) {
        doc.addPage();
        drawGazetteBorder();
        currentY = 22;
      }

      const imgX = margin + (contentWidth - targetWidth) / 2;
      doc.setDrawColor(210, 218, 224);
      doc.setLineWidth(0.25);
      doc.rect(imgX - 0.5, currentY - 0.5, targetWidth + 1, targetHeight + 1);
      doc.addImage(loadedImg.dataUrl, 'PNG', imgX, currentY, targetWidth, targetHeight);
      currentY += targetHeight + 6;
    } else if (blk.type === 'table') {
      const colCount = Math.max(1, ...blk.rows.map((r) => r.length));
      const maxLens = Array.from({ length: colCount }, (_, cIdx) =>
        Math.max(4, ...blk.rows.map((r) => (r[cIdx] || '').length))
      );
      const cappedLens = maxLens.map((l) => Math.min(l, 42));
      const sumLens = cappedLens.reduce((a, b) => a + b, 0) || colCount;
      const colWidths = cappedLens.map((l) =>
        Math.max(12, (l / sumLens) * contentWidth)
      );
      const widthSum = colWidths.reduce((a, b) => a + b, 0);
      const normWidths = colWidths.map((w) => (w / widthSum) * contentWidth);

      const renderTableRow = (row: string[], isHeader: boolean) => {
        doc.setFont('times', isHeader ? 'bold' : 'normal');
        doc.setFontSize(8.8);
        doc.setTextColor(25, 30, 40);

        const cellLines = Array.from({ length: colCount }, (_, cIdx) => {
          const cellText = (row[cIdx] || '').trim();
          const usableW = Math.max(6, normWidths[cIdx] - 3);
          return cellText ? doc.splitTextToSize(cellText, usableW) : [''];
        });
        const maxLineCount = Math.max(1, ...cellLines.map((l) => l.length));
        const rowH = maxLineCount * 3.9 + 3.2;

        if (currentY + rowH > bottomThreshold) {
          doc.addPage();
          drawGazetteBorder();
          currentY = 22;
          if (!isHeader && blk.rows[0]) {
            renderTableRow(blk.rows[0], true);
          }
        }

        let cellX = margin;
        for (let cIdx = 0; cIdx < colCount; cIdx++) {
          const w = normWidths[cIdx];
          if (isHeader) {
            doc.setFillColor(238, 244, 244);
            doc.rect(cellX, currentY, w, rowH, 'FD');
          } else {
            doc.setDrawColor(181, 194, 204);
            doc.setLineWidth(0.2);
            doc.rect(cellX, currentY, w, rowH);
          }
          doc.setFont('times', isHeader ? 'bold' : 'normal');
          doc.text(cellLines[cIdx], cellX + 1.5, currentY + 3.8);
          cellX += w;
        }
        currentY += rowH;
      };

      doc.setDrawColor(181, 194, 204);
      doc.setLineWidth(0.2);
      blk.rows.forEach((row, rIdx) => {
        renderTableRow(row, rIdx === 0 && blk.rows.length > 1);
      });
      currentY += 5;
      doc.setFont('times', 'normal');
      doc.setFontSize(10.5);
    }
  }

  // Render Sanskrit Motto 'शीलं परं भूषणम्' in middle bottom on every page (no extra footer details)
  const motto = await getSanskritMottoDataUrl();
  const totalPages = doc.getNumberOfPages();
  const mottoX = (pageWidth - motto.widthMm) / 2;
  const mottoY = pageHeight - 22 - motto.heightMm / 2;

  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    if (motto.dataUrl) {
      doc.addImage(motto.dataUrl, 'PNG', mottoX, mottoY, motto.widthMm, motto.heightMm);
    }
  }

  const safeTitle = article.title.slice(0, 30).replace(/[^a-zA-Z0-9]/g, '_');
  doc.save(`PIB_${article.date}_${article.prid || safeTitle}.pdf`);
}
