/**
 * CHANGE Digital Publications — Centralized Data Architecture
 *
 * Designed for future CMS or Supabase integration without UI redesign.
 * Keep ISBN values accurate and never mark a work as "Published" until officially confirmed.
 */

import imgVedUvachCollection from '../assets/images/publications/ved-uvach-collection.jpg';
import imgVedUvachBhag1 from '../assets/images/publications/ved-uvach-bhag-1.jpg';
import imgVedUvachBhag2 from '../assets/images/publications/ved-uvach-bhag-2.jpg';
import imgVedUvachBhag3 from '../assets/images/publications/ved-uvach-bhag-3.jpg';
import imgVedUvachBhag4 from '../assets/images/publications/ved-uvach-bhag-4.jpg';

export const PUBLICATION_STATUSES = {
    IN_PREPARATION: 'In Preparation',
    UNDER_REVIEW: 'Under Review',
    ISBN_APPLIED: 'ISBN Applied',
    ISBN_ALLOTTED: 'ISBN Allotted',
    PUBLISHED: 'Published',
    PRINT_PLANNED: 'Print Edition Planned',
};

/**
 * Feature flag: "Submit Your Work" section on the Publications landing page.
 * Must remain false until approved by the CHANGE Foundation team.
 */
export const ENABLE_WORK_SUBMISSIONS = false;

export const publishingMetadata = {
    initiativeName: 'CHANGE Digital Publications',
    subtitle: 'A Publishing Initiative of CHANGE Foundation',
    tagline: 'Preserving Himalayan Literature, Language and Cultural Expressions.',
    publisher: 'Centre for Himalayan Agriculture and Nature Foundation',
    publicBrand: 'CHANGE Foundation',
    digitalPublishing: 'CHANGE TechLab',
};

/**
 * Authors Registry (keyed / indexed by Author ID for O(1) lookup and CMS readiness)
 */
export const authors = [
    {
        id: 'ved-kishor-rayal',
        name: 'Ved Kishor Rayal',
        biography:
            'Author, poet, and cultural chronicler from Uttarakhand whose writings capture the lived wisdom, Garhwali linguistic heritage, folk rhythms, and everyday humor of the Himalayan hills.',
        photograph: null,
        location: 'Uttarakhand, India',
        languages: ['Garhwali', 'Hindi'],
        publishedWorks: [
            'ved-uvach-bhag-1',
            'ved-uvach-bhag-2',
            'ved-uvach-bhag-3',
            'ved-uvach-bhag-4',
        ],
    },
];

/**
 * Collections Registry
 */
export const collections = [
    {
        id: 'ved-uvach',
        title: 'VED UVACH',
        subtitle: 'वेद उवाच — चार खंडीय साहित्यिक एवं सांस्कृतिक संग्रह',
        category: 'Literature & Creative Expression',
        description:
            'A four-part literary and cultural series by Ved Kishor Rayal bringing together reflective prose, Garhwali poetry, traditional folk-inspired songs, and Himalayan satire in the regional voice of Uttarakhand.',
        coverImage: imgVedUvachCollection,
        authorIds: ['ved-kishor-rayal'],
        publicationIds: [
            'ved-uvach-bhag-1',
            'ved-uvach-bhag-2',
            'ved-uvach-bhag-3',
            'ved-uvach-bhag-4',
        ],
        status: PUBLICATION_STATUSES.ISBN_APPLIED,
        featured: true,
    },
];

/**
 * Publications Registry
 */
