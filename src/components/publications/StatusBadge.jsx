import React from 'react';
import { PUBLICATION_STATUSES } from '../../data/publicationsData';

const STATUS_STYLES = {
    [PUBLICATION_STATUSES.IN_PREPARATION]:
        'bg-stone-100 text-stone-700 border-stone-300',
    [PUBLICATION_STATUSES.UNDER_REVIEW]:
        'bg-amber-50 text-amber-800 border-amber-200',
    [PUBLICATION_STATUSES.ISBN_APPLIED]:
        'bg-sky-50 text-sky-800 border-sky-200',
    [PUBLICATION_STATUSES.ISBN_ALLOTTED]:
        'bg-teal-50 text-teal-800 border-teal-200',
    [PUBLICATION_STATUSES.PUBLISHED]:
        'bg-primary-50 text-primary-800 border-primary-200',
    [PUBLICATION_STATUSES.PRINT_PLANNED]:
        'bg-purple-50 text-purple-800 border-purple-200',
};

const StatusBadge = ({ status, className = '' }) => {
    const style =
        STATUS_STYLES[status] || 'bg-gray-100 text-gray-700 border-gray-200';

    return (
        <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style} ${className}`}
        >
            <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-75" />
            {status}
        </span>
    );
};

export default StatusBadge;
