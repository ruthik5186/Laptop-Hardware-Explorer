import { expect, test } from 'vitest';
import { hardware } from '../src/domain/content';
import { flows } from '../src/domain/flows';

for (const { lesson, scenario } of flows) {
  test(scenario.id + ' has complete, terminating paths and valid component references', () => {
    expect(lesson.scenario).toBe(scenario.id);
    const steps = new Map(scenario.steps.map(step => [step.id, step]));
    expect(steps.size).toBe(scenario.steps.length);
    const visited = new Set<string>();
    function visit(id: string, path: string[]) {
      expect(path).not.toContain(id);
      const step = steps.get(id)!;
      expect(step).toBeDefined();
      visited.add(id);
      expect(step.focus.length).toBeGreaterThan(0);
      for (const component of step.focus) {
        expect(hardware.components.some(item => item.id === component)).toBe(true);
      }
      expect(step.evidence.length).toBeGreaterThan(0);
      for (const mode of ['beginner', 'engineering'] as const) {
        expect(step.transcript[mode].trim()).toBeTruthy();
        for (const choice of step.choices) expect(choice.label[mode].trim()).toBeTruthy();
      }
      for (const choice of step.choices) visit(choice.target, [...path, id]);
    }
    visit(scenario.start, []);
    expect(visited.size).toBe(steps.size);
  });
}
