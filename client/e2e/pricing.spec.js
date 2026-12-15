import { test, expect } from '@playwright/test';

async function prepare(page, role, state = {}) {
  await page.addInitScript(user => {
    if (!user) return;
    localStorage.setItem('token', 'fixture-token');
    localStorage.setItem('user', JSON.stringify(user));
  }, role ? { id: role, name: role === 'student' ? 'Sita' : 'Owner', role } : null);
  await page.route('https://**/*', route => route.abort());
  const calls = [];
  let request = state.request || null;
  let planRequests = state.planRequests || [];
  let members = state.members || [];
  await page.route('**/api/**', async route => {
    const path = new URL(route.request().url()).pathname.replace('/api', '');
    const method = route.request().method();
    // File uploads are multipart, not JSON.
    let body = null;
    try { body = route.request().postDataJSON?.() ?? null; } catch { body = null; }
    if (path === '/plans/my') return route.fulfill({ json: { pass: state.pass || null, request } });
    if (path === '/plans' && method === 'GET') return route.fulfill({ json: state.plans || [{ id: 'lifetime', price: 5999 }] });
    if (path === '/plans/requests' && method === 'POST') {
      calls.push({ method, path, body });
      if (!body.screenshot) return route.fulfill({ status: 400, json: { error: 'Upload a screenshot of your payment. It’s required to check your payment.' } });
      const prices = { lifetime: 5999 };
      const created = !request;
      request = { _id: 'r1', plan: body.planId, price: prices[body.planId], status: 'pending', payment: { method: body.method, screenshot: body.screenshot, reference: body.reference, submittedAt: '2026-11-28T09:00:00.000Z' } };
      return route.fulfill({ status: created ? 201 : 200, json: request });
    }
    if (path === '/plans/payment-proof' && method === 'POST') { calls.push({ method, path }); return route.fulfill({ status: 201, json: { url: 'https://res.cloudinary.com/demo/image/upload/payment-proofs/receipt.png' } }); }
    if (path === '/payment-settings' && method === 'GET') return route.fulfill({ json: state.paymentSettings || {
      bank: { bankName: 'Sample Bank Ltd.', accountName: 'Xiao Ao Learning (sample)', accountNumber: '0000 1111 2222 3333', branch: 'Kathmandu', sample: true },
      qr: { image: '/payments/sample-qr.svg', label: 'Sample merchant QR', sample: true }, note: '',
      ...(role === 'superadmin' ? { saved: { bank: {}, qr: {}, note: '' } } : {}),
    } });
    if (path === '/payment-settings' && method === 'PUT') {
      calls.push({ method, path, body });
      const plans = [{ id: 'lifetime', price: body.prices.lifetime.plan }];
      return route.fulfill({ json: { bank: { ...body.bank, sample: !body.bank.bankName }, qr: { image: body.qr.image || '/payments/sample-qr.svg', label: body.qr.label || 'Merchant QR', sample: !body.qr.image }, note: body.note, saved: body, plans } });
    }
    if (path === '/upload' && method === 'POST') { calls.push({ method, path }); return route.fulfill({ status: 201, json: { url: 'https://res.cloudinary.com/demo/image/upload/qr.png' } }); }
    if (path === '/plans/requests/my' && method === 'DELETE') { calls.push({ method, path }); request = null; return route.fulfill({ json: { ok: true } }); }
    if (path === '/plans/requests' && method === 'GET') return route.fulfill({ json: planRequests });
    if (path === '/plans/members') return route.fulfill({ json: members });
    const notify = path.match(/^\/plans\/requests\/([^/]+)\/notify$/);
    if (notify) {
      calls.push({ method, path });
      planRequests = planRequests.map(row => row._id === notify[1] ? { ...row, adminEmail: { sentTo: ['owner@example.com'], error: '', at: '2026-11-21T10:00:00.000Z' } } : row);
      return route.fulfill({ json: { adminEmail: { sentTo: ['owner@example.com'] } } });
    }
    const approve = path.match(/^\/plans\/requests\/([^/]+)\/approve$/);
    if (approve) {
      calls.push({ method, path });
      const approved = planRequests.find(row => row._id === approve[1]);
      planRequests = planRequests.map(row => row._id === approve[1] ? { ...row, status: 'approved' } : row);
      members = [{ _id: 'p1', user: approved.user, plan: approved.plan, expiresAt: '2027-05-20T00:00:00.000Z' }];
      return route.fulfill({ json: { ok: true } });
    }
    return route.fulfill({ json: [] });
  });
  return calls;
}

