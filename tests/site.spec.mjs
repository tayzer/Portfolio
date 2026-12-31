import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('renders the portfolio and its main navigation', async ({ page }, testInfo) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Taylor');
  await expect(page.getByRole('navigation', { name: 'Protayne websites' }).getByRole('link', { name: 'Plants' })).toHaveAttribute('href', 'https://plants.protayne.com/');
  await expect(page.getByRole('navigation', { name: 'Protayne websites' }).getByRole('link', { name: 'TADA' })).toHaveAttribute('href', 'https://tada.protayne.com/');
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize().width);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: testInfo.outputPath('portfolio.png'), fullPage: true });
  const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(accessibility.violations).toEqual([]);

  await page.getByRole('button', { name: 'Toggle theme' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('link', { name: 'Projects', exact: true }).click();
  const project = page.locator('main a[href^="project/"]').first();
  await expect(project).toBeVisible();
  const href = await project.getAttribute('href');
  await page.goto('/' + href);
  await expect(page.locator('h1')).not.toBeEmpty();
  await page.getByRole('link', { name: 'Skills', exact: true }).click();
  await expect(page.locator('h1')).toContainText('Skills');
});
