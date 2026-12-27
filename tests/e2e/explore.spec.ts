import { expect, test } from '@playwright/test';

const pages = [
  { id: 'cpu', heading: 'Processor', engineering: 'Dali B1', lab: 'memory-read' },
  { id: 'memory', heading: 'System memory', engineering: '38.4 GB/s', lab: 'memory-read' },
  { id: 'hdd', heading: 'Hard drive', engineering: '4096-byte', lab: 'startup' },
  { id: 'fan', heading: 'Cooling fan', engineering: 'forced convection', lab: 'thermal-fault' },
  { id: 'heatpipe', heading: 'Heatpipe', engineering: 'capillary action', lab: 'thermal-fault' },
  { id: 'heatsink', heading: 'Heatsink', engineering: 'fin-to-air thermal resistance', lab: 'thermal-fault' },
  { id: 'thermal-interface', heading: 'Thermal interface', engineering: 'contact resistance', lab: 'thermal-fault' },
];

for (const guide of pages) {
  test(`${guide.id} supports both modes, citations and lab navigation`, async ({ page }) => {
    await page.goto(`./#/explore/${guide.id}`);
    await expect(page.getByRole('heading', { level: 1, name: guide.heading })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Beginner', exact: true })).toHaveAttribute('aria-current', 'true');
    await expect(page.getByText(guide.engineering)).toHaveCount(0);
    const sources = page.locator('section a[href*="/blob/work/research/"]');
    expect(await sources.count()).toBeGreaterThan(0);
    await expect(sources.first()).toBeVisible();
    await page.getByRole('link', { name: 'Engineering', exact: true }).press('Enter');
    await expect(page.getByText(guide.engineering)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Engineering', exact: true })).toHaveAttribute('aria-current', 'true');
    await page.reload();
    await expect(page.getByText(guide.engineering)).toBeVisible();
    const related = page.getByRole('region', { name: 'Related labs' });
    await related.locator(`a[href*="/lab/${guide.lab}"]`).press('Enter');
    await expect(page).toHaveURL(new RegExp(`/lab/${guide.lab}\\?mode=engineering$`));
    await expect(page.getByRole('heading', { name: 'Step 1', exact: true })).toBeVisible();
  });
}

test('CPU focus links from the memory lab back to its guide in the same mode', async ({ page }) => {
  await page.goto('./#/lab/memory-read?mode=engineering');
  await page.getByRole('list', { name: 'Components in focus' }).getByRole('link', { name: 'CPU core activity, primary focus' }).press('Enter');
  await expect(page).toHaveURL(/\/explore\/cpu\?mode=engineering$/);
  await expect(page.getByText('Dali B1')).toBeVisible();
});

test('new guides distinguish existing lab connections from pending lab coverage', async ({ page }) => {
  await page.goto('./#/explore/dimm-1?mode=engineering');
  await expect(page.getByText(/M471A1K43EB1-CWE/)).toBeVisible();
  await page.getByRole('region', { name: 'Related labs' }).getByRole('link').press('Enter');
  await expect(page).toHaveURL(/\/lab\/memory-read\?mode=engineering$/);
  await page.goto('./#/explore/usb-c?mode=engineering');
  await expect(page.getByText(/data only/)).toBeVisible();
  await expect(page.getByRole('region', { name: 'Related labs' })).toHaveCount(0);
  await page.getByRole('link', { name: 'Browse available labs' }).press('Enter');
  await expect(page).toHaveURL(/\/lab\?mode=engineering$/);
});
