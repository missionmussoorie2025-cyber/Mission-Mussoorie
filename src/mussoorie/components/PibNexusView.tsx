import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Calendar,
  Download,
  Share2,
  Trash2,
  Sparkles,
  ExternalLink,
  BookOpen,
  RefreshCw,
  X,
  FileText,
  Bookmark,
  CheckCircle2,
  AlertCircle,
  Printer,
  Search
} from 'lucide-react';
import { useApiConfig } from '../../contexts/ApiConfigContext';
import { useTranslation } from '../../contexts/TranslationContext';
import {
  PibArticle,
  PibStore,
  loadPibStore,
  savePibStore,
  loadRemovedPrids,
  saveRemovedPrid,
  analysePibArticle,
  generatePibPdf,
  getArticleDisplayBlocks,
  getProxiedPibImageUrl,
  isPibSignatureLine,
  LBSNAA_MOTTO
} from '../utils/pibNexus';

interface PibNexusViewProps {
  className?: string;
}

export const PibNexusView: React.FC<PibNexusViewProps> = ({ className = '' }) => {
  const { apiUrl } = useApiConfig();
  const { t } = useTranslation();
  const [store, setStore] = useState<PibStore>({});
  const [currentDate, setCurrentDate] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<PibArticle | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'info' | 'error' | 'success'>('info');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [armedRemovePrid, setArmedRemovePrid] = useState<string | null>(null);

  const currentCalendarYear = new Date().getFullYear();
  const [viewMode, setViewMode] = useState<'archive' | 'search'>('archive');
  const [searchInput, setSearchInput] = useState<string>('');
  const [activeSearchQuery, setActiveSearchQuery] = useState<string>('');
  const [searchFromYear, setSearchFromYear] = useState<number>(2014);
  const [searchToYear, setSearchToYear] = useState<number>(currentCalendarYear);
  const [searchResults, setSearchResults] = useState<PibArticle[]>([]);
  const [searchPage, setSearchPage] = useState<number>(1);
  const [searchHasMore, setSearchHasMore] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);

  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const armedTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hydratedPridsRef = useRef<Set<string>>(new Set());

  const yearOptions = useMemo(() => {
    const years: number[] = [];
    for (let y = currentCalendarYear; y >= 2014; y--) {
      years.push(y);
    }
    return years;
  }, [currentCalendarYear]);

  const showToast = (msg: string, type: 'info' | 'error' | 'success' = 'info') => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(msg);
    setToastType(type);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3800);
  };

  // Load local store on mount
  useEffect(() => {
    const loaded = loadPibStore();
    setStore(loaded);
    const sortedDates = Object.keys(loaded).sort();
    if (sortedDates.length > 0) {
      const latest = sortedDates[sortedDates.length - 1];
      setCurrentDate(latest);
      if (loaded[latest]?.length > 0) {
        setSelectedArticle(loaded[latest][0]);
      }
    } else {
      const today = new Date().toISOString().slice(0, 10);
      setCurrentDate(today);
    }
  }, []);

  // Keyboard shortcut to close gazette modal with Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  // Auto-hydrate previously cached articles that predate rich image/table block extraction
  useEffect(() => {
    const art = selectedArticle;
    if (!art || art.blocks !== undefined) return;
    if (!/^\d{3,12}$/.test(art.prid)) return;
    if (hydratedPridsRef.current.has(art.prid)) return;

    hydratedPridsRef.current.add(art.prid);
    let cancelled = false;

    fetch(apiUrl(`/api/pib/release?prid=${encodeURIComponent(art.prid)}`))
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.article) return;
        const fresh = data.article as PibArticle;
        const hydrated: PibArticle = {
          ...art,
          ...fresh,
          ai: art.ai
        };

        setSelectedArticle((prev) =>
          prev && prev.prid === hydrated.prid ? hydrated : prev
        );
        setSearchResults((prev) =>
          prev.map((item) => (item.prid === hydrated.prid ? hydrated : item))
        );
        setStore((prev) => {
          const d = hydrated.date;
          if (!d || !prev[d]) return prev;
          const idx = prev[d].findIndex((item) => item.prid === hydrated.prid);
          if (idx < 0) return prev;
          const next = { ...prev };
          next[d] = [...next[d]];
          next[d][idx] = hydrated;
          savePibStore(next);
          return next;
        });
      })
      .catch(() => {
        // Keep existing plain-text view if offline
      });

    return () => {
      cancelled = true;
    };
  }, [selectedArticle]);

  const currentDayArticles = useMemo(() => {
    return store[currentDate] || [];
  }, [store, currentDate]);

  const activeListArticles = useMemo(() => {
    return viewMode === 'search' ? searchResults : currentDayArticles;
  }, [viewMode, searchResults, currentDayArticles]);

  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    activeListArticles.forEach((art) => {
      const an = analysePibArticle(art);
      set.add(an.cat);
    });
    return ['All', ...Array.from(set).sort()];
  }, [activeListArticles]);

  const filteredArticles = useMemo(() => {
    if (categoryFilter === 'All') return activeListArticles;
    return activeListArticles.filter((art) => {
      const an = analysePibArticle(art);
      return an.cat === categoryFilter;
    });
  }, [activeListArticles, categoryFilter]);

  const storedDatesList = useMemo(() => {
    return Object.keys(store)
      .sort()
      .reverse()
      .slice(0, 16);
  }, [store]);

  const isSelectedSaved = useMemo(() => {
    if (!selectedArticle) return false;
    const list = store[selectedArticle.date] || [];
    return list.some((a) => a.prid === selectedArticle.prid);
  }, [store, selectedArticle]);

  // Fetch releases from backend API
  const handleFetchReleases = async (mode: 'selected' | 'latest') => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      showToast(t('Offline mode — connect to the internet to fetch live PIB releases.'), 'info');
      return;
    }
    const targetDate = mode === 'selected' ? currentDate : '';
    setIsLoading(true);
    setLoadingMessage(
      mode === 'latest'
        ? t('Fetching latest PIB releases from New Delhi...')
        : t('Querying PIB India archive for ') + targetDate + '...'
    );

    try {
      const removed = loadRemovedPrids();
      const excludeParam = Array.from(removed).join(',');
      const params = new URLSearchParams();
      if (targetDate) params.set('date', targetDate);
      if (mode === 'latest') params.set('mode', 'latest');
      if (excludeParam) params.set('exclude', excludeParam);

      const res = await fetch(apiUrl(`/api/pib/releases?${params.toString()}`));
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || t('Could not fetch PIB releases.'));
      }

      const data = await res.json();
      const newArticles: PibArticle[] = data.articles || [];
      const resDate: string = data.date || targetDate || new Date().toISOString().slice(0, 10);

      setStore((prev) => {
        const next = { ...prev };
        const existing = next[resDate] || [];
        const existingByPrid = new Map(existing.map((a) => [a.prid, a]));

        newArticles.forEach((art) => {
          const old = existingByPrid.get(art.prid);
          if (old?.ai) {
            art.ai = old.ai;
          }
          existingByPrid.set(art.prid, art);
        });

        next[resDate] = Array.from(existingByPrid.values()).sort(
          (a, b) => Number(b.prid) - Number(a.prid)
        );
        savePibStore(next);
        return next;
      });

      setViewMode('archive');
      setCurrentDate(resDate);
      if (newArticles.length > 0) {
        setSelectedArticle(newArticles[0]);
      }
      setCategoryFilter('All');
      showToast(
        t('Loaded ') + newArticles.length + t(' releases for ') + resDate,
        'success'
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err || 'Failed to fetch.');
      showToast(msg, 'error');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  // Cross-year keyword search on official PIB archive
  const handleSearchPib = async (pageToLoad = 1, append = false) => {
    const query = (append ? activeSearchQuery : searchInput).trim();
    if (query.length < 2) {
      showToast(t('Enter at least 2 characters to search PIB.'), 'info');
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      showToast(t('Offline mode — connect to the internet to search PIB archives.'), 'info');
      return;
    }

    const fromY = Math.min(searchFromYear, searchToYear);
    const toY = Math.max(searchFromYear, searchToYear);

    if (append) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
      setLoadingMessage(
        t('Searching PIB India & regional portals across ') + `${fromY}–${toY}` + t(' for "') + query + '"...'
      );
    }

    try {
      const removed = loadRemovedPrids();
      const excludeParam = Array.from(removed).join(',');
      const params = new URLSearchParams({
        q: query,
        fromYear: String(fromY),
        toYear: String(toY),
        page: String(pageToLoad),
        pageSize: '20'
      });
      if (excludeParam) params.set('exclude', excludeParam);

      const res = await fetch(apiUrl(`/api/pib/search?${params.toString()}`));
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || t('Could not search PIB India right now.'));
      }

      const data = await res.json();
      const rawFetched: PibArticle[] = data.articles || [];

      // Re-attach saved AI analyses from local store if already analyzed
      const fetched = rawFetched.map((art) => {
        const savedList = art.date ? store[art.date] || [] : [];
        const saved = savedList.find((s) => s.prid === art.prid);
        return saved?.ai ? { ...art, ai: saved.ai } : art;
      });

      if (append) {
        setSearchResults((prev) => {
          const seen = new Set(prev.map((a) => a.prid));
          const merged = [...prev];
          fetched.forEach((art) => {
            if (!seen.has(art.prid)) {
              seen.add(art.prid);
              merged.push(art);
            }
          });
          return merged;
        });
      } else {
        setSearchResults(fetched);
        setActiveSearchQuery(query);
        setViewMode('search');
        setCategoryFilter('All');
        setSelectedArticle(fetched[0] || null);
      }

      setSearchPage(pageToLoad);
      setSearchHasMore(Boolean(data.hasMore));

      if (!append) {
        if (fetched.length > 0) {
          showToast(
            t('Found ') + fetched.length + t(' PIB releases for "') + query + '"',
            'success'
          );
        } else {
          showToast(
            t('No PIB releases found for "') + query + `" (${fromY}–${toY}).`,
            'info'
          );
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err || 'Search failed.');
      showToast(msg, 'error');
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
      setLoadingMessage('');
    }
  };

  const handleSaveToArchive = (article: PibArticle) => {
    const d = article.date || new Date().toISOString().slice(0, 10);
    setStore((prev) => {
      const next = { ...prev };
      const list = next[d] || [];
      if (!list.some((a) => a.prid === article.prid)) {
        next[d] = [{ ...article, date: d }, ...list].sort(
          (a, b) => Number(b.prid) - Number(a.prid)
        );
        savePibStore(next);
      }
      return next;
    });
    showToast(t('Saved to archived date ') + d, 'success');
  };

  // Perform Deeper AI Analysis on selected article
  const handleDeepAnalysis = async () => {
    if (!selectedArticle) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      showToast(t('Offline mode — connect to the internet to run AI analysis.'), 'info');
      return;
    }
    setIsAnalyzing(true);
    showToast(t('Synthesizing UPSC Prelims & Mains dimensions...'), 'info');

    try {
      const res = await fetch(apiUrl('/api/pib/analyze'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: selectedArticle.title,
          ministry: selectedArticle.ministry,
          text: selectedArticle.text
        })
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || t('AI analysis unavailable right now.'));
      }

      const data = await res.json();
      if (data.ai) {
        const updatedArt: PibArticle = {
          ...selectedArticle,
          ai: data.ai
        };

        setSelectedArticle(updatedArt);
        setSearchResults((prev) =>
          prev.map((a) => (a.prid === updatedArt.prid ? updatedArt : a))
        );
        setStore((prev) => {
          const next = { ...prev };
          const d = updatedArt.date;
          if (d && next[d]) {
            const idx = next[d].findIndex((a) => a.prid === updatedArt.prid);
            if (idx >= 0) {
              next[d][idx] = updatedArt;
              next[d] = [...next[d]];
              savePibStore(next);
            }
          }
          return next;
        });

        showToast(t('UPSC Prelims & Mains mapping ready!'), 'success');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err || 'Analysis failed');
      showToast(msg, 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Remove article with two-tap confirmation
  const handleRemoveArticle = (article: PibArticle, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (armedRemovePrid === article.prid) {
      // Execute removal
      saveRemovedPrid(article.prid);
      if (viewMode === 'search') {
        setSearchResults((prev) => prev.filter((a) => a.prid !== article.prid));
      }
      setStore((prev) => {
        const next = { ...prev };
        const list = (next[article.date] || []).filter((a) => a.prid !== article.prid);
        if (list.length > 0) {
          next[article.date] = list;
        } else {
          delete next[article.date];
        }
        savePibStore(next);
        return next;
      });

      if (selectedArticle?.prid === article.prid) {
        const remaining = activeListArticles.filter((a) => a.prid !== article.prid);
        setSelectedArticle(remaining[0] || null);
      }
      setArmedRemovePrid(null);
      showToast(t('Removed and added to ignored archive.'), 'info');
    } else {
      setArmedRemovePrid(article.prid);
      if (armedTimeoutRef.current) clearTimeout(armedTimeoutRef.current);
      armedTimeoutRef.current = setTimeout(() => {
        setArmedRemovePrid(null);
      }, 3500);
    }
  };

  // Share article title & link
  const handleShareArticle = async (article: PibArticle) => {
    const shareText = `${article.title}\n${article.url || `https://pib.gov.in/PressReleaseDetail.aspx?PRID=${article.prid}`}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: shareText,
          url: article.url
        });
        return;
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      showToast(t('Link copied to clipboard!'), 'success');
    } catch {
      showToast(t('Could not copy link.'), 'error');
    }
  };

  const selectedAnalysis = useMemo(() => {
    if (!selectedArticle) return null;
    return analysePibArticle(selectedArticle);
  }, [selectedArticle]);

  return (
    <div className={`pib-nexus-root flex flex-col gap-5 ${className}`}>

      {/* Control Header Card */}
      <section className="neu-card p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[var(--cnt-bg)] text-[var(--cnt-fg)] flex items-center justify-center font-bold text-base shadow-sm">
              🏛️
            </span>
            <div>
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--fg)] flex items-center gap-2">
                <span>PIB Nexus</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[var(--row-alt)] text-[var(--muted)] border border-[var(--line)]">
                  UPSC Current Affairs
                </span>
              </h1>
              <p className="text-xs text-[var(--muted)]">
                {t('Press Information Bureau releases mapped to GS-1/2/3 and Prelims/Mains')}
              </p>
            </div>
          </div>

          {/* Action Buttons Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="date"
              value={currentDate}
              onChange={(e) => {
                const val = e.target.value;
                if (val) {
                  setViewMode('archive');
                  setCurrentDate(val);
                  setCategoryFilter('All');
                  const list = store[val] || [];
                  setSelectedArticle(list[0] || null);
                }
              }}
              className="neu-input px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums"
              aria-label={t('Select Date')}
            />

            <button
              type="button"
              disabled={isLoading}
              onClick={() => handleFetchReleases('selected')}
              className="neu-btn px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-[var(--row-alt)] disabled:opacity-50"
              title={t('Fetch releases for selected date')}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading && !activeSearchQuery ? 'animate-spin' : ''}`} />
              <span>{t('Fetch date')}</span>
            </button>

            <button
              type="button"
              disabled={isLoading}
              onClick={() => handleFetchReleases('latest')}
              className="neu-btn-navy px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50"
              title={t('Fetch latest PIB releases')}
            >
              <span>{t('Latest listing')}</span>
            </button>
          </div>
        </div>

        {/* Cross-Year Official PIB Search Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearchPib(1, false);
          }}
          className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--line)]"
        >
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={t('Search PIB releases across years (e.g., Chandrayaan, SIM binding, MSP)...')}
              className="neu-input w-full pl-8 pr-8 py-2 rounded-lg text-xs sm:text-sm"
              aria-label={t('Search PIB term across years')}
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--fg)]"
                aria-label={t('Clear search text')}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
            <select
              value={searchFromYear}
              onChange={(e) => setSearchFromYear(Number(e.target.value))}
              className="neu-input px-2.5 py-2 rounded-lg text-xs font-semibold tabular-nums"
              aria-label={t('From year')}
            >
              {yearOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <span>–</span>
            <select
              value={searchToYear}
              onChange={(e) => setSearchToYear(Number(e.target.value))}
              className="neu-input px-2.5 py-2 rounded-lg text-xs font-semibold tabular-nums"
              aria-label={t('To year')}
            >
              {yearOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={isLoading || searchInput.trim().length < 2}
            className="neu-btn-navy px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50"
          >
            <Search className={`w-3.5 h-3.5 ${isLoading ? 'animate-pulse' : ''}`} />
            <span>{t('Search')}</span>
          </button>

          {viewMode === 'search' && (
            <button
              type="button"
              onClick={() => {
                setViewMode('archive');
                setCategoryFilter('All');
                const list = store[currentDate] || [];
                setSelectedArticle(list[0] || null);
              }}
              className="neu-btn px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-[var(--row-alt)]"
            >
              <Calendar className="w-3.5 h-3.5 text-[var(--muted)]" />
              <span>{t('Back to Archive')}</span>
            </button>
          )}
        </form>

        {/* Live Loading or Status Banner */}
        {isLoading && (
          <div className="neu-inset-sm p-3 rounded-lg flex items-center gap-2.5 text-xs text-[var(--fg)]">
            <div className="w-4 h-4 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin shrink-0" />
            <span>{loadingMessage}</span>
          </div>
        )}

        {/* Saved Dates Strip */}
        {storedDatesList.length > 0 && (
          <div className="flex flex-col gap-1.5 pt-1 border-t border-[var(--line)]">
            <span className="text-[11px] font-semibold text-[var(--muted)] tracking-wider uppercase">
              {t('Archived Dates')}
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {storedDatesList.map((d) => {
                const count = (store[d] || []).length;
                const isActive = viewMode === 'archive' && d === currentDate;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setViewMode('archive');
                      setCurrentDate(d);
                      setCategoryFilter('All');
                      const list = store[d] || [];
                      if (list.length > 0) setSelectedArticle(list[0]);
                    }}
                    className={`shrink-0 px-2.5 py-1 rounded-md text-xs font-semibold tabular-nums border transition-colors ${
                      isActive
                        ? 'bg-[var(--cnt-bg)] text-[var(--cnt-fg)] border-transparent shadow-sm'
                        : 'bg-[var(--card)] text-[var(--fg)] border-[var(--line)] hover:bg-[var(--row-alt)]'
                    }`}
                  >
                    {d} <span className="opacity-75 font-normal">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Category Filters */}
        {availableCategories.length > 1 && (
          <div className="flex flex-col gap-1.5 pt-1 border-t border-[var(--line)]">
            <span className="text-[11px] font-semibold text-[var(--muted)] tracking-wider uppercase">
              {t('Category Filters')}
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {availableCategories.map((cat) => {
                const isActive = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                      isActive
                        ? 'bg-[var(--accent)] text-white border-transparent'
                        : 'bg-[var(--card)] text-[var(--muted)] border-[var(--line)] hover:text-[var(--fg)] hover:bg-[var(--row-alt)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Main Master-Detail Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Releases List */}
        <section className="lg:col-span-5 neu-card p-3 sm:p-4 flex flex-col gap-2 max-h-[82vh] overflow-y-auto">
          <div className="flex items-center justify-between px-2 pb-2 border-b border-[var(--line)] gap-2">
            <span className="text-xs font-bold text-[var(--fg)] truncate">
              {viewMode === 'search'
                ? `${filteredArticles.length} ${t('PIB hits for')} "${activeSearchQuery}"`
                : `${filteredArticles.length} ${t('Releases for')} ${currentDate}`}
            </span>
            {categoryFilter !== 'All' && (
              <span className="text-[11px] text-[var(--accent)] font-semibold shrink-0">
                {categoryFilter}
              </span>
            )}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="p-8 text-center text-xs text-[var(--muted)] flex flex-col items-center gap-2">
              {viewMode === 'search' ? (
                <Search className="w-8 h-8 opacity-40" />
              ) : (
                <Calendar className="w-8 h-8 opacity-40" />
              )}
              <span>
                {viewMode === 'search'
                  ? activeListArticles.length === 0
                    ? t('No PIB releases matched that term in this year range.')
                    : t('No search results in this category.')
                  : currentDayArticles.length === 0
                  ? t('No releases stored for this date. Press "Fetch date" or "Latest listing".')
                  : t('No releases in this category.')}
              </span>
            </div>
          ) : (
            <>
              {filteredArticles.map((article) => {
                const analysis = analysePibArticle(article);
                const isSelected = selectedArticle?.prid === article.prid;
                const isArmed = armedRemovePrid === article.prid;

                return (
                  <div
                    key={article.prid}
                    onClick={() => setSelectedArticle(article)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-[var(--row-alt)] border-[var(--accent)] shadow-sm'
                        : 'bg-[var(--card)] border-[var(--line)] hover:border-[var(--accent)]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xs sm:text-sm font-semibold text-[var(--fg)] line-clamp-2 leading-snug">
                        {article.title}
                      </h3>
                    </div>

                    {article.ministry && (
                      <div className="text-[11px] text-[var(--muted)] font-medium line-clamp-1">
                        {article.ministry}
                      </div>
                    )}

                    {/* Metadata line per frontend-design (unboxed, separated by dot) */}
                    <div className="flex items-center justify-between text-[11px] text-[var(--muted)] pt-1 gap-2">
                      <div className="flex items-center gap-1.5 truncate">
                        {viewMode === 'search' && article.date && (
                          <>
                            <span className="font-bold text-[var(--fg)] tabular-nums">
                              {article.date}
                            </span>
                            <span>•</span>
                          </>
                        )}
                        <span className="font-semibold text-[var(--accent)] truncate">
                          {analysis.cat}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="tabular-nums opacity-75">PRID {article.prid}</span>
                        <button
                          type="button"
                          onClick={(e) => handleRemoveArticle(article, e)}
                          className={`text-[11px] px-1.5 py-0.5 rounded transition-colors ${
                            isArmed
                              ? 'bg-rose-600 text-white font-bold animate-pulse'
                              : 'text-[var(--muted)] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40'
                          }`}
                          title={t('Remove release')}
                        >
                          {isArmed ? t('Confirm remove') : '✕'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {viewMode === 'search' && searchHasMore && (
                <button
                  type="button"
                  disabled={isLoadingMore}
                  onClick={() => handleSearchPib(searchPage + 1, true)}
                  className="neu-btn w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[var(--row-alt)] disabled:opacity-50 mt-1"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingMore ? 'animate-spin' : ''}`} />
                  <span>
                    {isLoadingMore
                      ? t('Loading older PIB releases...')
                      : t('Load older releases from PIB')}
                  </span>
                </button>
              )}
            </>
          )}
        </section>

        {/* Right Column: Article Reader & UPSC Mapping Pane */}
        <section className="lg:col-span-7 min-w-0 neu-card p-5 sm:p-6 flex flex-col gap-5">
          {!selectedArticle ? (
            <div className="p-16 text-center text-sm text-[var(--muted)] flex flex-col items-center gap-3">
              <BookOpen className="w-10 h-10 opacity-30 text-[var(--accent)]" />
              <p>{t('Select a press release from the list to read and analyze.')}</p>
            </div>
          ) : (
            <>
              {/* Primary Full Screen Reader Launch Button */}
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="neu-btn-navy w-full py-3.5 px-4 rounded-xl text-sm sm:text-base font-bold flex items-center justify-center gap-2 shadow-md hover:brightness-105 active:scale-[0.99] transition-all"
              >
                <BookOpen className="w-5 h-5" />
                <span>{t('Read Full Screen Gazette')}</span>
              </button>

              {/* Title & Metadata */}
              <div className="flex flex-col gap-2">
                <h2 className="text-lg sm:text-2xl font-bold text-[var(--fg)] leading-snug">
                  {selectedArticle.title}
                </h2>
                <div className="text-xs text-[var(--muted)] flex flex-wrap items-center gap-x-2 gap-y-1">
                  {selectedArticle.ministry && <span>{selectedArticle.ministry}</span>}
                  {selectedArticle.ministry && <span>•</span>}
                  <span>{selectedArticle.posted || selectedArticle.date}</span>
                  <span>•</span>
                  <span className="tabular-nums">PRID {selectedArticle.prid}</span>
                </div>
              </div>

              {/* Actions Toolbar */}
              <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-[var(--line)]">
                <button
                  type="button"
                  onClick={() => generatePibPdf(selectedArticle)}
                  className="neu-btn px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-[var(--row-alt)]"
                  title={t('Generate A4 Printable PDF')}
                >
                  <Download className="w-3.5 h-3.5 text-[var(--muted)]" />
                  <span>{t('Print / PDF')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShareArticle(selectedArticle)}
                  className="neu-btn px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-[var(--row-alt)]"
                  title={t('Share release title & link')}
                >
                  <Share2 className="w-3.5 h-3.5 text-[var(--muted)]" />
                  <span>{t('Share')}</span>
                </button>

                <button
                  type="button"
                  disabled={isAnalyzing}
                  onClick={handleDeepAnalysis}
                  className="neu-btn px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-[var(--row-alt)] text-[var(--accent)] disabled:opacity-50"
                  title={t('Synthesize Prelims & Mains takeaways using Gemini')}
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
                  <span>
                    {selectedArticle.ai ? t('Re-analyze UPSC') : t('Deeper UPSC Analysis')}
                  </span>
                </button>

                {viewMode === 'search' && (
                  <button
                    type="button"
                    disabled={isSelectedSaved}
                    onClick={() => handleSaveToArchive(selectedArticle)}
                    className="neu-btn px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-[var(--row-alt)] disabled:opacity-60"
                    title={t('Save release to local Date Archive')}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSelectedSaved ? 'text-emerald-500 fill-emerald-500' : 'text-[var(--muted)]'}`} />
                    <span>{isSelectedSaved ? t('Saved') : t('Save to Archive')}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={(e) => handleRemoveArticle(selectedArticle, e)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ml-auto transition-colors ${
                    armedRemovePrid === selectedArticle.prid
                      ? 'bg-rose-600 text-white font-bold animate-pulse'
                      : 'text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-transparent'
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5 inline mr-1" />
                  <span>
                    {armedRemovePrid === selectedArticle.prid
                      ? t('Confirm Remove')
                      : t('Remove')}
                  </span>
                </button>
              </div>

              {/* UPSC Mapping Card */}
              {selectedAnalysis && (
                <div className="neu-card-sm p-4 bg-[var(--row-alt)]/60 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
                      <span>🎯</span>
                      <span>{t('UPSC Syllabus & Exam Mapping')}</span>
                    </h3>
                    <span className="text-[11px] font-semibold text-[var(--muted)]">
                      {selectedAnalysis.cat}
                      {selectedAnalysis.rest.length > 0 && ` (${selectedAnalysis.rest.join(', ')})`}
                    </span>
                  </div>

                  {/* Syllabus / Paper Topics */}
                  <div className="flex flex-col gap-1.5">
                    {(selectedArticle.ai?.syllabus || selectedAnalysis.syl).map((s, idx) => (
                      <div
                        key={idx}
                        className="text-xs flex items-baseline gap-2 text-[var(--fg)] font-medium"
                      >
                        <span className="font-bold text-[var(--accent)] shrink-0">
                          {s.paper}:
                        </span>
                        <span>{s.topic}</span>
                      </div>
                    ))}
                  </div>

                  {/* Keywords */}
                  {((selectedArticle.ai?.keywords || selectedAnalysis.terms).length > 0) && (
                    <div className="text-xs flex flex-wrap items-center gap-1 pt-2 border-t border-[var(--line)]">
                      <span className="font-bold text-[var(--muted)] mr-1">
                        {t('Key Terms')}:
                      </span>
                      {(selectedArticle.ai?.keywords || selectedAnalysis.terms).map((kw, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded bg-[var(--card)] text-[var(--fg)] text-[11px] font-semibold border border-[var(--line)]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Prelims Takeaways if Analyzed */}
                  {selectedArticle.ai?.prelims && selectedArticle.ai.prelims.length > 0 && (
                    <div className="flex flex-col gap-1 pt-2 border-t border-[var(--line)]">
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        {t('Prelims High-Yield Points')}:
                      </span>
                      <ul className="text-xs list-disc list-inside text-[var(--fg)] space-y-1">
                        {selectedArticle.ai.prelims.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Mains Answer Writing Angle if Analyzed */}
                  {selectedArticle.ai?.mains_angle && (
                    <div className="flex flex-col gap-1 pt-2 border-t border-[var(--line)]">
                      <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                        {t('Mains Value-Addition Angle')}:
                      </span>
                      <p className="text-xs text-[var(--fg)] leading-relaxed italic bg-[var(--card)] p-2.5 rounded border border-[var(--line)]">
                        "{selectedArticle.ai.mains_angle}"
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Formatted Release Body */}
              <div className="pib-body-content min-w-0 flex flex-col gap-3.5 text-sm sm:text-base leading-relaxed text-[var(--fg)] text-justify break-words">
                {getArticleDisplayBlocks(selectedArticle, false).map((blk, bIdx) => {
                  if (blk.type === 'image') {
                    return (
                      <figure
                        key={bIdx}
                        className="my-2 p-2 sm:p-3 rounded-xl border border-[var(--line)] bg-white flex flex-col items-center gap-2 shadow-sm"
                      >
                        <img
                          src={getProxiedPibImageUrl(blk.src)}
                          alt={blk.alt || selectedArticle.title}
                          loading="lazy"
                          className="max-w-full h-auto max-h-[540px] object-contain rounded"
                        />
                        {blk.alt && blk.alt !== '.' && (
                          <figcaption className="text-xs text-slate-600 text-center">
                            {blk.alt}
                          </figcaption>
                        )}
                      </figure>
                    );
                  }

                  if (blk.type === 'table') {
                    return (
                      <div
                        key={bIdx}
                        className="my-2 overflow-x-auto rounded-lg border border-[var(--line)] bg-[var(--card)]"
                      >
                        <table className="w-full border-collapse text-xs sm:text-[13px] text-left">
                          <tbody>
                            {blk.rows.map((row, rIdx) => {
                              const isHeader = rIdx === 0 && blk.rows.length > 1;
                              return (
                                <tr
                                  key={rIdx}
                                  className={
                                    isHeader
                                      ? 'bg-[var(--row-alt)] font-bold'
                                      : rIdx % 2 === 1
                                      ? 'bg-[var(--card)]'
                                      : 'bg-[var(--row-alt)]/40'
                                  }
                                >
                                  {row.map((cell, cIdx) =>
                                    isHeader ? (
                                      <th
                                        key={cIdx}
                                        className="border border-[var(--line)] px-2.5 py-2 text-[var(--fg)] align-top"
                                      >
                                        {cell}
                                      </th>
                                    ) : (
                                      <td
                                        key={cIdx}
                                        className="border border-[var(--line)] px-2.5 py-1.5 text-[var(--fg)] align-top"
                                      >
                                        {cell}
                                      </td>
                                    )
                                  )}
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    );
                  }

                  const para = blk.text;
                  const isSig = isPibSignatureLine(para);
                  const isStars = /^\*+$/.test(para);

                  if (isStars) {
                    return (
                      <div
                        key={bIdx}
                        className="text-center font-bold tracking-widest text-[var(--muted)] my-2"
                      >
                        ***
                      </div>
                    );
                  }

                  if (isSig) {
                    return (
                      <p
                        key={bIdx}
                        className="font-bold text-right sm:text-left text-xs sm:text-sm text-[var(--fg)] pt-2 break-words"
                      >
                        {para}
                      </p>
                    );
                  }

                  return (
                    <p key={bIdx} className="whitespace-pre-wrap break-words">
                      {para}
                    </p>
                  );
                })}
              </div>

              {/* External Source Link */}
              <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
                <a
                  href={selectedArticle.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[var(--accent)] hover:underline flex items-center gap-1.5"
                >
                  <span>{t('Open original release on PIB official portal')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="text-[11px] text-[var(--muted)] font-mono tabular-nums">
                  PRID {selectedArticle.prid}
                </span>
              </div>
            </>
          )}
        </section>
      </div>

      {/* Gazette Full Screen Reader Modal Portal */}
      {isModalOpen &&
        selectedArticle &&
        createPortal(
          <div className="pib-gazette-modal-root fixed inset-0 z-50 bg-black/85 flex flex-col backdrop-blur-sm animate-fadeIn">
            {/* Top Toolbar */}
            <div className="no-print w-full bg-[var(--card)] border-b border-[var(--line)] px-4 py-2.5 flex items-center justify-between shrink-0 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs sm:text-sm text-[var(--fg)]">
                  Official Gazette View
                </span>
                <span className="text-xs text-[var(--muted)] hidden sm:inline">
                  • Press Esc to close
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="neu-btn px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-[var(--row-alt)]"
                >
                  <Printer className="w-3.5 h-3.5 text-[var(--muted)]" />
                  <span>{t('Print')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => generatePibPdf(selectedArticle)}
                  className="neu-btn px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 hover:bg-[var(--row-alt)]"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--muted)]" />
                  <span>{t('Save PDF')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="neu-btn-navy px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1"
                >
                  <X className="w-4 h-4" />
                  <span>{t('Close')}</span>
                </button>
              </div>
            </div>

            {/* Scrollable Gazette Sheet */}
            <div className="pib-gazette-scroll flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-8">
              <div
                className="pib-gazette-sheet w-full max-w-[794px] min-h-[1040px] h-auto mx-auto bg-white text-[#191e28] p-3 sm:p-4 shadow-2xl flex flex-col"
              >
                <div
                  className="pib-gazette-outer border-[2.2px] border-[#0f5757] p-[3.5px] flex-1 flex flex-col min-w-0"
                >
                  <div
                    className="pib-gazette-inner border-[0.8px] border-[#0f5757] px-6 sm:px-10 pt-8 pb-7 flex-1 flex flex-col min-w-0"
                  >
                    {/* Gazette Top Header */}
                    <div className="text-center flex flex-col items-center">
                      {selectedArticle.ministry && (
                        <div
                          className="text-[14px] font-bold uppercase tracking-wide text-[#323c4b] mb-2"
                          style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
                        >
                          {selectedArticle.ministry.toUpperCase()}
                        </div>
                      )}
                      <div
                        className="text-[20px] font-bold text-[#0f5757] leading-tight"
                        style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                      >
                        PRESS INFORMATION BUREAU
                      </div>
                      <div
                        className="text-[12px] text-[#646e7d] mt-1 tracking-wide uppercase"
                        style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
                      >
                        GOVERNMENT OF INDIA
                      </div>
                    </div>

                    {/* Title */}
                    <h1
                      className="text-[21px] sm:text-[22px] font-bold leading-snug text-center text-[#141923] mt-3.5"
                      style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                    >
                      {selectedArticle.title}
                    </h1>

                    {/* Posted Date */}
                    <div
                      className="text-center text-[12px] text-[#646e7d] italic mt-3"
                      style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
                    >
                      {selectedArticle.posted
                        ? /^Posted On:/i.test(selectedArticle.posted)
                          ? selectedArticle.posted
                          : `Posted On: ${selectedArticle.posted}`
                        : `Posted On: ${selectedArticle.date} by PIB Delhi`}
                    </div>

                    {/* Separator */}
                    <div className="w-[72%] h-[1px] bg-[#b5c2cc] mx-auto my-5" />

                    {/* Paragraphs, Inline Images/Diagrams/Charts & Data Tables */}
                    <div
                      className="flex flex-col gap-4 text-[14.5px] leading-[1.55] text-left text-[#191e28] flex-1 min-w-0 break-words"
                      style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                    >
                      {getArticleDisplayBlocks(selectedArticle, true).map((blk, idx) => {
                        if (blk.type === 'image') {
                          return (
                            <figure
                              key={idx}
                              className="my-2 p-2 border border-[#d6dfe4] bg-white flex flex-col items-center gap-1.5 break-inside-avoid"
                            >
                              <img
                                src={getProxiedPibImageUrl(blk.src)}
                                alt={blk.alt || selectedArticle.title}
                                className="max-w-full h-auto max-h-[560px] object-contain mx-auto"
                              />
                              {blk.alt && blk.alt !== '.' && (
                                <figcaption
                                  className="text-[11.5px] text-[#52606d] italic text-center"
                                  style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
                                >
                                  {blk.alt}
                                </figcaption>
                              )}
                            </figure>
                          );
                        }

                        if (blk.type === 'table') {
                          return (
                            <div key={idx} className="my-2 overflow-x-auto break-inside-avoid">
                              <table className="w-full border-collapse text-[12.5px] leading-snug text-left text-[#191e28]">
                                <tbody>
                                  {blk.rows.map((row, rIdx) => {
                                    const isHeader = rIdx === 0 && blk.rows.length > 1;
                                    return (
                                      <tr
                                        key={rIdx}
                                        className={isHeader ? 'bg-[#eef4f4] font-bold' : 'bg-white'}
                                      >
                                        {row.map((cell, cIdx) =>
                                          isHeader ? (
                                            <th
                                              key={cIdx}
                                              className="border border-[#b5c2cc] px-2.5 py-1.5 align-top"
                                            >
                                              {cell}
                                            </th>
                                          ) : (
                                            <td
                                              key={cIdx}
                                              className="border border-[#b5c2cc] px-2.5 py-1.5 align-top"
                                            >
                                              {cell}
                                            </td>
                                          )
                                        )}
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                          );
                        }

                        const para = blk.text;
                        const isStars = /^\*+$/.test(para);

                        if (isStars) {
                          return (
                            <div key={idx} className="text-center font-bold tracking-widest my-1">
                              ***
                            </div>
                          );
                        }

                        return (
                          <p key={idx} className="whitespace-pre-wrap break-words">
                            {para}
                          </p>
                        );
                      })}
                    </div>

                    {/* Motto Footer (Sanskrit only in middle bottom, no extra footer details) */}
                    <div className="mt-12 pt-4 text-center flex items-center justify-center text-[#0f5757]">
                      <span
                        className="text-[16px] font-bold tracking-normal"
                        style={{ fontFamily: '"Noto Sans Devanagari", "Noto Sans", sans-serif' }}
                      >
                        {LBSNAA_MOTTO}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Floating Status Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[var(--cnt-bg)] text-[var(--cnt-fg)] px-4 py-2.5 rounded-xl text-xs font-semibold shadow-xl border border-[var(--line)] flex items-center gap-2 animate-bounce">
          {toastType === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
          {toastType === 'error' && <AlertCircle className="w-4 h-4 text-rose-400" />}
          {toastType === 'info' && <Bookmark className="w-4 h-4 text-sky-400" />}
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
