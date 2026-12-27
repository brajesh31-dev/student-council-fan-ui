/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#day": HTMLSelectElement;
  readonly "#next": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#duties": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
