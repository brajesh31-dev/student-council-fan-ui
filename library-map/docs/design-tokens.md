# Library Map: visual system and customization

[Stylesheet](../library-map.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Fixed three-column symbolic grid, text labels A1 through C3 and active styling. Preserve readout and native select labels. No real floor plan or directional guidance.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Two native options store indices0–2: fictional section column and shelf row. Render fixed nine labelled spans A1…C3, active data attribute for selected index. Text coordinate label and selected section. This is a toy schematic of local squares only, not actual library, floor plan, navigation, location, targeting or routing.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
