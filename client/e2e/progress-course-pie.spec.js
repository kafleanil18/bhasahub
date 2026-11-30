import { test, expect } from '@playwright/test';

// My Progress shows each course's lesson completion as a pie: a slice per lesson part's completed
// lessons and a grey slice for the rest, with the numbers in a legend beside it.
const row = (courseId, courseTitle, category, completed, total) => ({ courseId, courseTitle, courseLevel: courseTitle, category, completed, total, percent: Math.round(completed / total * 100) });

async function prepare(page, courseProgress) {
  await page.addInitScript(() => {
    localStorage.setItem('token', 'fixture-token');
    localStorage.setItem('user', JSON.stringify({ id: 'student', name: 'Student', role: 'student' }));
  });
  await page.route('https://**/*', route => route.abort());
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname.replace('/api', '');
    if (path === '/access-requests/my') return route.fulfill({ json: [{ scope: 'tests', status: 'approved' }] });
    if (path === '/analytics/me') return route.fulfill({ json: { streak: 0, totalAttempts: 0, completedLessons: 9, overallAccuracy: 0, scoreTrend: [], accuracyByCourse: [], accuracyByLesson: [], accuracyByTest: [], weakestWords: [], courseProgress } });
    if (path === '/studio-activity/me') return route.fulfill({ json: { studios: [], hsk: [] } });
    return route.fulfill({ json: [] });
  });
}

test('each course shows a completion pie with a slice per lesson part', async ({ page }) => {
  await prepare(page, [row('c1', 'HSK 1', 'grammar', 4, 12), row('c1', 'HSK 1', 'vocabulary', 5, 8)]);
  await page.goto('/progress');
  const card = page.locator('.analytics-course-progress-card', { hasText: 'HSK 1' });
  await expect(card.getByRole('img', { name: 'HSK 1: 9 of 20 lessons completed, 45%. vocabulary 5 of 8, grammar 4 of 12.' })).toBeVisible();
  await expect(card.locator('.analytics-course-pie-slice')).toHaveCount(3);
  await expect(card.locator('.analytics-course-pie-centre')).toHaveText('45%complete');
  const legend = card.locator('.analytics-course-pie-legend li');
  await expect(legend).toHaveText([/Vocabulary\s*5 of 8/i, /Grammar\s*4 of 12/i, /Not completed yet\s*11 left/]);
  // Vocabulary keeps the first colour even though the server lists grammar first.
  await expect(card.locator('.analytics-course-pie-slice').first()).toHaveClass(/is-slot-1/);
  await legend.first().focus();
  await expect(card.locator('.analytics-course-pie-centre')).toHaveText('5/8vocabulary');
  await expect(card.locator('.analytics-course-pie-slice.is-dimmed')).toHaveCount(2);
  await legend.nth(2).hover();
  await expect(card.locator('.analytics-course-pie-centre')).toHaveText('11lessons left');
});

test('a part with nothing completed yet gets no slice but stays in the legend', async ({ page }) => {
  await prepare(page, [row('c2', 'HSK 2', 'grammar', 0, 15), row('c2', 'HSK 2', 'vocabulary', 2, 8)]);
  await page.goto('/progress');
  const card = page.locator('.analytics-course-progress-card', { hasText: 'HSK 2' });
  await expect(card.locator('.analytics-course-pie-slice')).toHaveCount(2);
  await expect(card.locator('.analytics-course-pie-legend li')).toHaveCount(3);
  await expect(card.locator('.analytics-course-pie-legend li', { hasText: 'grammar' })).toContainText('0 of 15');
});
