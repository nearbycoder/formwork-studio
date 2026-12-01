/**
 * Code frames for syntax-highlighted code.
 *
 * Astro highlights code with Shiki at build time (no client-side JavaScript).
 * This Shiki transformer wraps every block in a "code frame": a header that
 * shows the filename (or the language) and a copy button. It also reads a few
 * options from the code fence's meta string:
 *
 *   ```ts title="src/db.ts" {3,5-7} showLineNumbers
 *
 *   title="…"        filename shown in the header (alias: file="…")
 *   {3,5-7}          highlight these lines
 *   showLineNumbers  number the lines
 *   nocopy           hide the copy button (e.g. for output samples)
 *
 * It is registered for Markdown/MDX in astro.config.mjs and passed to the
 * <Code> component in src/components/CodeBlock.astro.
 */
import type { ShikiConfig } from 'astro';

type Transformer = NonNullable<ShikiConfig['transformers']>[number];

interface HastText {
  type: 'text';
  value: string;
}
interface HastElement {
  type: 'element';
  tagName: string;
  properties: Record<string, unknown>;
  children: (HastElement | HastText)[];
}

/** Human labels for the language badge in the frame header. */
const LANG_LABELS: Record<string, string> = {
  ts: 'TypeScript',
  typescript: 'TypeScript',
  tsx: 'TSX',
  js: 'JavaScript',
  javascript: 'JavaScript',
  jsx: 'JSX',
  py: 'Python',
  python: 'Python',
  go: 'Go',
  rust: 'Rust',
  rs: 'Rust',
  sql: 'SQL',
  json: 'JSON',
  jsonc: 'JSON',
  yaml: 'YAML',
  yml: 'YAML',
  toml: 'TOML',
  http: 'HTTP',
  dotenv: 'ENV',
  ini: 'INI',
  diff: 'Diff',
  sh: 'Terminal',
  bash: 'Terminal',
  shell: 'Terminal',
  zsh: 'Terminal',
  console: 'Terminal',
  txt: 'Output',
  text: 'Output',
  plaintext: 'Output',
};

const TERMINAL = new Set(['sh', 'bash', 'shell', 'zsh', 'console']);

/** Parse "{1,3-5}" into a set of line numbers. */
function parseRanges(spec: string | undefined): Set<number> {
  const lines = new Set<number>();
  if (!spec) return lines;
  for (const part of spec.split(',')) {
    const [start, end] = part.trim().split('-').map(Number);
    if (!Number.isFinite(start)) continue;
    for (let n = start; n <= (Number.isFinite(end) ? end : start); n++) lines.add(n);
  }
  return lines;
}

export function parseMeta(raw = '') {
  return {
    title: /(?:title|file)=(["'])(.*?)\1/.exec(raw)?.[2],
    highlight: parseRanges(/\{([\d,\s-]+)\}/.exec(raw)?.[1]),
    lineNumbers: /\bshowLineNumbers\b/.test(raw),
    copy: !/\bnocopy\b/.test(raw),
  };
}

const el = (tagName: string, properties: Record<string, unknown>, children: (HastElement | HastText)[] = []): HastElement => ({
  type: 'element',
  tagName,
  properties,
  children,
});
const text = (value: string): HastText => ({ type: 'text', value });

/** Two overlapping rounded squares — the copy icon (decorative). */
const copyIcon = () =>
  el(
    'svg',
    {
      width: '14',
      height: '14',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '1.8',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      ariaHidden: 'true',
      focusable: 'false',
    },
    [el('rect', { x: '8', y: '8', width: '12', height: '12', rx: '2.5' }), el('path', { d: 'M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8' })],
  );

/** The copy button. Hidden until JavaScript enables it (see CopyCode.astro). */
export const copyButton = () =>
  el('button', { type: 'button', className: ['code-copy'], dataCopyCode: '', hidden: true }, [
    copyIcon(),
    el('span', { className: ['code-copy-label'] }, [text('Copy')]),
    el('span', { className: ['visually-hidden'] }, [text(' code to clipboard')]),
  ]);

export function codeFrame(): Transformer {
  return {
    name: 'kernel:code-frame',
    line(node, line) {
      const { highlight } = parseMeta(this.options.meta?.__raw);
      if (highlight.has(line)) this.addClassToHast(node, 'is-highlighted');
    },
    pre(node) {
      const { lineNumbers } = parseMeta(this.options.meta?.__raw);
      if (lineNumbers) this.addClassToHast(node, 'has-line-numbers');
    },
    root(root) {
      const lang = String(this.options.lang ?? 'plaintext').toLowerCase();
      const { title, copy } = parseMeta(this.options.meta?.__raw);
      const label = LANG_LABELS[lang] ?? lang.toUpperCase();
      const terminal = TERMINAL.has(lang);
      const headChildren: (HastElement | HastText)[] = [
        el('span', { className: ['code-title'] }, [
          el('span', { className: ['code-dot'], ariaHidden: 'true' }),
          text(title ?? label),
        ]),
      ];
      if (title) headChildren.push(el('span', { className: ['code-lang'] }, [text(label)]));
      if (copy) headChildren.push(copyButton());
      const frame = el(
        'div',
        {
          className: ['code-frame', terminal ? 'is-terminal' : ''].filter(Boolean),
          dataCode: '',
          dataLang: lang,
        },
        [el('div', { className: ['code-head'] }, headChildren), ...(root.children as unknown as HastElement[])],
      );
      root.children = [frame] as unknown as typeof root.children;
    },
  };
}
