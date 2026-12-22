import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { chromium } from 'playwright';

const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';
const output = 'output/brand-review';
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
let browser;

before(async () => {
  mkdirSync(output, { recursive: true });
  browser = await chromium.launch({
    executablePath: process.env.BROWSER_EXECUTABLE || (existsSync(chrome) ? chrome : undefined)
  });
});
after(async () => { await browser?.close(); });

async function freshPage(options = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ...options });
  const submissions = [];
  const pageViews = [];
  await context.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === base && url.pathname === '/api/meta-pageview') {
      pageViews.push(request.postDataJSON());
      return route.fulfill({ json: { accepted: true } });
    }
    if (url.origin === base && url.pathname === '/api/lead') {
      if (request.method() === 'GET' && url.searchParams.get('action') === 'visitor-context') {
        return route.fulfill({ json: { required: false } });
      }
      const payload = request.postDataJSON();
      submissions.push(payload);
      return route.fulfill({ json: {
        lead_id: 'browser-test-lead', lead_session_id: payload.lead_session_id,
        saved_revision: payload.revision, status: payload.status
      } });
    }
    if (url.hostname === 'api.ipify.org') return route.fulfill({ json: { ip: '192.0.2.1' } });
    if (url.origin === base || ['fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname)) return route.continue();
    // No analytics, third-party services, or real CRM writes during browser tests.
    return route.fulfill({ status: 200, body: '', contentType: 'text/plain' });
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const errors = [];
  const missing = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (response) => {
    if (response.url().startsWith(base) && response.status() >= 400) missing.push(`${response.status()} ${response.url()}`);
  });
  return { context, page, submissions, pageViews, errors, missing };
}

async function observeLeadEvents(page) {
  const calls = [];
  await page.exposeFunction('recordTestLead', (args) => calls.push(args));
  await page.evaluate(() => {
    const original = window.fbq;
    if (original) window.fbq = Object.assign((...args) => {
      if (args[1] === 'Lead') void window.recordTestLead(args);
      original(...args);
    }, original);
  });
  return calls;
}

for (const width of [360, 390, 768, 1440]) {
  test(`all three pages fit at ${width}px and load their assets`, async () => {
    const { context, page, errors, missing } = await freshPage({
      viewport: { width, height: 900 }, hasTouch: width < 768, isMobile: width < 768
    });
    try {
      for (const file of ['index.html', 'thank-you.html', 'privacy.html']) {
        await page.goto(`${base}/${file}`);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('h1').count(), 1);
        assert.ok(await page.locator('.brand-tagline').count());
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        assert.equal(await page.locator('img[src*="logo.png"], img[src*="logo-white.png"]').count(), 0);
        assert.equal(await page.locator('.brand-placeholder').count(), 0);
        const logos = await page.locator('.brand-logo-navbar, .brand-logo-confirmation, .brand-logo-footer').evaluateAll((images) =>
          images.map((image) => ({ loaded: image.complete && image.naturalWidth > 0, width: image.getBoundingClientRect().width })));
        assert.ok(logos.length >= 2);
        const minimumLogoWidth = width < 768 && file !== 'privacy.html' ? 96 : 120;
        assert.ok(logos.every((logo) => logo.loaded && logo.width >= minimumLogoWidth));
        assert.equal(await page.locator('link[rel="manifest"]').getAttribute('href'), '/site.webmanifest');
        await page.screenshot({ path: `${output}/${file.replace('.html', '')}-${width}.png`, fullPage: file !== 'index.html', animations: 'disabled' });
      }
      assert.deepEqual(errors, []);
      assert.deepEqual(missing, []);
    } finally { await context.close(); }
  });
}

