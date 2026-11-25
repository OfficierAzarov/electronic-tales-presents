import { Marked } from 'marked';

const marked = new Marked({
  gfm: true,
  renderer: {
    // Les liens externes s'ouvrent dans un nouvel onglet, comme sur l'ancien site.
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      const attrs = [
        `href="${href}"`,
        title ? `title="${title}"` : '',
        external ? 'target="_blank" rel="noopener noreferrer"' : '',
      ]
        .filter(Boolean)
        .join(' ');
      return `<a ${attrs}>${text}</a>`;
    },
  },
});

/** Markdown bloc (paragraphes). */
export const md = (s?: string) => (s ? (marked.parse(s) as string) : '');
/** Markdown en ligne (pour titres et textes courts). */
export const mdi = (s?: string) => (s ? (marked.parseInline(s) as string) : '');
