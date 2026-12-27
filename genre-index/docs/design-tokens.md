# Genre Index: visual system and customization

[Stylesheet](../genre-index.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Card stack includes title/category labels, count summary. Preserve visibility and focus of filter fields rather than treating art as actual records.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Five fixed fictional title/category pairs. Search literal lowercased substring of title only; selected genre exact category or All. Intersection preserves original array order; summary visible matches. No actual library catalog, book retrieval, record or search network.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
