# Color Cross: visual system and customization

[Stylesheet](../color-cross.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Original square color grid with visible symbol and aria-pressed state. Preserve button names, count and focus, review keyboard after redraw. Decorative local puzzle only.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed 3×3 binary puzzle initially cross of five lit squares. Click saves full array and toggles selected square plus orthogonal in-bounds neighbors (not diagonals or wrap). Summary SOLVED when all off else count BLUE. Undo restores prior snapshot; Restore fixed start and clears history. Decorative symbolic game only, not actual grid layout or control system.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
