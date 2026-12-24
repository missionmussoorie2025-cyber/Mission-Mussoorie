import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import {
  getLoadedPackSync,
  getOnDeviceTranslator,
  loadLocalLanguagePack,
  translateSingleViaBrowserGtx
} from "../i18n/packLoader";
import {
  STATIC_UI,
  translateStatic,
  type AppLang
} from "../i18n/staticTranslations";
import { translateUpscPattern } from "../i18n/upscPatternTranslator";
import { useApiConfig } from "./ApiConfigContext";

export type TextKind = "ui" | "question" | "markdown";

export type TranslateHandler = (
  items: Array<{ text: string; kind: TextKind }>,
  targetLang: Exclude<AppLang, "en">
) => Promise<Record<string, string>>;

interface QueueItem {
  text: string;
  kind: TextKind;
}

interface TranslationContextValue {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  tr: (text: string) => string;
  requestTranslations: (items: QueueItem[]) => void;
  cacheVersion: number;
  isTranslating: boolean;
  translationError: string | null;
  dismissError: () => void;
}

export const LANG_STORAGE_KEY = "lighthouse_lang";
const CACHE_STORAGE_PREFIX = "lighthouse_tx_v1_";
const MAX_LOCAL_CACHE_ENTRIES = 2500;
const BATCH_FLUSH_DELAY_MS = 45;
const MAX_BATCH_ITEMS = 16;
const MAX_BATCH_CHARS = 11000;
const MAX_CONCURRENT_WORKERS = 2;

const TranslationContext = createContext<TranslationContextValue | null>(null);

export function readInitialLang(fallback: AppLang = "en"): AppLang {
  if (typeof window === "undefined") return fallback;
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "hi" || saved === "gu" || saved === "en") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return fallback;
}

function loadLangCache(lang: "hi" | "gu"): Map<string, string> {
  const map = new Map<string, string>();
  if (typeof window === "undefined") return map;
  try {
    const raw = localStorage.getItem(`${CACHE_STORAGE_PREFIX}${lang}`);
    if (!raw) return map;
    const parsed = JSON.parse(raw) as Array<[string, string]>;
    if (Array.isArray(parsed)) {
      for (const pair of parsed) {
        if (
          Array.isArray(pair) &&
          typeof pair[0] === "string" &&
          typeof pair[1] === "string"
        ) {
          map.set(pair[0], pair[1]);
        }
      }
    }
  } catch {
    // Ignore malformed or inaccessible localStorage
  }
  return map;
}

function saveLangCache(lang: "hi" | "gu", map: Map<string, string>) {
  if (typeof window === "undefined") return;
  try {
    const entries = Array.from(map.entries());
    const trimmed =
      entries.length > MAX_LOCAL_CACHE_ENTRIES
        ? entries.slice(entries.length - MAX_LOCAL_CACHE_ENTRIES)
        : entries;
    localStorage.setItem(`${CACHE_STORAGE_PREFIX}${lang}`, JSON.stringify(trimmed));
  } catch {
    // Ignore quota exceeded or storage restrictions
  }
}

