/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#task": HTMLInputElement;
  readonly "#priority": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#board": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
