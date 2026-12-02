# CHANGE Digital Publications — Engagement Module Technical Proposal (Planning Only)

**Status:** Proposal Only (Not Implemented)  
**Target Stack:** React + Vite Frontend, Supabase (Existing Free/Approved Tier — Zero New Paid Services)  
**Scope:** Likes, Moderated Comments, Native/Copy-Link Sharing, and Admin Moderation Dashboard for CHANGE Digital Publications.

---

## 1. Architecture Overview

The Engagement Module will attach cleanly to `BookDetail.jsx` and the future public `BookReader` page without altering book manuscript data (`vedUvachBhag1ReaderData.js`) or `publicationsData.js`. All engagement features should be gated behind a feature flag (`ENABLE_READER_ENGAGEMENT = false`) until approved.

---

## 2. Like System (One Verified Like Per Reader Per Book)

- **Database Table (`publication_likes`):**
  - `id` (`uuid`, primary key)
  - `publication_id` (`text`, e.g., `ved-uvach-bhag-1`)
  - `voter_hash` (`text`, SHA-256 hash of a client-generated anonymous token stored in `localStorage`, combined with a server-side/RPC check or unique constraint `(publication_id, voter_hash)`)
  - `created_at` (`timestamptz`)
- **Uniqueness & Verification:**
  - Unique composite index on `(publication_id, voter_hash)` prevents duplicate likes per browser/reader.
  - UI disables repeat submissions, caches liked state in `localStorage`, and reconciles with the aggregate count fetched from a read-only view or RPC (`get_publication_like_count`).
  - No personal data (email, IP address, or name) is stored for likes.

---

## 3. Comment System (Reader Name, Comment & Admin Moderation)

- **Database Table (`publication_comments`):**
  - `id` (`uuid`, primary key)
  - `publication_id` (`text`, indexed)
  - `reader_name` (`text`, 2–60 chars, trimmed)
  - `comment_body` (`text`, 5–1000 chars, plain text only — no raw HTML)
  - `status` (`text`, enum check: `'pending' | 'approved' | 'rejected'`, default `'pending'`)
  - `created_at` (`timestamptz`)
  - `moderated_at` (`timestamptz`, nullable)
  - `moderated_by` (`uuid`, nullable, references `auth.users`)
- **Moderation Workflow:**
  - Public `SELECT` RLS policy **strictly restricts** anonymous reads to `WHERE status = 'approved'`.
  - Public `INSERT` RLS policy forces `status = 'pending'` so newly submitted comments are **never** visible publicly until approved by an admin.
  - Submission UI displays a clear confirmation: *"Thank you. Your reflection has been submitted for editorial review."*

---

## 4. Share System (Native Share & Copy-Link)

- **Zero-Backend Client Component (`SharePublication.jsx`):**
  - **Primary Action (Mobile / Supported Browsers):** Calls `navigator.share({ title, text, url })` with the book's canonical HashRouter URL (e.g., `https://changefoundation.vercel.app/#/publications/ved-uvach/ved-uvach-bhag-1`).
  - **Fallback Action (Desktop / Unsupported Browsers):** Copies the canonical URL via `navigator.clipboard.writeText(url)` and shows a 2-second `"Link Copied"` confirmation badge.
  - No third-party tracking scripts or social SDKs required.

---

## 5. Admin Dashboard (Comment Moderation)

- **Protected Route:** `/#/admin/publications-moderation` (`<meta name="robots" content="noindex, nofollow" />`).
- **Authentication:** Uses Supabase Auth (email/password login restricted to designated Foundation moderator accounts).
- **Capabilities:**
  - Filter comments by `Pending`, `Approved`, and `Rejected`, and by book (`publication_id`).
  - One-click **Approve**, **Reject**, or **Delete** actions backed by Supabase RLS (`auth.role() = 'authenticated'` + moderator allowlist/claim check).
  - Live pending count badge and audit timestamps (`moderated_at`, `moderated_by`).

---

## 6. Reader Privacy & Anti-Spam Protections

- **No PII Collection:** Comments require only a display name and comment text (no email/phone fields); likes use an opaque random `voter_hash`.
- **Bot & Spam Prevention (Consistent with `Contact.jsx`):**
  - Invisible honeypot field (rejects automated bot submissions silently).
  - Minimum/maximum character validation and whitespace trimming.
  - Client-side submission cooldown (e.g., 60 seconds between comments) plus optional Supabase Edge Function / Postgres trigger rate-limiting by time window.
- **XSS Safety:** Render all `reader_name` and `comment_body` values as plain text in React JSX (never `dangerouslySetInnerHTML`).
- **Security Headers:** Existing `vercel.json` and `public/_headers` CSP (`connect-src 'self' https: wss:`) already permit Supabase HTTPS calls without weakening CSP.