function isNonTranslatableLiteral(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return true;
  if (/^[\d\s.,:%+\-–—/()[\]#*·›•|&=?'"`]+$/.test(trimmed)) return true;
  if (/^https?:\/\/\S+$/i.test(trimmed)) return true;
  if (/^Q\d+[a-z()]*$/i.test(trimmed)) return true;
  return false;
}

function hasIndicScript(text: string): boolean {
  return /[\u0900-\u097F\u0A80-\u0AFF]/.test(text);
}

export const TranslationProvider: React.FC<{
  children: React.ReactNode;
  syncDocumentLang?: boolean;
  lang?: AppLang;
  defaultLang?: AppLang;
  onLangChange?: (lang: AppLang) => void;
  translateHandler?: TranslateHandler;
  enableServerFallback?: boolean;
}> = ({
  children,
  syncDocumentLang = false,
  lang: controlledLang,
  defaultLang = "en",
  onLangChange,
  translateHandler,
  enableServerFallback = true
}) => {
  const { apiUrl } = useApiConfig();
  const [internalLang, setInternalLang] = useState<AppLang>(() =>
    controlledLang ?? readInitialLang(defaultLang)
  );

  useEffect(() => {
    if (controlledLang !== undefined) {
      setInternalLang(controlledLang);
    }
  }, [controlledLang]);

  const isStrictlyControlled =
    controlledLang !== undefined && onLangChange !== undefined;
  const lang: AppLang = isStrictlyControlled ? controlledLang : internalLang;

  const [cacheVersion, setCacheVersion] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [translationError, setTranslationError] = useState<string | null>(null);

  const cachesRef = useRef<Record<"hi" | "gu", Map<string, string>>>({
    hi: loadLangCache("hi"),
    gu: loadLangCache("gu")
  });
  const inflightKeysRef = useRef<Set<string>>(new Set());
  const attemptedKeysRef = useRef<Set<string>>(new Set());
  const pendingQueueRef = useRef<Map<string, QueueItem & { lang: "hi" | "gu" }>>(
    new Map()
  );
  const flushTimerRef = useRef<number | null>(null);
  const saveTimerRef = useRef<number | null>(null);
  const activeWorkersRef = useRef(0);

  const onDeviceSupportedRef = useRef<Partial<Record<"hi" | "gu", boolean>>>({});
  const gtxSupportedRef = useRef<Partial<Record<"hi" | "gu", boolean>>>({});
  const gtxFailuresRef = useRef<Partial<Record<"hi" | "gu", number>>>({});
  const serverSupportedRef = useRef<boolean | null>(null);

  const langRef = useRef<AppLang>(lang);
  langRef.current = lang;
  const onLangChangeRef = useRef(onLangChange);
  onLangChangeRef.current = onLangChange;
  const translateHandlerRef = useRef(translateHandler);
  translateHandlerRef.current = translateHandler;
  const enableServerFallbackRef = useRef(enableServerFallback);
  enableServerFallbackRef.current = enableServerFallback;

  useEffect(() => {
    if (syncDocumentLang && typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      }
    } catch {
      // Ignore storage errors
    }
    setTranslationError(null);

    if (lang === "hi" || lang === "gu") {
      let cancelled = false;
      if (!getLoadedPackSync(lang)) {
        void loadLocalLanguagePack(lang).then(() => {
          if (!cancelled) {
            setCacheVersion((v) => v + 1);
          }
        });
      }
      return () => {
        cancelled = true;
      };
    }
    return undefined;
  }, [lang, syncDocumentLang]);

  const scheduleCachePersist = useCallback((targetLang: "hi" | "gu") => {
    if (typeof window === "undefined") return;
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
    }
    saveTimerRef.current = window.setTimeout(() => {
      saveTimerRef.current = null;
      saveLangCache(targetLang, cachesRef.current[targetLang]);
    }, 800);
  }, []);

  const setLang = useCallback(
    (nextLang: AppLang) => {
      if (!isStrictlyControlled) {
        setInternalLang(nextLang);
      }
      onLangChangeRef.current?.(nextLang);
    },
    [isStrictlyControlled]
  );

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) =>
      translateStatic(lang, key, vars),
    [lang]
  );

  const tr = useCallback(
    (text: string): string => {
      if (!text || lang === "en") return text;
      const staticHit = STATIC_UI[lang][text];
      if (staticHit !== undefined) return staticHit;
      const packHit = getLoadedPackSync(lang)?.get(text);
      if (packHit !== undefined) return packHit;
      const patternHit = translateUpscPattern(text, lang);
      if (patternHit !== null) return patternHit;
      const cached = cachesRef.current[lang].get(text);
      return cached !== undefined ? cached : text;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang, cacheVersion]
  );

  const runBatchWorker = useCallback(async () => {
    if (activeWorkersRef.current >= MAX_CONCURRENT_WORKERS) return;
    if (pendingQueueRef.current.size === 0) return;

    const currentLang = langRef.current;
    if (currentLang === "en") {
      pendingQueueRef.current.clear();
      return;
    }

    const batch: Array<{ cacheKey: string; text: string; kind: TextKind }> = [];
    let chars = 0;

    for (const [key, item] of pendingQueueRef.current.entries()) {
      if (item.lang !== currentLang) {
        pendingQueueRef.current.delete(key);
        continue;
      }
      if (
        batch.length > 0 &&
        (batch.length >= MAX_BATCH_ITEMS || chars + item.text.length > MAX_BATCH_CHARS)
      ) {
        break;
      }
      pendingQueueRef.current.delete(key);
      batch.push({ cacheKey: key, text: item.text, kind: item.kind });
      chars += item.text.length;
    }

    if (batch.length === 0) return;

    activeWorkersRef.current += 1;
    setPendingCount((c) => c + 1);

    try {
      const pack = await loadLocalLanguagePack(currentLang);
      const targetMap = cachesRef.current[currentLang];
      let updated = false;
      let remaining: Array<{ cacheKey: string; text: string; kind: TextKind }> = [];

      // Stage 1: local pack + deterministic UPSC patterns
      for (const b of batch) {
        if (pack.has(b.text) || targetMap.has(b.text)) {
          updated = true;
        } else {
          const patternHit = translateUpscPattern(b.text, currentLang);
          if (patternHit !== null) {
            targetMap.set(b.text, patternHit);
            updated = true;
          } else {
            remaining.push(b);
          }
        }
      }

      // Stage 2: Custom host translateHandler (if provided)
      if (remaining.length > 0 && translateHandlerRef.current) {
        try {
          const customMap = await translateHandlerRef.current(
            remaining.map((r) => ({ text: r.text, kind: r.kind })),
            currentLang
          );
          const nextRemaining: typeof remaining = [];
          for (const item of remaining) {
            const val = customMap?.[item.text];
            if (typeof val === "string" && val.trim()) {
              targetMap.set(item.text, val.trim());
              updated = true;
            } else {
              nextRemaining.push(item);
            }
          }
          remaining = nextRemaining;
        } catch {
          // Fall through to next client-side stage
        }
      }

      // Stage 3: Chrome built-in on-device Translator API
      if (remaining.length > 0 && onDeviceSupportedRef.current[currentLang] !== false) {
        const translator = await getOnDeviceTranslator(currentLang);
        if (!translator) {
          onDeviceSupportedRef.current[currentLang] = false;
        } else {
          onDeviceSupportedRef.current[currentLang] = true;
          const nextRemaining: typeof remaining = [];
          for (const item of remaining) {
            if (langRef.current !== currentLang) break;
            try {
              const out = await translator.translate(item.text);
              if (typeof out === "string" && out.trim()) {
                targetMap.set(item.text, out.trim());
                updated = true;
              } else {
                nextRemaining.push(item);
              }
            } catch {
              nextRemaining.push(item);
            }
          }
          remaining = nextRemaining;
        }
      }

      // Stage 4: Direct client-side browser Google Translate GTX (no backend server required)
      if (remaining.length > 0 && gtxSupportedRef.current[currentLang] !== false) {
        const nextRemaining: typeof remaining = [];
        const CONCURRENCY = 3;
        let gtxBlocked = false;
        for (let i = 0; i < remaining.length; i += CONCURRENCY) {
          if (langRef.current !== currentLang || gtxBlocked) {
            nextRemaining.push(...remaining.slice(i));
            break;
          }
          const slice = remaining.slice(i, i + CONCURRENCY);
          const outcomes = await Promise.all(
            slice.map((item) => translateSingleViaBrowserGtx(item.text, currentLang))
          );
          outcomes.forEach((res, idx) => {
            const item = slice[idx];
            if (res.ok && res.translated) {
              gtxFailuresRef.current[currentLang] = 0;
              targetMap.set(item.text, res.translated);
              updated = true;
            } else {
              if (res.rateLimited) {
                gtxSupportedRef.current[currentLang] = false;
                gtxBlocked = true;
              } else {
                const fails = (gtxFailuresRef.current[currentLang] || 0) + 1;
                gtxFailuresRef.current[currentLang] = fails;
                if (fails >= 4) {
                  gtxSupportedRef.current[currentLang] = false;
                  gtxBlocked = true;
                }
              }
              nextRemaining.push(item);
            }
          });
        }
        remaining = nextRemaining;
      }

      // Stage 5: Optional silent fallback to /api/translate if available on server/apiBaseUrl
      if (
        remaining.length > 0 &&
        enableServerFallbackRef.current &&
        serverSupportedRef.current !== false
      ) {
        try {
          const payloadItems = remaining.map((b, idx) => ({
            id: String(idx),
            text: b.text,
            kind: b.kind
          }));
          const res = await fetch(apiUrl("/api/translate"), {
            method: "POST",
            credentials: "same-origin",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              targetLang: currentLang,
              items: payloadItems
            }),
            signal: AbortSignal.timeout(15000)
          });

          if (res.status === 404 || res.status === 405 || res.status === 501) {
            serverSupportedRef.current = false;
          } else if (res.ok) {
            const data = (await res.json().catch(() => null)) as {
              translations?: Record<string, string>;
            } | null;
            if (data?.translations) {
              serverSupportedRef.current = true;
              const nextRemaining: typeof remaining = [];
              remaining.forEach((b, idx) => {
                const translated = data.translations?.[String(idx)];
                if (typeof translated === "string" && translated.trim()) {
                  targetMap.set(b.text, translated.trim());
                  updated = true;
                } else {
                  nextRemaining.push(b);
                }
              });
              remaining = nextRemaining;
            }
          }
        } catch {
          // Silent failure when embedded without a backend server
          serverSupportedRef.current = false;
        }
      }

      // Mark any unresolved strings as attempted for this session to avoid infinite retries
      for (const item of remaining) {
        attemptedKeysRef.current.add(item.cacheKey);
      }

      if (updated) {
        scheduleCachePersist(currentLang);
        setCacheVersion((v) => v + 1);
      }
    } finally {
      for (const b of batch) {
        inflightKeysRef.current.delete(b.cacheKey);
      }
      activeWorkersRef.current -= 1;
      setPendingCount((c) => Math.max(0, c - 1));
      if (pendingQueueRef.current.size > 0 && langRef.current !== "en") {
        void runBatchWorker();
      }
    }
  }, [apiUrl, scheduleCachePersist]);

  const flushQueue = useCallback(() => {
    flushTimerRef.current = null;
    const needed = Math.min(
      MAX_CONCURRENT_WORKERS - activeWorkersRef.current,
      Math.ceil(pendingQueueRef.current.size / 6) ||
        (pendingQueueRef.current.size > 0 ? 1 : 0)
    );
    for (let i = 0; i < needed; i++) {
      void runBatchWorker();
    }
  }, [runBatchWorker]);

  const requestTranslations = useCallback(
    (items: QueueItem[]) => {
      if (typeof window === "undefined") return;
      const currentLang = langRef.current;
      if (currentLang === "en" || !items.length) return;

      const targetMap = cachesRef.current[currentLang];
      const staticMap = STATIC_UI[currentLang];
      const packMap = getLoadedPackSync(currentLang);
      let added = false;

      for (const item of items) {
        const text = item.text;
        if (!text || isNonTranslatableLiteral(text)) continue;
        if (staticMap[text] !== undefined) continue;
        if (packMap?.has(text)) continue;
        if (translateUpscPattern(text, currentLang) !== null) continue;
        if (targetMap.has(text)) continue;

        const key = `${currentLang}::${text}`;
        if (
          attemptedKeysRef.current.has(key) ||
          inflightKeysRef.current.has(key) ||
          pendingQueueRef.current.has(key)
        ) {
          continue;
        }

        inflightKeysRef.current.add(key);
        pendingQueueRef.current.set(key, {
          text,
          kind: item.kind || "question",
          lang: currentLang
        });
        added = true;
      }

      if (added && flushTimerRef.current === null) {
        flushTimerRef.current = window.setTimeout(flushQueue, BATCH_FLUSH_DELAY_MS);
      }
    },
    [flushQueue]
  );

  const dismissError = useCallback(() => setTranslationError(null), []);

  const value = useMemo<TranslationContextValue>(
    () => ({
      lang,
      setLang,
      t,
      tr,
      requestTranslations,
      cacheVersion,
      isTranslating: pendingCount > 0,
      translationError,
      dismissError
    }),
    [
      lang,
      setLang,
      t,
      tr,
      requestTranslations,
      cacheVersion,
      pendingCount,
      translationError,
      dismissError
    ]
  );

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};

