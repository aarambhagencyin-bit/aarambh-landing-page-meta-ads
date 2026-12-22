import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import vm from 'node:vm';
import { build } from 'esbuild';

async function loadTs(file) {
  const result = await build({
    entryPoints: [path.resolve(file)], bundle: true, write: false,
    platform: 'node', format: 'esm', target: 'es2022'
  });
  return import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].contents).toString('base64')}`);
}

const scoring = await loadTs('src/lead-capture/leadScoring.ts');
const payloads = await loadTs('src/lead-capture/payload.ts');
const webhook = await loadTs('src/lead-capture/webhook.ts');
const metaTracking = await loadTs('src/lead-capture/metaTracking.ts');
const confirmation = await loadTs('src/lead-capture/confirmation.ts');
const progress = await loadTs('src/lead-capture/formProgress.ts');

const empty = {
  business_category: null, pain_point: null, start_timeline: null,
  website: null, instagram: null
};

test('form progress measures answered details and does not mark step 2 complete prematurely', () => {
  assert.deepEqual(progress.formProgress({ fullName: '', phone: '', qualification: empty }),
    { completed: 0, total: 7, remaining: 7, percent: 0 });
  const contact = { fullName: 'Ramesh Patel', phone: '9876543210' };
  assert.deepEqual(progress.formProgress({ ...contact, qualification: empty }),
    { completed: 2, total: 7, remaining: 5, percent: 29 });
  const answers = { business_category: 'Local Service / Retail / Other',
    pain_point: 'Not getting enough consistent leads or sales',
    start_timeline: 'This month (15-30 days)', website: 'https://example.test/', instagram: '@example' };
  assert.deepEqual(progress.formProgress({ ...contact, qualification: answers }),
    { completed: 7, total: 7, remaining: 0, percent: 100 });
  assert.equal(progress.formProgress({ ...contact, qualification: { ...answers, website: null } }).percent, 86);
  assert.equal(progress.formProgress({ ...contact, phone: '123', qualification: empty }).completed, 1);
});

test('exact lead scoring thresholds and optional answer weights', () => {
  assert.equal(scoring.normaliseIndianPhone('+91 98765 43210'), '9876543210');
  assert.deepEqual(scoring.calculateLeadScore({ fullName: 'Ramesh Patel', phone: '9876543210', qualification: empty }), {
    lead_score: 15, lead_tier: 'Tier C - Low Intent', is_qualified: false
  });
  assert.deepEqual(scoring.calculateLeadScore({ fullName: 'Ramesh Patel', phone: '9876543210', qualification: {
    business_category: 'Clinic / Doctor / Healthcare',
    pain_point: "Getting cheap leads that don't pick up or convert",
    start_timeline: 'Immediately (Within 7 days)',
    website: 'https://example.com', instagram: '@example'
  } }), {
    lead_score: 100, lead_tier: 'Tier A - Hot SQL', is_qualified: true
  });
  assert.deepEqual(scoring.calculateLeadScore({ fullName: 'Ramesh Patel', phone: '9876543210', qualification: {
    business_category: 'Local Service / Retail / Other',
    pain_point: 'Not getting enough consistent leads or sales',
    start_timeline: 'This month (15-30 days)',
    website: 'https://example.com', instagram: null
  } }), {
    lead_score: 65, lead_tier: 'Tier B - Warm MQL', is_qualified: false
  });
  assert.equal(scoring.calculateLeadScore({ fullName: 'Ramesh Patel', phone: '1234567890', qualification: empty }).lead_score, 0);
  assert.equal(scoring.calculateLeadScore({ fullName: 'R', phone: '9876543210', qualification: empty }).lead_score, 0);
});

test('payload carries a versioned answer snapshot and event IDs', () => {
  const meta = {
    fbclid: 'test-click', fbc: 'fb.1.123.test-click', fbp: 'fb.1.123.browser',
    client_ip_address: null, client_user_agent: 'test browser',
    event_source_url: 'https://example.com/?fbclid=test-click',
    utms: { utm_source: 'meta', utm_medium: 'paid_social', utm_campaign: null,
      utm_content: null, utm_term: null, ad_id: null, adset_id: null, campaign_id: null }
  };
  const payload = payloads.buildLeadPayload({
    stage: 'step_1_partial', sessionId: 'session-uuid', step1EventId: 'lead-event-uuid',
    qualifiedEventId: null, fullName: ' Ramesh Patel ', phone: '9876543210',
    qualification: empty, meta, clientIp: null
  });
  assert.equal(payload.schema_version, 2);
  assert.equal(payload.form_id, 'meta_ads_landing');
  assert.equal(payload.form_version, '1');
  assert.equal(payload.revision, 1);
  assert.equal(payload.status, 'partial');
  assert.equal(payload.step_id, 'contact');
  assert.equal(payload.contact.full_name, 'Ramesh Patel');
  assert.equal(payload.contact.phone_e164, '+919876543210');
  assert.equal(payload.meta_capi_data.step1_lead_event_id, 'lead-event-uuid');
  assert.equal(payload.meta_capi_data.step2_qualified_event_id, null);
  assert.deepEqual(payload.answers, []);
  assert.deepEqual(payload.scoring, { lead_score: 15, lead_tier: 'Tier C - Low Intent', is_qualified: false });

  const completed = payloads.buildLeadPayload({
    stage: 'step_2_completed', sessionId: 'session-uuid', step1EventId: 'lead-event-uuid',
    qualifiedEventId: null, fullName: 'Ramesh Patel', phone: '9876543210',
    qualification: { ...empty, business_category: 'Clinic / Doctor / Healthcare' },
    meta, clientIp: null
  });
  assert.equal(completed.revision, 2);
  assert.equal(completed.status, 'complete');
  assert.deepEqual(completed.answers[0], {
    question_id: 'business_category', label: 'Business category', type: 'single_select',
    value: 'healthcare', display_value: 'Clinic / Doctor / Healthcare'
  });
});

test('Step 1 fires one Meta Lead event with its matching event ID', () => {
  const calls = [];
  globalThis.window = { fbq: (...args) => calls.push(args) };
  metaTracking.fireStep1LeadEvent('step1-event-uuid', { utms: { utm_source: 'meta', utm_medium: 'paid_social' } });
  assert.deepEqual(calls, [['track', 'Lead', {}, { eventID: 'step1-event-uuid' }]]);
});

test('failed webhook is retried once, queued, and replayed later', async () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (key) => store.get(key) || null,
    setItem: (key, value) => { store.set(key, value); }
  };
  const lead = {
    schema_version: 2, form_id: 'meta_ads_landing', lead_session_id: 'session-1',
    revision: 2, status: 'complete'
  };
  let calls = 0;
  globalThis.fetch = async (url) => {
    if (url.includes('visitor-context')) return { ok: true, json: async () => ({ required: false }) };
    calls++;
    assert.equal(JSON.parse(store.get('aarambh_pending_crm_webhooks')).length, 1);
    throw new Error('offline');
  };
  const failed = await webhook.sendWebhook(lead);
  assert.deepEqual(failed, { delivered: false, queued: true });
  assert.equal(calls, 2);
  assert.equal(JSON.parse(store.get('aarambh_pending_crm_webhooks')).length, 1);

  globalThis.fetch = async (url, options) => {
    if (url.includes('visitor-context')) return { ok: true, json: async () => ({ required: false }) };
    calls++;
    assert.equal(url, '/api/lead');
    assert.equal(options.mode, 'same-origin');
    assert.equal(options.headers['Content-Type'], 'application/json');
    assert.equal(options.headers.Authorization, undefined);
    assert.equal(options.headers['Idempotency-Key'], 'session-1:2');
    assert.equal(JSON.parse(options.body).lead_session_id, 'session-1');
    return { ok: true, json: async () => ({
      lead_id: 'crm-1', lead_session_id: 'session-1', saved_revision: 2, status: 'complete'
    }) };
  };
  await webhook.flushPendingWebhooks();
  assert.equal(calls, 3);
  assert.deepEqual(JSON.parse(store.get('aarambh_pending_crm_webhooks')), []);
});

test('a delivered full snapshot clears older queued revisions for that lead', async () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (key) => store.get(key) || null,
    setItem: (key, value) => { store.set(key, value); }
  };
  const partial = {
    schema_version: 2, form_id: 'meta_ads_landing', lead_session_id: 'session-2',
    revision: 1, status: 'partial'
  };
  globalThis.fetch = async (url) => {
    if (url.includes('visitor-context')) return { ok: true, json: async () => ({ required: false }) };
    throw new Error('offline');
  };
  store.set('aarambh_pending_crm_webhooks', JSON.stringify([partial]));
  const complete = { ...partial, revision: 2, status: 'complete' };
  globalThis.fetch = async (url) => url.includes('visitor-context')
    ? { ok: true, json: async () => ({ required: false }) }
    : { ok: true, json: async () => ({
      lead_id: 'crm-2', lead_session_id: 'session-2', saved_revision: 2, status: 'complete'
    }) };
  const result = await webhook.sendWebhook(complete);
  assert.equal(result.receipt.lead_id, 'crm-2');
  assert.deepEqual(JSON.parse(store.get('aarambh_pending_crm_webhooks')), []);
});

test('network retry reuses the original timestamp and signed visitor context', async () => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (key) => store.get(key) || null,
    setItem: (key, value) => { store.set(key, value); }
  };
  const payload = { schema_version: 2, form_id: 'meta_ads_landing',
    lead_session_id: 'session-retry', revision: 2, status: 'complete',
    submitted_at: '2026-12-21T10:00:00.000Z' };
  const bodies = [];
  globalThis.fetch = async (url, options) => {
    if (url.includes('visitor-context')) return { ok: true, json: async () => ({
      required: true, context: { client_ip_address: '203.0.113.10',
        client_user_agent: 'Test browser', signature: 'server-signature' }
    }) };
    bodies.push(options.body);
    throw new Error('offline');
  };
  const first = await webhook.sendWebhook(payload);
  assert.equal(first.queued, true);
  assert.equal(bodies.length, 2);
  assert.equal(bodies[0], bodies[1]);
  const second = await webhook.sendWebhook(payload);
  assert.equal(second.queued, true);
  assert.equal(bodies.length, 4);
  assert.ok(bodies.every((body) => body === bodies[0]));
  assert.equal(JSON.parse(bodies[0]).submitted_at, payload.submitted_at);
  assert.equal(JSON.parse(store.get('aarambh_pending_crm_webhooks')).length, 1);
});

test('both submit outcomes redirect to the existing thank-you page with accurate status', () => {
  assert.equal(confirmation.confirmationStatus(
    { delivered: true, queued: false }, { delivered: true, queued: false }), 'received');
  assert.equal(confirmation.confirmationStatus(
    { delivered: true, queued: false }, { delivered: false, queued: true }), 'partial_only');
  assert.equal(confirmation.confirmationStatus(
    { delivered: false, queued: true }, { delivered: false, queued: true }), 'queued');
  assert.equal(confirmation.confirmationStatus(
    { delivered: false, queued: false }, { delivered: false, queued: false }), 'failed');

  const saved = new Map();
  let redirectedTo = '';
  globalThis.sessionStorage = { setItem: (key, value) => saved.set(key, value) };
  globalThis.window = { location: { assign: (url) => { redirectedTo = url; } } };
  confirmation.redirectToThankYou({
    status: 'queued', full_name: 'Ramesh Patel', phone_e164: '919876543210', qualification: empty
  });
  assert.equal(redirectedTo, 'thank-you.html?delivery=queued');
  assert.equal(JSON.parse(saved.get('aarambh_form_confirmation')).full_name, 'Ramesh Patel');
});

test('booking CTAs target the new form and the thank-you scripts parse', () => {
  const page = fs.readFileSync('index.html', 'utf8');
  const script = fs.readFileSync('src/page-scroll.ts', 'utf8');
  const thanks = fs.readFileSync('thank-you.html', 'utf8');
  assert.match(page, /id="form-top"[^>]*>[\s\S]*?data-lead-capture-root="top"/);
  assert.ok((page.match(/href="#form-top"/g) || []).length >= 10);
  assert.match(script, /target\.querySelector<HTMLElement>\('input\[name="fullName"\], select,/);
  assert.match(thanks, /id="ty-title"/);
  const inlineScripts = [...thanks.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)]
    .map((match) => match[1].trim()).filter(Boolean);
  for (const source of inlineScripts) new vm.Script(source);
  new vm.Script(fs.readFileSync('thank-you.js', 'utf8'));
});


test('organic and non-Meta traffic never fire a browser Lead event', () => {
  const calls = [];
  globalThis.window = { fbq: (...args) => calls.push(args) };
  for (const utms of [{}, { utm_source: 'google', utm_medium: 'cpc' },
    { utm_source: 'facebook', utm_medium: 'organic' }, { utm_source: 'meta' }]) {
    metaTracking.fireStep1LeadEvent('organic-event', { utms });
  }
  assert.deepEqual(calls, []);
});

test('plain visits reset previous paid UTMs and cannot inherit Meta cookies for conversion eligibility', () => {
  const saved = new Map();
  globalThis.sessionStorage = { getItem: (key) => saved.get(key) || null, setItem: (key, value) => saved.set(key, value) };
  globalThis.document = { cookie: '_fbp=fb.browser; _fbc=fb.1.123.old-click' };
  globalThis.window = { location: {
    search: '?utm_source=fb&utm_medium=paid_social&fbclid=new-click',
    href: 'https://example.test/?utm_source=fb&utm_medium=paid_social&fbclid=new-click'
  } };
  const paid = metaTracking.captureMetaTracking();
  assert.equal(paid.utms.utm_source, 'fb');
  assert.ok(paid.fbc.endsWith('.new-click'));
  globalThis.window.location = { search: '', href: 'https://example.test/' };
  const direct = metaTracking.captureMetaTracking();
  assert.equal(direct.utms.utm_source, null);
  assert.equal(direct.utms.utm_medium, null);
  assert.equal(direct.fbclid, null);
  assert.equal(direct.fbp, 'fb.browser');
  assert.equal(direct.fbc, 'fb.1.123.old-click');
  assert.equal(direct.event_source_url, 'https://example.test/');
});

test('non-ad payloads retain contact and answers but suppress both Meta event IDs', () => {
  const data = payloads.buildLeadPayload({ stage: 'step_2_completed', sessionId: 'session',
    step1EventId: 'unused-event', qualifiedEventId: 'unused-qualified',
    fullName: 'Ramesh Patel', phone: '9876543210', qualification: empty, clientIp: null,
    meta: { fbclid: 'stale-click', fbc: 'stale-fbc', fbp: 'stale-fbp',
      client_user_agent: 'test', event_source_url: 'https://example.test/', utms: {} } });
  assert.equal(data.contact.full_name, 'Ramesh Patel');
  assert.equal(data.is_meta_ad_lead, false);
  assert.equal(data.send_meta_events, false);
  assert.equal(data.meta_capi_data.step1_lead_event_id, null);
  assert.equal(data.meta_capi_data.step2_qualified_event_id, null);
  assert.equal(data.meta_capi_data.fbp, 'stale-fbp');
});


test('partial submissions and stale partial queue entries are never sent', async () => {
  const oldPartial = { schema_version: 2, form_id: 'meta_ads_landing',
    lead_session_id: 'old-session', revision: 1, status: 'partial' };
  const store = new Map([['aarambh_pending_crm_webhooks', JSON.stringify([oldPartial])]]);
  globalThis.localStorage = { getItem: (key) => store.get(key) || null,
    setItem: (key, value) => store.set(key, value) };
  let calls = 0;
  globalThis.fetch = async () => { calls++; throw new Error('Must not send partial leads'); };
  const result = await webhook.sendWebhook(oldPartial);
  assert.equal(result.queued, false);
  assert.equal(result.error.code, 'FINAL_SUBMISSION_REQUIRED');
  await webhook.flushPendingWebhooks();
  assert.equal(calls, 0);
});
