import { emphasis } from '../shared/emphasis';

/** Words in italics up to this length stay on one line, with a single smile under them. */
const SHORT = 20;
const HYPHENATED = /[\p{L}’]+(?:-[\p{L}’]+)+/gu;

/** Punctuation right after the italics: a comma, a full stop, or a no-break space and a sign like "?". */
const TRAILING = /(<em class="s-keep">.*?<\/em>)([,.;:!?…»]+|\u00a0[!?:;»]+)/g;

/**
 * Titles and questions for set:html: the words between asterisks in italics (see shared/emphasis),
 * kept together when they are short, and words joined by a hyphen ("rendez-vous", "Puis-je")
 * never cut at the hyphen. Short italics also keep the punctuation that follows them, so a comma
 * or a full stop never starts a line on its own. Only the text is touched, never the tags.
 */
export const richText = (text: string): string =>
  emphasis(text)
    .replace(/(<[^>]+>)|([^<]+)/g, (_, tag: string | undefined, words: string | undefined) =>
      tag ?? (words ?? '').replace(HYPHENATED, (word) => `<span class="s-nowrap">${word}</span>`),
    )
    .replace(/<em>(.*?)<\/em>/g, (match, inner: string) =>
      inner.replace(/<[^>]+>/g, '').replace(/&#\d+;/g, '_').length <= SHORT ? `<em class="s-keep">${inner}</em>` : match,
    )
    .replace(TRAILING, '<span class="s-nowrap">$1$2</span>');
