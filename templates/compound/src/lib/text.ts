/**
 * Typographic quotes for plain text from frontmatter and YAML:
 * "don't" → “don’t”, "the 'plan'" → “the ‘plan’”. Markdown bodies are
 * already converted by the Markdown processor.
 */
export function smartQuotes(input: string): string {
  return input
    .replace(/(^|[\s([{—–-])"(?=\S)/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s([{“—–-])'(?=\S)/g, '$1‘')
    .replace(/'/g, '’');
}
