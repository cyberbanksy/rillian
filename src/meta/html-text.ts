const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", nbsp: ' ' };

/** Plain text from an HTML snippet: entities decoded once, then every tag and stray angle bracket removed. */
export function htmlToText(html: string): string {
  let text = html.replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n');
  text = text.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, name: string) => ENTITIES[name]);
  let previous;
  do { previous = text; text = text.replace(/<[^<>]*>/g, ''); } while (text !== previous);
  return text.replace(/[<>]/g, '');
}
