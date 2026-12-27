import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { hardware } from '../src/domain/content';
import { guides } from '../src/features/explore/guides';

describe('Explore catalog coverage', () => {
  it('gives each approved catalog entry a guide with two distinct modes', () => {
    expect(Object.keys(guides).sort()).toEqual(hardware.components.map(component => component.id).sort());
    for (const [id, passages] of Object.entries(guides)) {
      expect(passages, id).not.toHaveLength(0);
      for (const passage of passages ?? []) {
        expect(passage.beginner.trim(), id).not.toBe('');
        expect(passage.engineering.trim(), id).not.toBe(passage.beginner.trim());
      }
    }
  });

  it('resolves each citation to a research file and any cited heading', () => {
    const references = new Set(Object.values(guides).flatMap(passages => passages?.map(passage => passage.source.file) ?? []));
    for (const reference of references) {
      const [file, anchor] = reference.split('#');
      const markdown = readFileSync(new URL(`../research/${file}`, import.meta.url), 'utf8');
      if (anchor) {
        const headings = [...markdown.matchAll(/^#+ (.+)$/gm)].map(([, heading]) =>
          heading!.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replace(/ /g, '-'));
        expect(headings, reference).toContain(anchor);
      }
    }
  });
});
