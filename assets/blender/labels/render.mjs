// Rebuild the two original decals from their editable SVG sources.
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: process.env.LAPTOP_CHROMIUM });
try {
  const page = await browser.newPage();
  for (const name of ['drive', 'battery']) {
    await page.setContent(readFileSync(new URL(name + '.svg', import.meta.url), 'utf8'));
    await page.locator('svg').screenshot({ path: 'assets/blender/textures/' + name + '.jpg', quality: 90 });
  }
} finally {
  await browser.close();
}
