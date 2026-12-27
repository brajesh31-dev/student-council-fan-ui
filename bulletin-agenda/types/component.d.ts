/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#format": HTMLSelectElement;
  readonly "#item": HTMLSelectElement;
  readonly "#yes": HTMLButtonElement;
  readonly "#no": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#agenda": HTMLDivElement;
  readonly "#votes": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
