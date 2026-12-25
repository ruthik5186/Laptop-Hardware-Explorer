import Ajv from 'ajv/dist/2020';
import { describe, expect, it } from 'vitest';
import catalog from '../architecture/catalog.json';
import catalogSchema from '../architecture/catalog.schema.json';
import learning from '../architecture/learning.json';
import learningSchema from '../architecture/learning.schema.json';

describe('approved architecture content', () => {
  const validator = new Ajv({ strict: false, allErrors: true });
  const checkCatalog = validator.compile(catalogSchema);
  const checkLearning = validator.compile(learningSchema);

  it('accepts both published documents and rejects unsupported versions', () => {
    expect(checkCatalog(catalog), JSON.stringify(checkCatalog.errors)).toBe(true);
    expect(checkLearning(learning), JSON.stringify(checkLearning.errors)).toBe(true);
    expect(checkCatalog({ ...catalog, version: -1 })).toBe(false);
    expect(checkLearning({ ...learning, catalogVersion: -1 })).toBe(false);
  });

  it('resolves graph endpoints, lesson focus and scenario transitions', () => {
    const ids = new Set(catalog.components.map(component => component.id));
    expect(ids.size).toBe(catalog.components.length);
    for (const edge of catalog.relationships) {
      expect(ids.has(edge.origin)).toBe(true);
      expect(ids.has(edge.target)).toBe(true);
    }
    const bindings = new Set(learning.bindings.map(binding => binding.component));
    for (const id of bindings) expect(ids.has(id)).toBe(true);
    for (const scenario of learning.scenarios) {
      const steps = new Set(scenario.steps.map(step => step.id));
      expect(steps.has(scenario.start)).toBe(true);
      for (const step of scenario.steps) {
        for (const id of step.focus) expect(bindings.has(id)).toBe(true);
        for (const choice of step.choices) expect(steps.has(choice.target)).toBe(true);
      }
    }
  });
});