test('compact header scrolls away and mobile CTA icons stay beside their labels', async () => {
  for (const width of [320, 390]) {
    const { context, page } = await freshPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
    try {
      await page.goto(base);
      await page.locator('#top-full-name').waitFor();
      await page.evaluate(() => document.fonts.ready);
      const layout = await page.evaluate(() => {
        const header = document.querySelector('.site-header');
        return { headerPosition: getComputedStyle(header).position, headerHeight: header.getBoundingClientRect().height,
          headingFont: getComputedStyle(document.querySelector('.hero-title')).fontFamily,
          timerFont: getComputedStyle(document.querySelector('#sticky-countdown')).fontFamily,
          formHeight: document.querySelector('#form-top').getBoundingClientRect().height,
          fieldGap: document.querySelector('label[for="top-phone"]').getBoundingClientRect().top -
            document.querySelector('#top-full-name').getBoundingClientRect().bottom,
          buttons: [...document.querySelectorAll('.btn')].filter((button) => button.getBoundingClientRect().width > 0)
            .map((button) => ({ text: button.innerText.trim(), fits: button.scrollWidth <= button.clientWidth + 2 })),
          icons: [...document.querySelectorAll('.btn > .btn-icon')].filter((icon) => icon.getBoundingClientRect().width > 0)
            .map((icon) => {
              const label = icon.previousElementSibling.getBoundingClientRect(), arrow = icon.getBoundingClientRect();
              return { fits: arrow.width >= 17 && arrow.width <= 19 && arrow.left >= label.right + 4 &&
                arrow.top >= label.top - 1 && arrow.bottom <= label.bottom + 1 };
            }) };
      });
      assert.equal(layout.headerPosition, 'relative');
      assert.ok(layout.headerHeight <= 74);
      assert.equal(await page.locator('.brand-logo-navbar').evaluate((image) => image.getBoundingClientRect().width), 96);
      assert.equal(await page.locator('.brand-mobile-tag').isVisible(), true);
      assert.equal(await page.locator('.brand-mobile-tag').innerText(), 'Marketing Agency');
      assert.match(layout.headingFont, /Inter/);
      assert.match(layout.timerFont, /Inter/);
      assert.ok(layout.formHeight < 650, `contact form should fit comfortably: ${layout.formHeight}`);
      assert.ok(layout.fieldGap >= 23, `field groups need breathing room: ${layout.fieldGap}`);
      assert.ok(layout.buttons.every((button) => button.fits), JSON.stringify(layout.buttons.filter((button) => !button.fits)));
      assert.ok(layout.icons.length > 3 && layout.icons.every((icon) => icon.fits));
      await page.mouse.move(5, 300);
      await page.mouse.wheel(0, 600);
      await page.waitForFunction(() => document.querySelector('.site-header').getBoundingClientRect().bottom < 0);
    } finally { await context.close(); }
  }
});

const reviewConfirmation = {
  full_name: 'Dax Example', phone_e164: '917016160667', is_meta_ad_lead: false,
  qualification: {
    business_category: 'Clinic / Doctor / Healthcare',
    pain_point: "Getting cheap leads that don't pick up or convert",
    start_timeline: 'This month (15-30 days)',
    website: 'https://example.com', instagram: '@example'
  }
};

