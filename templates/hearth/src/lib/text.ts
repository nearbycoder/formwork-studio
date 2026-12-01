/**
 * Typographic quotes for text typed with plain keyboard quotes:
 * "I'm fine" → “I’m fine”. Applied to frontmatter text in content.config.ts
 * (Markdown bodies are already handled by Astro's smartypants).
 */
export function smartQuotes(input: string): string {
  return input
    .replace(/(^|[\s([{“—–-])'/g, '$1‘')
    .replace(/'/g, '’')
    .replace(/(^|[\s([{‘—–-])"/g, '$1“')
    .replace(/"/g, '”');
}