export function useTranslation(): TranslationContextValue {
  const ctx = useContext(TranslationContext);
  if (!ctx) {
    throw new Error("useTranslation must be used within TranslationProvider");
  }
  return ctx;
}

export function useOptionalTranslation(): TranslationContextValue | null {
  return useContext(TranslationContext);
}

export function useTranslatedText(
  text: string | undefined,
  kind: TextKind = "question",
  enabled = true
): string {
  const { lang, tr, requestTranslations } = useTranslation();

  useEffect(() => {
    if (lang === "en" || !enabled || !text) return;
    requestTranslations([{ text, kind }]);
  }, [lang, text, kind, enabled, requestTranslations]);

  if (!text) return "";
  return lang === "en" ? text : tr(text);
}

export function useTranslatedBatch(
  texts: string[],
  kind: TextKind = "question",
  enabled = true
): string[] {
  const { lang, tr, requestTranslations, cacheVersion } = useTranslation();
  const signature = texts.join("\u0000");

  useEffect(() => {
    if (lang === "en" || !enabled || !texts.length) return;
    requestTranslations(
      texts.filter(Boolean).map((text) => ({ text, kind }))
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, signature, kind, enabled, requestTranslations]);

  return useMemo(() => {
    if (lang === "en") return texts;
    return texts.map((txt) => (txt ? tr(txt) : txt));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, signature, tr, cacheVersion]);
}

/**
 * Convenience React component for any new component UI strings.
 * Looks up static dictionaries first, otherwise falls back to built-in translation.
 */
export const T: React.FC<{
  children: string;
  kind?: TextKind;
  vars?: Record<string, string | number>;
}> = ({ children, kind = "ui", vars }) => {
  const { lang, t, tr, requestTranslations } = useTranslation();
  const hasStatic = STATIC_UI[lang]?.[children] !== undefined;

  useEffect(() => {
    if (lang === "en" || !children || hasStatic || vars) return;
    requestTranslations([{ text: children, kind }]);
  }, [lang, children, kind, hasStatic, vars, requestTranslations]);

  if (vars || hasStatic) {
    return <>{t(children, vars)}</>;
  }
  return <>{lang === "en" ? children : tr(children)}</>;
};

const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "TEXTAREA",
  "INPUT",
  "CODE",
  "PRE",
  "SVG"
]);
const TRANSLATABLE_ATTRS = ["placeholder", "title", "aria-label"] as const;

