import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import {
    BookOpen,
    Bookmark,
    BookmarkCheck,
    ChevronLeft,
    ChevronRight,
    List,
    Maximize2,
    Minimize2,
    Search,
    Sun,
    Moon,
    ScrollText,
    X,
    ArrowLeft,
    Minus,
    Plus,
    FlaskConical,
    Share2,
    Check
} from 'lucide-react';
import { getReaderDataByBookId } from '../data/readerRegistry';
import { getPublicationById } from '../data/publicationsData';
import '../styles/reader.css';

const THEMES = [
    { id: 'light', label: 'Paper', icon: Sun },
    { id: 'sepia', label: 'Sepia', icon: ScrollText },
    { id: 'dark', label: 'Night', icon: Moon },
];

const BookReader = ({ bookIdProp = null, isPrototype = false }) => {
    const params = useParams();
    const resolvedBookId = bookIdProp || params.bookId;
    const collectionId = params.collectionId || 'ved-uvach';

    const readerData = getReaderDataByBookId(resolvedBookId);
    const publicationRecord = getPublicationById(resolvedBookId);

    const STORAGE_KEYS = useMemo(
        () => {
            const keySuffix = resolvedBookId === 'ved-uvach-bhag-1' ? 'ved_uvach_bhag_1' : resolvedBookId;
            return {
                BOOKMARK: `change_reader_bookmark_${keySuffix}`,
                LAST_SECTION: `change_reader_last_${keySuffix}`,
                FONT_SIZE: `change_reader_fontsize_${keySuffix}`,
                THEME: `change_reader_theme_${keySuffix}`,
            };
        },
        [resolvedBookId]
    );

    const sections = useMemo(() => readerData?.sections || [], [readerData]);
    const meta = readerData?.meta || null;

    const [currentIndex, setCurrentIndex] = useState(() => {
        if (!sections.length) return 0;
        try {
            const saved = localStorage.getItem(STORAGE_KEYS.LAST_SECTION);
            if (saved) {
                const idx = sections.findIndex((s) => s.id === saved);
                if (idx >= 0) return idx;
            }
        } catch {
            // ignore storage errors
        }
        return 0;
    });

    const [bookmarkedId, setBookmarkedId] = useState(() => {
        try {
            return localStorage.getItem(STORAGE_KEYS.BOOKMARK) || null;
        } catch {
            return null;
        }
    });

    const [fontSize, setFontSize] = useState(() => {
        try {
            const saved = parseInt(localStorage.getItem(STORAGE_KEYS.FONT_SIZE), 10);
            return Number.isFinite(saved) ? Math.min(26, Math.max(15, saved)) : 19;
        } catch {
            return 19;
        }
    });

    const [theme, setTheme] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEYS.THEME);
            return ['light', 'sepia', 'dark'].includes(saved) ? saved : 'light';
        } catch {
            return 'light';
        }
    });

    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isTocOpen, setIsTocOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [copiedShare, setCopiedShare] = useState(false);
    const contentTopRef = useRef(null);
    const rootContainerRef = useRef(null);

    const totalSections = sections.length;
    const currentSection = sections[currentIndex] || sections[0] || null;
    const progressPercent = totalSections
        ? Math.round(((currentIndex + 1) / totalSections) * 100)
        : 0;
    const isCurrentBookmarked = currentSection ? bookmarkedId === currentSection.id : false;

    useEffect(() => {
        if (!currentSection) return;
        try {
            localStorage.setItem(STORAGE_KEYS.LAST_SECTION, currentSection.id);
        } catch {
            // ignore
        }
    }, [currentSection, STORAGE_KEYS.LAST_SECTION]);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEYS.FONT_SIZE, String(fontSize));
        } catch {
            // ignore
        }
    }, [fontSize, STORAGE_KEYS.FONT_SIZE]);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEYS.THEME, theme);
        } catch {
            // ignore
        }
    }, [theme, STORAGE_KEYS.THEME]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
            if (e.key === 'ArrowRight') {
                setCurrentIndex((prev) => Math.min(totalSections - 1, prev + 1));
            } else if (e.key === 'ArrowLeft') {
                setCurrentIndex((prev) => Math.max(0, prev - 1));
            } else if (e.key === 'Escape' && isFullscreen) {
                setIsFullscreen(false);
            }
        };
        const handleFsChange = () => {
            if (!document.fullscreenElement) {
                setIsFullscreen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        document.addEventListener('fullscreenchange', handleFsChange);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('fullscreenchange', handleFsChange);
        };
    }, [isFullscreen, totalSections]);

    useEffect(() => {
        if (contentTopRef.current) {
            contentTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [currentIndex]);

    const filteredSections = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return sections;
        return sections.filter((s) => {
            const plainText = s.html.replace(/<[^>]+>/g, ' ').toLowerCase();
            return s.title.toLowerCase().includes(q) || plainText.includes(q);
        });
    }, [searchQuery, sections]);

    if (!readerData || !meta || !currentSection) {
        return (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
                <Helmet>
                    <title>Reader Unavailable | CHANGE Digital Publications</title>
                </Helmet>
                <h1 className="text-3xl font-bold text-gray-900">Online Reader Not Available</h1>
                <p className="text-gray-600">
                    This publication does not currently have an online reading edition enabled.
                </p>
                <Link
                    to={`/publications/${collectionId}`}
                    className="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Collection
                </Link>
            </div>
        );
    }

    const goToSectionById = (id) => {
        const idx = sections.findIndex((s) => s.id === id);
        if (idx >= 0) {
            setCurrentIndex(idx);
            setIsTocOpen(false);
        }
    };

    const toggleBookmark = () => {
        try {
            if (isCurrentBookmarked) {
                localStorage.removeItem(STORAGE_KEYS.BOOKMARK);
                setBookmarkedId(null);
            } else {
                localStorage.setItem(STORAGE_KEYS.BOOKMARK, currentSection.id);
                setBookmarkedId(currentSection.id);
            }
        } catch {
            // ignore
        }
    };

    const toggleFullscreen = async () => {
        const next = !isFullscreen;
        setIsFullscreen(next);
        try {
            if (next && rootContainerRef.current?.requestFullscreen) {
                await rootContainerRef.current.requestFullscreen();
            } else if (!next && document.fullscreenElement) {
                await document.exitFullscreen();
            }
        } catch {
            // Fallback to CSS fixed full-viewport mode
        }
    };

    const handleShareReader = async () => {
        const shareUrl = window.location.href;
        const shareTitle = `${meta.title} — CHANGE Digital Publications`;
        try {
            if (navigator.share) {
                await navigator.share({
                    title: shareTitle,
                    text: `${meta.title} by ${meta.author}`,
                    url: shareUrl,
                });
                return;
            }
        } catch {
            // User cancelled or native share unsupported; fall back to clipboard
        }
        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopiedShare(true);
            setTimeout(() => setCopiedShare(false), 2000);
        } catch {
            // ignore clipboard failure
        }
    };

    const handleArticleClick = (e) => {
        const anchor = e.target.closest('a[data-goto]');
        if (anchor) {
            e.preventDefault();
            goToSectionById(anchor.getAttribute('data-goto'));
        }
    };

    const bookmarkedSection = bookmarkedId
        ? sections.find((s) => s.id === bookmarkedId)
        : null;

    const backToBookPath = `/publications/${publicationRecord?.collectionId || collectionId}/${resolvedBookId}`;
    const statusLabel = publicationRecord?.status || 'ISBN Applied';

    return (
        <div
            ref={rootContainerRef}
            data-theme={theme}
            className={`ved-reader-root ${
                isFullscreen
                    ? 'fixed inset-0 z-50 overflow-y-auto ved-reader-surface'
                    : 'min-h-screen ved-reader-surface'
            }`}
        >
            <Helmet>
                <title>
                    {isPrototype
                        ? `Online Reader Prototype — ${meta.title} | CHANGE Digital Publications`
                        : `${meta.title} — Read Online | CHANGE Digital Publications`}
                </title>
                {isPrototype ? (
                    <meta name="robots" content="noindex, nofollow" />
                ) : (
                    <>
                        <meta
                            name="description"
                            content={`Read ${meta.title} (${meta.subtitle}) by ${meta.author} online. Published by Centre for Himalayan Agriculture and Nature Foundation (CHANGE Foundation).`}
                        />
                        <meta property="og:title" content={`${meta.title} | CHANGE Digital Publications`} />
                        <meta
                            property="og:description"
                            content={`${meta.subtitle} by ${meta.author}. Read online via CHANGE Digital Publications.`}
                        />
                        <meta property="og:type" content="book" />
                        <script type="application/ld+json">
                            {JSON.stringify({
                                '@context': 'https://schema.org',
                                '@type': 'Book',
                                name: meta.title,
                                isbn: meta.isbn,
                                inLanguage: publicationRecord?.language || 'Hindi / Garhwali',
                                bookFormat: 'https://schema.org/EBook',
                                ...(publicationRecord?.publicationDate
                                    ? { datePublished: publicationRecord.publicationDate }
                                    : {}),
                                author: {
                                    '@type': 'Person',
                                    name: meta.author,
                                },
                                publisher: {
                                    '@type': 'Organization',
                                    name: publicationRecord?.publisher || 'Centre for Himalayan Agriculture and Nature Foundation',
                                },
                            })}
                        </script>
                    </>
                )}
            </Helmet>

            {/* Top Context Bar: Internal Prototype Banner OR Clean Public Publication Bar */}
            {isPrototype ? (
                <div className="bg-primary-950 text-stone-200 text-xs px-4 py-2 border-b border-primary-800/60">
                    <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center space-x-2">
                            <FlaskConical className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                            <span>
                                <strong>Phase 1 Reader Prototype (Internal Preview)</strong> · ISBN:{' '}
                                <span className="font-mono">{meta.isbn}</span> · Status: {statusLabel}
                            </span>
                        </div>
                        <Link
                            to={backToBookPath}
                            className="inline-flex items-center text-amber-300 hover:text-amber-200 font-medium"
                        >
                            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                            Back to Book Details
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="bg-primary-950 text-stone-200 text-xs px-4 py-2 border-b border-primary-800/60">
                    <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <Link
                                to={backToBookPath}
                                className="inline-flex items-center text-amber-300 hover:text-amber-200 font-medium"
                            >
                                <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                                Book Details
                            </Link>
                            <span className="text-stone-500 hidden sm:inline">|</span>
                            <span className="hidden sm:inline text-stone-300">
                                CHANGE Foundation · Digital Production: CHANGE TechLab
                            </span>
                            <span className="text-stone-500 hidden md:inline">|</span>
                            <span className="hidden md:inline text-stone-300">
                                ISBN: <span className="font-mono">{meta.isbn}</span> ({statusLabel})
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={handleShareReader}
                            className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-medium cursor-pointer"
                            aria-label="Share or copy reader link"
                        >
                            {copiedShare ? (
                                <>
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    <span className="text-emerald-300">Link Copied</span>
                                </>
                            ) : (
                                <>
                                    <Share2 className="w-3.5 h-3.5" />
                                    <span>Share / Copy Link</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}

            {/* Sticky Reading Progress Bar & Reader Toolbar */}
            <div className="sticky top-0 z-30">
                <div className="h-1 w-full bg-black/10">
                    <div
                        className="h-full bg-amber-500 transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                        aria-hidden="true"
                    />
                </div>

                <header
                    className="border-b px-3 sm:px-6 py-2.5 backdrop-blur-md"
                    style={{
                        backgroundColor: 'var(--r-bg)',
                        borderColor: 'var(--r-line)',
                    }}
                >
                    <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <button
                                type="button"
                                onClick={() => setIsTocOpen(!isTocOpen)}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold lg:hidden cursor-pointer"
                                style={{
                                    backgroundColor: 'var(--r-card)',
                                    borderColor: 'var(--r-line)',
                                    color: 'var(--r-fg)',
                                }}
                                aria-label="Toggle Table of Contents"
                            >
                                <List className="w-4 h-4" />
                                <span>अनुक्रमणिका</span>
                            </button>

                            <img
                                src={meta.coverImage}
                                alt={meta.title}
                                className="w-8 h-11 rounded object-cover border shadow-xs hidden sm:block shrink-0"
                                style={{ borderColor: 'var(--r-line)' }}
                            />
                            <div className="min-w-0">
                                <p
                                    className="text-sm sm:text-base font-bold truncate"
                                    style={{ color: 'var(--r-accent)' }}
                                    lang="hi"
                                >
                                    {meta.title}
                                </p>
                                <p className="text-[11px] truncate opacity-75">
                                    {currentSection.title} · {progressPercent}% ({currentIndex + 1}/{totalSections})
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                            {/* Font size controls */}
                            <div
                                className="inline-flex items-center rounded-lg border overflow-hidden"
                                style={{
                                    backgroundColor: 'var(--r-card)',
                                    borderColor: 'var(--r-line)',
                                }}
                            >
                                <button
                                    type="button"
                                    onClick={() => setFontSize((f) => Math.max(15, f - 1))}
                                    className="px-2 py-1.5 text-xs font-bold hover:opacity-75 cursor-pointer"
                                    aria-label="Decrease font size"
                                    title="Decrease font size"
                                >
                                    <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="px-1.5 text-[11px] font-mono hidden sm:inline">
                                    {fontSize}px
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setFontSize((f) => Math.min(26, f + 1))}
                                    className="px-2 py-1.5 text-xs font-bold hover:opacity-75 cursor-pointer"
                                    aria-label="Increase font size"
                                    title="Increase font size"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {/* Theme switcher */}
                            <div
                                className="hidden sm:inline-flex items-center rounded-lg border p-0.5"
                                style={{
                                    backgroundColor: 'var(--r-card)',
                                    borderColor: 'var(--r-line)',
                                }}
                            >
                                {THEMES.map((t) => {
                                    const Icon = t.icon;
                                    const active = theme === t.id;
                                    return (
                                        <button
                                            key={t.id}
                                            type="button"
                                            onClick={() => setTheme(t.id)}
                                            className={`p-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                                                active ? 'bg-amber-500/20 font-bold' : 'opacity-70 hover:opacity-100'
                                            }`}
                                            aria-label={`${t.label} reading theme`}
                                            title={`${t.label} theme`}
                                        >
                                            <Icon className="w-3.5 h-3.5" />
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Bookmark */}
                            <button
                                type="button"
                                onClick={toggleBookmark}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
                                style={{
                                    backgroundColor: isCurrentBookmarked ? 'rgba(245, 158, 11, 0.18)' : 'var(--r-card)',
                                    borderColor: isCurrentBookmarked ? 'var(--r-gold)' : 'var(--r-line)',
                                    color: 'var(--r-fg)',
                                }}
                                aria-label={isCurrentBookmarked ? 'Remove bookmark' : 'Bookmark this section'}
                                title={isCurrentBookmarked ? 'Bookmarked (click to remove)' : 'Bookmark this section'}
                            >
                                {isCurrentBookmarked ? (
                                    <BookmarkCheck className="w-4 h-4 text-amber-500" />
                                ) : (
                                    <Bookmark className="w-4 h-4" />
                                )}
                                <span className="hidden md:inline">
                                    {isCurrentBookmarked ? 'Bookmarked' : 'Bookmark'}
                                </span>
                            </button>

                            {/* Fullscreen */}
                            <button
                                type="button"
                                onClick={toggleFullscreen}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
                                style={{
                                    backgroundColor: 'var(--r-card)',
                                    borderColor: 'var(--r-line)',
                                    color: 'var(--r-fg)',
                                }}
                                aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
                                title={isFullscreen ? 'Exit Full Screen (Esc)' : 'Full Screen Mode'}
                            >
                                {isFullscreen ? (
                                    <Minimize2 className="w-4 h-4" />
                                ) : (
                                    <Maximize2 className="w-4 h-4" />
                                )}
                                <span className="hidden md:inline">
                                    {isFullscreen ? 'Exit' : 'Full Screen'}
                                </span>
                            </button>
                        </div>
                    </div>
                </header>
            </div>

            {/* Main Reader Layout */}
            <div className="max-w-7xl mx-auto flex relative">
                {isTocOpen && (
                    <div
                        className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                        onClick={() => setIsTocOpen(false)}
                    />
                )}

                <aside
                    aria-label="Table of Contents"
                    className={`${
                        isTocOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                    } fixed lg:sticky top-0 lg:top-16 left-0 z-40 lg:z-10 w-80 lg:w-72 xl:w-80 h-full lg:h-[calc(100vh-4.5rem)] overflow-y-auto border-r p-4 transition-transform duration-200 shrink-0`}
                    style={{
                        backgroundColor: 'var(--r-bg)',
                        borderColor: 'var(--r-line)',
                    }}
                >
                    <div className="flex items-center justify-between mb-3 lg:hidden">
                        <span className="font-bold text-sm" style={{ color: 'var(--r-accent)' }}>
                            अनुक्रमणिका (Contents)
                        </span>
                        <button
                            type="button"
                            onClick={() => setIsTocOpen(false)}
                            className="p-1 rounded-lg"
                            aria-label="Close Table of Contents"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {bookmarkedSection && (
                        <button
                            type="button"
                            onClick={() => goToSectionById(bookmarkedSection.id)}
                            className="w-full mb-3 p-2.5 rounded-xl border text-left text-xs flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                            style={{
                                backgroundColor: 'var(--r-card)',
                                borderColor: 'var(--r-gold)',
                            }}
                        >
                            <BookmarkCheck className="w-4 h-4 text-amber-500 shrink-0" />
                            <div className="min-w-0">
                                <span className="block text-[10px] uppercase font-bold opacity-70">
                                    Saved Bookmark
                                </span>
                                <span className="block font-semibold truncate" lang="hi">
                                    {bookmarkedSection.title}
                                </span>
                            </div>
                        </button>
                    )}

                    <div className="flex sm:hidden items-center gap-1.5 mb-3">
                        {THEMES.map((t) => {
                            const Icon = t.icon;
                            const active = theme === t.id;
                            return (
                                <button
                                    key={t.id}
                                    type="button"
                                    onClick={() => setTheme(t.id)}
                                    className={`flex-1 py-1.5 px-2 rounded-lg border text-xs flex items-center justify-center gap-1 ${
                                        active ? 'font-bold border-amber-500' : 'opacity-75'
                                    }`}
                                    style={{
                                        backgroundColor: 'var(--r-card)',
                                        borderColor: active ? 'var(--r-gold)' : 'var(--r-line)',
                                    }}
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                    <span>{t.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="relative mb-3">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="पुस्तक में खोजें…"
                            aria-label="Search inside book"
                            className="w-full pl-8 pr-3 py-2 rounded-lg border text-xs focus:outline-none"
                            style={{
                                backgroundColor: 'var(--r-card)',
                                borderColor: 'var(--r-line)',
                                color: 'var(--r-fg)',
                            }}
                        />
                    </div>

                    <nav>
                        <ol className="space-y-1">
                            {filteredSections.map((sec) => {
                                const isActive = sec.id === currentSection.id;
                                const isBm = sec.id === bookmarkedId;
                                return (
                                    <li key={sec.id}>
                                        <button
                                            type="button"
                                            onClick={() => goToSectionById(sec.id)}
                                            className={`w-full text-left px-3 py-2 rounded-lg text-xs leading-snug flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                                isActive ? 'font-bold' : 'opacity-85 hover:opacity-100'
                                            }`}
                                            style={{
                                                backgroundColor: isActive ? 'var(--r-card)' : 'transparent',
                                                color: isActive ? 'var(--r-accent)' : 'var(--r-fg)',
                                                borderLeft: isActive
                                                    ? '3px solid var(--r-accent)'
                                                    : '3px solid transparent',
                                            }}
                                            lang="hi"
                                        >
                                            <span className="line-clamp-2">{sec.title}</span>
                                            {isBm && (
                                                <BookmarkCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                            )}
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                    </nav>
                </aside>

                <main className="flex-1 min-w-0 px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
                    <div ref={contentTopRef} className="max-w-2xl mx-auto">
                        <article
                            lang="hi"
                            onClick={handleArticleClick}
                            className="ved-reader-content"
                            style={{ fontSize: `${fontSize}px` }}
                            dangerouslySetInnerHTML={{ __html: currentSection.html }}
                        />

                        <div
                            className="mt-12 pt-6 border-t flex items-center justify-between gap-3"
                            style={{ borderColor: 'var(--r-line)' }}
                        >
                            <button
                                type="button"
                                disabled={currentIndex === 0}
                                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-opacity"
                                style={{
                                    backgroundColor: 'var(--r-card)',
                                    borderColor: 'var(--r-line)',
                                    color: 'var(--r-fg)',
                                }}
                            >
                                <ChevronLeft className="w-4 h-4" />
                                <span>पिछला (Previous)</span>
                            </button>

                            <span className="text-xs font-medium opacity-75 hidden sm:inline">
                                <BookOpen className="w-3.5 h-3.5 inline mr-1" />
                                {currentIndex + 1} / {totalSections}
                            </span>

                            <button
                                type="button"
                                disabled={currentIndex === totalSections - 1}
                                onClick={() =>
                                    setCurrentIndex((prev) => Math.min(totalSections - 1, prev + 1))
                                }
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-opacity"
                                style={{
                                    backgroundColor: 'var(--r-card)',
                                    borderColor: 'var(--r-line)',
                                    color: 'var(--r-fg)',
                                }}
                            >
                                <span>अगला (Next)</span>
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default BookReader;
