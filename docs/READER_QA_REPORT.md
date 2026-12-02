# VED UVACH Part 1 — Online Reader QA & Production Readiness Report

**Book:** वेद उवाच – भाग 1 : बात-विचार (`ved-uvach-bhag-1`)  
**Author:** Ved Kishor Rayal  
**ISBN Status:** `ISBN Applied` (`978-81-183986-0-8`)  
**Prototype Route:** `/#/publications/ved-uvach/ved-uvach-bhag-1/reader-prototype`  
**QA Status:** **PASSED** (Content-Integrity Audit + 11/11 Manual Browser QA Checks Verified by Project Owner)

---

## 1. Content-Integrity Audit Summary

Verified programmatically against `VedUvach_BaatVichar_Web.zip` (kept read-only):

- **Sections:** 29 / 29 sections extracted verbatim in exact spine order (`s-cover` through `s-imprint`).
- **Text Fidelity:** 0 mismatches across all Hindi & Garhwali Devanagari text.
- **Assets:** 9 / 9 asset files (`cover.jpg`, `review.jpg`, `pre.jpg`, `author.jpg`, and 5 WOFF2 fonts: `NSD-Regular`, `NSD-Bold`, `NSL-Regular`, `NSL-Bold`, `ORN`) match original SHA-256 hashes identically.
- **Internal TOC Links:** 0 broken links.

---

## 2. Manual Browser QA Results (11 / 11 PASSED)

Completed by the project owner on the running Vite prototype:

| # | Check | Status |
| :---: | :--- | :---: |
| 1 | Cover image, title (`वेद उवाच — बात-विचार`), and first section render | **PASS** |
| 2 | Major Table of Contents (TOC) entries & in-page TOC links | **PASS** |
| 3 | Previous / Next navigation & keyboard `ArrowLeft` / `ArrowRight` | **PASS** |
| 4 | Hindi & Garhwali search (`पुस्तक में खोजें…`) | **PASS** |
| 5 | `localStorage` bookmark creation & refresh persistence | **PASS** |
| 6 | Adjustable font size (`15px`–`26px`) & Devanagari readability | **PASS** |
| 7 | Paper, Sepia, and Night reading themes | **PASS** |
| 8 | Full-screen reading mode & `Escape` key exit | **PASS** |
| 9 | Reading progress bar & section counter (`XX%`, `X / 29`) | **PASS** |
| 10 | Mobile layout, slide-over TOC drawer, scrolling & theme controls | **PASS** |
| 11 | Browser console, images & Devanagari fonts | **PASS** |

---

## 3. Production Readiness Checklist

- **Prototype Route Isolation:** `/publications/ved-uvach/ved-uvach-bhag-1/reader-prototype` carries `<meta name="robots" content="noindex, nofollow" />` and is not linked from public navigation or `BookDetail.jsx`.
- **No Unapproved Public Links:** `readingUrl` and `downloadUrl` remain `null` in `src/data/publicationsData.js`; no `Read Online` or `Download PDF` buttons are exposed.
- **Accurate ISBN & Status:** All four **VED UVACH** volumes remain at `ISBN Applied` until final allotment and official release confirmation.
- **Deployment Compatibility:** All reader images and WOFF2 fonts are bundled via Vite module imports and relative CSS `url(...)` paths, preserving both Vercel (`/`) and GitHub Pages (`/Foundation-Website-Ver-0.0/`) deployments.

---

## 4. Production Route Recommendation

When the Foundation approves public online reading for **VED UVACH Part 1**:

- **Recommended Public Reader Route:**  
  `/#/publications/:collectionId/:bookId/read`  
  Example for Part 1: `/#/publications/ved-uvach/ved-uvach-bhag-1/read`
- **Integration Pattern:**
  1. Refactor `ReaderPrototype.jsx` into a data-driven `BookReader.jsx` that accepts `bookId` / `collectionId` from `useParams()` and looks up the book's reader module from a registry.
  2. Remove the internal `Phase 1 Reader Prototype` notice banner in the public `BookReader` view while retaining `noindex, nofollow` only on `/reader-prototype` (or retiring `/reader-prototype` once live).
  3. Set `readingUrl: '/publications/ved-uvach/ved-uvach-bhag-1/read'` in `publicationsData.js` (handled via React Router `<Link>` for internal routes so `Read Online` opens inside the CHANGE Foundation website).
  4. Update `BookDetail.jsx` to use `<Link>` when `readingUrl` starts with `/` and `<a target="_blank">` for external URLs.