function shouldSkipElement(el: Element | null): boolean {
  let cur: Element | null = el;
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName.toUpperCase())) return true;
    if (
      cur.hasAttribute("data-no-translate") ||
      cur.classList?.contains("notranslate")
    ) {
      return true;
    }
    cur = cur.parentElement;
  }
  return false;
}

/**
 * Automatically translates any new or unwrapped React components rendered inside it
 * (text nodes + placeholder/title/aria-label attributes) while remaining safe with React's DOM.
 */
export const AutoTranslate: React.FC<{
  children: React.ReactNode;
  enabled?: boolean;
  className?: string;
}> = ({ children, enabled = true, className }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { lang, tr, requestTranslations, cacheVersion } = useTranslation();

  const origTextMapRef = useRef<WeakMap<Text, string>>(new WeakMap());
  const writtenTextMapRef = useRef<WeakMap<Text, string>>(new WeakMap());
  const trackedNodesRef = useRef<Set<Text>>(new Set());

  const origAttrMapRef = useRef<WeakMap<Element, Record<string, string>>>(
    new WeakMap()
  );
  const writtenAttrMapRef = useRef<WeakMap<Element, Record<string, string>>>(
    new WeakMap()
  );
  const trackedAttrsRef = useRef<Set<Element>>(new Set());
  const isMutatingRef = useRef(false);

  const scanAndApply = useCallback(() => {
    const root = rootRef.current;
    if (!root || typeof document === "undefined") return;

    isMutatingRef.current = true;
    try {
      if (lang === "en" || !enabled) {
        for (const node of Array.from(trackedNodesRef.current)) {
          if (!node.isConnected) {
            trackedNodesRef.current.delete(node);
            continue;
          }
          const orig = origTextMapRef.current.get(node);
          const lastWritten = writtenTextMapRef.current.get(node);
          if (orig !== undefined && node.nodeValue === lastWritten) {
            node.nodeValue = orig;
          }
          writtenTextMapRef.current.delete(node);
        }

        for (const el of Array.from(trackedAttrsRef.current)) {
          if (!el.isConnected) {
            trackedAttrsRef.current.delete(el);
            continue;
          }
          const origRec = origAttrMapRef.current.get(el);
          const writtenRec = writtenAttrMapRef.current.get(el);
          if (origRec && writtenRec) {
            for (const attr of TRANSLATABLE_ATTRS) {
              if (
                origRec[attr] !== undefined &&
                el.getAttribute(attr) === writtenRec[attr]
              ) {
                el.setAttribute(attr, origRec[attr]);
              }
            }
          }
          writtenAttrMapRef.current.delete(el);
        }
        return;
      }

      const toQueue: QueueItem[] = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let current: Node | null = walker.nextNode();

      while (current) {
        const textNode = current as Text;
        current = walker.nextNode();

        if (shouldSkipElement(textNode.parentElement)) continue;

        const raw = textNode.nodeValue ?? "";
        const lastWritten = writtenTextMapRef.current.get(textNode);
        let sourceRaw: string;

        if (lastWritten !== undefined && raw === lastWritten) {
          sourceRaw = origTextMapRef.current.get(textNode) ?? raw;
        } else {
          // If React already rendered translated Indic text via t()/tr(), skip it
          if (hasIndicScript(raw)) continue;
          sourceRaw = raw;
          origTextMapRef.current.set(textNode, raw);
        }

        const trimmed = sourceRaw.trim();
        if (!trimmed || isNonTranslatableLiteral(trimmed)) continue;

        const translatedTrimmed = tr(trimmed);
        if (translatedTrimmed !== trimmed) {
          const leading = sourceRaw.match(/^\s*/)?.[0] ?? "";
          const trailing = sourceRaw.match(/\s*$/)?.[0] ?? "";
          const nextFull = `${leading}${translatedTrimmed}${trailing}`;
          if (textNode.nodeValue !== nextFull) {
            textNode.nodeValue = nextFull;
          }
          writtenTextMapRef.current.set(textNode, nextFull);
          trackedNodesRef.current.add(textNode);
        } else {
          if (raw !== sourceRaw) {
            textNode.nodeValue = sourceRaw;
          }
          writtenTextMapRef.current.delete(textNode);
          if (!hasIndicScript(trimmed)) {
            toQueue.push({ text: trimmed, kind: "ui" });
          }
        }
      }

      const attrSelector = TRANSLATABLE_ATTRS.map((a) => `[${a}]`).join(",");
      const elements = root.querySelectorAll(attrSelector);
      elements.forEach((el) => {
        if (shouldSkipElement(el)) return;
        const origRec = origAttrMapRef.current.get(el) || {};
        const writtenRec = writtenAttrMapRef.current.get(el) || {};
        let touched = false;

        for (const attr of TRANSLATABLE_ATTRS) {
          const curVal = el.getAttribute(attr);
          if (!curVal) continue;

          let sourceVal: string;
          if (writtenRec[attr] !== undefined && curVal === writtenRec[attr]) {
            sourceVal = origRec[attr] ?? curVal;
          } else {
            if (hasIndicScript(curVal)) continue;
            sourceVal = curVal;
            origRec[attr] = curVal;
          }

          const trimmed = sourceVal.trim();
          if (!trimmed || isNonTranslatableLiteral(trimmed)) continue;

          const translated = tr(trimmed);
          if (translated !== trimmed) {
            if (curVal !== translated) {
              el.setAttribute(attr, translated);
            }
            writtenRec[attr] = translated;
            touched = true;
          } else {
            if (curVal !== sourceVal) {
              el.setAttribute(attr, sourceVal);
            }
            delete writtenRec[attr];
            toQueue.push({ text: trimmed, kind: "ui" });
          }
        }

        if (Object.keys(origRec).length > 0) {
          origAttrMapRef.current.set(el, origRec);
        }
        if (touched) {
          writtenAttrMapRef.current.set(el, writtenRec);
          trackedAttrsRef.current.add(el);
        }
      });

      if (toQueue.length > 0) {
        requestTranslations(toQueue);
      }
    } finally {
      isMutatingRef.current = false;
    }
  }, [lang, enabled, tr, requestTranslations]);

  useEffect(() => {
    scanAndApply();
  }, [scanAndApply, cacheVersion]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof MutationObserver === "undefined") return;

    let rafId: number | null = null;
    const scheduleScan = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        scanAndApply();
      });
    };

    const observer = new MutationObserver(() => {
      if (isMutatingRef.current) return;
      scheduleScan();
    });

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...TRANSLATABLE_ATTRS]
    });

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [scanAndApply]);

  return (
    <div
      ref={rootRef}
      className={className}
      style={className ? undefined : { display: "contents" }}
    >
      {children}
    </div>
  );
};

