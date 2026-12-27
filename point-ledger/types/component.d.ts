/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#item": HTMLInputElement;
  readonly "#amount": HTMLInputElement;
  readonly "#spend": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#ledger": HTMLDivElement;
  readonly "#balance": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
