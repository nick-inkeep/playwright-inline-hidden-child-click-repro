import { test, expect } from '@playwright/test';

const content = `
  <p style="line-height: 27px">
    Before
    <span id="target" onclick="window.clicked = true"><span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)">hidden label</span><span>visible</span></span>
    after
  </p>
`;

test('click inline element whose first child is visually hidden', async ({ page }) => {
  await page.setContent(content);
  await page.locator('#target').click({ timeout: 3000 });
  expect(await page.evaluate(() => (window as any).clicked)).toBe(true);
});

test('control: click the visible child', async ({ page }) => {
  await page.setContent(content);
  await page.locator('#target > span:last-child').click({ timeout: 3000 });
  expect(await page.evaluate(() => (window as any).clicked)).toBe(true);
});
