import { expect, test, type Page } from '@playwright/test';
import learning from '../../architecture/learning.json' with { type: 'json' };

const paths = {
  'memory-read': [['hit'], ['miss', 'open', 'next'], ['miss', 'closed', 'next', 'next']],
  startup: [['next', 'available', 'next', 'next'], ['next', 'missing']],
  'thermal-fault': [['normal', 'clear', 'next'], ['normal', 'blocked', 'next'], ['contact', 'next']],
};

async function expectDiagram(page: Page, focus: string[], mode: 'beginner' | 'engineering') {
  const labels = focus.map(id => learning.bindings.find(binding => binding.component === id)!.label[mode]);
  const diagram = page.getByRole('figure', { name: /Functional diagram/ });
  await expect(diagram.locator('[data-focus="primary"] strong')).toHaveText(labels[0]!);
  await expect.poll(async () => (await diagram.locator('[data-focus="supporting"] strong').allTextContents()).sort())
    .toEqual(labels.slice(1).sort());
  const links = page.getByRole('list', { name: 'Components in focus' }).getByRole('link');
  await expect(links).toHaveCount(labels.length);
  await expect(links.first()).toHaveAccessibleName(`${labels[0]}, primary focus`);
}

for (const mode of ['beginner', 'engineering'] as const) {
  for (const [id, branches] of Object.entries(paths)) {
    test(`${id} supports every path in ${mode}`, async ({ page }) => {
      test.setTimeout(90_000);
      const lesson = learning.lessons.find(item => item.scenario === id)!;
      const scenario = learning.scenarios.find(item => item.id === id)!;
      await page.goto(`./#/lab/${id}?mode=${mode}`);
      await expect(page.getByText(lesson.objective[mode], { exact: true })).toBeVisible();
      for (const branch of branches) {
        let step = scenario.steps.find(item => item.id === scenario.start)!;
        await expectDiagram(page, step.focus, mode);
        for (const action of branch) {
          const choice = step.choices.find(item => item.action === action)!;
          await page.getByRole('button', { name: choice.label[mode], exact: true }).press('Enter');
          step = scenario.steps.find(item => item.id === choice.target)!;
          await expectDiagram(page, step.focus, mode);
        }
        await expect(page.getByRole('heading', { name: `Step ${branch.length + 1}` })).toBeFocused();
        await expect(page.getByRole('heading', { name: 'Self-check' })).toBeVisible();
        await page.getByRole('button', { name: 'Reveal answer' }).click();
        await expect(page.getByText(lesson.answer[mode], { exact: true })).toBeVisible();

        const other = mode === 'beginner' ? 'engineering' : 'beginner';
        await page.getByRole('link', { name: other === 'beginner' ? 'Beginner' : 'Engineering', exact: true }).click();
        await expectDiagram(page, step.focus, other);
        await expect(page.getByText(lesson.answer[other], { exact: true })).toBeVisible();
        await page.getByRole('link', { name: mode === 'beginner' ? 'Beginner' : 'Engineering', exact: true }).click();
        await page.getByRole('button', { name: 'Back one step' }).click();
        await expect(page.getByRole('heading', { name: 'Self-check' })).toHaveCount(0);
        await page.getByRole('button', { name: 'Restart lesson' }).click();
        await expect(page.getByRole('heading', { name: 'Step 1', exact: true })).toBeFocused();
        await expect(page.getByRole('button', { name: 'Back one step' })).toBeDisabled();
        await expectDiagram(page, scenario.steps.find(item => item.id === scenario.start)!.focus, mode);
      }
    });
  }
}


test('lesson remains operable without the diagram and honors reduced motion and forced colors', async ({ page }) => {
  const assets: string[] = [];
  await page.route('**/*.glb', route => { assets.push(route.request().url()); return route.abort(); });
  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
  await page.goto('./#/lab/memory-read?mode=engineering');
  await expect(page.getByText('Primary focus', { exact: true })).toBeVisible();
  await page.addStyleTag({ content: '.lab-diagram { display: none }' });
  await page.getByRole('button', { name: 'Miss through all caches' }).press('Enter');
  await page.getByRole('button', { name: 'Precharged bank' }).press('Enter');
  await expect(page.getByRole('heading', { name: 'Step 3' })).toBeFocused();
  await expect(page.getByRole('region', { name: 'Step 3' }).getByText(/ACTIVATE connects cells/)).toBeVisible();
  await expect(page.getByRole('list', { name: 'Components in focus' }).getByRole('link')).toHaveCount(2);
  const tree = await page.getByRole('list', { name: 'Components in focus' }).ariaSnapshot();
  expect(tree).toContain('primary focus');

  expect(assets).toEqual([]);
});
