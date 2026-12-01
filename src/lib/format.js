const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2025-02-01" -> "Feb 2025" (Django's `date:"M Y"`). */
export function monthYear(iso) {
  if (!iso) return '';
  const [y, m] = iso.split('-');
  return `${MONTHS[Number(m) - 1]} ${y}`;
}

/** Paragraphs separated by blank lines (Django's `linebreaks`); single newlines stay as line breaks. */
export function paragraphs(text) {
  return text
    .replace(/\r\n?/g, '\n')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Bento spans from the design: rows alternate wide/narrow, then narrow/wide. */
export const CARD_SPANS = ['c7', 'c5', 'c5', 'c7'];
export const spanAt = (i) => CARD_SPANS[i % CARD_SPANS.length];