for (const status of ['received', 'partial_only', 'queued', 'failed', 'unknown']) {
  test(`personal thank-you page accurately presents ${status} delivery without sending another enquiry`, async () => {
    for (const width of [320, 1440]) {
      const { context, page, submissions, pageViews, errors, missing } = await freshPage({
        viewport: { width, height: 1000 }, reducedMotion: 'reduce'
      });
      try {
        if (status !== 'unknown') {
          await context.addInitScript((confirmation) => {
            sessionStorage.setItem('aarambh_form_confirmation', JSON.stringify(confirmation));
          }, { ...reviewConfirmation, status });
        }
        await page.goto(`${base}/thank-you.html${status === 'unknown' ? '' : '?delivery=' + status}`);
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('#ty-card').getAttribute('data-delivery'), status);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
        assert.equal(await page.locator('.ty-wa-btn').count(), 1);
        assert.match(await page.locator('#ty-title').evaluate((heading) => getComputedStyle(heading).fontFamily), /Inter/);
        assert.equal(await page.evaluate(() => typeof window.fbq), 'undefined');
        assert.deepEqual(submissions, []);
        assert.deepEqual(pageViews, []);
        assert.deepEqual(errors, []);
        assert.deepEqual(missing, []);
        assert.doesNotMatch(await page.title(), /Dax/);
        assert.doesNotMatch(await page.locator('body').innerText(), /917016160667/);
        const wa = new URL(await page.locator('#thankyou-wa-btn').getAttribute('href'));
        assert.equal(wa.hostname, 'wa.me');
        assert.equal(wa.pathname, '/917016160667');
        if (status === 'unknown') {
          assert.equal(await page.locator('#ty-brief-details').isVisible(), false);
          assert.doesNotMatch(await page.locator('#ty-eyebrow').innerText(), /received|saved/i);
        } else {
          assert.match(await page.locator('#ty-title').innerText(), /Dax/);
          assert.equal(await page.locator('#ty-brief-category').innerText(), 'Healthcare');
          assert.equal(await page.locator('#ty-brief-focus').innerText(), 'Better-quality enquiries');
          assert.equal(await page.locator('#ty-brief-timing').innerText(), 'This month · 15–30 days');
          assert.match(wa.searchParams.get('text'), /Name: Dax Example/);
          assert.match(wa.searchParams.get('text'), /WhatsApp: \+917016160667/);
          assert.match(wa.searchParams.get('text'), /Website: https:\/\/example.com/);
          assert.match(wa.searchParams.get('text'), /Instagram: @example/);
          if (status === 'received' || status === 'partial_only') {
            assert.equal(await page.locator('#ty-icon-check').isVisible(), true);
            assert.match(await page.locator('#ty-response-detail').innerText(), /ending in 0667/);
            assert.equal(await page.locator('#ty-step-2-time').innerText(), 'Within 1 working day');
            assert.equal(await page.locator('#ty-icon-check path').evaluate((path) => getComputedStyle(path).animationName), 'none');
          } else {
            assert.equal(await page.locator('#ty-icon-check').isVisible(), false);
            assert.match(await page.locator('#ty-step-2-time').innerText(), /receiving your details/);
          }
          if (status === 'received') {
            assert.match(await page.locator('#ty-brief-note').innerText(), /details you shared/);
            assert.match(await page.locator('#ty-step-1-detail').innerText(), /respond and buy/);
          } else {
            assert.match(await page.locator('#ty-brief-note').innerText(), /this browser/);
            assert.match(await page.locator('#ty-lead').innerText(), /couldn’t confirm|haven’t confirmed/);
          }
        }
        await page.screenshot({ path: `${output}/thank-you-${status}-${width}.png`, fullPage: true, animations: 'disabled' });
      } finally { await context.close(); }
    }
  });
}

