import { test, expect, devices } from '@playwright/test';

const session = { _id: '555555555555555555555555', title: 'Greetings & People', description: 'Revisit introductions and practise the phrases from class.', sessionDate: '2026-11-28', videoUrl: 'https://meeting.tencent.com/crm/SampleRec01', passcode: '8890', allowedStudents: ['student-1'] };
const students = [{ _id: 'student-1', name: 'Sita', email: 'sita@example.com' }, { _id: 'student-2', name: 'Ram', email: 'ram@example.com' }];
// `inLiveClasses`: the student paid for live classes or was marked joined, so recordings are open.
async function prepare(page, role = 'student', { inLiveClasses = true } = {}) {
  const state = { sessions: [{ ...session }], failList: false, calls: [], key: { active: false }, unseen: 0, seenCalls: 0 };
  await page.addInitScript(role => {
    if (window.top !== window.self) return;
    localStorage.setItem('token', 'fixture');
    localStorage.setItem('user', JSON.stringify({ id: 'student-1', name: 'Sita', role }));
  }, role);
  await page.route('https://**/*', route => route.abort());
  await page.route('**/api/**', route => {
    const url = new URL(route.request().url()); const path = url.pathname; const method = route.request().method();
    if (path === '/api/recorded-sessions/access') return route.fulfill({ json: { allowed: inLiveClasses, granted: inLiveClasses, paidUntil: null, unseen: inLiveClasses ? state.unseen : 0 } });
    if (path === '/api/recorded-sessions/seen') { state.seenCalls += 1; state.unseen = 0; return route.fulfill({ json: { unseen: 0 } }); }
    if (path === '/api/recorded-sessions/students') return route.fulfill({ json: students });
    if (path === '/api/recorded-sessions/mine') {
      if (state.failList) return route.fulfill({ status: 500, json: { error: 'Could not load recordings' } });
      return route.fulfill({ json: state.sessions.filter(row => !url.searchParams.get('date') || row.sessionDate === url.searchParams.get('date')).map(({ allowedStudents: _allowedStudents, ...row }) => row) });
    }
    if (path === '/api/recorded-sessions/ingest-key') {
      if (method === 'POST') { state.key = { active: true, prefix: 'xa_rec_AbCd', createdAt: '2026-12-30T08:00:00Z', lastUsedAt: null }; return route.fulfill({ status: 201, json: { ...state.key, key: 'xa_rec_AbCdEfGhIjKlMnOpQrStUvWxYz0123456789abcdefg' } }); }
      if (method === 'DELETE') { state.key = { active: false }; return route.fulfill({ json: state.key }); }
      return route.fulfill({ json: state.key });
    }
    if (path.startsWith('/api/recorded-sessions')) {
      if (method === 'POST' || method === 'PUT') {
        const body = route.request().postDataJSON(); state.calls.push({ method, body });
        const saved = { ...body, _id: session._id }; state.sessions = [saved];
        return route.fulfill({ json: saved, status: method === 'POST' ? 201 : 200 });
      }
      if (method === 'DELETE') { state.sessions = []; return route.fulfill({ json: { message: 'Removed' } }); }
      return route.fulfill({ json: state.sessions });
    }
    return route.fulfill({ json: [] });
  });
  return state;
}

// Wait for the calendar's shrink animation to end before measuring the layout.
const settled = page => page.waitForFunction(() => document.getAnimations().every(animation => animation.playState !== 'running'));

