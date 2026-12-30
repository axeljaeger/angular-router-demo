import { type Page, expect, test } from '@playwright/test';

const url = (page: Page) => page.getByTestId('url');
const errors: string[] = [];

test.beforeEach(({ page }) => {
  errors.length = 0;
  page.on('pageerror', (error) => errors.push(error.message));
});

test('every chapter opens without an error, in both languages', async ({ page }) => {
  for (const [locale, name] of [['en', 'Waypost'], ['de', 'Wegweiser']] as const) {
    await page.goto(`/${locale}`);
    const links = page.locator('nav.lessons a');
    await expect(links).toHaveCount(24);
    for (const link of await links.all()) {
      await link.click();
      await expect(link).toHaveAttribute('aria-current', 'page');
      await expect(page).toHaveTitle(new RegExp(` · ${name}$`));
    }
  }
  expect(errors).toEqual([]);
});

test('the language is a prefix the routes do not know about', async ({ page }) => {
  await page.goto('/de/inputs/gamsegg?unit=ft');
  await expect(url(page)).toHaveText('/inputs/gamsegg?unit=ft');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(/\/en\/inputs\/gamsegg\?unit=ft$/);
  await expect(page.getByTestId('altitude')).toHaveText('5,315 ft');
});

test('filters survive a reload and add no history entries', async ({ page }) => {
  await page.goto('/en/filters');
  await page.getByRole('link', { name: 'Highest first' }).click();
  // Merging starts from the current URL, so let the first navigation finish.
  await expect(url(page)).toHaveText('/filters?sort=altitude');
  await page.getByRole('searchbox').pressSequentially('kar');
  await expect(url(page)).toHaveText('/filters?sort=altitude&q=kar');
  await page.reload();
  await expect(page.locator('.rows li')).toHaveText([/Silberkar/, /Karwinkel/]);
  await page.goBack();
  await expect(url(page)).toHaveText('/filters');
});

test('a list with one entry is an array until the page is reloaded', async ({ page }) => {
  await page.goto('/en/lists');
  const value = page.getByTestId('value');
  await page.getByRole('link', { name: 'Gamsegg' }).click();
  await expect(url(page)).toHaveText('/lists?hut=gamsegg');
  await expect(value).toHaveText('[ "gamsegg" ]');
  await page.reload();
  await expect(value).toHaveText('"gamsegg"');
  await page.getByRole('link', { name: 'Silberkar' }).click();
  await expect(url(page)).toHaveText('/lists?hut=gamsegg&hut=silberkar');
  await page.getByRole('link', { name: 'Gamsegg' }).click();
  await page.getByRole('link', { name: 'Silberkar' }).click();
  await expect(url(page)).toHaveText('/lists');
});

test('the side panel is independent of the page', async ({ page }) => {
  await page.goto('/en/panel');
  const frame = page.locator('.frame-body');
  await frame.getByRole('link', { name: 'Gamsegg' }).click();
  await expect(url(page)).toHaveText('/panel/huts/(list//aside:hut/gamsegg)');
  await frame.getByRole('link', { name: 'Profiles' }).click();
  await expect(url(page)).toHaveText('/panel/huts/(profiles//aside:hut/gamsegg)');
  await expect(frame.getByRole('heading', { name: 'Gamsegg' })).toBeVisible();
  await frame.getByRole('link', { name: 'Silberkar' }).click();
  await expect(url(page)).toHaveText('/panel/huts/(profiles//aside:hut/silberkar)');
  await frame.getByRole('link', { name: 'Close panel' }).click();
  await expect(url(page)).toHaveText('/panel/huts/profiles');
});

test('login leads back to the requested page', async ({ page }) => {
  await page.goto('/en/access');
  await page.getByRole('link', { name: 'Cash book' }).click();
  await expect(url(page)).toHaveText('/access/login?returnTo=%2Faccess%2Fcash-book');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(url(page)).toHaveText('/access/cash-book');
  await page.getByRole('link', { name: 'Front desk' }).click();
  await expect(page.getByRole('heading', { name: 'warden view' })).toBeVisible();
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('heading', { name: 'visitor view' })).toBeVisible();
});

