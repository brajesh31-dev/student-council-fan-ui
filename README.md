# Even the Student Council Has Its Holes! – Unofficial Fan UI

25 independent functional fictional school council, stationery, festival, library, and puzzle instruments. Inspired by [Even the Student Council Has Its Holes!](https://nama-anaru.com/character/) (Seitokai ni mo Ana wa Aru!), ranked #10 on [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

![Existing original comic bulletin diary cover](art/diary-cover.webp)

[Live source gallery](https://brajesh31-dev.github.io/student-council-fan-ui/) · [Design](DESIGN.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**25 independent native controls · 26 existing illustrations · fictional local models · zero runtime dependencies.** Ink-blue, tomato-red and cream paper panels pair textured illustrations with actual editable native model state. Use invented records only: no actual votes, booking, finance, student records, clinical advice, navigation or targeting.

## Contents

- [Run locally](#run-locally)
- [Components](#components)
- [Worked chapter recipes](#worked-chapter-recipes)
- [Architecture](#architecture)
- [Strict distribution](#strict-distribution)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance](#governance)

## Run locally

Serve complete authorized source over loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080. Filter and search the original chapter cards, select Try to load a standalone page in a same-origin preview, or open its independent link. Filtering changes visible cards, not the chapter model; changing preview document or reloading initializes local state. Native runtime requires no account or external service.

The actual gallery categories:

- Council: 5 controls.
- Stationery: 5 controls.
- Festival: 5 controls.
- Library: 5 controls.
- Puzzles: 5 controls.

## Components

All source pages and 26 existing illustration references are preserved. 23 individual original-code GitHub versions and the umbrella have been verified; Bulletin Agenda and Volunteer Rotation remain source-only due fixed artwork/named runtime or named runtime respectively.

| Group | Chapter and source art | Functional model | Verified GitHub strict v0.1.0 |
|---|---|---|---|
| Council | ![Existing Bulletin Agenda illustration](bulletin-agenda/assets/bulletin-agenda.webp) [Bulletin Agenda](bulletin-agenda/) | Reorder illustrated agenda slips, tally fictional sample votes and switch the print layout. Undo each change. | Source-only (fixed artwork/named runtime) |
| Council | ![Existing Committee Board illustration](committee-board/assets/committee-board.webp) [Committee Board](committee-board/) | Allocate fictional committee tasks by urgency and mark them done; show remaining priorities. | @brajesh31-dev/council-committee-board@0.1.0 (GitHub verified) |
| Council | ![Existing Point Ledger illustration](point-ledger/assets/point-ledger.webp) [Point Ledger](point-ledger/) | Track a fictional 100-point stationery budget, reject spending above balance and reverse a transaction. | @brajesh31-dev/council-point-ledger@0.1.0 (GitHub verified) |
| Council | ![Existing Volunteer Rotation illustration](volunteer-rotation/assets/volunteer-rotation.webp) [Volunteer Rotation](volunteer-rotation/) | Generate a rotating fictional duty schedule for four classmates without duplicate assignments on one day. | Source-only (named runtime) |
| Council | ![Existing Meeting Clock illustration](meeting-clock/assets/meeting-clock.webp) [Meeting Clock](meeting-clock/) | Allocate fictional meeting minutes to discussion categories and show spare time or overrun. | @brajesh31-dev/council-meeting-clock@0.1.0 (GitHub verified) |
| Stationery | ![Existing Paper Estimator illustration](paper-estimator/assets/paper-estimator.webp) [Paper Estimator](paper-estimator/) | Calculate required sheets, leftovers and bundles from print count and copies per sheet. | @brajesh31-dev/council-paper-estimator@0.1.0 (GitHub verified) |
| Stationery | ![Existing Notice Proof illustration](notice-proof/assets/notice-proof.webp) [Notice Proof](notice-proof/) | Compose a fictional notice, count words and characters and flag empty title or text over a chosen limit. | @brajesh31-dev/council-notice-proof@0.1.0 (GitHub verified) |
| Stationery | ![Existing Notebook Sort illustration](notebook-sort/assets/notebook-sort.webp) [Notebook Sort](notebook-sort/) | Sort fictional notebook supplies by quantity or name and filter low stock. | @brajesh31-dev/council-notebook-sort@0.1.0 (GitHub verified) |
| Stationery | ![Existing Rubber Stamp illustration](rubber-stamp/assets/rubber-stamp.webp) [Rubber Stamp](rubber-stamp/) | Decorative editable label, ink and rotation with Reset to defaults; no official stamp or credential. | @brajesh31-dev/council-rubber-stamp@0.1.0 (GitHub verified) |
| Stationery | ![Existing Newsletter Grid illustration](newsletter-grid/assets/newsletter-grid.webp) [Newsletter Grid](newsletter-grid/) | Move selected section to front and change column count; no actual newsletter publishing. | @brajesh31-dev/council-newsletter-grid@0.1.0 (GitHub verified) |
| Festival | ![Existing Booth Map illustration](booth-map/assets/booth-map.webp) [Booth Map](booth-map/) | Assign a fictional festival booth to one of six map squares, reject duplicate booth placement and clear any square. | @brajesh31-dev/council-booth-map@0.1.0 (GitHub verified) |
| Festival | ![Existing Table Capacity illustration](table-capacity/assets/table-capacity.webp) [Table Capacity](table-capacity/) | Allocate fictional guests across tables with a seat limit and calculate unassigned guests. | @brajesh31-dev/council-table-capacity@0.1.0 (GitHub verified) |
| Festival | ![Existing Event Slots illustration](event-slots/assets/event-slots.webp) [Event Slots](event-slots/) | Exact room/time key duplicate rejection and removal; no duration overlap or actual booking. | @brajesh31-dev/council-event-slots@0.1.0 (GitHub verified) |
| Festival | ![Existing Print Sign illustration](print-sign/assets/print-sign.webp) [Print Sign](print-sign/) | Create a printable fictional event sign with a directional arrow and orientation preview. | @brajesh31-dev/council-print-sign@0.1.0 (GitHub verified) |
| Festival | ![Existing Equipment List illustration](equipment-list/assets/equipment-list.webp) [Equipment List](equipment-list/) | Check fictional equipment quantities against requested quantities, calculate deficits and mark fulfilled. | @brajesh31-dev/council-equipment-list@0.1.0 (GitHub verified) |
| Library | ![Existing Shelf Order illustration](shelf-order/assets/shelf-order.webp) [Shelf Order](shelf-order/) | Sort fictional books by call number, compare the current shelf order and undo individual swaps. | @brajesh31-dev/council-shelf-order@0.1.0 (GitHub verified) |
| Library | ![Existing Checkout Queue illustration](checkout-queue/assets/checkout-queue.webp) [Checkout Queue](checkout-queue/) | Process fictional library return cards in first-in first-out order, add requests and undo the latest processed item. | @brajesh31-dev/council-checkout-queue@0.1.0 (GitHub verified) |
| Library | ![Existing Genre Index illustration](genre-index/assets/genre-index.webp) [Genre Index](genre-index/) | Search the fictional school library by title and genre, with a count of matching books. | @brajesh31-dev/council-genre-index@0.1.0 (GitHub verified) |
| Library | ![Existing Library Map illustration](library-map/assets/library-map.webp) [Library Map](library-map/) | Fixed paper 3×3 cell highlight, no actual floor plan or navigation. | @brajesh31-dev/council-library-map@0.1.0 (GitHub verified) |
| Library | ![Existing Reading Pace illustration](reading-pace/assets/reading-pace.webp) [Reading Pace](reading-pace/) | Estimate remaining fictional book-reading sessions from pages read and pages per session. | @brajesh31-dev/council-reading-pace@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Number Slide illustration](number-slide/assets/number-slide.webp) [Number Slide](number-slide/) | Slide adjacent numbers into an empty slot to solve a deterministic 3-by-3 puzzle; count moves and reset. | @brajesh31-dev/council-number-slide@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Color Cross illustration](color-cross/assets/color-cross.webp) [Color Cross](color-cross/) | Toggle a tile and its orthogonal neighbors in a deterministic color puzzle; undo individual moves. | @brajesh31-dev/council-color-cross@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Desk Layout illustration](desk-layout/assets/desk-layout.webp) [Desk Layout](desk-layout/) | Adjust a schematic fictional classroom desk arrangement and count empty positions using row, column and aisle toggles. | @brajesh31-dev/council-desk-layout@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Sequence Cards illustration](sequence-cards/assets/sequence-cards.webp) [Sequence Cards](sequence-cards/) | Reorder mixed-up fictional club procedures with reversible up/down controls and test the result. | @brajesh31-dev/council-sequence-cards@0.1.0 (GitHub verified) |
| Puzzles | ![Existing Pair Papers illustration](pair-papers/assets/pair-papers.webp) [Pair Papers](pair-papers/) | Find matching pairs of printed stationery symbols, hide unmatched cards and track the matched total. | @brajesh31-dev/council-pair-papers@0.1.0 (GitHub verified) |

## Worked chapter recipes

Expected synthetic native actions from actual source/test logic, not a newly observed browser pass. No actual files exported, communications, bookings, personal record processing or sound generation in this audit.

### Bulletin Agenda

**Try:** Use Enter on first agenda Move Minutes down; activate one model Yes, switch format cards; Undo twice.

**Expected:** Festival first, focus remains on moved action; 5 YES / 2 NO; cards; then list and 4 YES / 2 NO.

**Model boundary:** Snapshot copies order, artificial count and format. Print CSS hides controls while agenda remains; no actual vote or print. Held named runtime/fixed art. See [source page](bulletin-agenda/index.html), [runtime](bulletin-agenda/bulletin-agenda.js) and [style](bulletin-agenda/bulletin-agenda.css).

### Committee Board

**Try:** Mark first urgent task done, select Urgent and Add.

**Expected:** 0 URGENT LEFT, then 1 URGENT LEFT.

**Model boundary:** Urgent sorts before Routine; Reopen toggles, Clear removes completed tasks only; no actual committee data. See [source page](committee-board/index.html), [runtime](committee-board/committee-board.js) and [style](committee-board/committee-board.css).

### Point Ledger

**Try:** Spend default mock points, then try90, Undo.

**Expected:** 85 points left, insufficient warning, then 100 points left.

**Model boundary:** Artificial points budget only; rejected purchase leaves state, Undo removes last accepted event. No finance or money. See [source page](point-ledger/index.html), [runtime](point-ledger/point-ledger.js) and [style](point-ledger/point-ledger.css).

### Volunteer Rotation

**Try:** Next rotation, choose day index2.

**Expected:** ROTATION 2; displayed first day Wed, same first rotated sample name.

**Model boundary:** Names and starting day independently cycle over four entries; held named runtime. No actual volunteer schedule. See [source page](volunteer-rotation/index.html), [runtime](volunteer-rotation/volunteer-rotation.js) and [style](volunteer-rotation/volunteer-rotation.css).

### Meeting Clock

**Try:** Set model total30 then60.

**Expected:** 10 min overrun then 20 min spare.

**Model boundary:** Category sum compared to allocated minutes, no actual calendar or event booking. See [source page](meeting-clock/index.html), [runtime](meeting-clock/meeting-clock.js) and [style](meeting-clock/meeting-clock.css).

### Paper Estimator

**Try:** Change copies per sheet to4.

**Expected:** 13 sheets · 1 bundles; 1 unused copy slots.

**Model boundary:** Ceiling divisions; display stack caps12 even if total larger; virtual paper arithmetic only. See [source page](paper-estimator/index.html), [runtime](paper-estimator/paper-estimator.js) and [style](paper-estimator/paper-estimator.css).

### Notice Proof

**Try:** Enter One two three; clear title.

**Expected:** 3 words · 13 characters; TITLE MISSING.

**Model boundary:** Trimmed title, words split whitespace, JS string units; title priority over length. Text preview only, not publication. See [source page](notice-proof/index.html), [runtime](notice-proof/notice-proof.js) and [style](notice-proof/notice-proof.css).

### Notebook Sort

**Try:** Check Low and sort quantity.

**Expected:** 2 SUPPLIES; Graph first.

**Model boundary:** Filter fixed fictional samples then sort; not actual inventory. See [source page](notebook-sort/index.html), [runtime](notebook-sort/notebook-sort.js) and [style](notebook-sort/notebook-sort.css).

### Rubber Stamp

**Try:** Enter PAPER and set rotation12; Reset.

**Expected:** PAPER and rotate(12deg), then default FILED and −8 rotation.

**Model boundary:** Reset restores original controls, not Undo history. Decorative label only, never official certification/forgery. See [source page](rubber-stamp/index.html), [runtime](rubber-stamp/rubber-stamp.js) and [style](rubber-stamp/rubber-stamp.css).

### Newsletter Grid

**Try:** Select Library, Move, choose three columns.

**Expected:** Library first; 3 COLUMNS.

**Model boundary:** Move-to-front preserves remaining ordering; CSS grid count independent. No publish. See [source page](newsletter-grid/index.html), [runtime](newsletter-grid/newsletter-grid.js) and [style](newsletter-grid/newsletter-grid.css).

### Booth Map

**Try:** Fill square1, try same selection square2, choose Art and fill square2.

**Expected:** Duplicate warning; 2/6 SPACES.

**Model boundary:** Six paper cells, one of each motif; occupied clear; not actual stall booking or navigation. See [source page](booth-map/index.html), [runtime](booth-map/booth-map.js) and [style](booth-map/booth-map.css).

### Table Capacity

**Try:** Set 22 synthetic guests then five tables.

**Expected:** 7 unassigned then 0 unassigned.

**Model boundary:** Sequential fill to per-table capacity, not balanced distribution; model only, no booking or real venue planning. See [source page](table-capacity/index.html), [runtime](table-capacity/table-capacity.js) and [style](table-capacity/table-capacity.css).

### Event Slots

**Try:** Reserve default mock event twice, Remove Book exchange.

**Expected:** Already reserved warning then 0 EVENTS.

**Model boundary:** Exact room+time key duplicate only, no durations/interval overlap; no actual reservation. See [source page](event-slots/index.html), [runtime](event-slots/event-slots.js) and [style](event-slots/event-slots.css).

### Print Sign

**Try:** Choose left-arrow symbol and Portrait.

**Expected:** Decorative arrow left, data-orientation Portrait.

**Model boundary:** Pure paper preview, not actual wayfinding, evacuation, signage credential or print. See [source page](print-sign/index.html), [runtime](print-sign/print-sign.js) and [style](print-sign/print-sign.css).

### Equipment List

**Try:** Set first received5 and Apply; Markers8 and Apply.

**Expected:** 3 missing items then 0 missing items.

**Model boundary:** Per-item positive deficit, not real procurement. See [source page](equipment-list/index.html), [runtime](equipment-list/equipment-list.js) and [style](equipment-list/equipment-list.css).

### Shelf Order

**Try:** Swap default two shelf positions, Undo.

**Expected:** First call number100 then300.

**Model boundary:** Explicit pair swap and exact-order check, not auto-sort or actual book handling. See [source page](shelf-order/index.html), [runtime](shelf-order/shelf-order.js) and [style](shelf-order/shelf-order.css).

### Checkout Queue

**Try:** Process, Add default request, Undo.

**Expected:** Last processed: Space Almanac; restored as first, 3 WAITING.

**Model boundary:** FIFO process history and undo processed item to front despite later additions; no actual library record. See [source page](checkout-queue/index.html), [runtime](checkout-queue/checkout-queue.js) and [style](checkout-queue/checkout-queue.css).

### Genre Index

**Try:** Select Art then search Ink.

**Expected:** 2 MATCHES then 1 MATCHES.

**Model boundary:** Intersect genre/title filter over fixed fictional books. See [source page](genre-index/index.html), [runtime](genre-index/genre-index.js) and [style](genre-index/genre-index.css).

### Library Map

**Try:** Set section2 and shelf1.

**Expected:** B3 · Art; highlighted B3 cell.

**Model boundary:** Fixed paper 3×3 model label, no real floor plan, directions, targeting or navigation. See [source page](library-map/index.html), [runtime](library-map/library-map.js) and [style](library-map/library-map.css).

### Reading Pace

**Try:** Set read90 then pace30.

**Expected:** 2 sessions remaining then 1 sessions remaining.

**Model boundary:** ceil remaining/positive pace; synthetic page arithmetic, not personalized study advice. See [source page](reading-pace/index.html), [runtime](reading-pace/reading-pace.js) and [style](reading-pace/reading-pace.css).

### Number Slide

**Try:** Activate adjacent Tile8 then Reset.

**Expected:** SOLVED, 1 moves; 0 moves after Reset.

**Model boundary:** Local 3×3 state and legal adjacent moves; no gambling. See [source page](number-slide/index.html), [runtime](number-slide/number-slide.js) and [style](number-slide/number-slide.css).

### Color Cross

**Try:** Select Square5 then Undo.

**Expected:** SOLVED then 5 BLUE.

**Model boundary:** Cross toggle only valid neighbors and whole-state undo, no real equipment. See [source page](color-cross/index.html), [runtime](color-cross/color-cross.js) and [style](color-cross/color-cross.css).

### Desk Layout

**Try:** Set rows4 and check aisle.

**Expected:** 16 DESKS then 12 DESKS.

**Model boundary:** One column of virtual glyphs removed per row; schematic toy, no actual room/safety/evacuation planning. See [source page](desk-layout/index.html), [runtime](desk-layout/desk-layout.js) and [style](desk-layout/desk-layout.css).

### Sequence Cards

**Try:** Check starting order, Up Draft then Up Print; Check.

**Expected:** TRY AGAIN then CORRECT.

**Model boundary:** Adjacent Up/Down order and explicit validation, fictional sequence only. See [source page](sequence-cards/index.html), [runtime](sequence-cards/sequence-cards.js) and [style](sequence-cards/sequence-cards.css).

### Pair Papers

**Try:** Reveal Paper1 and Paper6 then Reset.

**Expected:** 1/4 PAIRS then 0/4 PAIRS.

**Model boundary:** Fixed decorative matching, unmatched Hide and Reset, no wagering. See [source page](pair-papers/index.html), [runtime](pair-papers/pair-papers.js) and [style](pair-papers/pair-papers.css).

## Architecture

The gallery selects an actual local document, rather than simulating a control. Each standalone chapter owns matching native HTML, JS IIFE, CSS and illustration. Selectors are document-local by design; do not combine multiple components with colliding IDs in one document. Each script receives genuine native input/change/click events and projects closure state into text, SVG or CSS. No shared backend, exported constructor, custom-element registration or documented custom event API.

```mermaid
flowchart TD
  A[Illustrated source gallery] --> B[Search and category]
  B --> C[Independent iframe]
  C --> D[Native labels and input handlers]
  D --> E[Fictional local state]
  E --> F[Text, CSS or decorative SVG]
  E --> G[Optional local file definition]
  H[Strict original-code archive] --> I[Actual installed JS and CSS]
  I --> J[Compatible isolated host document]
  J --> K[Exact response bytes and state evidence]
```

Strict consumers supply their own compatible labels, IDs, cleared visuals and local synthetic values before script executes. Existing authorized source markup/art can be test fixture outside archive, never package bytes. See [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md).

## Strict distribution

Baseline 9015ae34cfa1eb1693ed14deaae440d4ccd7edf9. This documentation audit establishes no historical release or registry availability; original manifest version is not publication. Private source guards are enabled for all 26 illustrated manifests while retaining their names and versions. Source archive verifier expects illustrated HTML/WebP, not strict original-code distribution proof.

Verified GitHub strict v0.1.0: 23 reviewed generic original JS/CSS pairs plus umbrella @brajesh31-dev/student-council-fan-ui; Bulletin Agenda and Volunteer Rotation held source-only because of fixed artwork and named runtime or named runtime respectively. No rewriting to force eligibility. Three destination/scope forms (organization GitHub, personal npm, organization npm) contain 24 identities each, 72 offline-verified archive variants (48 personal and organization npm forms, remaining 24 GitHub form). Public npm staging deferred.

Strict packages omit HTML, all source or neutral replacement art, examples, new source-side types, named franchise values, media/audio/tools/dependencies. Allow exact original eligible scripts/styles, approved code-focused docs/license/metadata only.

For a verified release archive, install in isolated consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Review actual exports and independent source DOM API, supply compatible labeled neutral host markup and cleared artwork, and verify actual installed browser JS/CSS bytes, not source fallback. [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md).

## Verification and accessibility

Existing suite defines all 25 chapters at 930, 390 and 320 CSS pixels (75 cases), plus three gallery width cases. Image decode, initial horizontal overflow, native interaction assertions, console errors, small reduced-motion context. Original suite defines print-media emulation for Bulletin Agenda without actual printing; this audit does not invoke browser, downloads or printing. In separately authorized test runtime:

    TEST_ONLY=paper-estimator,notice-proof,color-cross node tools/test-components.cjs

Source and archive/browser installed proof remain independent. Existing source offline archive verifier covers 26 art-bearing manifests; it is not strict candidate verification. Separate hosted verification and actual registry/release evidence are recorded below. See [Testing](docs/TESTING.md).

Native labels and focus-visible styles, text count/validation, keyboard controls and reduced motion require actual review. Rebuilt agenda cards, committee rows, shelf and puzzle cells may replace focused nodes; test after updates. Decorative paper geometry and model points are not money, real floor plans or actual navigation guidance. No certification. See [Accessibility](docs/ACCESSIBILITY.md).

## Governance

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md) | Native source and strict host |
| [Packages](docs/PACKAGES.md), [Release](docs/RELEASE.md) | Strict original-code and independent evidence |
| [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md) | Native state and remaining limits |
| [Security](SECURITY.md), [Privacy](PRIVACY.md) | Private reports and synthetic local data |
| [Design](DESIGN.md), [Notice](NOTICE.md), [License](LICENSE) | Rights and design |
| [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md), [Conduct](CODE_OF_CONDUCT.md), [Changelog](CHANGELOG.md) | Meaningful maintenance |

No actual votes, booking, finance, student records, communications, printing, navigation, targeting, music/audio or file export performed by this audit.

## Verified distribution

The [release inventory](docs/STAGING-INVENTORY.md) records 24 public GitHub package versions and named prereleases (23 controls plus umbrella) with 72 matching release attachments; 48 npm scope-specific archives are prepared offline, not submitted.

    npm install @brajesh31-dev/student-council-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

### Public versioned downloads

[Umbrella v0.1.0 archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/v0.1.0/brajesh31-dev-student-council-fan-ui-0.1.0.tgz) · [Paper Estimator v0.1.0 archive](https://github.com/brajesh31-dev/student-council-fan-ui/releases/download/paper-estimator-v0.1.0/brajesh31-dev-council-paper-estimator-0.1.0.tgz). Both downloaded without authentication, matched their recorded SHA-256, and installed independently in clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; use versioned release links rather than Latest for previews.
