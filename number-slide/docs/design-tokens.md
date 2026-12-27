# Number Slide: visual system and customization

[Stylesheet](../number-slide.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three-column square board and visible numbers. Preserve disabled/legal state and readable count. No actual printed puzzle production.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed 3×3 sliding puzzle initial1,2,3,4,5,6,7,blank,8. Native buttons disabled if blank or not orthogonally adjacent to blank. Accepted click swaps chosen index and blank then increments move count. Summary SOLVED exact order1…8,blank; solved stays editable. Restore resets fixed sample and counter. No undo, randomization or external scoring.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
