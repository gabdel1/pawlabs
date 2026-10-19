# Changelog

## 2026-10-19 — Indexing recovery

Response to the Search Console drop (indexed 345 → 284, impressions −41%,
average position 37.2 → 41.4 over seven days).

### Audit first

The suspected cause — breed pages, roundups or tools accidentally carrying
`noindex` — did not hold. Every `/breeds/*`, every roundup and every `/tools/*`
page returns `index, follow`, verified in the build and live. Only two noindex
rules exist on the site, both deliberate: the 201 quiz result pages and the
embed widget. Search Console's "excluded by noindex" count is the quiz result
pages being recrawled, and will keep climbing toward 201.

The sitemap falling from ~389 to 261 and `/compare` from 64 to 47 were both
deliberate and already approved: 201 quiz result pages excluded from the
sitemap, 27 thin comparisons retired with 301s.

### Fixed

- **The generator was publishing duplicates.** The last three articles were
  re-draws of angles already covered, one with a byte-identical title. The
  planner learned which angles were taken from `content-plan` rows alone, and
  five articles predate that collection. It now also reads the published
  articles themselves. The three duplicates 301 to the originals they
  duplicated; nothing is unpublished or deleted.
- **The sitemap claimed every page changed on every build.** All 261 entries
  carried the build timestamp as `lastmod`. Real dates now come from the CMS
  record, the FAQ file's git history, or the source file's last commit, and
  span nine distinct days instead of one.
- **201 parameter URLs removed.** Breed breadcrumbs linked to `/breeds?type=dog`
  from every breed page, in the visible trail and the BreadcrumbList markup.
  With one species on the site the level said nothing. It returns automatically
  if cat breeds are added.
- **Titles and descriptions rewritten** for the six pages earning impressions
  without clicks: Rottweiler, Jack Russell Terrier, German Shorthaired Pointer,
  Belgian Sheepdog, the puppy weight calculator (its description was 196
  characters and had been truncating since it was written) and the toddlers
  roundup. All titles now 48–56 characters, all descriptions 143–155.
- **Homepage block renamed** from "More comparisons" to "Latest comparisons",
  with published dates on both comparison blocks. The ordering was always
  newest-first; without dates, a block showing items 7–12 looked stale.

### Added

- `scripts/seo-verify.ts` — gates a deploy on the invariants that broke this
  round: nothing indexable is noindexed, every sitemap URL exists and is
  indexable and canonical, canonicals self-reference, no internal link points
  at a retired page.
- `scripts/compute-lastmod.ts` — real modification dates, run in prebuild.
- `deploy/nginx-canonical-host.conf` — **not applied.** Documents the www and
  trailing-slash redirects; both variants currently return 200.

### Counts

|                   | before | after |
|-------------------|--------|-------|
| Indexable pages   | 264    | 261   |
| Noindex pages     | 202    | 202   |
| Sitemap URLs      | 264    | 261   |
| Redirects (301)   | 27     | 30    |
| Redirect chains   | 0      | 0     |
| Sitemap lastmod   | 1 day  | 9 days |

### Still open

- The www and trailing-slash duplicates need the nginx change applied; the
  certificate already covers both names. Likely the bulk of the 78 "alternate
  page with proper canonical tag".
- `/guides` has no index page and returns 404 to anyone trimming the URL.
- `/guides/golden-retriever-essentials` is requested but has never existed in
  this repo; source unknown.
