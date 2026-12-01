import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Globe, Hash } from 'lucide-react';
import BookCover from './BookCover';
import StatusBadge from './StatusBadge';
import { getAuthorById, getCollectionById } from '../../data/publicationsData';

const BookCard = ({ publication }) => {
    const author = getAuthorById(publication.authorId);
    const collection = getCollectionById(publication.collectionId);
    const detailPath = `/publications/${publication.collectionId}/${publication.id}`;

    return (
        <article className="bg-white rounded-2xl border border-stone-200 shadow-xs hover:shadow-md hover:border-primary-300 transition-all duration-300 flex flex-col overflow-hidden group">
            {/* Cover */}
            <Link to={detailPath} className="p-5 pb-0 block" aria-label={`View details for ${publication.title}`}>
                <div className="transform transition-transform duration-300 group-hover:-translate-y-1">
                    <BookCover
                        coverImage={publication.coverImage}
                        title={publication.title}
                        partLabel={publication.partLabel}
                        authorName={author ? author.name : 'CHANGE Author'}
                        seriesTitle={collection ? collection.title : 'CHANGE Digital'}
                        publicationId={publication.id}
                    />
                </div>
            </Link>

            {/* Metadata */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-md">
                            {publication.category}
                        </span>
                        <StatusBadge status={publication.status} />
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-primary-700 transition-colors">
                        <Link to={detailPath}>{publication.title}</Link>
                    </h3>

                    <p className="text-sm text-gray-600 font-medium">
                        By {author ? author.name : 'CHANGE Contributor'}
                    </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-stone-100 text-xs text-gray-600">
                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center text-gray-500">
                            <Globe className="w-3.5 h-3.5 mr-1.5 text-primary-600" />
                            Language
                        </span>
                        <span className="font-medium text-gray-800">{publication.language}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center text-gray-500">
                            <Hash className="w-3.5 h-3.5 mr-1.5 text-primary-600" />
                            ISBN
                        </span>
                        <span className="font-mono text-gray-800 font-medium">{publication.isbn || 'Pending'}</span>
                    </div>
                </div>

                <Link
                    to={detailPath}
                    className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-xl bg-primary-50 hover:bg-primary-600 text-primary-800 hover:text-white font-semibold text-sm transition-colors border border-primary-200 hover:border-primary-600"
                >
                    <BookOpen className="w-4 h-4 mr-2" />
                    Read / View Details
                    <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
            </div>
        </article>
    );
};

export default BookCard;
