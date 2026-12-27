import { expect, test } from '@playwright/test';
import learning from '../../architecture/learning.json' with { type: 'json' };

const paths = {
  'memory-read': [['hit'], ['miss', 'open', 'next'], ['miss', 'closed', 'next', 'next']],
  startup: [['next', 'available', 'next', 'next'], ['next', 'missing']],
  'thermal-fault': [['normal', 'clear', 'next'], ['normal', 'blocked', 'next'], ['contact', 'next']],
};

for (const mode of ['beginner', 'engineering'] as const) {
  for (const [id, branches] of Object.entries(paths)) {
    test(`${id} supports every path in ${mode}`, async ({ page }) => {
      const lesson = learning.lessons.find(item => item.scenario === id)!;
      const scenario = learning.scenarios.find(item => item.id === id)!;
      await page.goto(`./#/lab/${id}?mode=${mode}`);
      await expect(page.getByText(lesson.objective[mode], { exact: true })).toBeVisible();
      for (const branch of branches) {
        let step = scenario.steps.find(item => item.id === scenario.start)!;
        for (const action of branch) {
          const choice = step.choices.find(item => item.action === action)!;
          await page.getByRole('button', { name: choice.label[mode], exact: true }).press('Enter');
          step = scenario.steps.find(item => item.id === choice.target)!;
        }
        await expect(page.getByRole('heading', { name: `Step ${branch.length + 1}` })).toBeFocused();
        await expect(page.getByRole('heading', { name: 'Self-check' })).toBeVisible();
        await page.getByRole('button', { name: 'Reveal answer' }).click();
        await expect(page.getByText(lesson.answer[mode], { exact: true })).toBeVisible();

        const other = mode === 'beginner' ? 'engineering' : 'beginner';
        await page.getByRole('link', { name: other === 'beginner' ? 'Beginner' : 'Engineering', exact: true }).click();
        await expect(page.getByText(lesson.answer[other], { exact: true })).toBeVisible();
        await page.getByRole('link', { name: mode === 'beginner' ? 'Beginner' : 'Engineering', exact: true }).click();
        await page.getByRole('button', { name: 'Back one step' }).click();
        await expect(page.getByRole('heading', { name: 'Self-check' })).toHaveCount(0);
        await page.getByRole('button', { name: 'Restart lesson' }).click();
        await expect(page.getByRole('heading', { name: 'Step 1', exact: true })).toBeFocused();
        await expect(page.getByRole('button', { name: 'Back one step' })).toBeDisabled();
      }
    });
  }
}