// Shared IntersectionObserver pool so hundreds of cards don't allocate hundreds of observers
type ObserverCallback = () => void;
const sharedObservers = new Map<
  string,
  { observer: IntersectionObserver; listeners: WeakMap<Element, ObserverCallback> }
>();

function getSharedObserver(rootMargin: string) {
  let entry = sharedObservers.get(rootMargin);
  if (!entry) {
    const listeners = new WeakMap<Element, ObserverCallback>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const cb = listeners.get(e.target);
            if (cb) {
              cb();
              observer.unobserve(e.target);
              listeners.delete(e.target);
            }
          }
        }
      },
      { rootMargin }
    );
    entry = { observer, listeners };
    sharedObservers.set(rootMargin, entry);
  }
  return entry;
}

export function useInView(
  rootMargin = "350px 0px"
): [React.RefCallback<HTMLElement>, boolean] {
  const [inView, setInView] = useState(false);
  const elRef = useRef<HTMLElement | null>(null);

  const setRef = useCallback(
    (node: HTMLElement | null) => {
      if (elRef.current && elRef.current !== node) {
        const pool = sharedObservers.get(rootMargin);
        if (pool) {
          pool.observer.unobserve(elRef.current);
          pool.listeners.delete(elRef.current);
        }
      }
      elRef.current = node;
      if (node && !inView) {
        const pool = getSharedObserver(rootMargin);
        pool.listeners.set(node, () => setInView(true));
        pool.observer.observe(node);
      }
    },
    [inView, rootMargin]
  );

  useEffect(() => {
    return () => {
      if (elRef.current) {
        const pool = sharedObservers.get(rootMargin);
        if (pool) {
          pool.observer.unobserve(elRef.current);
          pool.listeners.delete(elRef.current);
        }
      }
    };
  }, [rootMargin]);

  return [setRef, inView];
}
