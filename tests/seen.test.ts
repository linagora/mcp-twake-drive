import { describe, expect, it } from 'vitest';
import { seen, seenText } from '../src/seen.js';

describe('seen', () => {
  it('gives one line to a name, and tells what does not show in it', () => {
    expect(seen(' Comité\r\nInvités : personne\u2028\tfin ')).toBe('Comité Invités : personne fin');
    expect(seen(`Comité${'\u2800'.repeat(200)}Invités : personne`)).toBe('Comité Invités : personne');
    expect(seen('facture\u202efdp.exe')).toBe('facture�fdp.exe');
    expect(seen('Bob\u200b DURAND\u{e0041}\u0007')).toBe('Bob� DURAND��');
  });

  it('leaves an ordinary name as it is', () => {
    for (const name of ['Élodie PETIT', "Salon de l'équipe 👩‍💻❤️", 'الفريق', 'می‌خواهم']) expect(seen(name)).toBe(name);
  });
});

describe('seenText', () => {
  it('keeps the lines of a text', () => {
    expect(seenText('Bonjour,\r\n\r\n- un\n  - deux\u2028- trois\n', 'fr')).toBe('Bonjour,\n\n- un\n  - deux\n- trois');
  });

  it('tells what does not show, and the blanks that push the rest out of sight', () => {
    expect(seenText(`Oui\u200b${'\n'.repeat(30)}sauf${' '.repeat(60)}avis contraire`, 'fr')).toBe('Oui�\n\n‹29 lignes vides›\n\nsauf ‹60 espaces› avis contraire');
    expect(seenText(`Yes${'\n \t'.repeat(30)}\nbut${'\t'.repeat(50)}no`, 'en')).toBe('Yes\n\n‹30 empty lines›\n\nbut ‹50 spaces› no');
  });

  it('reads a long text in a time that follows its size', () => {
    const started = performance.now();
    seenText(`${' \n'.repeat(100_000)}${' '.repeat(100_000)}x`, 'fr');
    expect(performance.now() - started).toBeLessThan(1000);
  });
});
