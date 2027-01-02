/**
 * What an approval request shows of a value, whoever wrote it: nothing hides in it. What does not show, or turns the text
 * around it, is told as �, and the blanks that would push the rest of a text out of sight are counted.
 */

/** The joiners and the variation selectors stay: emoji are made with them. */
const UNSEEN = /(?![\n\t]|\p{Join_Control}|[\ufe00-\ufe0f])[\p{Cs}\p{Cc}\p{DI}]/gu;

const BLANKS = {
  en: { lines: (n: number) => `${n} empty lines`, spaces: (n: number) => `${n} spaces` },
  fr: { lines: (n: number) => `${n} lignes vides`, spaces: (n: number) => `${n} espaces` },
} as const;

/** A name, a title, an address: on one line. It may come from anyone, who would add lines of their own to the request. */
export const seen = (value: string): string => value.replace(/[\s\u2800]+/g, ' ').trim().replace(UNSEEN, '\u{fffd}');

/** A text the agent wrote, with its lines. */
export const seenText = (value: string, language: keyof typeof BLANKS): string =>
  value
    .replace(/\r\n?|[\v\f\u0085\u2028\u2029]/g, '\n')
    .replace(UNSEEN, '\u{fffd}')
    .replace(/\n(?:[^\S\n]*\n){10,}/g, (blank) => `\n\n‹${BLANKS[language].lines(blank.split('\n').length - 2)}›\n\n`)
    .replace(/[^\S\n]{50,}/g, ({ length }) => ` ‹${BLANKS[language].spaces(length)}› `)
    .trim();
