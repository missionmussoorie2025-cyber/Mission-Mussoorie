export type PackLang = "hi" | "gu";

const loadedPacks: Partial<Record<PackLang, Map<string, string>>> = {};
const inflightPackLoads: Partial<Record<PackLang, Promise<Map<string, string>>>> = {};

export function getLoadedPackSync(lang: PackLang): Map<string, string> | null {
  return loadedPacks[lang] ?? null;
}

export async function loadLocalLanguagePack(
  lang: PackLang
): Promise<Map<string, string>> {
  const existing = loadedPacks[lang];
  if (existing) return existing;

  const inflight = inflightPackLoads[lang];
  if (inflight) return inflight;

  const promise = (async () => {
    try {
      const mod =
        lang === "hi"
          ? await import("./packs/hi.json")
          : await import("./packs/gu.json");
      const raw = (mod.default ?? mod) as Record<string, unknown>;
      const map = new Map<string, string>();
      if (raw && typeof raw === "object") {
        for (const [k, v] of Object.entries(raw)) {
          if (typeof v === "string" && v.trim()) {
            map.set(k, v);
          }
        }
      }
      loadedPacks[lang] = map;
      return map;
    } catch {
      const empty = new Map<string, string>();
      loadedPacks[lang] = empty;
      return empty;
    } finally {
      delete inflightPackLoads[lang];
    }
  })();

  inflightPackLoads[lang] = promise;
  return promise;
}

interface BrowserTranslatorInstance {
  translate: (text: string) => Promise<string>;
}

interface BrowserTranslatorApi {
  availability?: (opts: {
    sourceLanguage: string;
    targetLanguage: string;
  }) => Promise<string>;
  create?: (opts: {
    sourceLanguage: string;
    targetLanguage: string;
  }) => Promise<BrowserTranslatorInstance>;
}

const translatorPromises: Partial<
  Record<PackLang, Promise<BrowserTranslatorInstance | null>>
> = {};

/**
 * Uses Chrome's built-in on-device Translator API when available in the host browser.
 * Runs 100% locally on the client device with zero backend API calls and fails silently
 * to null when unsupported.
 */
export async function getOnDeviceTranslator(
  targetLang: PackLang
): Promise<BrowserTranslatorInstance | null> {
  if (typeof window === "undefined") return null;

  const cached = translatorPromises[targetLang];
  if (cached) return cached;

  const promise = (async () => {
    try {
      const win = window as unknown as {
        Translator?: BrowserTranslatorApi;
      };
      const api = win.Translator;
      if (!api || typeof api.create !== "function") {
        return null;
      }

      if (typeof api.availability === "function") {
        const avail = await api.availability({
          sourceLanguage: "en",
          targetLanguage: targetLang
        });
        if (avail === "unavailable") {
          return null;
        }
      }

      const instance = await api.create({
        sourceLanguage: "en",
        targetLanguage: targetLang
      });
      return instance && typeof instance.translate === "function"
        ? instance
        : null;
    } catch {
      return null;
    }
  })();

  translatorPromises[targetLang] = promise;
  return promise;
}

function maskMarkdownUrls(text: string): {
  masked: string;
  urls: string[];
} {
  const urls: string[] = [];
  const masked = text.replace(
    /(!?\[[^\]]*\]\()([^)\s]+)(\))/g,
    (_, prefix, url, suffix) => {
      const token = `__LHURL_${urls.length}__`;
      urls.push(url);
      return `${prefix}${token}${suffix}`;
    }
  );
  return { masked, urls };
}

function unmaskMarkdownUrls(text: string, urls: string[]): string {
  if (!urls.length) return text;
  return text.replace(/__LHURL_(\d+)__/g, (full, idxStr) => {
    const idx = Number(idxStr);
    return Number.isInteger(idx) && urls[idx] ? urls[idx] : full;
  });
}

/**
 * Client-side direct Google Translate GTX fallback running directly from the user's browser
 * (no backend server required). Preserves markdown image/link URLs and returns null on block/error.
 */
export async function translateSingleViaBrowserGtx(
  text: string,
  targetLang: PackLang
): Promise<{ ok: boolean; translated?: string; rateLimited?: boolean }> {
  if (typeof window === "undefined" || typeof fetch !== "function") {
    return { ok: false };
  }
  const { masked, urls } = maskMarkdownUrls(text);
  // Keep URL length safe for GET
  if (masked.length > 3500) {
    return { ok: false };
  }

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(
      masked
    )}`;
    const res = await fetch(url, {
      method: "GET",
      signal: AbortSignal.timeout(6500)
    });
    if (res.status === 429 || res.status === 403) {
      return { ok: false, rateLimited: true };
    }
    if (!res.ok) {
      return { ok: false };
    }
    const data = (await res.json()) as unknown;
    if (!Array.isArray(data) || !Array.isArray(data[0])) {
      return { ok: false };
    }
    const segments = data[0] as unknown[];
    const joined = segments
      .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
      .join("");
    const cleaned = unmaskMarkdownUrls(joined.trim(), urls);
    if (!cleaned) {
      return { ok: false };
    }
    return { ok: true, translated: cleaned };
  } catch {
    return { ok: false };
  }
}