test('thank-you personalisation treats stored answers as text and tolerates invalid storage', async () => {
  const { context, page, errors } = await freshPage({ viewport: { width: 320, height: 900 } });
  try {
    await context.addInitScript(() => {
      if (!sessionStorage.getItem('aarambh_form_confirmation')) sessionStorage.setItem('aarambh_form_confirmation', JSON.stringify({
        status: 'received', full_name: '<img/src=x/onerror=alert(1)>', phone_e164: 'invalid',
        qualification: { business_category: '<svg/onload=alert(1)>', pain_point: 'A'.repeat(200), start_timeline: null }
      }));
    });
    const dialogs = [];
    page.on('dialog', async (dialog) => { dialogs.push(dialog.message()); await dialog.dismiss(); });
    await page.goto(`${base}/thank-you.html?delivery=received`);
    assert.match(await page.locator('#ty-title').innerText(), /<img/);
    assert.match(await page.locator('#ty-brief-category').innerText(), /<svg/);
    assert.equal(await page.locator('#ty-title img, #ty-brief-category svg').count(), 0);
    assert.equal(await page.locator('#ty-brief-timing-row').isVisible(), false);
    assert.match(await page.locator('#ty-response-detail').innerText(), /number you shared/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.evaluate(() => sessionStorage.setItem('aarambh_form_confirmation', '{invalid'));
    await page.reload();
    assert.equal(await page.locator('#ty-title').innerText(), 'Here’s what happens next.');
    assert.equal(await page.locator('#ty-brief-details').isVisible(), false);
    assert.deepEqual(dialogs, []);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('primary CTA emphasis is brief and stops when reduced motion is selected', async () => {
  const { context, page } = await freshPage();
  try {
    await page.goto(base);
    await page.waitForFunction(() => document.querySelector('#hero-cta-btn').classList.contains('cta-attention'));
    const animation = await page.locator('#hero-cta-btn').evaluate((button) => {
      const style = getComputedStyle(button);
      return { name: style.animationName, duration: style.animationDuration, iterations: style.animationIterationCount };
    });
    assert.equal(animation.name, 'cta-attention');
    assert.ok(parseFloat(animation.duration) * Number(animation.iterations) < 3);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(() => !document.querySelector('#hero-cta-btn').classList.contains('cta-attention'));
    assert.equal(await page.locator('#hero-cta-btn').evaluate((button) => getComputedStyle(button).animationName), 'none');
  } finally { await context.close(); }
});

test('wheel smoothing, CTA completion, interruption, and native keyboard navigation', async () => {
  const { context, page, errors } = await freshPage();
  try {
    await page.goto(`${base}/?utm_source=meta&fbclid=browser-test`);
    await page.waitForFunction(() => document.documentElement.classList.contains('lenis'));
    assert.equal(await page.evaluate(() => scrollY), 0);
    await page.mouse.move(600, 500);
    await page.mouse.wheel(0, 900);
    await page.waitForFunction(() => scrollY > 20 && document.documentElement.classList.contains('lenis-smooth'));
    await page.waitForFunction(() => scrollY > 850);
    await page.locator('#work-cta-btn').click();
    await page.waitForFunction(() => document.activeElement?.id === 'top-full-name');
    const gap = await page.locator('#form-top').evaluate((el) => el.getBoundingClientRect().top);
    assert.ok(gap >= 8 && gap < 20, `form uses the non-sticky header offset: ${gap}`);
    await page.mouse.wheel(0, 2000);
    await page.waitForFunction(() => scrollY > 1500);
    await page.locator('#work-cta-btn').click();
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(900);
    assert.notEqual(await page.evaluate(() => document.activeElement?.id), 'top-full-name');
    await page.mouse.click(8, 200);
    const before = await page.evaluate(() => scrollY);
    await page.keyboard.press('PageDown');
    await page.waitForFunction((before) => scrollY > before + 40, before);
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('reduced motion updates live and media dialogs stop background scrolling', async () => {
  const { context, page } = await freshPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(base);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.locator('#header-cta-btn').click();
    await page.waitForFunction(() => document.activeElement?.id === 'top-full-name');
    await page.locator('.client-proof-zoom-btn').click();
    await page.waitForFunction(() => document.documentElement.classList.contains('lenis-stopped'));
    const before = await page.evaluate(() => scrollY);
    await page.mouse.move(30, 100);
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(200);
    assert.equal(await page.evaluate(() => scrollY), before);
    const innerBefore = await page.locator('.lightbox-body').evaluate((el) => el.scrollLeft);
    await page.mouse.move(200, 400);
    await page.mouse.wheel(-200, 0);
    await page.waitForTimeout(200);
    assert.notEqual(await page.locator('.lightbox-body').evaluate((el) => el.scrollLeft), innerBefore);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.documentElement.classList.contains('lenis-stopped'));
    assert.equal(await page.locator('#lightbox-modal').isVisible(), false);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.mouse.move(30, 400);
    await page.mouse.wheel(0, 300);
    await page.waitForFunction(() => document.documentElement.classList.contains('lenis-smooth'));
  } finally { await context.close(); }
});

test('native touch gestures and horizontal carousels remain usable', async () => {
  const { context, page } = await freshPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    await page.goto(base);
    const session = await context.newCDPSession(page);
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 100, y: 650 }] });
    for (const y of [600, 500, 400, 300, 200]) {
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 100, y }] });
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForFunction(() => scrollY > 100);
    assert.equal(await page.evaluate(() => document.documentElement.classList.contains('lenis-smooth')), false);
    const track = page.locator('#carousel-reels');
    await track.scrollIntoViewIfNeeded();
    const rect = await track.boundingBox();
    const y = Math.min(rect.y + rect.height / 2, 700);
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 310, y }] });
    for (const x of [280, 230, 180, 130, 60]) {
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] });
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForFunction(() => document.getElementById('carousel-reels').scrollLeft > 100);
  } finally { await context.close(); }
});

