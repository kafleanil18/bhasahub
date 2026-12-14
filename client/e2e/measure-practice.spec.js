import { test, expect } from '@playwright/test';
function audio() {
  const b = Buffer.alloc(1644); b.write('RIFF'); b.writeUInt32LE(b.length - 8, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24);
  b.writeUInt32LE(16000, 28); b.writeUInt16LE(2, 32); b.write('data', 36); b.writeUInt32LE(1600, 40); return b;
}

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem('token', 'fixture'); localStorage.setItem('user', JSON.stringify({ id: 'student', name: 'Student', role: 'student' }));
    const voice = { name: 'Google 普通话（中国大陆）', lang: 'zh-CN', voiceURI: 'google-zh' };
    const synth = new EventTarget(); synth.getVoices = () => [voice]; synth.cancel = () => {};
    window.__spoken = [];
    synth.speak = utterance => setTimeout(() => window.__spoken.push(utterance.text), 0) && setTimeout(() => { utterance.onstart?.(); setTimeout(() => utterance.onend?.(), 30); }, 10);
    Object.defineProperty(window, 'speechSynthesis', { value: synth });
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  });
  await page.route('https://**/*', route => route.abort());
  await page.route('https://raw.githubusercontent.com/**', route => route.fulfill({ body: audio(), contentType: 'audio/wav' }));
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname;
    return route.fulfill({ json: path === '/api/access-requests/my' ? [{ scope: 'tests', status: 'approved' }] : [] });
  });
}

test('measure-word reference plays the isolated recorded reading', async ({ page }) => {
  await prepare(page);
  await page.goto('/practice/measure-words');
  await page.getByText('Review the 10 measure words').click();
  const request = page.waitForRequest('https://raw.githubusercontent.com/hugolpz/audio-cmn/master/64k/syllabs/cmn-ge4.mp3');
  await page.getByRole('button', { name: 'Listen to 个 (gè)' }).click();
  await request;
  await expect(page.locator('.measure-reference-error')).toHaveCount(0);
});

test('a mixed round fills the gap, explains each answer and ends with results', async ({ page }) => {
  await prepare(page);
  await page.goto('/practice/measure-words');
  await expect(page.getByRole('heading', { name: 'Measure word practice' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Female voice/ })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Mixed practice' }).click();
  await expect(page.locator('.measure-chip')).toHaveText('Mixed');
  for (let question = 1; question <= 10; question++) {
    await expect(page.getByText(`${question} / 10`, { exact: true })).toBeVisible();
    await expect(page.getByLabel('Missing measure word', { exact: true })).toBeVisible();
    await page.getByRole('group', { name: 'Choose a measure word' }).getByRole('button').first().click();
    await expect(page.locator('.measure-feedback')).toContainText(/Correct!|Use .+ here/);
    await expect(page.locator('.measure-gap[aria-label^="Measure word "]')).toBeVisible();
    if (question === 1) {
      // The answered phrase is read aloud, and can be replayed.
      await expect.poll(() => page.evaluate(() => window.__spoken.length)).toBeGreaterThan(0);
      await expect(page.getByRole('button', { name: 'Listen to the phrase' })).toBeVisible();
    }
    const next = page.getByRole('button', { name: question === 10 ? 'See results' : 'Next', exact: true });
    await expect(next).toBeFocused();
    await next.click();
  }
  await expect(page.getByRole('heading', { name: /of 10 correct/ })).toBeVisible();
  await page.getByRole('region').getByRole('button', { name: 'All topics', exact: true }).click();
  await page.getByRole('button', { name: 'Food & drinks' }).click();
  await expect(page.locator('.measure-chip')).toHaveText('Food & drinks');
});
