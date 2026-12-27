# Shelf Order: visual system and customization

[Stylesheet](../shelf-order.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Ordered card text includes one-based position, code and title. Preserve all three independent of decorative shelf appearance. No actual book or inventory.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed fictional code/title pairs initially codes300,100,400,200. Swap reads two native one-based position values, converts indices and exchanges rows; same position no-op without snapshot. Undo pops previous array. Summary SORTED iff displayed adjacent codes nondecreasing (string comparator; codes equal-width). No actual book organization, database, retrieval, shelving or export.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
