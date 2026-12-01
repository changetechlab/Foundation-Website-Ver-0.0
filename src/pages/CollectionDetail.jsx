import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Building2, Cpu, User, Globe } from 'lucide-react';
import {
    getCollectionById,
    getPublicationsByCollection,
    getAuthorById,
    publishingMetadata,
} from '../data/publicationsData';
import BookCard from '../components/publications/BookCard';
import StatusBadge from '../components/publications/StatusBadge';

const CollectionDetail = () => {
    const { collectionId } = useParams();
    const collection = getCollectionById(collectionId);

    if (!collection) {
        return (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
                <Helmet>
                    <title>Collection Not Found | CHANGE Digital Publications</title>
                </Helmet>
                <h1 className="text-3xl font-bold text-gray-900">Collection Not Found</h1>
                <p className="text-gray-600">
                    The publication collection you are looking for is not available in our catalog.
                </p>
                <Link
                    to="/publications"
                    className="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to CHANGE Digital Publications
                </Link>
            </div>
        );
    }

    const collectionBooks = getPublicationsByCollection(collection.id);
    const primaryAuthor = getAuthorById(collection.authorIds[0]);

    return (
        <div className="bg-stone-50/60 min-h-screen">
            <Helmet>
                <title>{collection.title} | CHANGE Digital Publications</title>
                <meta
                    name="description"
                    content={`${collection.title} (${collection.category}) by ${primaryAuthor?.name || 'CHANGE Foundation'} — ${collection.description}`}
                />
                <link
                    rel="canonical"
                    href={`https://www.changefoundation.in/publications/${collection.id}`}
                />
                <meta
                    property="og:title"
                    content={`${collection.title} | CHANGE Digital Publications`}
                />
                <meta property="og:description" content={collection.description} />
                <meta property="og:type" content="book" />
                <meta
                    property="og:url"
                    content={`https://www.changefoundation.in/publications/${collection.id}`}
                />
            </Helmet>

            {/* Breadcrumb & Header */}
            <section className="bg-white border-b border-stone-200 py-10 sm:py-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <nav aria-label="Breadcrumb" className="mb-6">
                        <ol className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500">
                            <li>
                                <Link to="/publications" className="hover:text-primary-700 font-medium">
                                    Publications
                                </Link>
                            </li>
                            <li aria-hidden="true">/</li>
                            <li className="text-gray-900 font-semibold">{collection.title}</li>
                        </ol>
                    </nav>

                    <div className="max-w-4xl space-y-4">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full">
                                {collection.category}
                            </span>
                            <StatusBadge status={collection.status} />
                        </div>

                        <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
                            {collection.title}
                        </h1>
                        {collection.subtitle && (
                            <p className="text-base sm:text-lg text-primary-800 font-medium">
                                {collection.subtitle}
                            </p>
                        )}
                        <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                            {collection.description}
                        </p>
                    </div>

                    {/* Imprint & Attribution Bar */}
                    <div className="mt-8 pt-6 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-start space-x-3">
                            <User className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                            <div>
                                <span className="text-xs text-gray-500 block">Author</span>
                                <span className="font-semibold text-gray-900">
                                    {primaryAuthor ? primaryAuthor.name : 'Ved Kishor Rayal'}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <Building2 className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                            <div>
                                <span className="text-xs text-gray-500 block">Publisher</span>
                                <span className="font-semibold text-gray-900">
                                    {publishingMetadata.publisher}
                                </span>
                                <span className="text-xs text-gray-500 block">
                                    Public Brand: {publishingMetadata.publicBrand}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <Cpu className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                            <div>
                                <span className="text-xs text-gray-500 block">Digital Publishing</span>
                                <span className="font-semibold text-gray-900">
                                    {publishingMetadata.digitalPublishing}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <Globe className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" />
                            <div>
                                <span className="text-xs text-gray-500 block">Languages</span>
                                <span className="font-semibold text-gray-900">
                                    {primaryAuthor ? primaryAuthor.languages.join(' / ') : 'Garhwali / Hindi'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Volumes Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                        <BookOpen className="w-6 h-6 mr-2.5 text-primary-600" />
                        Collection Volumes ({collectionBooks.length})
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {collectionBooks.map((book) => (
                        <BookCard key={book.id} publication={book} />
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t border-stone-200 flex justify-between items-center">
                    <Link
                        to="/publications"
                        className="inline-flex items-center text-sm font-semibold text-primary-700 hover:text-primary-800"
                    >
                        <ArrowLeft className="w-4 h-4 mr-1.5" />
                        Back to All Publications
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default CollectionDetail;
