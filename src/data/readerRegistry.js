import {
    readerBookMeta as bhag1Meta,
    readerSections as bhag1Sections,
} from './vedUvachBhag1ReaderData';
import {
    readerBookMeta as bhag2Meta,
    readerSections as bhag2Sections,
} from './vedUvachBhag2ReaderData';

/**
 * Registry mapping publication IDs to their online reader data modules.
 * Future books can be registered here without modifying BookReader.jsx.
 */
export const readerRegistry = {
    'ved-uvach-bhag-1': {
        meta: bhag1Meta,
        sections: bhag1Sections,
    },
    'ved-uvach-bhag-2': {
        meta: bhag2Meta,
        sections: bhag2Sections,
    },
};

export const getReaderDataByBookId = (bookId) =>
    readerRegistry[bookId] || null;
