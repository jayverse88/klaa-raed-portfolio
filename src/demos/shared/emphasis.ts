/**
 * Titles mark the words to set in italics with asterisks: "Votre Omra, *pas à pas*."
 * `emphasis` turns them into <em> for set:html, after escaping everything else;
 * `plainText` removes them where only text is allowed (page titles, labels).
 */
const escapeHtml = (text: string): string =>
  text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

export const emphasis = (text: string): string => escapeHtml(text).replace(/\*(.+?)\*/g, '<em>$1</em>');

export const plainText = (text: string): string => text.replace(/\*/g, '');
