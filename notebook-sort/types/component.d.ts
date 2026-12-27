/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#sort": HTMLSelectElement;
  readonly "#low": HTMLInputElement;
  readonly "#stock": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
