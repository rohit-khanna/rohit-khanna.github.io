import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('shows the main sections', async ({ page }) => {
  await expect(page).toHaveTitle(/Rohit Khanna/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  for (const name of ['Selected work', 'Career', 'Learning and experiments']) {
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
  }
});

test('footer shows the quote', async ({ page }) => {
  await expect(page.getByRole('contentinfo', { name: 'Contact' })).toContainText('Happy to talk about frontend architecture');
});

test('navigation scrolls to each section', async ({ page }) => {
  for (const [label, id] of [['Work', 'work'], ['Career', 'career'], ['Learning', 'learning'], ['Contact', 'contact']]) {
    await page.getByRole('navigation').getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});

test('changing the shared header updates every app and this page', async ({ page }) => {
  const indigo = 'rgb(76, 85, 166)';
  await page.getByRole('radio', { name: 'Indigo' }).check();
  await expect(page.locator('.site-header')).toHaveCSS('background-color', indigo);
  await expect(page.locator('#contact')).toHaveCSS('background-color', indigo);
  for (const bar of await page.locator('.app-bar').all()) {
    await expect(bar).toHaveCSS('background-color', indigo);
  }
});

test('ships no client-side JavaScript', async ({ page }) => {
  await expect(page.locator('script')).toHaveCount(0);
});

test('contact links are correct', async ({ page }) => {
  const contact = page.locator('#contact');
  await expect(contact.getByRole('link', { name: /@/ })).toHaveAttribute('href', 'mailto:rohitkhanna1989@outlook.com');
  await expect(contact.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', /linkedin\.com\/in\/rohitkhanna1989/);
  await expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/rohit-khanna');
});

test('case studies stay anonymous', async ({ page }) => {
  await expect(page.locator('#work')).not.toContainText(/comcast|xfinity|polaris|adobe|akamai|sitecore/i);
});

test('has no sideways scrolling', async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('hero text is not cut off', async ({ page }) => {
  const width = page.viewportSize()!.width;
  for (const el of [page.locator('h1'), page.locator('.role'), page.locator('.picker')]) {
    const box = (await el.boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(width);
  }
});

test('case study text is all one size', async ({ page }) => {
  const sizes = await page.locator('.case dd').evaluateAll((els) => els.map((el) => getComputedStyle(el).font));
  expect(new Set(sizes).size).toBe(1);
});

test('has no accessibility violations', async ({ page }) => {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
});

test('unknown pages show the 404 page', async ({ page }) => {
  const response = await page.goto('/nope');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'home page' })).toBeVisible();
});
