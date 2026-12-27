/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#room": HTMLSelectElement;
  readonly "#time": HTMLSelectElement;
  readonly "#reserve": HTMLButtonElement;
  readonly "#events": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
