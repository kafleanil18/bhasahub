import { test, expect } from '@playwright/test';

const table = {
  initials: ['', 'm', 'j', 'l'],
  finals: ['a', 'o', 'ü'],
  syllables: [
    { initial: 'm', final: 'a', syllable: 'ma' },
    { initial: 'j', final: 'ü', syllable: 'ju' },
    { initial: 'l', final: 'ü', syllable: 'lü' },
    { initial: '', final: 'o', syllable: 'yo' },
  ],
};

async function prepare(page, { tableAvailable = true } = {}) {
  const apiPaths = [];
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname;
    apiPaths.push(path);
    if (path.endsWith('/pinyin-table')) return route.fulfill(tableAvailable ? { json: table } : { status: 503, json: { error: 'offline' } });
    return route.fulfill({ json: [] });
  });
  await page.route('https://raw.githubusercontent.com/**', route => route.fulfill({ status: 200, contentType: 'audio/mpeg', body: Buffer.from([0xff, 0xfb, 0x90, 0x64]) }));
  await page.goto('/practice/pinyin');
  return apiPaths;
}

test('the default chart stays playable when the local API is unavailable', async ({ page }) => {
  await prepare(page, { tableAvailable: false });
  const ma = page.locator('td.pinyin-syllable', { hasText: /^ma$/ }).first();
  await expect(ma).toBeVisible();
  await ma.click();
  await page.locator('.pinyin-tone-card', { hasText: 'mā' }).click();
  await expect(page.locator('audio')).toHaveAttribute('src', 'https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k/syllabs/cmn-ma1.mp3');
});

test('the chart uses external recordings for both collections and never loads saved pinyin audio', async ({ page }) => {
  const apiPaths = await prepare(page);
  await page.locator('td.pinyin-syllable', { hasText: /^ma$/ }).click();
  await page.locator('.pinyin-tone-card', { hasText: 'mā' }).click();
  await expect(page.locator('audio')).toHaveAttribute('src', 'https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k/syllabs/cmn-ma1.mp3');
  await page.keyboard.press('Escape');

  await page.locator('td.pinyin-syllable', { hasText: /^ju$/ }).click();
  await page.locator('.pinyin-tone-card', { hasText: 'jù' }).click();
  await expect(page.locator('audio')).toHaveAttribute('src', 'https://raw.githubusercontent.com/cmguo/PinYinSound/master/ju4.mp3');
  expect(apiPaths.filter(path => path.includes('pinyin-recordings') || path.includes('/tts'))).toEqual([]);
  await expect(page.getByRole('button', { name: 'Female voice' })).toHaveCount(0);
});

test('ü uses v in upstream filenames and missing recordings are unavailable', async ({ page }) => {
  await prepare(page);
  await page.locator('td.pinyin-syllable', { hasText: /^lü$/ }).click();
  await page.locator('.pinyin-tone-card', { hasText: 'lǚ' }).click();
  await expect(page.locator('audio')).toHaveAttribute('src', 'https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k/syllabs/cmn-lv3.mp3');
  await page.keyboard.press('Escape');

  await page.locator('td.pinyin-syllable', { hasText: /^yo$/ }).click();
  await expect(page.locator('.pinyin-tone-card', { hasText: 'yó' })).toBeDisabled();
  await expect(page.locator('.pinyin-tone-card', { hasText: 'yǒ' })).toBeDisabled();
  await expect(page.locator('.pinyin-tone-card', { hasText: 'yò' })).toBeDisabled();
});