test('visitors see one lifetime price and sign in to pay', async ({ page }) => {
  await prepare(page, null);
  await page.goto('/pricing');
  await expect(page.getByRole('heading', { name: /Pay once/ })).toBeVisible();
  const cards = page.locator('.pricing-card');
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText('NPR 5,999');
  await expect(cards.getByRole('button')).toBeEnabled();
  await cards.getByRole('button').click();
  await expect(page).toHaveURL(/\/sign-in\?next=%2Fpricing/);
});

const PNG = { name: 'receipt.png', mimeType: 'image/png', buffer: Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d4944415478da63f8ffff3f0005fe02fea7d6a5b40000000049454e44ae426082', 'hex') };

test('a student pays by merchant QR: choose, confirm, pay, then upload the required screenshot', async ({ page }) => {
  const calls = await prepare(page, 'student');
  await page.goto('/pricing');
  await page.getByRole('button', { name: 'Get lifetime access' }).click();
  const checkout = page.getByRole('dialog', { name: 'Choose how to pay' });
  await expect(checkout).toContainText('Step 1 of 4');
  await expect(checkout.getByRole('button', { name: 'Continue' })).toBeDisabled();
  await checkout.getByRole('radio', { name: /Merchant QR/ }).click();
  await checkout.getByRole('button', { name: 'Continue' }).click();

  const confirm = page.getByRole('dialog', { name: 'Confirm your plan' });
  await expect(confirm).toContainText('Lifetime access');
  await expect(confirm).toContainText('NPR 5,999');
  await expect(confirm).toContainText('Merchant QR');
  await confirm.getByRole('button', { name: 'Confirm and see payment details' }).click();

  const pay = page.getByRole('dialog', { name: 'Pay' });
  await expect(pay).toContainText('Sample details.');
  await expect(pay).toContainText('don’t pay into them');
  await expect(pay.getByRole('img', { name: /Sample merchant QR/ })).toHaveAttribute('src', '/payments/sample-qr.svg');
  await pay.getByRole('button', { name: 'I’ve paid, upload screenshot' }).click();

  const proof = page.getByRole('dialog', { name: 'Upload your payment screenshot' });
  await expect(proof).toContainText('A screenshot of your payment is required.');
  const send = proof.getByRole('button', { name: 'Send payment for checking' });
  await expect(send).toBeDisabled();
  await proof.getByLabel(/Payment screenshot/).setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('hi') });
  await expect(proof.getByRole('alert')).toContainText('JPG, PNG or WebP');
  await proof.getByLabel(/Payment screenshot/).setInputFiles(PNG);
  await expect(proof.getByText('receipt.png uploaded')).toBeVisible();
  await proof.getByLabel(/Transaction ID/).fill('TX-778');
  await send.click();

  const done = page.getByRole('dialog', { name: 'Thank you, we’ve got your payment' });
  await expect(done).toContainText('activate lifetime access');
  const sent = calls.find(call => call.path === '/plans/requests');
  expect(sent.body).toEqual({ planId: 'lifetime', method: 'qr', screenshot: 'https://res.cloudinary.com/demo/image/upload/payment-proofs/receipt.png', reference: 'TX-778', note: '' });
  await done.getByRole('button', { name: 'Done' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.pricing-banner.is-pending')).toContainText('We’re checking your payment');
  await expect(page.getByRole('button', { name: 'Payment being checked' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Cancel request' })).toHaveCount(0);
});

test('paying by bank transfer shows the account to copy, and cancelling sends nothing', async ({ page }) => {
  const calls = await prepare(page, 'student');
  await page.goto('/pricing');
  await page.getByRole('button', { name: 'Get lifetime access' }).click();
  await page.getByRole('radio', { name: /Bank transfer/ }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Confirm and see payment details' }).click();
  const pay = page.getByRole('dialog', { name: 'Pay' });
  for (const text of ['Sample Bank Ltd.', 'Xiao Ao Learning (sample)', '0000 1111 2222 3333', 'Kathmandu']) await expect(pay).toContainText(text);
  await expect(pay.getByRole('button', { name: 'Copy account number' })).toBeVisible();
  await pay.getByRole('button', { name: 'Back' }).click();
  await page.getByRole('button', { name: 'Back' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(calls.filter(call => call.method === 'POST')).toEqual([]);
});

test('limited access keeps the original remaining days while an upgrade is available', async ({ page }) => {
  await prepare(page, 'student', { pass: { expiresAt: new Date(Date.now() + 5 * 86400000).toISOString(), plan: '6-months' } });
  await page.goto('/pricing');
  await expect(page.locator('.pricing-banner.is-active')).toContainText('Limited access · 5 days left');
  await expect(page.getByRole('button', { name: 'Get lifetime access' })).toBeEnabled();
});

test('lifetime students see no expiry or repeat checkout', async ({ page }) => {
  await prepare(page, 'student', { pass: { expiresAt: null, plan: 'lifetime' } });
  await page.goto('/pricing');
  await expect(page.locator('.pricing-card')).toContainText('Lifetime access confirmed');
  await expect(page.locator('.pricing-card button')).toHaveCount(0);
});
test('the pricing page fits a phone without sideways scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await prepare(page, 'student');
  await page.goto('/pricing');
  await expect(page.locator('.pricing-card')).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('an admin starts a plan once payment is received', async ({ page }) => {
  const calls = await prepare(page, 'superadmin', { planRequests: [{ _id: 'r9', user: { _id: 'u1', name: 'Sita Rai', email: 'sita@example.com' }, plan: '3-months', price: 2000, days: 90, status: 'pending', createdAt: '2026-11-20T00:00:00.000Z' }] });
  await page.goto('/admin/subscriptions');
  await page.getByRole('button', { name: 'Review plans' }).click();
  const row = page.getByRole('article', { name: 'Plan request from Sita Rai' });
  await expect(row).toContainText('3 months, NPR 2,000');
  await row.getByRole('button', { name: 'Payment received, start plan' }).click();
  await expect(page.locator('.access-feedback.is-success')).toContainText('3 months plan started for Sita Rai');
  expect(calls).toEqual([{ method: 'PUT', path: '/plans/requests/r9/approve' }]);
  await expect(page.locator('.access-plan-members')).toContainText('Sita Rai');
});

test('below the plans, every platform feature is described and live classes can be enquired about', async ({ page }) => {
  await prepare(page, null);
  await page.goto('/pricing');
  const features = page.getByRole('region', { name: 'Everything on the platform' });
  for (const group of ['HSK courses', 'HSK mock tests', 'Practice studio', 'Progress and habits', 'Live classes']) {
    await expect(features.getByRole('heading', { name: group, exact: true })).toBeVisible();
  }
  const studio = features.getByRole('article', { name: 'Practice studio' });
  await expect(studio.locator('li')).toHaveCount(9);
  for (const tool of ['Pinyin chart', 'Tone listening', 'Trace characters', 'Listening practice', 'Sentence builder', 'Measure words', 'Everyday numbers', 'Listening dictation', 'Conversation practice']) {
    await expect(studio).toContainText(tool);
  }
  const freeTest = features.getByRole('article', { name: 'HSK mock tests' }).getByRole('listitem').filter({ hasText: 'One mock test' });
  await expect(freeTest.locator('.pricing-feature-tag')).toHaveText('Free');
  await expect(freeTest).toContainText('One full HSK 1 paper');
  await expect(features).toContainText('A free account includes one full HSK 1 mock test');
  await expect(features).toContainText('Spaced-repetition review');
  await expect(features).toContainText('Daily practice reminder');
  const live = features.getByRole('article', { name: 'Live classes' });
  await expect(live.getByRole('link', { name: 'Chat with us on WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/9779800000000\?text=/);
  await expect(live.getByRole('link', { name: 'Chat with us on Viber' })).toHaveAttribute('href', /^viber:\/\/chat\?number=%2B9779800000000/);
  await expect(live.getByRole('button')).toHaveCount(0);
});

test('admins see when the plan email failed and can send it again', async ({ page }) => {
  const calls = await prepare(page, 'superadmin', { planRequests: [{ _id: 'r7', user: { _id: 'u1', name: 'Sita Rai', email: 'sita@example.com' }, plan: '1-month', price: 1000, days: 30, status: 'pending', createdAt: '2026-11-20T00:00:00.000Z', adminEmail: { sentTo: [], error: 'owner@example.com: Email delivery is not configured', at: '2026-11-20T00:00:00.000Z' } }] });
  await page.goto('/admin/subscriptions');
  await page.getByRole('button', { name: 'Review plans' }).click();
  const row = page.getByRole('article', { name: 'Plan request from Sita Rai' });
  await expect(row).toContainText('Email not sent.');
  await expect(row).toContainText('under Email settings');
  await row.getByRole('button', { name: 'Send email again' }).click();
  await expect(row).toContainText('✓ Email sent to owner@example.com');
  expect(calls).toEqual([{ method: 'POST', path: '/plans/requests/r7/notify' }]);
});

test('an admin checks the payment screenshot, then starts the plan', async ({ page }) => {
  const screenshot = 'https://res.cloudinary.com/demo/image/upload/payment-proofs/receipt.png';
  await page.route(screenshot, route => route.fulfill({ contentType: 'image/png', body: PNG.buffer }));
  const calls = await prepare(page, 'superadmin', { planRequests: [{ _id: 'r9', user: { _id: 'u1', name: 'Sita Rai', email: 'sita@example.com' }, plan: '3-months', price: 2000, days: 90, status: 'pending', createdAt: '2026-11-20T00:00:00.000Z', payment: { method: 'bank', screenshot, reference: 'TX-778', note: 'From my Nabil account', submittedAt: '2026-11-21T00:00:00.000Z' } }] });
  await page.goto('/admin/subscriptions?view=plans');
  const row = page.getByRole('article', { name: 'Plan request from Sita Rai' });
  await expect(row).toContainText('Payment to check');
  await expect(row).toContainText('Bank transfer');
  await expect(row).toContainText('TX-778');
  await expect(row).toContainText('From my Nabil account');
  await expect(row.getByRole('img', { name: 'Payment screenshot' })).toHaveAttribute('src', screenshot);
  await expect(row.getByRole('link', { name: 'Open screenshot' })).toHaveAttribute('href', screenshot);
  await row.getByRole('button', { name: 'Payment checked, start plan' }).click();
  expect(calls).toEqual([{ method: 'PUT', path: '/plans/requests/r9/approve' }]);
});

test('a super admin replaces the sample payment details with real ones', async ({ page }) => {
  const calls = await prepare(page, 'superadmin');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/admin/teachers');
  await page.locator('#super-admin-navigation').getByRole('button', { name: 'Payment details' }).click();
  await expect(page).toHaveURL(/\/admin\/payment-details$/);
  await expect(page.getByText('Students see sample details')).toHaveCount(2);
  await page.getByLabel('Bank', { exact: true }).fill('Nabil Bank');
  await page.getByLabel('Account name').fill('Xiao Ao Pvt. Ltd.');
  await page.getByLabel('Account number').fill('0123456789');
  await page.locator('.pay-settings-upload input').setInputFiles(PNG);
  await expect(page.getByRole('img', { name: 'Your merchant QR' })).toHaveAttribute('src', 'https://res.cloudinary.com/demo/image/upload/qr.png');
  await page.getByRole('button', { name: 'Save payment details' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Payment details and prices saved' })).toBeVisible();
  const saved = calls.find(call => call.method === 'PUT' && call.path === '/payment-settings');
  expect(saved.body.bank).toEqual({ bankName: 'Nabil Bank', accountName: 'Xiao Ao Pvt. Ltd.', accountNumber: '0123456789', branch: '' });
  expect(saved.body.qr.image).toBe('https://res.cloudinary.com/demo/image/upload/qr.png');
  await expect(page.getByText('Students see your details')).toHaveCount(2);
});

test('prices a super admin set show on the pricing page and in checkout', async ({ page }) => {
  await prepare(page, 'student', { plans: [
    { id: 'lifetime', price: 6500 },
  ] });
  await page.goto('/pricing');
  await expect(page.locator('.pricing-card')).toContainText('NPR 6,500');
  await page.getByRole('button', { name: 'Get lifetime access' }).click();
  await page.getByRole('radio', { name: /Merchant QR/ }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.checkout-total')).toContainText('NPR 6,500');
});

test('a superadmin changes the lifetime price', async ({ page }) => {
  const calls = await prepare(page, 'superadmin');
  await page.goto('/admin/payment-details');
  const price = page.getByLabel('Lifetime access price in rupees');
  await expect(price).toHaveValue('5999');
  await price.fill('');
  await page.getByRole('button', { name: 'Save payment details' }).click();
  await expect(page.getByRole('alert')).toContainText('whole rupees');
  await price.fill('6500');
  await page.getByRole('button', { name: 'Save payment details' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'prices saved' })).toBeVisible();
  const saved = calls.find(call => call.method === 'PUT' && call.path === '/payment-settings');
  expect(saved.body.prices).toEqual({ lifetime: { plan: 6500 } });
});
