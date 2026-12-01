import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
    BookOpen,
    Feather,
    Music,
    Users,
    ArrowRight,
    Sparkles,
    Clock,
    MapPin,
    Globe,
    Library
} from 'lucide-react';
import {
    publishingMetadata,
    authors,
    collections,
    publications,
    getAuthorById,
    getPublishedWorks,
    ENABLE_WORK_SUBMISSIONS,
} from '../data/publicationsData';
import BookCard from '../components/publications/BookCard';
import BookCover from '../components/publications/BookCover';
import StatusBadge from '../components/publications/StatusBadge';

const Publications = () => {
    const featuredCollection = collections.find((c) => c.featured) || collections[0];
    const featuredAuthor = featuredCollection
        ? getAuthorById(featuredCollection.authorIds[0])
        : null;
    const recentlyPublished = getPublishedWorks();
    const booksAndEbooks = publications.filter((p) => p.sectionTags.includes('books'));
    const poetryAndLiterature = publications.filter((p) => p.sectionTags.includes('poetry'));
    const folkAndCultural = publications.filter((p) => p.sectionTags.includes('folk'));

    return (
        <div className="bg-stone-50/60 min-h-screen">
            <Helmet>
                <title>CHANGE Digital Publications | Himalayan Literature &amp; Cultural Publishing</title>
                <meta
                    name="description"
                    content="CHANGE Digital Publications is a publishing initiative of CHANGE Foundation preserving Himalayan literature, Garhwali poetry, folk songs, and cultural expressions from Uttarakhand."
                />
                <link rel="canonical" href="https://www.changefoundation.in/publications" />
                <meta property="og:title" content="CHANGE Digital Publications | CHANGE Foundation" />
                <meta
                    property="og:description"
                    content="Preserving Himalayan Literature, Language and Cultural Expressions. Explore books, poetry, and folk collections from Uttarakhand."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.changefoundation.in/publications" />
            </Helmet>

            {/* Editorial Hero Header */}
            <section className="bg-gradient-to-b from-primary-950 via-primary-900 to-stone-900 text-white py-16 sm:py-20 border-b border-primary-800/40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl space-y-5">
                        <div className="inline-flex items-center space-x-2 text-amber-300 bg-amber-400/10 border border-amber-400/25 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest">
                            <Library className="w-3.5 h-3.5" />
                            <span>{publishingMetadata.subtitle}</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                            {publishingMetadata.initiativeName}
                        </h1>
                        <p className="text-lg sm:text-xl text-primary-100 leading-relaxed font-light">
                            {publishingMetadata.tagline}
                        </p>
                        <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
                            A non-profit digital publishing platform dedicated to books, e-books, poetry, literature, folk songs, plays, and cultural works by authors and folk artists of Uttarakhand.
                        </p>
                        <div className="pt-2 flex flex-wrap gap-3 text-xs text-stone-300">
                            <span className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                                Publisher: <strong className="text-white">{publishingMetadata.publicBrand}</strong>
                            </span>
                            <span className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                                Digital Publishing: <strong className="text-amber-300">{publishingMetadata.digitalPublishing}</strong>
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
                {/* A. Featured Collection */}
                {featuredCollection && (
                    <section aria-labelledby="featured-collection-heading">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                            <div>
                                <div className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-2">
                                    <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                                    Featured Collection
                                </div>
                                <h2 id="featured-collection-heading" className="text-3xl font-bold text-gray-900">
                                    {featuredCollection.title}
                                </h2>
                            </div>
                            <Link
                                to={`/publications/${featuredCollection.id}`}
                                className="inline-flex items-center text-sm font-semibold text-primary-700 hover:text-primary-800 group"
                            >
                                View Full Collection ({featuredCollection.publicationIds.length} Volumes)
                                <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>

                        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
                                <div className="lg:col-span-4 max-w-[260px] mx-auto lg:mx-0 w-full">
                                    <BookCover
                                        coverImage={featuredCollection.coverImage}
                                        title={featuredCollection.title}
                                        partLabel="4 Volumes"
                                        authorName={featuredAuthor ? featuredAuthor.name : 'Ved Kishor Rayal'}
                                        seriesTitle="Inaugural Collection"
                                        publicationId="ved-uvach-bhag-1"
                                        size="lg"
                                    />
                                </div>
                                <div className="lg:col-span-8 space-y-5">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-md">
                                            {featuredCollection.category}
                                        </span>
                                        <StatusBadge status={featuredCollection.status} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                                            {featuredCollection.title}
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-1 font-medium">
                                            {featuredCollection.subtitle}
                                        </p>
                                    </div>
                                    <p className="text-gray-600 leading-relaxed text-base">
                                        {featuredCollection.description}
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-stone-100 text-sm">
                                        <div>
                                            <span className="text-xs text-gray-500 block">Author</span>
                                            <span className="font-semibold text-gray-900">
                                                {featuredAuthor ? featuredAuthor.name : 'Ved Kishor Rayal'}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500 block">Volumes</span>
                                            <span className="font-semibold text-gray-900">
                                                {featuredCollection.publicationIds.length} Books (भाग 1 – भाग 4)
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-xs text-gray-500 block">Languages</span>
                                            <span className="font-semibold text-gray-900">Garhwali &amp; Hindi</span>
                                        </div>
                                    </div>
                                    <div className="pt-2">
                                        <Link
                                            to={`/publications/${featuredCollection.id}`}
                                            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm transition-colors shadow-xs"
                                        >
                                            <BookOpen className="w-4 h-4 mr-2" />
                                            Explore VED UVACH Collection
                                            <ArrowRight className="w-4 h-4 ml-2" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* B. Recently Published */}
                <section aria-labelledby="recently-published-heading">
                    <div className="mb-6">
                        <h2 id="recently-published-heading" className="text-2xl sm:text-3xl font-bold text-gray-900">
                            Recently Published
                        </h2>
                        <p className="text-gray-600 mt-1 text-sm sm:text-base">
                            Confirmed digital editions released under CHANGE Digital Publications.
                        </p>
                    </div>

                    {recentlyPublished.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {recentlyPublished.map((pub) => (
                                <BookCard key={pub.id} publication={pub} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="flex items-start space-x-4">
                                <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-gray-900">
                                        Inaugural Titles Currently in ISBN &amp; Editorial Processing
                                    </h3>
                                    <p className="text-sm text-gray-600 mt-1 leading-relaxed max-w-2xl">
                                        No titles are marked as officially published yet. All four volumes of the inaugural <strong>VED UVACH</strong> collection have allocated ISBNs and are undergoing editorial preparation prior to public release.
                                    </p>
                                </div>
                            </div>
                            <Link
                                to="/publications/ved-uvach"
                                className="inline-flex items-center px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-gray-800 text-sm font-semibold transition-colors shrink-0"
                            >
                                Preview Catalog
                                <ArrowRight className="w-4 h-4 ml-1.5" />
                            </Link>
                        </div>
                    )}
                </section>

                {/* C. Books & E-books */}
                <section aria-labelledby="books-ebooks-heading">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                        <div>
                            <h2 id="books-ebooks-heading" className="text-2xl sm:text-3xl font-bold text-gray-900">
                                Books &amp; E-books
                            </h2>
                            <p className="text-gray-600 mt-1 text-sm sm:text-base">
                                Cataloged volumes, ISBN records, and digital editions in the CHANGE library.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {booksAndEbooks.map((pub) => (
                            <BookCard key={pub.id} publication={pub} />
                        ))}
                    </div>
                </section>

                {/* D. Poetry & Literature + E. Folk & Cultural Publications */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* D. Poetry & Literature */}
                    <section
                        aria-labelledby="poetry-literature-heading"
                        className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 flex flex-col justify-between"
                    >
                        <div>
                            <div className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full mb-3">
                                <Feather className="w-3.5 h-3.5 mr-1.5" />
                                Literary Heritage
                            </div>
                            <h2 id="poetry-literature-heading" className="text-2xl font-bold text-gray-900">
                                Poetry &amp; Literature
                            </h2>
                            <p className="text-sm text-gray-600 mt-2 mb-6">
                                Reflective prose, Garhwali poetry, and contemporary Himalayan literary expression.
                            </p>

                            <div className="space-y-4">
                                {poetryAndLiterature.map((item) => {
                                    const author = getAuthorById(item.authorId);
                                    return (
                                        <Link
                                            key={item.id}
                                            to={`/publications/${item.collectionId}/${item.id}`}
                                            className="block p-4 rounded-2xl border border-stone-200 hover:border-primary-300 hover:bg-primary-50/40 transition-all group"
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <span className="text-xs font-semibold text-primary-700">
                                                        {item.partLabel} · {item.category}
                                                    </span>
                                                    <h3 className="text-base font-bold text-gray-900 group-hover:text-primary-700 mt-0.5">
                                                        {item.title}
                                                    </h3>
                                                    <p className="text-xs text-gray-600 mt-1">
                                                        {author?.name} · {item.language} · ISBN: <span className="font-mono">{item.isbn}</span>
                                                    </p>
                                                </div>
                                                <StatusBadge status={item.status} className="shrink-0" />
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* E. Folk & Cultural Publications */}
                    <section
                        aria-labelledby="folk-cultural-heading"
                        className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 flex flex-col justify-between"
                    >
                        <div>
                            <div className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full mb-3">
                                <Music className="w-3.5 h-3.5 mr-1.5" />
                                Oral &amp; Folk Traditions
                            </div>
                            <h2 id="folk-cultural-heading" className="text-2xl font-bold text-gray-900">
                                Folk &amp; Cultural Publications
                            </h2>
                            <p className="text-sm text-gray-600 mt-2 mb-6">
                                Garhwali folk songs, regional humor, plays, and oral traditions of Uttarakhand.
                            </p>

                            <div className="space-y-4">
                                {folkAndCultural.map((item) => {
                                    const author = getAuthorById(item.authorId);
                                    return (
                                        <Link
                                            key={item.id}
                                            to={`/publications/${item.collectionId}/${item.id}`}
                                            className="block p-4 rounded-2xl border border-stone-200 hover:border-amber-300 hover:bg-amber-50/30 transition-all group"
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <span className="text-xs font-semibold text-amber-800">
                                                        {item.partLabel} · {item.category}
                                                    </span>
                                                    <h3 className="text-base font-bold text-gray-900 group-hover:text-primary-700 mt-0.5">
                                                        {item.title}
                                                    </h3>
                                                    <p className="text-xs text-gray-600 mt-1">
                                                        {author?.name} · {item.language} · ISBN: <span className="font-mono">{item.isbn}</span>
                                                    </p>
                                                </div>
                                                <StatusBadge status={item.status} className="shrink-0" />
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                </div>

                {/* F. Authors & Contributors */}
                <section aria-labelledby="authors-contributors-heading">
                    <div className="mb-8">
                        <div className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full mb-2">
                            <Users className="w-3.5 h-3.5 mr-1.5" />
                            Authors &amp; Contributors
                        </div>
                        <h2 id="authors-contributors-heading" className="text-2xl sm:text-3xl font-bold text-gray-900">
                            Voices of the Himalayas
                        </h2>
                        <p className="text-gray-600 mt-1 text-sm sm:text-base">
                            Writers, poets, and folk artists contributing to regional literary preservation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {authors.map((author) => (
                            <div
                                key={author.id}
                                className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row gap-6 items-start"
                            >
                                {author.photograph ? (
                                    <img
                                        src={author.photograph}
                                        alt={author.name}
                                        className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-stone-200"
                                    />
                                ) : (
                                    <div
                                        className="w-20 h-20 rounded-2xl bg-primary-900 text-amber-300 flex items-center justify-center font-serif font-bold text-2xl shrink-0 border border-primary-800 shadow-xs"
                                        aria-hidden="true"
                                    >
                                        {author.name
                                            .split(' ')
                                            .map((n) => n[0])
                                            .slice(0, 2)
                                            .join('')}
                                    </div>
                                )}

                                <div className="space-y-3 flex-1">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">{author.name}</h3>
                                        <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-1">
                                            <span className="inline-flex items-center">
                                                <MapPin className="w-3.5 h-3.5 mr-1 text-primary-600" />
                                                {author.location}
                                            </span>
                                            <span className="inline-flex items-center">
                                                <Globe className="w-3.5 h-3.5 mr-1 text-primary-600" />
                                                {author.languages.join(', ')}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {author.biography}
                                    </p>
                                    <div className="pt-1">
                                        <Link
                                            to="/publications/ved-uvach"
                                            className="inline-flex items-center text-sm font-semibold text-primary-700 hover:text-primary-800"
                                        >
                                            View {author.publishedWorks.length} Cataloged Works
                                            <ArrowRight className="w-4 h-4 ml-1" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* G. Submit Your Work (Displayed only when approved by Foundation team) */}
                {ENABLE_WORK_SUBMISSIONS && (
                    <section
                        aria-labelledby="submit-work-heading"
                        className="bg-primary-900 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
                    >
                        <div className="space-y-2">
                            <h2 id="submit-work-heading" className="text-2xl font-bold">
                                Submit Your Work
                            </h2>
                            <p className="text-primary-100 text-sm sm:text-base max-w-xl">
                                Share manuscripts, regional poetry, folk songs, or cultural documentation with the CHANGE Digital Publications editorial team.
                            </p>
                        </div>
                        <Link
                            to="/contact"
                            className="inline-flex items-center px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm transition-colors shrink-0"
                        >
                            Contact Editorial Team
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </section>
                )}
            </div>
        </div>
    );
};

export default Publications;
