import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Download,
    ExternalLink,
    Hash,
    Globe,
    Calendar,
    Building2,
    FileText,
    Info,
    MapPin,
    Share2,
    Check
} from 'lucide-react';
import {
    getPublicationById,
    getAuthorById,
    getCollectionById,
    PUBLICATION_STATUSES,
} from '../data/publicationsData';
import BookCover from '../components/publications/BookCover';
import StatusBadge from '../components/publications/StatusBadge';

const BookDetail = () => {
    const { collectionId, bookId } = useParams();
    const [copiedLink, setCopiedLink] = useState(false);
    const book = getPublicationById(bookId);
    const collection = getCollectionById(book ? book.collectionId : collectionId);
    const author = book ? getAuthorById(book.authorId) : null;

    if (!book || (collectionId && book.collectionId !== collectionId)) {
        return (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
                <Helmet>
                    <title>Publication Not Found | CHANGE Digital Publications</title>
                </Helmet>
                <h1 className="text-3xl font-bold text-gray-900">Publication Not Found</h1>
                <p className="text-gray-600">
                    The requested publication record could not be found in the CHANGE Digital Publications catalog.
                </p>
                <Link
                    to="/publications"
                    className="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Return to Publications
                </Link>
            </div>
        );
    }

    const canonicalUrl = `https://www.changefoundation.in/publications/${book.collectionId}/${book.id}`;

    return (
        <div className="bg-stone-50/60 min-h-screen py-10 sm:py-14">
            <Helmet>
                <title>{book.title} | CHANGE Digital Publications</title>
                <meta
                    name="description"
                    content={`${book.title} by ${author?.name || 'CHANGE Foundation'} — ${book.description}`}
                />
                <link rel="canonical" href={canonicalUrl} />
                <meta property="og:title" content={`${book.title} | CHANGE Digital Publications`} />
                <meta property="og:description" content={book.description} />
                <meta property="og:type" content="book" />
                <meta property="og:url" content={canonicalUrl} />
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'Book',
                        name: book.title,
                        isbn: book.isbn,
                        inLanguage: book.language,
                        bookFormat: 'https://schema.org/EBook',
                        ...(book.publicationDate ? { datePublished: book.publicationDate } : {}),
                        author: {
                            '@type': 'Person',
                            name: author?.name || 'Ved Kishor Rayal',
                        },
                        publisher: {
                            '@type': 'Organization',
                            name: book.publisher,
                        },
                    })}
                </script>
            </Helmet>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                {/* Breadcrumbs */}
                <nav aria-label="Breadcrumb">
                    <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500">
                        <li>
                            <Link to="/publications" className="hover:text-primary-700 font-medium">
                                Publications
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        {collection && (
                            <>
                                <li>
                                    <Link
                                        to={`/publications/${collection.id}`}
                                        className="hover:text-primary-700 font-medium"
                                    >
                                        {collection.title}
                                    </Link>
                                </li>
                                <li aria-hidden="true">/</li>
                            </>
                        )}
                        <li className="text-gray-900 font-semibold">{book.title}</li>
                    </ol>
                </nav>

                {/* Main Book Showcase */}
                <article className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        {/* Cover Column */}
                        <div className="lg:col-span-4 max-w-[300px] mx-auto lg:mx-0 w-full space-y-4">
                            <BookCover
                                coverImage={book.coverImage}
                                title={book.title}
                                partLabel={book.partLabel}
                                authorName={author ? author.name : 'CHANGE Author'}
                                seriesTitle={collection ? collection.title : 'CHANGE Digital'}
                                publicationId={book.id}
                                size="lg"
                            />
                            <div className="flex items-center justify-center">
                                <StatusBadge status={book.status} />
                            </div>
                        </div>

                        {/* Metadata & Actions Column */}
                        <div className="lg:col-span-8 space-y-6">
                            <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    {book.partLabel && (
                                        <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-md">
                                            {book.partLabel}
                                        </span>
                                    )}
                                    <span className="text-xs font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-md">
                                        {book.category}
                                    </span>
                                </div>
                                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                                    {book.title}
                                </h1>
                                {book.englishTitle && (
                                    <p className="text-sm text-gray-500 font-medium">
                                        {book.englishTitle}
                                    </p>
                                )}
                                <p className="text-base text-gray-700 font-medium pt-1">
                                    By <span className="text-gray-900 font-semibold">{author?.name}</span>
                                </p>
                            </div>

                            {/* Book Description */}
                            <div className="prose prose-stone max-w-none">
                                <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">
                                    About This Work
                                </h2>
                                <p className="text-gray-700 leading-relaxed text-base">
                                    {book.description}
                                </p>
                            </div>

                            {/* Bibliographic Details */}
                            <div className="bg-stone-50 rounded-2xl border border-stone-200 p-5 sm:p-6">
                                <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
                                    Bibliographic &amp; Edition Details
                                </h2>
                                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                                    <div className="flex items-start space-x-2.5">
                                        <Globe className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                                        <div>
                                            <dt className="text-xs text-gray-500">Language</dt>
                                            <dd className="font-semibold text-gray-900">{book.language}</dd>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-2.5">
                                        <BookOpen className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                                        <div>
                                            <dt className="text-xs text-gray-500">Category</dt>
                                            <dd className="font-semibold text-gray-900">{book.category}</dd>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-2.5">
                                        <Hash className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                                        <div>
                                            <dt className="text-xs text-gray-500">
                                                {book.status === PUBLICATION_STATUSES.ISBN_APPLIED
                                                    ? 'ISBN (Applied)'
                                                    : book.status === PUBLICATION_STATUSES.ISBN_ALLOTTED
                                                      ? 'ISBN Allotted'
                                                      : 'ISBN'}
                                            </dt>
                                            <dd className="font-mono font-semibold text-gray-900">
                                                {book.isbn || 'Pending Application'}
                                            </dd>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-2.5">
                                        <FileText className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                                        <div>
                                            <dt className="text-xs text-gray-500">Digital Format</dt>
                                            <dd className="font-semibold text-gray-900">{book.format}</dd>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-2.5">
                                        <Calendar className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                                        <div>
                                            <dt className="text-xs text-gray-500">Publication Date</dt>
                                            <dd className="font-semibold text-gray-900">
                                                {book.publicationDate || 'To Be Announced'}
                                            </dd>
                                        </div>
                                    </div>
                                    <div className="flex items-start space-x-2.5">
                                        <Building2 className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                                        <div>
                                            <dt className="text-xs text-gray-500">Publisher</dt>
                                            <dd className="font-semibold text-gray-900">
                                                {book.publisher}
                                                <span className="block text-xs font-normal text-gray-500">
                                                    Public Brand: {book.publicBrand} · Digital Production: {book.digitalPublishing}
                                                </span>
                                            </dd>
                                        </div>
                                    </div>
                                </dl>
                            </div>

                            {/* Conditional Reading & Download Actions (only rendered when authorized URLs exist) */}
                            {(book.readingUrl || book.downloadUrl) ? (
                                <div className="flex flex-wrap items-center gap-3 pt-2">
                                    {book.readingUrl && (
                                        book.readingUrl.startsWith('/') ? (
                                            <Link
                                                to={book.readingUrl}
                                                className="inline-flex items-center px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm transition-colors shadow-xs"
                                            >
                                                <BookOpen className="w-4 h-4 mr-2" />
                                                Read Online / ऑनलाइन पढ़ें
                                                <ArrowRight className="w-4 h-4 ml-2" />
                                            </Link>
                                        ) : (
                                            <a
                                                href={book.readingUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm transition-colors shadow-xs"
                                            >
                                                <BookOpen className="w-4 h-4 mr-2" />
                                                Read Online / ऑनलाइन पढ़ें
                                                <ExternalLink className="w-4 h-4 ml-2" />
                                            </a>
                                        )
                                    )}
                                    {book.downloadUrl && (
                                        <a
                                            href={book.downloadUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center px-6 py-3 rounded-xl bg-stone-900 hover:bg-black text-white font-semibold text-sm transition-colors shadow-xs"
                                        >
                                            <Download className="w-4 h-4 mr-2" />
                                            Download PDF
                                        </a>
                                    )}
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            const url = window.location.href;
                                            try {
                                                if (navigator.share) {
                                                    await navigator.share({
                                                        title: `${book.title} | CHANGE Digital Publications`,
                                                        url,
                                                    });
                                                    return;
                                                }
                                            } catch {
                                                // fallback to clipboard
                                            }
                                            try {
                                                await navigator.clipboard.writeText(url);
                                                setCopiedLink(true);
                                                setTimeout(() => setCopiedLink(false), 2000);
                                            } catch {
                                                // ignore
                                            }
                                        }}
                                        className="inline-flex items-center px-4 py-3 rounded-xl border border-stone-300 hover:bg-stone-100 text-gray-700 font-medium text-sm transition-colors cursor-pointer"
                                    >
                                        {copiedLink ? (
                                            <>
                                                <Check className="w-4 h-4 mr-1.5 text-primary-600" />
                                                Link Copied
                                            </>
                                        ) : (
                                            <>
                                                <Share2 className="w-4 h-4 mr-1.5" />
                                                Share
                                            </>
                                        )}
                                    </button>
                                </div>
                            ) : (
                                <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 flex items-start space-x-3 text-sm text-sky-900">
                                    <Info className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-semibold">Digital Edition In Preparation</p>
                                        <p className="text-sky-800 text-xs sm:text-sm mt-0.5 leading-relaxed">
                                            Current status: <strong>{book.status}</strong>. Authorized online reading and PDF download links will be published here once editorial review and digital formatting are completed.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </article>

                {/* Author Introduction */}
                {author && (
                    <section
                        aria-labelledby="author-intro-heading"
                        className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start"
                    >
                        {author.photograph ? (
                            <img
                                src={author.photograph}
                                alt={author.name}
                                className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-stone-200"
                            />
                        ) : (
                            <div
                                className="w-20 h-20 rounded-2xl bg-primary-900 text-amber-300 flex items-center justify-center font-serif font-bold text-2xl shrink-0 border border-primary-800"
                                aria-hidden="true"
                            >
                                {author.name
                                    .split(' ')
                                    .map((n) => n[0])
                                    .slice(0, 2)
                                    .join('')}
                            </div>
                        )}
                        <div className="space-y-2 flex-1">
                            <span className="text-xs font-bold uppercase tracking-wider text-primary-700">
                                Author Introduction
                            </span>
                            <h2 id="author-intro-heading" className="text-xl font-bold text-gray-900">
                                {author.name}
                            </h2>
                            <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                                <span className="inline-flex items-center">
                                    <MapPin className="w-3.5 h-3.5 mr-1 text-primary-600" />
                                    {author.location}
                                </span>
                                <span className="inline-flex items-center">
                                    <Globe className="w-3.5 h-3.5 mr-1 text-primary-600" />
                                    Languages: {author.languages.join(', ')}
                                </span>
                            </div>
                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed pt-1">
                                {author.biography}
                            </p>
                        </div>
                    </section>
                )}

                {/* Back Navigation */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Link
                        to={`/publications/${book.collectionId}`}
                        className="inline-flex items-center text-sm font-semibold text-primary-700 hover:text-primary-800"
                    >
                        <ArrowLeft className="w-4 h-4 mr-1.5" />
                        Back to {collection ? collection.title : 'Collection'}
                    </Link>
                    <Link
                        to="/publications"
                        className="text-sm font-medium text-gray-600 hover:text-gray-900"
                    >
                        All CHANGE Digital Publications
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BookDetail;