test('unsaved input survives a refused step back', async ({ page }) => {
  await page.goto('/en/tabs/karwinkel/way');
  await page.getByRole('link', { name: 'Unsaved input' }).click();
  await page.getByRole('textbox').fill('Great soup');
  await page.goBack();
  await page.getByRole('button', { name: 'Keep writing' }).click();
  await expect(page).toHaveURL(/\/unsaved\/entry$/);
  await expect(page.getByRole('textbox')).toHaveValue('Great soup');
  await page.goBack();
  await page.getByRole('button', { name: 'Discard entry' }).click();
  await expect(page).toHaveURL(/\/tabs\/karwinkel\/way$/);
});

test('a newer navigation replaces a slow one, a failed one leaves the page alone', async ({ page }) => {
  await page.goto('/en/resolve');
  const frame = page.locator('.frame-body');
  await frame.getByRole('link', { name: 'Nebelstein' }).click();
  await expect(page.getByRole('progressbar')).toBeVisible();
  await frame.getByRole('link', { name: 'Gamsegg' }).click();
  await expect(frame.getByRole('heading', { name: 'Gamsegg' })).toBeVisible();
  await page.getByText('What the router reports').click();
  await expect(page.getByTestId('trace')).toContainText('SupersededByNewNavigation');
  await frame.getByRole('link', { name: 'fails to load' }).click();
  await expect(page.getByRole('alert')).toContainText('avalanche');
  await expect(url(page)).toHaveText('/resolve/gamsegg');
  expect(errors).toEqual([]);
});

test('the page appears before slow data', async ({ page }) => {
  await page.goto('/en/resources');
  const frame = page.locator('.frame-body');
  await frame.getByRole('link', { name: 'Gamsegg' }).click();
  await expect(page.getByTestId('weather')).toContainText('Asking');
  await expect(page.getByTestId('weather')).toContainText('°C');
  await page.getByRole('button', { name: 'Measure again' }).click();
  await expect(page.getByTestId('weather')).toContainText('Asking');
  await expect(page.getByTestId('weather')).toContainText('°C');
});

test('data for the next page belongs to its history entry', async ({ page }) => {
  await page.goto('/en/state');
  const reserve = (hut: string) => page.locator('.rows li', { hasText: hut }).getByRole('link').click();
  const reservation = page.getByTestId('reservation');
  await reserve('Gamsegg');
  await expect(reservation).toContainText('Gamsegg');
  await page.getByRole('link', { name: 'Pick another hut' }).click();
  await reserve('Silberkar');
  await expect(reservation).toContainText('Silberkar');
  await page.reload();
  await expect(reservation).toContainText('Silberkar');
  await page.goBack();
  await expect(url(page)).toHaveText('/state');
  await page.goBack();
  await expect(reservation).toContainText('Gamsegg');
});

test('a preview shows the address of the full page', async ({ page, context }) => {
  await page.goto('/en/address');
  const frame = page.locator('.frame-body');
  await frame.getByRole('link', { name: 'Gamsegg' }).click();
  await expect(frame).toContainText('Preview above the list');
  await expect(page).toHaveURL(/\/en\/address\/hut\/gamsegg$/);
  await expect(url(page)).toHaveText('/address/hut/gamsegg');
  await frame.getByRole('link', { name: 'Summit' }).click();
  await expect(frame).toContainText('Closed until spring');
  await expect(url(page)).toHaveText('/address/summit');
  await page.goBack();
  await expect(frame).toContainText('Preview above the list');
  const shared = await context.newPage();
  await shared.goto(page.url());
  await expect(shared.locator('.frame-body')).toContainText('The full page');
});

test('only pages that were reached are counted', async ({ page }) => {
  await page.goto('/en/progress');
  const frame = page.locator('.frame-body');
  await expect(page.getByTestId('busy')).toHaveText('Arrived.');
  await frame.getByRole('link', { name: 'Nebelstein' }).click();
  await expect(page.getByTestId('busy')).toHaveText('On the way …');
  await frame.getByRole('link', { name: 'Gamsegg' }).click();
  await expect(frame.getByRole('heading', { name: 'Gamsegg' })).toBeVisible();
  await expect(page.getByTestId('views').locator('li', { hasText: 'gamsegg' })).toContainText('1');
  await expect(page.getByTestId('views')).not.toContainText('nebelstein');
});

