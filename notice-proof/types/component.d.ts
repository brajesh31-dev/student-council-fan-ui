/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#title": HTMLInputElement;
  readonly "#text": HTMLTextAreaElement;
  readonly "#limit": HTMLInputElement;
  readonly "#headline": HTMLHeadingElement;
  readonly "#copy": HTMLParagraphElement;
  readonly "#metrics": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