test('the calendar comes first; a recorded day opens its video with the calendar shrunk to the right', async ({ page }) => {
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  await prepare(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/recorded-sessions');
  await expect(page.getByRole('heading', { name: 'Recorded sessions', exact: true })).toBeVisible();
  // It opens on the month of the latest recording, with no video yet.
  await expect(page.getByRole('heading', { name: 'November 2026', exact: true })).toBeVisible();
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.screenshot({ path: 'test-results/recordings-calendar.png', fullPage: true });
  // A day without a recording does nothing at all.
  const empty = page.locator('[data-date="2026-11-27"]');
  await expect(empty).toHaveAttribute('aria-disabled', 'true');
  await page.evaluate(() => window.scrollTo(0, 200));
  const before = await page.evaluate(() => scrollY);
  await empty.click({ force: true });
  await expect(page).toHaveURL(/\/recorded-sessions$/);
  await expect(page.locator('iframe')).toHaveCount(0);
  expect(await page.evaluate(() => scrollY)).toBe(before);
  // A recorded day opens its video, which takes most of the page.
  await page.locator('[data-date="2026-11-28"]').click();
  await expect(page).toHaveURL(/date=2026-11-28/);
  const player = page.locator('iframe[title="Recording: Greetings & People"]');
  await expect(player).toHaveAttribute('src', session.videoUrl);
  await expect(page.locator('.recording-calendar')).toHaveCount(0);
  const back = page.getByRole('button', { name: /Close the video and go back to the calendar/ });
  await settled(page);
  const [video, mini] = [await player.boundingBox(), await back.boundingBox()];
  expect(video.height).toBeGreaterThan(560);
  expect(video.width).toBeGreaterThan(1440 * 0.7);
  expect(mini.x).toBeGreaterThan(video.x + video.width);
  await expect(page.getByText('8890', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Not playing? Open in a new tab' })).toHaveAttribute('href', session.videoUrl);
  await expect(page.locator('.recording-watch h3')).toBeFocused();
  await page.screenshot({ path: 'test-results/recordings-watching-desktop.png' });
  // Clicking the small calendar closes the video and brings the calendar back.
  await back.click();
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page).toHaveURL(/\/recorded-sessions$/);
  await expect(page.locator('[data-date="2026-11-28"]')).toBeFocused();
  // The recent list opens a video in one click; Escape and the browser's Back button close it.
  await page.getByRole('button', { name: 'Watch Greetings & People' }).click();
  await expect(player).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.locator('[data-date="2026-11-28"]').click();
  await expect(player).toBeVisible();
  await page.goBack();
  await expect(page.locator('iframe')).toHaveCount(0);
  for (const width of [320, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  }
  await page.locator('[data-date="2026-11-28"]').click();
  for (const width of [320, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  }
  expect(errors).toEqual([]);
});

test('Refresh video reloads only the player, not the page or the recordings list', async ({ page }) => {
  await prepare(page);
  let listLoads = 0;
  page.on('request', request => { if (request.url().includes('/api/recorded-sessions/mine')) listLoads += 1; });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/recorded-sessions?date=2026-11-28');
  const player = page.locator('iframe[title="Recording: Greetings & People"]');
  await expect(player).toBeVisible();
  const loadsBefore = listLoads;
  await player.evaluate(frame => { frame.dataset.old = 'yes'; });
  const refresh = page.getByRole('button', { name: 'Refresh the video player' });
  await settled(page);
  // It sits at the top, on the date's row, at the right edge of the video.
  const [button, video] = [await refresh.boundingBox(), await player.boundingBox()];
  expect(button.y + button.height).toBeLessThan(video.y);
  expect(Math.abs(button.x + button.width - (video.x + video.width))).toBeLessThan(40);
  await refresh.click();
  await expect(player).toBeVisible();
  await expect(player).not.toHaveAttribute('data-old', 'yes');
  expect(listLoads).toBe(loadsBefore);
  await expect(page).toHaveURL(/date=2026-11-28/);
  await page.screenshot({ path: 'test-results/recordings-refresh-desktop.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(refresh).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await page.screenshot({ path: 'test-results/recordings-refresh-small.png' });
});

test('a link to a day with a recording opens it; a link to an empty day shows the calendar', async ({ page }) => {
  await prepare(page);
  await page.goto('/recorded-sessions?date=2026-11-28');
  await expect(page.locator('iframe[title="Recording: Greetings & People"]')).toBeVisible();
  await page.goto('/recorded-sessions?date=2026-10-02');
  await expect(page.getByRole('heading', { name: 'October 2026', exact: true })).toBeVisible();
  await expect(page.locator('iframe')).toHaveCount(0);
});

test('YouTube links play here too, and other links fall back to a new tab', async ({ page }) => {
  const state = await prepare(page);
  state.sessions = [{ ...session, videoUrl: 'https://www.youtube.com/watch?v=abcdefghijk', passcode: '' }, { ...session, _id: '666666666666666666666666', sessionDate: '2026-11-27', title: 'Other site', videoUrl: 'https://example.com/class-7', passcode: '' }];
  await page.goto('/recorded-sessions?date=2026-11-28');
  await expect(page.locator('iframe[title="Recording: Greetings & People"]')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/abcdefghijk?rel=0');
  await page.getByRole('button', { name: /Close the video/ }).click();
  await page.locator('[data-date="2026-11-27"]').click();
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Open recording' })).toHaveAttribute('href', 'https://example.com/class-7');
});

test('on a small screen the video opens the same way, with the calendar shrunk above it on the right', async ({ page }) => {
  await prepare(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/recorded-sessions');
  await page.locator('[data-date="2026-11-27"]').click({ force: true });
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.locator('[data-date="2026-11-28"]').click();
  const player = page.locator('iframe[title="Recording: Greetings & People"]');
  await expect(player).toBeVisible();
  const back = page.getByRole('button', { name: /Close the video/ });
  await expect(back).toBeInViewport();
  await settled(page);
  const [video, mini] = [await player.boundingBox(), await back.boundingBox()];
  expect(mini.y + mini.height).toBeLessThanOrEqual(video.y + 1);
  expect(mini.x + mini.width).toBeGreaterThan(390 - 40);
  expect(video.width).toBeGreaterThan(330);
  await page.screenshot({ path: 'test-results/recordings-watching-small.png' });
  await back.click();
  await expect(page.locator('.recording-calendar')).toBeVisible();
});

const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

test('Today shows this month, and opens today’s video only if there is one', async ({ page }) => {
  const state = await prepare(page);
  const today = todayKey();
  const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(new Date());
  await page.goto('/recorded-sessions?date=2026-10-02');
  await page.getByRole('button', { name: 'Today', exact: true }).click();
  await expect(page.getByRole('heading', { name: monthName, exact: true })).toBeVisible();
  await expect(page.locator('iframe')).toHaveCount(0);
  state.sessions.push({ ...session, _id: '777777777777777777777777', title: 'Today’s class', sessionDate: today });
  await page.getByRole('button', { name: 'Refresh' }).click();
  await page.getByRole('button', { name: 'Today', exact: true }).click();
  await expect(page.locator('iframe[title="Recording: Today’s class"]')).toBeVisible();
});

test('recordings have a retry state', async ({ page }) => {
  const state = await prepare(page); state.failList = true;
  await page.goto('/recorded-sessions?date=2026-11-28');
  await expect(page.getByRole('alert')).toContainText('Could not load recordings');
  state.failList = false;
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.locator('iframe[title="Recording: Greetings & People"]')).toBeVisible();
});

test('superadmin creates, changes recipients, and removes a recording', async ({ page }) => {
  const state = await prepare(page, 'superadmin'); state.sessions = [];
  await page.goto('/admin/recorded-sessions');
  const day = page.locator('.recording-calendar-day:not(:disabled)').filter({ hasText: /^15$/ }).first();
  const chosenDate = await day.getAttribute('data-date');
  await day.click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Session title').fill('Greetings & People');
  await expect(dialog.getByLabel('Class date')).toHaveValue(chosenDate);
  await dialog.getByLabel('Recording link').fill(session.videoUrl);
  await dialog.getByLabel(/^Passcode/).fill('8890');
  await expect(dialog.getByRole('radio', { name: /All live-class students/ })).toBeChecked();
  await dialog.getByRole('radio', { name: /Only students I choose/ }).check();
  await dialog.getByRole('checkbox', { name: /Sita/ }).check();
  await dialog.getByRole('button', { name: 'Save recording' }).click();
  await expect(dialog).toHaveCount(0);
  expect(state.calls[0].body).toMatchObject({ allowedStudents: ['student-1'], audience: 'selected', passcode: '8890' });
  expect(state.calls[0].body.sessionDate).toBe(chosenDate);
  await expect(page.locator(`[data-date="${chosenDate}"]`)).toHaveAccessibleName(/1 recording$/);
  await page.getByRole('button', { name: 'Edit Greetings & People' }).click();
  await dialog.getByRole('checkbox', { name: /Sita/ }).uncheck();
  await dialog.getByRole('checkbox', { name: /Ram/ }).check();
  await page.setViewportSize({ width: 320, height: 900 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await page.screenshot({ path: 'test-results/recordings-admin-mobile.png', fullPage: true });
  await dialog.getByRole('button', { name: 'Save recording' }).click();
  await expect(dialog).toHaveCount(0);
  expect(state.calls[1].body.allowedStudents).toEqual(['student-2']);
  await page.getByRole('button', { name: 'Edit Greetings & People' }).click();
  await dialog.getByRole('radio', { name: /All live-class students/ }).check();
  await expect(dialog.getByRole('checkbox')).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Save recording' }).click();
  await expect(dialog).toHaveCount(0);
  expect(state.calls[2].body).toMatchObject({ audience: 'live-class', allowedStudents: [] });
  await expect(page.locator('.recording-admin-list')).toContainText('All live-class students · has passcode');
  await page.getByRole('button', { name: 'Remove Greetings & People' }).click();
  await dialog.getByRole('button', { name: 'Remove recording', exact: true }).click();
  await expect(page.getByText('No recordings for this date', { exact: true })).toBeVisible();
});

test('ordinary admins cannot open recorded session management', async ({ page }) => {
  await prepare(page, 'admin');
  await page.goto('/admin/recorded-sessions');
  await expect(page.getByRole('heading', { name: /page not found/i })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add recording' })).toHaveCount(0);
});

test('calendar supports month navigation, keyboard movement, and several recordings on one day', async ({ page }) => {
  const state = await prepare(page);
  state.sessions.push({ ...session, _id: '666666666666666666666666', title: 'Evening revision' });
  await page.goto('/recorded-sessions?date=2026-11-27');
  await expect(page.locator('[data-date="2026-11-28"]')).toHaveAccessibleName(/2 recordings$/);
  await page.getByRole('button', { name: 'Previous month', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'October 2026', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Next month', exact: true }).click();
  await page.locator('[data-date="2026-11-27"]').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-date="2026-11-28"]')).toBeFocused();
  await page.keyboard.press('Enter');
  // Days saved before the one-per-day rule can still hold two; both play.
  await expect(page.locator('iframe')).toHaveCount(2);
  await expect(page.getByRole('heading', { level: 3, name: 'Evening revision' })).toBeVisible();
  await page.getByRole('button', { name: /Close the video/ }).click();
  await expect(page.locator('iframe')).toHaveCount(0);
});

test('superadmin makes, replaces and turns off the VooV upload key', async ({ page }) => {
  const state = await prepare(page, 'superadmin'); state.sessions = [];
  await page.goto('/admin/recorded-sessions');
  const help = page.locator('.recording-howto');
  await expect(help.getByText('Way 1: Paste the link yourself')).toBeHidden();
  await help.getByText('How to add recordings (step by step)').click();
  await expect(help.getByText('Way 1: Paste the link yourself')).toBeVisible();
  await expect(help.getByText('Way 2: Automatic, from the class Mac')).toBeVisible();
  await page.setViewportSize({ width: 320, height: 900 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await help.screenshot({ path: 'test-results/recordings-howto-mobile.png' });
  await page.setViewportSize({ width: 1280, height: 900 });
  await help.screenshot({ path: 'test-results/recordings-howto-desktop.png' });
  const panel = page.getByRole('region', { name: 'Automatic uploads from VooV' });
  await expect(panel).toContainText('No upload key yet');
  await expect(panel).toContainText('/api/recorded-sessions/ingest');
  await panel.getByRole('button', { name: 'Make upload key' }).click();
  await expect(panel).toContainText('xa_rec_AbCdEfGhIjKlMnOpQrStUvWxYz0123456789abcdefg');
  await expect(panel).toContainText('is active');
  await panel.getByRole('button', { name: 'Make a new key' }).click();
  await expect(page.getByRole('dialog', { name: 'Make a new upload key?' })).toBeVisible();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await panel.getByRole('button', { name: 'Turn off' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Turn off' }).click();
  await expect(panel).toContainText('No upload key yet');
  await expect(panel).not.toContainText('xa_rec_AbCdEfGh');
});

test('students not in live classes have no Recorded sessions link, and the page says how to join', async ({ page }) => {
  await prepare(page, 'student', { inLiveClasses: false });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/pricing');
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', { name: 'About HSK', exact: true })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', { name: 'Recorded sessions' })).toHaveCount(0);
  await page.goto('/recorded-sessions');
  await expect(page.getByRole('heading', { level: 1, name: 'Recorded sessions are for live class students' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Enquire about live classes' })).toHaveAttribute('href', '/pricing');
});

test('students in live classes see Recorded sessions in the header', async ({ page }) => {
  await prepare(page, 'student');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/pricing');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', { name: 'Recorded sessions' }).click();
  await expect(page).toHaveURL(/\/recorded-sessions$/);
});

for (const theme of ['light', 'dark']) {
  test(`new recordings light up the header link in ${theme} mode until the student opens them`, async ({ page }) => {
    const state = await prepare(page, 'student'); state.unseen = 2;
    await page.addInitScript(value => localStorage.setItem('theme', value), theme);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/pricing');
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    const link = nav.getByRole('button', { name: 'Recorded sessions, 2 new recordings' });
    await expect(link).toBeVisible();
    await expect(link).toHaveClass(/nav-link-new/);
    await expect(link).toContainText('2 new');
    // The highlight must stand out from the other links and keep readable text in this theme.
    const look = await link.evaluate(el => { const style = getComputedStyle(el); const other = el.parentElement.querySelector('.nav-link:not(.nav-link-new)'); return { color: style.color, border: style.borderTopColor, otherColor: getComputedStyle(other).color }; });
    expect(look.color).not.toBe(look.otherColor);
    expect(look.border).not.toBe('rgba(0, 0, 0, 0)');
    await page.locator('.site-header').screenshot({ path: `test-results/new-recordings-${theme}-desktop.png` });
    await page.setViewportSize({ width: 390, height: 800 });
    await expect(page.locator('.hamburger.has-new')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Toggle navigation menu, new recorded sessions' })).toBeVisible();
    await page.locator('.site-header').screenshot({ path: `test-results/new-recordings-${theme}-mobile.png` });
    await page.locator('.hamburger').click();
    await page.screenshot({ path: `test-results/new-recordings-${theme}-menu.png` });
    await link.click();
    await expect(page).toHaveURL(/\/recorded-sessions/);
    await expect(page.locator('.recording-calendar')).toBeVisible();
    await expect(page.locator('.nav-link-new')).toHaveCount(0);
    await expect(page.locator('.hamburger.has-new')).toHaveCount(0);
    expect(state.seenCalls).toBe(1);
  });
}

test('without new recordings the header link looks like the others', async ({ page }) => {
  await prepare(page, 'student');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/pricing');
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', { name: 'Recorded sessions', exact: true })).toBeVisible();
  await expect(page.locator('.nav-link-new, .hamburger.has-new')).toHaveCount(0);
});

test('a super admin marks a student as joined in live classes', async ({ page }) => {
  const calls = [];
  let joined = false;
  const student = () => ({ _id: 'student-1', name: 'Sita', email: 'sita@example.com', trial: { status: 'none' }, plan: null, subscriptions: [], liveClass: { allowed: joined, granted: joined, paidUntil: null } });
  await page.addInitScript(() => { localStorage.setItem('token', 'fixture'); localStorage.setItem('user', JSON.stringify({ id: 'boss', name: 'Boss', role: 'superadmin' })); });
  await page.route('https://**/*', route => route.abort());
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/auth/me') return route.fulfill({ json: { id: 'boss', name: 'Boss', role: 'superadmin' } });
    if (path === '/api/students') return route.fulfill({ json: [student()] });
    if (path === '/api/students/student-1/live-class') { const body = route.request().postDataJSON(); calls.push(body); joined = body.joined; return route.fulfill({ json: student() }); }
    return route.fulfill({ json: [] });
  });
  await page.goto('/admin/students');
  await page.getByRole('button', { name: 'Manage access' }).click();
  const toggle = page.getByRole('checkbox', { name: 'Joined live classes, so can watch recorded sessions' });
  await expect(toggle).not.toBeChecked();
  // The tick follows the saved value, so it shows once the server answers.
  await toggle.click();
  await expect(toggle).toBeChecked();
  expect(calls).toEqual([{ joined: true }]);
  await expect(page.locator('.student-chip').filter({ hasText: 'Can watch recorded sessions' })).toBeVisible();
});

test.describe('on a phone', () => {
  const { defaultBrowserType: _browser, ...phone } = devices['iPhone 13'];
  test.use(phone);
  test('a Tencent recording opens in Tencent’s player, because its phone page breaks when embedded', async ({ page }) => {
    await prepare(page);
    await page.goto('/recorded-sessions?date=2026-11-28');
    await expect(page.locator('iframe')).toHaveCount(0);
    const play = page.getByRole('link', { name: /Play recording/ });
    await expect(play).toHaveAttribute('href', session.videoUrl);
    await expect(play).toHaveAttribute('target', '_blank');
    await expect(page.getByText('8890', { exact: true })).toBeVisible();
    // The play mark is a drawn icon that follows the theme, not an emoji.
    await expect(play.locator('svg')).toBeVisible();
    await expect(play).not.toContainText('▶');
    await expect(page.getByRole('button', { name: /Close the video/ })).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
    await page.screenshot({ path: 'test-results/recordings-phone-watching.png' });
    await page.locator('.recording-watch').screenshot({ path: 'test-results/recordings-phone-tencent.png' });
  });
  test('YouTube still plays inside the page on a phone', async ({ page }) => {
    const state = await prepare(page);
    state.sessions = [{ ...session, videoUrl: 'https://youtu.be/abcdefghijk', passcode: '' }];
    await page.goto('/recorded-sessions?date=2026-11-28');
    await expect(page.locator('iframe[title="Recording: Greetings & People"]')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/abcdefghijk/);
  });
});