test('a plugin adds a page at runtime', async ({ page }) => {
  await page.goto('/en/lazy');
  await page.getByRole('button', { name: 'marmot' }).click();
  await page.getByRole('link', { name: 'Marmots' }).click();
  await expect(page.locator('.frame-body')).toContainText('They whistle');
  await expect(page.getByTestId('flora')).toHaveText('loaded in the background');
  await page.getByRole('link', { name: 'Knots' }).click();
  await expect(page.locator('.frame-body')).toContainText('Figure eight');
  expect(errors).toEqual([]);
});

test('only the marked route is preloaded', async ({ page }) => {
  await page.goto('/en/lazy');
  await expect(page.getByTestId('flora')).toHaveText('loaded in the background');
  await expect(page.getByTestId('knots')).toHaveText('not loaded yet');
  await page.getByRole('link', { name: 'Knots' }).click();
  await expect(page.getByTestId('knots')).toHaveText('loaded on click');
});

test('a booking lives as long as its routes', async ({ page }) => {
  await page.goto('/en/scope');
  const frame = page.locator('.frame-body');
  await frame.getByRole('button', { name: 'Gamsegg' }).click();
  await frame.getByRole('link', { name: 'Nights' }).click();
  await frame.getByRole('spinbutton').fill('3');
  await frame.getByRole('link', { name: 'Summary' }).click();
  await expect(page.getByTestId('summary')).toHaveText('Booking object no. 1: Gamsegg, nights: 3');
  await frame.getByRole('link', { name: 'Cancel booking' }).click();
  await expect(page.getByTestId('lifetime')).toHaveText('Booking objects created: 1, destroyed: 1');
  await frame.getByRole('link', { name: 'Start a new booking' }).click();
  await frame.getByRole('link', { name: 'Summary' }).click();
  await expect(page.getByTestId('summary')).toHaveText('Booking object no. 2: Nebelstein, nights: 1');
});

test('a kept page keeps its input, even across chapters', async ({ page }) => {
  await page.goto('/en/reuse');
  const box = page.getByRole('textbox');
  await box.fill('rope');
  await page.getByRole('link', { name: 'always new' }).click();
  await expect(box).toHaveValue('');
  await box.fill('axe');
  await page.locator('nav.lessons').getByRole('link', { name: 'Tabs' }).click();
  await page.locator('nav.lessons').getByRole('link', { name: 'Keep pages alive' }).click();
  await expect(box).toHaveValue('rope');
  await page.getByRole('link', { name: 'always new' }).click();
  await expect(box).toHaveValue('');
});

test('back restores the scroll position', async ({ page }) => {
  await page.goto('/en/scroll');
  await page.locator('.picks').getByRole('link', { name: 'Silberkar' }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500);
  const before = await page.evaluate(() => scrollY);
  await page.locator('#silberkar').getByRole('link', { name: 'Take a break' }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(before);
});

test('links give view transitions a direction', async ({ page }) => {
  await page.goto('/en/transitions/karwinkel');
  await expect(page.getByRole('link', { name: 'Next hut' })).toBeVisible();
  await page.waitForTimeout(500); // the transition of the first page
  await page.evaluate(() => {
    const seen: string[] = [];
    Object.assign(window, { seen });
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (update) => {
      const transition = start(update);
      void transition.ready.then(
        () => seen.push([...transition.types].join() || 'plain'),
        () => seen.push('skipped'),
      );
      return transition;
    };
  });
  const seen = () => page.evaluate(() => (window as unknown as { seen: string[] }).seen);
  await page.getByRole('link', { name: 'Next hut' }).click();
  await expect.poll(seen).toEqual(['next']);
  await page.getByRole('link', { name: 'Previous hut' }).click();
  await expect.poll(seen).toEqual(['next', 'previous']);
  await page.locator('nav.lessons').getByRole('link', { name: 'Tabs' }).click();
  await expect.poll(seen).toEqual(['next', 'previous', 'skipped']);
});
