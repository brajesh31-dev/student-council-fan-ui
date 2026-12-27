/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#copies": HTMLInputElement;
  readonly "#per": HTMLSelectElement;
  readonly "#bundle": HTMLInputElement;
  readonly "#stack": HTMLDivElement;
  readonly "#result": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