test('autofill in an extra hidden field cannot skip step two or silently discard an enquiry', async () => {
  for (const location of ['top', 'main']) {
    const { context, page, submissions } = await freshPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    try {
      await page.goto(base);
      const form = page.locator(`[data-lead-capture-root="${location}"]`);
      await form.locator('input[name="fullName"]').fill('Autofill Review');
      await form.locator('input[name="phone"]').fill('9876543210');
      await form.locator('form').evaluate((element) => {
        let input = element.querySelector('[name="company_fax_hp"]');
        if (!input) {
          input = document.createElement('input');
          input.name = 'company_fax_hp';
          input.hidden = true;
          element.appendChild(input);
        }
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, 'Autofilled business');
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await form.getByRole('button', { name: 'Continue', exact: true }).click();
      await form.getByLabel('Business category', { exact: true }).waitFor();
      assert.equal(new URL(page.url()).pathname, '/');
      await page.waitForFunction(() => !document.querySelector('[data-lead-capture-root] .btn-submit:disabled'));
      assert.equal(submissions.length, 0);
      await form.getByLabel('Business category', { exact: true }).selectOption({ index: 1 });
      await form.getByLabel('What is your biggest challenge?', { exact: true }).selectOption({ index: 1 });
      await form.getByLabel('How soon do you want to start?', { exact: true }).selectOption({ index: 1 });
      await form.getByLabel('Business website', { exact: true }).fill('example.test');
      await form.getByLabel('Instagram handle', { exact: true }).fill('example');
      await form.getByRole('button', { name: 'Book My Free Call', exact: true }).click();
      await page.waitForURL('**/thank-you.html?delivery=received');
      assert.equal(submissions.length, 1);
      assert.equal(submissions[0].status, 'complete');
      assert.equal(submissions[0].answers.length, 5);
    } finally { await context.close(); }
  }
});

test('all qualification fields stay visible and Skip preserves valid answers already shared', async () => {
  const { context, page, submissions } = await freshPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  try {
    await page.goto(base);
    const form = page.locator('[data-lead-capture-root="top"]');
    await form.locator('input[name="fullName"]').fill('Optional Review');
    await form.locator('input[name="phone"]').fill('9876543210');
    await form.getByRole('button', { name: 'Continue', exact: true }).click();
    await form.getByLabel('Business category', { exact: true }).waitFor();
    assert.equal(await form.getByRole('combobox').count(), 3);
    assert.equal(await form.getByLabel('Business website', { exact: true }).isVisible(), true);
    await form.getByLabel('Business category', { exact: true }).selectOption({ index: 1 });
    await form.getByLabel('What is your biggest challenge?', { exact: true }).selectOption({ index: 1 });
    await form.getByLabel('Business website', { exact: true }).fill('example.test');
    await form.getByLabel('Instagram handle', { exact: true }).fill('unfinished handle!');
    await form.getByRole('button', { name: 'Skip & Finish', exact: true }).click();
    await page.waitForURL('**/thank-you.html?delivery=received');
    assert.equal(submissions.length, 1);
    const answers = Object.fromEntries(submissions[0].answers.map((answer) => [answer.question_id, answer.display_value]));
    assert.equal(answers.business_category, 'Clinic / Doctor / Healthcare');
    assert.equal(answers.pain_point, "Getting cheap leads that don't pick up or convert");
    assert.equal(answers.website, 'https://example.test/');
    assert.equal(answers.instagram, undefined);
  } finally { await context.close(); }
});

for (const paid of [false, true]) test(`failed ${paid ? 'paid' : 'direct'} final submission offers recovery without counting a Lead before confirmation`, async () => {
  const { context, page } = await freshPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const attempts = [];
  let available = false;
  await page.route('**/api/lead', async (route) => {
    const payload = route.request().postDataJSON();
    attempts.push(payload);
    if (!available) return route.fulfill({ status: 502, json: { error: { code: 'SHEETS_REJECTED' } } });
    return route.fulfill({ json: { lead_id: 'retry-test', lead_session_id: payload.lead_session_id,
      saved_revision: payload.revision, status: payload.status } });
  });
  try {
    await page.goto(paid ? `${base}/?utm_source=MetaAds&utm_medium=MetaAds&utm_campaign=retry-check` : base);
    const leadEvents = await observeLeadEvents(page);
    const form = page.locator('[data-lead-capture-root="top"]');
    await form.locator('input[name="fullName"]').fill('Retry Review');
    await form.locator('input[name="phone"]').fill('9876543210');
    await form.getByRole('button', { name: 'Continue', exact: true }).click();
    assert.equal(attempts.length, 0);
    await form.getByRole('button', { name: 'Book My Free Call', exact: true }).click();
    const retry = form.getByRole('button', { name: 'Retry saving submitted details', exact: true });
    await retry.waitFor();
    assert.equal(attempts.length, 2);
    assert.equal(await page.evaluate(() => (window.fbq?.queue || []).filter((event) => event[1] === 'Lead').length), 0);
    assert.equal(await form.getByText(/CRM/).count(), 0);
    const gap = await form.evaluate((root) => root.querySelector('.form-delivery-actions').getBoundingClientRect().top -
      root.querySelector('.form-skip-action').getBoundingClientRect().bottom);
    assert.ok(gap >= 23, `recovery actions need clear separation: ${gap}`);
    available = true;
    await retry.click();
    await page.waitForURL('**/thank-you.html?**');
    assert.equal(attempts.length, 3);
    assert.equal(new Set(attempts.map((payload) => payload.lead_session_id)).size, 1);
    assert.ok(attempts.every((payload) => payload.status === 'complete'));
    assert.deepEqual(attempts[0], attempts[1]);
    assert.deepEqual(attempts[1], attempts[2]);
    assert.equal(leadEvents.length, paid ? 1 : 0);
    assert.equal(await form.getByRole('link', { name: 'Send on WhatsApp', exact: true }).count(), 0);
  } finally { await context.close(); }
});

test('a rejected final snapshot stays visible and retries with the identical revision body', async () => {
  const { context, page } = await freshPage({ reducedMotion: 'reduce' });
  const finalBodies = [];
  await page.route('**/api/lead', async (route) => {
    const body = route.request().postData();
    const payload = JSON.parse(body);
    if (payload.revision === 2) finalBodies.push(body);
    if (payload.revision === 2 && finalBodies.length === 1) {
      return route.fulfill({ status: 409, json: { error: {
        code: 'REVISION_CONFLICT', message: 'CRM revision conflict'
      } } });
    }
    return route.fulfill({ json: { lead_id: 'retry-final',
      lead_session_id: payload.lead_session_id, saved_revision: payload.revision, status: payload.status } });
  });
  try {
    await page.goto(base);
    const form = page.locator('[data-lead-capture-root="top"]');
    await form.locator('input[name="fullName"]').fill('Final Retry Review');
    await form.locator('input[name="phone"]').fill('9876543210');
    await form.getByRole('button', { name: 'Continue', exact: true }).click();
    await form.locator('.btn-submit:not(:disabled)').waitFor();
    await form.getByRole('button', { name: 'Book My Free Call' }).click();
    await form.getByText('CRM revision conflict').waitFor();
    assert.equal(page.url().includes('thank-you.html'), false);
    await form.getByRole('button', { name: 'Retry saving submitted details' }).click();
    await page.waitForURL('**/thank-you.html?delivery=received');
    assert.equal(finalBodies.length, 2);
    assert.equal(finalBodies[0], finalBodies[1]);
  } finally { await context.close(); }
});

for (const { skip, location } of [{ skip: false, location: 'top' }, { skip: true, location: 'top' }, { skip: false, location: 'main' }]) {
  test(`form validates, sends only completion, and redirects (${location}, ${skip ? 'skip optional answers' : 'complete answers'})`, async () => {
    const { context, page, submissions, errors } = await freshPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    try {
      await page.goto(base);
      await page.mouse.move(100, 400);
      await page.mouse.wheel(0, 80);
      const top = page.locator(`[data-lead-capture-root="${location}"]`);
      const progress = top.getByRole('progressbar', { name: 'Form details answered' });
      assert.equal(await progress.getAttribute('aria-valuenow'), '0');
      await top.getByRole('button', { name: 'Continue' }).click();
      assert.ok(await top.getByRole('alert').isVisible());
      await top.locator('input[name="fullName"]').fill('Browser Review');
      await top.locator('input[name="phone"]').fill('9876543210');
      assert.equal(await progress.getAttribute('aria-valuenow'), '29');
      await top.getByRole('button', { name: 'Continue' }).click();
      await top.getByLabel('Business category', { exact: true }).waitFor();
      assert.equal(await progress.getAttribute('aria-valuenow'), '29');
      assert.ok(await top.getByText('These details help us understand your business and prepare your call. All fields are optional.').isVisible());
      await page.screenshot({ path: `${output}/form-step-two-${skip ? 'skip' : 'complete'}.png`, fullPage: false, animations: 'disabled' });
      if (!skip) {
        await top.locator(`#${location}-category`).selectOption({ index: 1 });
        await top.locator(`#${location}-challenge`).selectOption({ index: 1 });
        await top.locator(`#${location}-timeline`).selectOption({ index: 1 });
        await top.locator(`#${location}-website`).fill('example.test');
        await top.locator(`#${location}-instagram`).fill('example');
        assert.equal(await progress.getAttribute('aria-valuenow'), '100');
        assert.ok(await top.getByText('Ready to send', { exact: false }).isVisible());
        await top.getByRole('button', { name: 'Book My Free Call', exact: true }).click();
      } else {
        await top.getByRole('button', { name: 'Skip & Finish' }).click();
      }
      await page.waitForURL('**/thank-you.html?**');
      assert.equal(submissions.length, 1);
      assert.deepEqual(submissions.map((p) => p.revision), [2]);
      assert.equal(submissions[0].form_location, location);
      assert.equal(submissions[0].answers.length, skip ? 0 : 5);
      assert.equal(new URL(page.url()).searchParams.get('delivery'), 'received');
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  });
}

test('anchors fall back to native scrolling when the smoothing bundle is unavailable', async () => {
  const { context, page } = await freshPage({ reducedMotion: 'reduce' });
  try {
    await page.route('**/assets/page-scroll.js*', (route) => route.abort());
    await page.goto(base);
    await page.mouse.move(600, 500);
    await page.mouse.wheel(0, 1500);
    await page.waitForFunction(() => scrollY > 1000);
    await page.locator('#header-cta-btn').click();
    await page.waitForFunction(() => Math.abs(document.getElementById('form-top').getBoundingClientRect().top - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)) < 20);
  } finally { await context.close(); }
});

test('view animations reveal once, preserve keyboard visibility, and respect reduced motion', async () => {
  const { context, page } = await freshPage();
  try {
    await page.goto(base);
    const card = page.locator('.service-card').first();
    await page.waitForFunction(() => document.querySelector('.service-card').classList.contains('reveal-on-view'));
    assert.equal(await card.evaluate((el) => el.classList.contains('is-visible')), false);
    await page.mouse.move(600, 500);
    await page.mouse.wheel(0, 80);
    // Use the actual wheel path under test; a native programmatic scroll can
    // be superseded by the unfinished wheel animation from the previous frame.
    const distance = await card.evaluate((el) => el.getBoundingClientRect().top - 200);
    await page.mouse.wheel(0, distance);
    await page.waitForFunction(() => document.querySelector('.service-card').classList.contains('is-visible'));
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.service-card')).opacity === '1');
    await page.screenshot({ path: `${output}/services-reveal-desktop.png`, animations: 'disabled' });
    await page.locator('#header-cta-btn').click();
    await page.waitForFunction(() => document.activeElement?.id === 'top-full-name');
    assert.equal(await card.evaluate((el) => el.classList.contains('is-visible')), true);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(() => document.querySelectorAll('.reveal-on-view:not(.is-visible)').length === 0);
    assert.equal(await page.locator('.reveal-on-view:not(.is-visible)').count(), 0);
    assert.equal(await card.evaluate((el) => getComputedStyle(el).transform), 'none');
  } finally { await context.close(); }
});


test('favicon fallbacks, manifest icons and supplied sharing image are served correctly', async () => {
  const { context, page } = await freshPage();
  try {
    const manifest = await page.request.get(`${base}/site.webmanifest`);
    assert.equal(manifest.status(), 200);
    assert.match(manifest.headers()['content-type'], /application\/manifest\+json/);
    const data = await manifest.json();
    for (const icon of data.icons) {
      const response = await page.request.get(new URL(icon.src, base).href);
      assert.equal(response.status(), 200);
      assert.match(response.headers()['content-type'], /image\/png/);
    }
    for (const [path, type] of [['/favicon.svg', 'image/svg+xml'], ['/favicon.ico', 'image/x-icon'], ['/favicon-32x32.png', 'image/png'], ['/favicon-16x16.png', 'image/png'], ['/apple-touch-icon.png', 'image/png'], ['/assets/brand/og-image.jpg', 'image/jpeg']]) {
      const response = await page.request.get(`${base}${path}`);
      assert.equal(response.status(), 200, path);
      assert.ok(response.headers()['content-type'].startsWith(type), path);
    }
  } finally { await context.close(); }
});

test('paid PageViews share browser/server IDs and completion refreshes late Meta cookies', async () => {
  const { context, page, submissions, pageViews } = await freshPage({ reducedMotion: 'reduce' });
  try {
    const pageViewReady = page.waitForResponse((res) => res.url().endsWith('/api/meta-pageview'));
    await page.goto(`${base}/?utm_source=MetaAds&utm_medium=MetaAds&fbclid=current-paid-click`);
    await page.waitForFunction(() => window.fbq?.queue?.some((item) => item[1] === 'PageView'));
    await pageViewReady;
    const browserView = await page.evaluate(() => window.fbq.queue.find((item) => item[1] === 'PageView'));
    const init = await page.evaluate(() => window.fbq.queue.find((item) => item[0] === 'init'));
    assert.equal(pageViews.length, 1);
    assert.equal(pageViews[0].event_id, browserView[3].eventID);
    const visitorId = pageViews[0].external_id;
    assert.equal(createHash('sha256').update(visitorId).digest('hex'), init[2].external_id);
    assert.ok(pageViews[0].fbc.endsWith('.current-paid-click'));
    // Meta's cookie often arrives after the form mounts.
    await context.addCookies([{ name: '_fbp', value: 'fb.1.123.late-browser-cookie', domain: '127.0.0.1', path: '/' }]);
    const leadEvents = await observeLeadEvents(page);
    const top = page.locator('[data-lead-capture-root="top"]');
    await top.locator('input[name="fullName"]').fill('Matching Review');
    await top.locator('input[name="phone"]').fill('9876543210');
    await top.getByRole('button', { name: 'Continue' }).click();
    await top.getByLabel('Business category', { exact: true }).waitFor();
    await top.locator('.btn-submit:not(:disabled)').waitFor();
    assert.equal(submissions.length, 0);
    assert.equal(leadEvents.length, 0);
    await top.getByRole('button', { name: 'Skip & Finish' }).click();
    await page.waitForURL('**/thank-you.html?**');
    const browserLead = leadEvents[0];
    for (const lead of submissions) {
      assert.equal(lead.meta_capi_data.step1_lead_event_id, browserLead[3].eventID);
      assert.equal(lead.meta_capi_data.external_id, visitorId);
      assert.equal(lead.meta_capi_data.fbp, 'fb.1.123.late-browser-cookie');
    }
    assert.equal(submissions.length, 1);
    assert.ok(pageViews.every((view) => view.external_id === visitorId));
  } finally { await context.close(); }
});

for (const { query, paid } of [
  { query: '', paid: false },
  { query: '?fbclid=organic-shared-link', paid: false },
  { query: '?utm_source=google&utm_medium=cpc', paid: false },
  { query: '?utm_source=MetaAds&utm_medium=MetaAds&utm_campaign=any-changing-name', paid: true }
]) {
  test(`campaign counting is ${paid ? 'enabled' : 'disabled'} while the completed submission saves: ${query || 'plain URL'}`, async () => {
    const { context, page, submissions } = await freshPage({ reducedMotion: 'reduce' });
    try {
      // Seed an old paid visit and Meta cookies: the current URL must still win.
      await context.addCookies([{ name: '_fbc', value: 'fb.1.123.old-ad', domain: '127.0.0.1', path: '/' }]);
      await page.goto(`${base}/?utm_source=MetaAds&utm_medium=MetaAds&utm_campaign=previous`);
      await page.goto(`${base}/${query}`);
      const top = page.locator('[data-lead-capture-root="top"]');
      await top.locator('input[name="fullName"]').fill('Attribution Review');
      await top.locator('input[name="phone"]').fill('9876543210');
      await top.getByRole('button', { name: 'Continue' }).click();
      await top.getByLabel('Business category', { exact: true }).waitFor();
      await top.locator('.btn-submit:not(:disabled)').waitFor();
      const leads = await page.evaluate(() => (window.fbq?.queue || []).filter((event) => event[1] === 'Lead').length);
      assert.equal(leads, 0);
      assert.equal(submissions.length, 0);
      assert.equal(await page.locator('script[src*="connect.facebook.net"]').count(), paid ? 1 : 0);
      await top.getByRole('button', { name: 'Skip & Finish' }).click();
      await page.waitForURL('**/thank-you.html?**');
      assert.equal(submissions.length, 1);
      for (const payload of submissions) {
        assert.equal(payload.send_meta_events, paid);
        assert.equal(payload.is_meta_ad_lead, paid);
        assert.equal(Boolean(payload.meta_capi_data.step1_lead_event_id), paid);
        assert.equal(payload.contact.full_name, 'Attribution Review');
      }
      assert.equal(await page.locator('script[src*="connect.facebook.net"]').count(), paid ? 1 : 0);
      assert.equal(new URL(page.url()).searchParams.get('delivery'), 'received');
    } finally { await context.close(); }
  });
}
