/**
 * Typographic quotes for text typed with plain keyboard quotes:
 * "It's perfect" → “It’s perfect”. Applied to frontmatter text in
 * content.config.ts (Markdown bodies are already handled by Astro's smartypants).
 */
export function smartQuotes(input: string): string {
  return input
    .replace(/(^|[\s([{“—–-])'/g, '$1‘')
    .replace(/'/g, '’')
    .replace(/(^|[\s([{‘—–-])"/g, '$1“')
    .replace(/"/g, '”');
}

/** URL-friendly id: "Food & beverage" → "food-and-beverage". */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
