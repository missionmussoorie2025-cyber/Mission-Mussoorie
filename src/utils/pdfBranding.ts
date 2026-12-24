import type { jsPDF } from "jspdf";
import { resolveApiUrl } from "../contexts/ApiConfigContext";

export interface PdfBrandImage {
  dataUrl: string;
  format: "PNG";
  width: number;
  height: number;
}

export interface LoadedPdfBranding {
  headerLogo: PdfBrandImage;
  watermarkLogo: PdfBrandImage;
  sanskritMotto: PdfBrandImage;
}

const LOGO_ASSET_PATH = "/assets/aistudio/pwa-512x512_dc81b359.png";
const SANSKRIT_MOTTO_TEXT = "शीलं परमं भूषणम्";

let cachedBranding: LoadedPdfBranding | null = null;
let inflightBranding: Promise<LoadedPdfBranding | null> | null = null;

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

async function fetchLogoImage(apiBaseUrl = ""): Promise<HTMLImageElement> {
  const candidates = [LOGO_ASSET_PATH];
  const resolved = resolveApiUrl(LOGO_ASSET_PATH, apiBaseUrl);
  if (resolved && resolved !== LOGO_ASSET_PATH) {
    candidates.push(resolved);
  }
  let lastErr: unknown;
  for (const src of candidates) {
    try {
      return await loadImageElement(src);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error("Logo load failed");
}

function buildKeyedLogoCanvas(
  img: HTMLImageElement,
  size: number,
  alphaScale: number
): PdfBrandImage | null {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, size, size);
  const imageData = ctx.getImageData(0, 0, size, size);
  const data = imageData.data;

  // Key out the pure-white square backdrop so the emblem blends seamlessly
  // on any page header and forms a clean, non-blocking transparent watermark.
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];
    if (a === 0) continue;

    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    const chroma = maxC - minC;

    let fgWeight = 1;
    if (minC >= 246 && chroma <= 12) {
      fgWeight = 0;
    } else if (minC >= 225 && chroma <= 18) {
      // Soft feather at anti-aliased edges against white
      fgWeight = (246 - minC) / 21;
    }

    data[i + 3] = Math.round(a * fgWeight * alphaScale);
  }

  ctx.putImageData(imageData, 0, 0);
  return {
    dataUrl: canvas.toDataURL("image/png"),
    format: "PNG",
    width: size,
    height: size
  };
}

async function renderSanskritMottoImage(): Promise<PdfBrandImage | null> {
  if (typeof document === "undefined") return null;

  // Give loaded web fonts (Noto Sans Devanagari) a brief moment to settle
  try {
    if (document.fonts?.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 600))
      ]);
    }
  } catch {
    // Proceed with fallback system Devanagari fonts if document.fonts throws
  }

  const width = 920;
  const height = 140;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#1c3556";
  ctx.font =
    '600 64px "Noto Sans Devanagari", "Kohinoor Devanagari", "Nirmala UI", "Mangal", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(SANSKRIT_MOTTO_TEXT, width / 2, height / 2);

  return {
    dataUrl: canvas.toDataURL("image/png"),
    format: "PNG",
    width,
    height
  };
}

export async function preloadPdfBranding(
  apiBaseUrl = ""
): Promise<LoadedPdfBranding | null> {
  if (cachedBranding) return cachedBranding;
  if (typeof document === "undefined") return null;

  if (!inflightBranding) {
    inflightBranding = (async () => {
      try {
        const [img, sanskritMotto] = await Promise.all([
          fetchLogoImage(apiBaseUrl),
          renderSanskritMottoImage()
        ]);
        const headerLogo = buildKeyedLogoCanvas(img, 320, 1);
        const watermarkLogo = buildKeyedLogoCanvas(img, 512, 0.08);
        if (!headerLogo || !watermarkLogo || !sanskritMotto) return null;
        cachedBranding = { headerLogo, watermarkLogo, sanskritMotto };
        return cachedBranding;
      } catch {
        return null;
      } finally {
        inflightBranding = null;
      }
    })();
  }

  return inflightBranding;
}

export function getCachedPdfBranding(): LoadedPdfBranding | null {
  return cachedBranding;
}

/**
 * Draws a large, highly transparent centered watermark on the current page.
 */
export function drawPdfWatermark(
  doc: jsPDF,
  branding: LoadedPdfBranding | null,
  pageW: number,
  pageH: number,
  size: number
): void {
  if (!branding) return;
  const wm = branding.watermarkLogo;
  const x = (pageW - size) / 2;
  const y = (pageH - size) / 2;
  doc.addImage(wm.dataUrl, wm.format, x, y, size, size, undefined, "FAST");
}

/**
 * Draws the Sanskrit motto "शीलं परमं भूषणम्" centered at the bottom of the current page.
 */
export function drawPdfSanskritFooter(
  doc: jsPDF,
  branding: LoadedPdfBranding | null,
  pageW: number,
  centerY: number,
  targetWidth: number
): void {
  if (!branding) return;
  const motto = branding.sanskritMotto;
  const targetHeight = targetWidth * (motto.height / motto.width);
  const x = (pageW - targetWidth) / 2;
  const y = centerY - targetHeight / 2;
  doc.addImage(
    motto.dataUrl,
    motto.format,
    x,
    y,
    targetWidth,
    targetHeight,
    undefined,
    "FAST"
  );
}
