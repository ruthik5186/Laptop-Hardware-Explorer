import { expect, test } from '@playwright/test';
import hardware from '../../architecture/catalog.json' with { type: 'json' };
import learning from '../../architecture/learning.json' with { type: 'json' };
import { flows } from '../../src/domain/flows';

declare const axe: typeof import('axe-core');

const pages = [
  ...hardware.components.map(part => ({ route: 'explore/' + part.id, title: part.label })),
  ...learning.lessons.map(item => ({ route: 'lab/' + item.scenario, title: item.title })),
  ...flows.map(({ lesson }) => ({ route: 'simulate/' + lesson.scenario, title: lesson.title })),
];

for (const mode of ['beginner', 'engineering']) {
  test('accessible entry states for all guides, labs and simulations in ' + mode, async ({ page }) => {
    test.setTimeout(180000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./#/lab');
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    for (const { route, title } of pages) {
      const hash = '#/' + route + '?mode=' + mode;
      await page.evaluate(value => { location.hash = value; }, hash);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      await expect(page.getByRole('navigation', { name: 'Learning mode' })
        .locator('[aria-current=true]')).toHaveText(new RegExp('^' + mode + '$', 'i'));
      const result = await page.evaluate(async () => {
        const { violations } = await axe.run();
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          violations: violations.map(v => [v.id, v.nodes.map(n => n.target)]),
        };
      });
      expect.soft(result, hash).toEqual({ overflow: false, violations: [] });
    }
    console.log('Audited entry states', mode, pages.length);
  });
}
