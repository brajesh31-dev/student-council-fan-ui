# Even the Student Council Has Its Holes! – Unofficial Fan UI

25 independent functional fictional school council, stationery, festival, library, and puzzle instruments. Inspired by [Even the Student Council Has Its Holes!](https://nama-anaru.com/character/) (Seitokai ni mo Ana wa Aru!), ranked #10 on [Anime Trending December 20 2026](https://www.animetrending.com/charts/top-anime/2026-12-20). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

## Components

- [Bulletin Agenda](bulletin-agenda/): Reorder illustrated agenda slips, tally fictional sample votes and switch the print layout. Undo each change.
- [Committee Board](committee-board/): Allocate fictional committee tasks by urgency and mark them done; show remaining priorities.
- [Point Ledger](point-ledger/): Track a fictional 100-point stationery budget, reject spending above balance and reverse a transaction.
- [Volunteer Rotation](volunteer-rotation/): Generate a rotating fictional duty schedule for four classmates without duplicate assignments on one day.
- [Meeting Clock](meeting-clock/): Allocate fictional meeting minutes to discussion categories and show spare time or overrun.
- [Paper Estimator](paper-estimator/): Calculate required sheets, leftovers and bundles from print count and copies per sheet.
- [Notice Proof](notice-proof/): Compose a fictional notice, count words and characters and flag empty title or text over a chosen limit.
- [Notebook Sort](notebook-sort/): Sort fictional notebook supplies by quantity or name and filter low stock.
- [Rubber Stamp](rubber-stamp/): Design a reversible decorative fictional office stamp with editable label, ink and rotation.
- [Newsletter Grid](newsletter-grid/): Arrange a fictional newsletter into one, two or three columns and reorder each section.
- [Booth Map](booth-map/): Assign a fictional festival booth to one of six map squares, reject duplicate booth placement and clear any square.
- [Table Capacity](table-capacity/): Allocate fictional guests across tables with a seat limit and calculate unassigned guests.
- [Event Slots](event-slots/): Reserve a fictional room and time for an event, prevent overlaps, and remove entries.
- [Print Sign](print-sign/): Create a printable fictional event sign with a directional arrow and orientation preview.
- [Equipment List](equipment-list/): Check fictional equipment quantities against requested quantities, calculate deficits and mark fulfilled.
- [Shelf Order](shelf-order/): Sort fictional books by call number, compare the current shelf order and undo individual swaps.
- [Checkout Queue](checkout-queue/): Process fictional library return cards in first-in first-out order, add requests and undo the latest processed item.
- [Genre Index](genre-index/): Search the fictional school library by title and genre, with a count of matching books.
- [Library Map](library-map/): Choose a fictional shelf location and display its highlighted zone and row coordinate on a floor plan.
- [Reading Pace](reading-pace/): Estimate remaining fictional book-reading sessions from pages read and pages per session.
- [Number Slide](number-slide/): Slide adjacent numbers into an empty slot to solve a deterministic 3-by-3 puzzle; count moves and reset.
- [Color Cross](color-cross/): Toggle a tile and its orthogonal neighbors in a deterministic color puzzle; undo individual moves.
- [Desk Layout](desk-layout/): Adjust a schematic fictional classroom desk arrangement and count empty positions using row, column and aisle toggles.
- [Sequence Cards](sequence-cards/): Reorder mixed-up fictional club procedures with reversible up/down controls and test the result.
- [Pair Papers](pair-papers/): Find matching pairs of printed stationery symbols, hide unmatched cards and track the matched total.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.