export const publications = [
    {
        id: 'ved-uvach-bhag-1',
        partLabel: 'भाग 1',
        title: 'वेद उवाच – बात-विचार',
        englishTitle: 'Ved Uvach – Baat-Vichar',
        authorId: 'ved-kishor-rayal',
        collectionId: 'ved-uvach',
        description:
            'Part 1 of the Ved Uvach series presents thoughtful essays, reflections, and observations rooted in Himalayan society, values, and everyday dialogue.',
        coverImage: imgVedUvachBhag1,
        language: 'Hindi / Garhwali',
        category: 'Prose & Reflections',
        sectionTags: ['books', 'poetry'],
        isbn: '978-81-183986-0-8',
        publisher: publishingMetadata.publisher,
        publicBrand: publishingMetadata.publicBrand,
        digitalPublishing: publishingMetadata.digitalPublishing,
        publicationDate: '30 November 2026',
        format: 'Digital Edition',
        readingUrl: '/publications/ved-uvach/ved-uvach-bhag-1/read',
        downloadUrl: null,
        status: PUBLICATION_STATUSES.ISBN_ALLOTTED,
    },
    {
        id: 'ved-uvach-bhag-2',
        partLabel: 'भाग 2',
        title: 'वेद उवाच – गढ़वाली कविताएँ',
        englishTitle: 'Ved Uvach – Garhwali Kavitaein',
        authorId: 'ved-kishor-rayal',
        collectionId: 'ved-uvach',
        description:
            'Part 2 gathers original Garhwali poems celebrating mountain landscapes, rural resilience, mother-tongue expression, and cultural memory.',
        coverImage: imgVedUvachBhag2,
        language: 'Garhwali / Hindi',
        category: 'Poetry & Literature',
        sectionTags: ['books', 'poetry'],
        isbn: '978-81-183986-1-5',
        publisher: publishingMetadata.publisher,
        publicBrand: publishingMetadata.publicBrand,
        digitalPublishing: publishingMetadata.digitalPublishing,
        publicationDate: null,
        format: 'Digital Edition',
        readingUrl: '/publications/ved-uvach/ved-uvach-bhag-2/read',
        downloadUrl: null,
        status: PUBLICATION_STATUSES.ISBN_APPLIED,
    },
    {
        id: 'ved-uvach-bhag-3',
        partLabel: 'भाग 3',
        title: 'वेद उवाच – गढ़वाली गीत-संग्रह',
        englishTitle: 'Ved Uvach – Garhwali Geet-Sangrah',
        authorId: 'ved-kishor-rayal',
        collectionId: 'ved-uvach',
        description:
            'Part 3 preserves lyrical Garhwali songs inspired by Himalayan folk melodies, seasonal traditions, and community gatherings.',
        coverImage: imgVedUvachBhag3,
        language: 'Garhwali',
        category: 'Folk Songs & Lyrics',
        sectionTags: ['books', 'folk'],
        isbn: '978-81-183986-2-2',
        publisher: publishingMetadata.publisher,
        publicBrand: publishingMetadata.publicBrand,
        digitalPublishing: publishingMetadata.digitalPublishing,
        publicationDate: null,
        format: 'Digital Edition',
        readingUrl: null,
        downloadUrl: null,
        status: PUBLICATION_STATUSES.ISBN_APPLIED,
    },
    {
        id: 'ved-uvach-bhag-4',
        partLabel: 'भाग 4',
        title: 'वेद उवाच – हैंसारोळी',
        englishTitle: 'Ved Uvach – Hainsaroli',
        authorId: 'ved-kishor-rayal',
        collectionId: 'ved-uvach',
        description:
            'Part 4 brings together Garhwali humor, wit, and cultural satire (हैंसारोळी) reflecting the warmth and storytelling spirit of the hills.',
        coverImage: imgVedUvachBhag4,
        language: 'Garhwali',
        category: 'Folk Humor & Cultural Satire',
        sectionTags: ['books', 'folk'],
        isbn: '978-81-183986-3-9',
        publisher: publishingMetadata.publisher,
        publicBrand: publishingMetadata.publicBrand,
        digitalPublishing: publishingMetadata.digitalPublishing,
        publicationDate: null,
        format: 'Digital Edition',
        readingUrl: null,
        downloadUrl: null,
        status: PUBLICATION_STATUSES.ISBN_APPLIED,
    },
];

// Selector helpers for clean component consumption and easy future API replacement
export const getAuthorById = (authorId) =>
    authors.find((author) => author.id === authorId) || null;

export const getCollectionById = (collectionId) =>
    collections.find((collection) => collection.id === collectionId) || null;

export const getPublicationsByCollection = (collectionId) =>
    publications.filter((pub) => pub.collectionId === collectionId);

export const getPublicationsByAuthor = (authorId) =>
    publications.filter((pub) => pub.authorId === authorId);

export const getPublicationById = (publicationId) =>
    publications.find((pub) => pub.id === publicationId) || null;

export const getPublishedWorks = () =>
    publications.filter((pub) => pub.status === PUBLICATION_STATUSES.PUBLISHED);
