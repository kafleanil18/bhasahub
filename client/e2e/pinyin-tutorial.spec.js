import { expect, test } from '@playwright/test';

for (const { width, height } of [{ width: 320, height: 740 }, { width: 1440, height: 900 }]) {
  test(`pinyin tutorial and voice selection at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.route('**/api/**', route => route.fulfill({ json: [] }));
    await page.goto('/practice/pinyin');

    const female = page.getByRole('button', { name: 'Female voice' });
    const male = page.getByRole('button', { name: 'Male voice', exact: true });
    const femaleColor = await female.evaluate(button => getComputedStyle(button).backgroundColor);
    await male.click();
    await expect(male).toHaveAttribute('aria-pressed', 'true');
    const maleColor = await male.evaluate(button => getComputedStyle(button).backgroundColor);
    expect(maleColor).not.toBe(femaleColor);

    const help = page.getByRole('button', { name: 'Start pinyin tutorial' });
    await help.click();
    const tour = page.getByRole('dialog');
    await expect(tour.getByRole('heading', { name: 'Find a syllable' })).toBeVisible();
    const next = tour.getByRole('button', { name: 'Next', exact: true });
    await expect(next).toBeFocused();
    for (const heading of ['Choose a tone', 'Choose a voice', 'Play sounds from the chart', 'Read the pinyin guide', 'Test your ear']) {
      await next.click();
      await expect(tour.getByRole('heading', { name: heading })).toBeVisible();
      await expect(tour.locator('.studio-tour-spotlight')).toBeVisible();
    }
    await tour.getByRole('button', { name: 'Back' }).click();
    await expect(tour.getByRole('heading', { name: 'Read the pinyin guide' })).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await tour.getByRole('button', { name: 'Finish tour' }).click();
    await expect(tour).toHaveCount(0);
    await expect(help).toBeFocused();

    await help.click();
    await page.keyboard.press('Escape');
    await expect(tour).toHaveCount(0);
  });
}

test('guests can switch between the chart, Learn and the public tone-pair explorer', async ({ page }) => {
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path.endsWith('/tone-practice/pairs/explore')) {
      expect(route.request().headers().authorization).toBeUndefined();
      return route.fulfill({ json: { pairs: [{
        id: 'ni-hao', hanzi: '你好', english: 'hello',
        writtenPinyin: 'nǐ hǎo', pinyin: 'ní hǎo',
        writtenTones: [3, 3], tones: [2, 3], rule: 'third',
      }] } });
    }
    return route.fulfill({ json: [] });
  });

  await page.goto('/practice/pinyin');
  const chart = page.locator('table.pinyin-table');
  const search = page.getByRole('searchbox', { name: 'Search syllables' });
  await expect(chart).toBeVisible();

  await page.getByRole('link', { name: 'Learn', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'How a syllable is built' })).toBeVisible();
  await expect(chart).toHaveCount(0);
  await expect(search).toHaveCount(0);

  await page.getByRole('link', { name: 'Identifying tones' }).click();
  await expect(page).toHaveURL(/\/practice\/tones$/);
  await expect(page.getByRole('heading', { name: 'How a syllable is built' })).toHaveCount(0);
  await expect(chart).toHaveCount(0);
  await expect(search).toHaveCount(0);
  const grid = page.getByRole('grid', { name: 'Tone pair combinations' });
  await expect(grid).toBeVisible();
  await grid.locator('.tone-pair-cell:not(.is-empty)').click();
  await expect(page.getByRole('button', { name: 'Play 你好' })).toBeVisible();

  await page.reload();
  await expect(grid).toBeVisible();
  await page.getByRole('link', { name: 'Pinyin Chart' }).click();
  await expect(chart).toBeVisible();
  await expect(grid).toHaveCount(0);
});

test('pinyin switches its landscape while the dark header and footer follow to other pages', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path.endsWith('/pinyin-table')) {
      return route.fulfill({ json: {
        syllables: ['b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h'].flatMap(initial =>
          ['a', 'ai', 'an', 'ang', 'ao', 'o', 'e', 'i', 'u'].map(final => ({ initial, final, syllable: initial + final }))),
      } });
    }
    return route.fulfill({ json: [] });
  });

  await page.goto('/practice/pinyin');
  const landscape = page.locator('.pinyin-landscape');
  const header = page.locator('.site-header');
  const footer = page.locator('.site-footer');
  await expect(landscape).toHaveCSS('background-image', /pinyin-landscape-light\.webp/);
  await expect.poll(() => landscape.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await page.screenshot({ path: testInfo.outputPath('pinyin-ivory.png') });

  const theme = header.locator('.header-right .theme-toggle-compact');
  await theme.click();
  await expect(landscape).toHaveCSS('background-image', /pinyin-landscape-dark\.webp/);
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(17, 17, 17)');
  await expect(header).toHaveCSS('border-bottom-color', 'rgb(128, 96, 57)');
  await expect(footer).toHaveCSS('border-top-color', 'rgb(128, 96, 57)');
  await page.screenshot({ path: testInfo.outputPath('pinyin-burgundy.png') });

  await page.goto('/about-hsk');
  await expect(landscape).toHaveCount(0);
  await expect(header).toHaveCSS('border-bottom-color', 'rgb(128, 96, 57)');
  await expect(footer).toHaveCSS('border-top-color', 'rgb(128, 96, 57)');
});
