# Checkout Queue: visual system and customization

[Stylesheet](../checkout-queue.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Numbered cards and separate paper Last processed panel. Keep waiting/processed text accurate independent of decorative visuals. No actual queue or booking.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private queue begins two fixed fictional titles. Join trims nonempty label and appends, duplicates allowed; field remains. Process shifts earliest waiting to processed history and updates Last processed text. Undo pops latest processed then prepends to queue, restoring order; it does not undo Join. Summary waiting count. No actual library checkout, student records, reservation, account or payment.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
