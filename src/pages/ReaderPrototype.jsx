import React from 'react';
import BookReader from './BookReader';

/**
 * Internal Phase 1 Reader Prototype wrapper (noindex, nofollow).
 * Kept separate from the public /read route for internal testing.
 */
const ReaderPrototype = () => (
    <BookReader bookIdProp="ved-uvach-bhag-1" isPrototype={true} />
);

export default ReaderPrototype;
