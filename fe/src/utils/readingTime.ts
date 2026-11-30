const WORDS_PER_MINUTE = 200

/** Counts visible words in an HTML or plain-text document. */
export function getWordCount(html?: string): number {
  if (!html) return 0
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
}

/** Computes consistent reading time in minutes across cards, list views, and detail pages. */
export function getReadTimeMinutes(html?: string, fallbackMinutes?: number): number {
  const words = getWordCount(html)
  if (words === 0 && fallbackMinutes && fallbackMinutes > 0) {
    return fallbackMinutes
  }
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}
