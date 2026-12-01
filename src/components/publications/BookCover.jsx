import React from 'react';

const COVER_PALETTES = {
    'ved-uvach-bhag-1': 'from-emerald-950 via-primary-900 to-stone-900 border-amber-400/30',
    'ved-uvach-bhag-2': 'from-stone-900 via-emerald-950 to-primary-950 border-emerald-400/30',
    'ved-uvach-bhag-3': 'from-teal-950 via-stone-900 to-emerald-950 border-amber-300/30',
    'ved-uvach-bhag-4': 'from-stone-950 via-primary-950 to-amber-950 border-amber-400/35',
};

/**
 * Editorial Book Cover
 * Renders the provided cover image if available, or a literary typographic
 * book cover with Himalayan ridge motif and imprint metadata.
 */
const BookCover = ({
    coverImage,
    title,
    partLabel,
    authorName,
    seriesTitle = 'VED UVACH',
    publicationId,
    size = 'md',
}) => {
    if (coverImage) {
        return (
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-100 shadow-sm">
                <img
                    src={coverImage}
                    alt={`${title} — Book Cover`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                />
            </div>
        );
    }

    const palette =
        COVER_PALETTES[publicationId] ||
        'from-primary-950 via-stone-900 to-emerald-950 border-amber-400/30';

    const titleSizeClass =
        size === 'lg'
            ? 'text-xl sm:text-2xl'
            : 'text-base sm:text-lg';

    return (
        <div
            className={`relative aspect-[3/4] w-full rounded-xl bg-gradient-to-br ${palette} text-stone-100 p-5 sm:p-6 flex flex-col justify-between overflow-hidden shadow-md border`}
            role="img"
            aria-label={`Editorial book cover for ${title}${partLabel ? ` (${partLabel})` : ''} by ${authorName}`}
        >
            {/* Subtle book spine groove */}
            <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/45 via-white/10 to-transparent pointer-events-none" />

            {/* Decorative inner frame */}
            <div className="absolute inset-3 rounded-lg border border-amber-300/20 pointer-events-none" />

            {/* Top imprint header */}
            <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-amber-300/90 font-semibold pl-1">
                <span>{seriesTitle}</span>
                {partLabel && (
                    <span className="px-2 py-0.5 rounded bg-amber-400/15 border border-amber-300/30 text-amber-200 tracking-normal">
                        {partLabel}
                    </span>
                )}
            </div>

            {/* Center title block */}
            <div className="relative z-10 my-auto py-4 pl-1 space-y-2.5">
                <div className="w-8 h-0.5 bg-amber-400/70 rounded-full" />
                <h4 className={`font-serif font-bold leading-snug text-white ${titleSizeClass}`}>
                    {title}
                </h4>
                <p className="text-xs text-stone-300 font-medium tracking-wide">
                    {authorName}
                </p>
            </div>

            {/* Himalayan silhouette & publisher footer */}
            <div className="relative z-10 pt-3 border-t border-white/10 pl-1">
                <svg
                    viewBox="0 0 200 28"
                    className="w-full h-5 text-amber-200/20 mb-2"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M0 28 L32 10 L58 20 L92 4 L126 18 L156 8 L200 24 L200 28 Z" />
                </svg>
                <div className="flex items-center justify-between text-[9px] uppercase tracking-widest text-stone-400">
                    <span>CHANGE Publications</span>
                    <span>Uttarakhand</span>
                </div>
            </div>
        </div>
    );
};

export default BookCover;
