import { readerBookMeta, readerSections } from './vedUvachBhag1ReaderData';

/**
 * Registry mapping publication IDs to their online reader data modules.
 * Future books can be registered here without modifying BookReader.jsx.
 */
export const readerRegistry = {
    'ved-uvach-bhag-1': {
        meta: readerBookMeta,
        sections: readerSections,
    },
};

export const getReaderDataByBookId = (bookId) =>
    readerRegistry[bookId] || null;
