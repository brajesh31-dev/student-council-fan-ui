# Pair Papers: visual system and customization

[Stylesheet](../pair-papers.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column square glyph cards with visible reveal state. Preserve accessible names and count, focus/disabled cues independent of color. No physical stationery export.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Eight fixed decorative paper symbols, four matching pairs. Reveal first card, native disabled while shown. Second correct pair moves both to done and empties shown; mismatch remains open and every card disabled until Hide unmatched. Hide also available following one reveal. Reset same fixed deck. Summary matched pairs, no actual student assessment or score tracking.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
