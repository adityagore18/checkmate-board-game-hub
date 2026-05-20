import { test, expect } from '@playwright/test';

const routes = [
  { path: '/', title: /Checkmate Board Game/i },
  { path: '/tournaments.html', title: /Tournaments/i },
  { path: '/games.html', title: /Board Game Library/i },
  { path: '/menu.html', title: /Cafe Menu|Checkmate/i },
  { path: '/about.html', title: /About Us/i },
];

for (const { path, title } of routes) {
  test(`loads ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('body')).toBeVisible();
  });
}

test('home navigates to games library', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Games' }).first().click();
  await expect(page).toHaveURL(/\/games(\.html)?$/);
  await expect(page.getByRole('heading', { name: /Board Game Library/i })).toBeVisible();
});

test('tournaments page links to menu', async ({ page }) => {
  await page.goto('/tournaments.html');
  await page.getByRole('link', { name: 'Menu' }).first().click();
  await expect(page).toHaveURL(/\/menu(\.html)?$/);
});

test('home navigates to about page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'About' }).first().click();
  await expect(page).toHaveURL(/\/about(\.html)?$/);
  await expect(page).toHaveTitle(/About Us/i);
});

test('about page links to games, menu, and tournaments', async ({ page }) => {
  await page.goto('/about.html');

  await page.getByRole('link', { name: 'Library' }).first().click();
  await expect(page).toHaveURL(/\/games(\.html)?$/);

  await page.goto('/about.html');
  await page.getByRole('link', { name: 'Menu' }).first().click();
  await expect(page).toHaveURL(/\/menu(\.html)?$/);

  await page.goto('/about.html');
  await page.getByRole('link', { name: 'Tournaments' }).first().click();
  await expect(page).toHaveURL(/\/tournaments(\.html)?$/);
});