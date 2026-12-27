# Desk Layout: visual system and customization

[Stylesheet](../desk-layout.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Existing grid columns from inline repeat, blank/glyph spans with summary count. Keep controls and count separate from diagram. No actual floor plan or movement instructions.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native row and column values2–5 create r×c static symbolic spans. With aisle checked, one column per row at index floor(c/2) is blank. Summary desk count r*(c−1 if aisle else c). No actual dimensions, seating, facility, school layout, accessibility compliance, floor plan or navigation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
