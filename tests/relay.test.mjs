import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const leadHandler = require('../api/lead.js');

const sessionId = '11111111-1111-4111-8111-111111111111';
const step1EventId = '22222222-2222-4222-8222-222222222222';
const qualifiedEventId = '33333333-3333-4333-8333-333333333333';
const base = {
  schema_version: 2,
  form_id: 'meta_ads_landing', form_version: '1',
  lead_session_id: sessionId, revision: 1, status: 'complete', step_id: 'qualification',
  submitted_at: '2026-12-19T00:00:00.000Z',
  contact: { full_name: 'Ramesh Patel', phone_e164: '+919876543210' },
  answers: [],
  scoring: { lead_score: 100, lead_tier: 'Tier A - Hot SQL', is_qualified: true },
  meta_capi_data: {
    external_id: 'same-browser-visitor-id',
    step1_lead_event_id: step1EventId, step2_qualified_event_id: null,
    fbclid: null, fbc: null, fbp: null, client_ip_address: null,
    client_user_agent: 'test', event_source_url: 'https://example.test/'
  },
  utms: {
    utm_source: 'MetaAds', utm_medium: 'MetaAds', utm_campaign: null, utm_content: null,
    utm_term: null, ad_id: null, adset_id: null, campaign_id: null
  }
};

function response() {
  return {
    statusCode: 200, headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; }
  };
}

async function submit(body) {
  const res = response();
  await leadHandler({ method: 'POST', body, headers: {} }, res);
  return res;
}

function upsertEnvironment() {
  process.env.CRM_LEAD_UPSERT_URL = 'https://crm.example.test/upsert';
  process.env.CRM_WEBHOOK_TOKEN = 'test-only-token';
  process.env.CRM_WEBSITE_ORIGIN = 'https://go.aarambhagency.in';
}

function crmReceipt(lead, statusCode = 200) {
  return {
    ok: true, status: statusCode,
    json: async () => ({
      lead_id: 'crm-123', lead_session_id: lead.lead_session_id,
      saved_revision: lead.revision, status: lead.status
    })
  };
}

const tierAAnswers = [
  { question_id: 'business_category', label: 'Category', type: 'single_select',
    value: 'healthcare', display_value: 'Clinic / Doctor / Healthcare' },
  { question_id: 'pain_point', label: 'Challenge', type: 'single_select',
    value: 'poor_lead_quality', display_value: 'Getting cheap leads that don\'t pick up or convert' },
  { question_id: 'start_timeline', label: 'Timeline', type: 'single_select',
    value: 'within_7_days', display_value: 'Immediately (Within 7 days)' },
  { question_id: 'website', label: 'Website', type: 'url',
    value: 'https://example.test/', display_value: 'https://example.test/' },
  { question_id: 'instagram', label: 'Instagram', type: 'text',
    value: '@example', display_value: '@example' }
];

test('completed lead forwards a stable idempotency key and returns the CRM receipt', async () => {
  upsertEnvironment();
  const calls = [];
  global.fetch = async (url, options) => {
    const lead = JSON.parse(options.body);
    calls.push({ url, options, lead });
    return crmReceipt(lead, 201);
  };
  const first = await submit(base);
  const retry = await submit(base);
  assert.equal(first.statusCode, 201);
  assert.deepEqual(first.body, {
    lead_id: 'crm-123', lead_session_id: sessionId, saved_revision: 1, status: 'complete'
  });
  assert.deepEqual(retry.body, first.body);
  assert.equal(calls[0].url, process.env.CRM_LEAD_UPSERT_URL);
  assert.equal(calls[0].options.headers.Authorization, 'Bearer test-only-token');
  assert.equal(calls[0].options.headers.Origin, 'https://go.aarambhagency.in');
  assert.equal(calls[0].options.headers['X-Form-Origin'], 'https://go.aarambhagency.in');
  assert.equal(calls[0].options.headers['Idempotency-Key'], `${sessionId}:1`);
  assert.equal(calls[0].options.headers['Idempotency-Key'], calls[1].options.headers['Idempotency-Key']);
  assert.equal(calls[0].options.body, calls[1].options.body);
  assert.equal(calls[0].lead.scoring.lead_score, 15);
  assert.equal(calls[0].lead.qualification, undefined);
});

test('signed server visitor context keeps CRM body identical when request IP changes', async () => {
  upsertEnvironment();
  const contextResponse = response();
  await leadHandler({ method: 'GET', url: '/api/lead?action=visitor-context',
    headers: { 'x-forwarded-for': '203.0.113.10', 'user-agent': 'Original browser' } }, contextResponse);
  assert.equal(contextResponse.statusCode, 200);
  assert.equal(contextResponse.body.required, true);
  const payload = { ...base, referrer_url: 'https://facebook.com/',
    visitor_context: contextResponse.body.context };
  const calls = [];
  global.fetch = async (_url, options) => {
    calls.push(options.body);
    return crmReceipt(JSON.parse(options.body), calls.length === 1 ? 201 : 200);
  };
  for (const ip of ['203.0.113.10', '198.51.100.77']) {
    const res = response();
    await leadHandler({ method: 'POST', body: payload,
      headers: { 'x-forwarded-for': ip, 'user-agent': 'Changed browser' } }, res);
    assert.equal(res.body.lead_id, 'crm-123');
  }
  assert.equal(calls[0], calls[1]);
  const saved = JSON.parse(calls[0]);
  assert.equal(saved.meta_capi_data.client_ip_address, '203.0.113.10');
  assert.equal(saved.meta_capi_data.client_user_agent, 'Original browser');
  assert.equal(saved.referrer_url, 'https://facebook.com/');
  assert.equal(saved.meta_capi_data.step1_lead_event_id, step1EventId);
  assert.equal(saved.utms.utm_source, 'MetaAds');
  assert.equal(saved.visitor_context, undefined);
});

test('CRM validation and conflict responses remain visible to the browser', async () => {
  upsertEnvironment();
  for (const [status, code] of [[422, 'INVALID_PHONE'], [409, 'REVISION_CONFLICT']]) {
    global.fetch = async () => ({ ok: false, status, json: async () => ({
      error: { code, message: `${code} from CRM` }
    }) });
    const result = await submit(base);
    assert.equal(result.statusCode, status);
    assert.deepEqual(result.body.error, { code, message: `${code} from CRM` });
  }
});

test('CRM and Google Sheets both acknowledge each revision; a Sheets failure retries safely', async () => {
  upsertEnvironment();
  process.env.APPS_SCRIPT_URL = 'https://script.google.com/macros/s/test-only/exec';
  const crmCalls = [];
  const sheetCalls = [];
  let sheetAvailable = false;
  global.fetch = async (url, options) => {
    if (url === process.env.CRM_LEAD_UPSERT_URL) {
      crmCalls.push(options);
      return crmReceipt(JSON.parse(options.body), crmCalls.length === 1 ? 201 : 200);
    }
    assert.equal(url, process.env.APPS_SCRIPT_URL);
    sheetCalls.push(JSON.parse(options.body));
    return { ok: sheetAvailable, status: sheetAvailable ? 200 : 503,
      text: async () => sheetAvailable ? 'ok' : 'error: temporarily unavailable' };
  };
  const first = await submit(base);
  assert.equal(first.statusCode, 502);
  assert.equal(first.body.error.code, 'SHEETS_REJECTED');
  assert.equal(crmCalls.length, 1);
  assert.equal(sheetCalls.length, 1);
  sheetAvailable = true;
  const replay = await submit(base);
  assert.equal(replay.statusCode, 200);
  assert.equal(replay.body.lead_id, 'crm-123');
  assert.equal(crmCalls[0].body, crmCalls[1].body);
  assert.equal(crmCalls[0].headers['Idempotency-Key'], crmCalls[1].headers['Idempotency-Key']);
  assert.equal(sheetCalls[0].lead_id, sheetCalls[1].lead_id);
  assert.equal(sheetCalls[0].send_meta_events, false);
  assert.equal(sheetCalls[0].is_meta_ad_lead, true);
  const completed = await submit({ ...base, revision: 1, status: 'complete',
    step_id: 'qualification', answers: tierAAnswers,
    meta_capi_data: { ...base.meta_capi_data, step2_qualified_event_id: qualifiedEventId } });
  assert.equal(completed.statusCode, 200);
  assert.equal(completed.body.lead_id, replay.body.lead_id);
  assert.equal(sheetCalls[2].lead_stage, 'complete');
  assert.equal(sheetCalls[2].business_category, 'Clinic / Doctor / Healthcare');
  delete process.env.APPS_SCRIPT_URL;
});

test('completed snapshot recomputes Tier A score and preserves all answers', async () => {
  upsertEnvironment();
  const calls = [];
  global.fetch = async (url, options) => {
    const lead = JSON.parse(options.body);
    calls.push({ lead, key: options.headers['Idempotency-Key'] });
    return crmReceipt(lead);
  };
  await submit(base);
  const completed = {
    ...base, revision: 1, status: 'complete', step_id: 'qualification',
    answers: tierAAnswers,
    meta_capi_data: { ...base.meta_capi_data, step2_qualified_event_id: qualifiedEventId },
    scoring: { lead_score: 0, lead_tier: 'Tier C - Low Intent', is_qualified: false }
  };
  const res = await submit(completed);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, {
    lead_id: 'crm-123', lead_session_id: sessionId, saved_revision: 1, status: 'complete'
  });
  assert.equal(calls[1].lead.lead_session_id, sessionId);
  assert.equal(calls[1].key, `${sessionId}:1`);
  assert.deepEqual(calls[1].lead.scoring, {
    lead_score: 100, lead_tier: 'Tier A - Hot SQL', is_qualified: true
  });
  assert.equal(calls[1].lead.answers[0].label, 'Business category');
  assert.equal(calls[1].lead.meta_capi_data.step2_qualified_event_id, qualifiedEventId);
});

test('another form can send flexible answer snapshots without claiming an unverified score', async () => {
  upsertEnvironment();
  let forwarded;
  global.fetch = async (url, options) => {
    forwarded = JSON.parse(options.body);
    return crmReceipt(forwarded);
  };
  const other = {
    ...base, form_id: 'second_form', form_version: '2026.1', revision: 3,
    status: 'complete', step_id: 'preferences',
    answers: [
      { question_id: 'budget', label: 'Monthly budget', type: 'number', value: 50000, display_value: '₹50,000' },
      { question_id: 'channels', label: 'Channels', type: 'multi_select',
        value: ['meta', 'google'], display_value: ['Meta', 'Google'] }
    ],
    scoring: { lead_score: 100, lead_tier: 'Tier A - Hot SQL', is_qualified: true }
  };
  const res = await submit(other);
  assert.equal(res.statusCode, 200);
  assert.equal(forwarded.form_id, 'second_form');
  assert.equal(forwarded.revision, 3);
  assert.equal(forwarded.answers.length, 2);
  assert.equal(forwarded.scoring, null);
});

test('invalid answer IDs and invalid CRM receipts fail with JSON errors', async () => {
  upsertEnvironment();
  let calls = 0;
  global.fetch = async () => { calls++; return { ok: true, status: 200, json: async () => ({ ok: true }) }; };
  const duplicateAnswers = [tierAAnswers[0], tierAAnswers[0]];
  const invalid = await submit({ ...base, revision: 1, status: 'complete',
    step_id: 'qualification', answers: duplicateAnswers });
  assert.equal(invalid.statusCode, 422);
  assert.equal(invalid.body.error.code, 'INVALID_SUBMISSION');
  assert.equal(calls, 0);
  const malformedReceipt = await submit(base);
  assert.equal(malformedReceipt.statusCode, 502);
  assert.equal(malformedReceipt.body.error.code, 'INVALID_CRM_RECEIPT');
});

test('legacy create cannot receive partial or completed snapshots without an update route', async () => {
  delete process.env.CRM_LEAD_UPSERT_URL;
  process.env.CRM_CREATE_WEBHOOK_URL = 'https://crm.example.test/create';
  delete process.env.CRM_STEP2_UPDATE_URL;
  process.env.CRM_WEBHOOK_TOKEN = 'test-only-token';
  let calls = 0;
  global.fetch = async () => { calls++; throw new Error('Must not send'); };
  const partial = await submit({ ...base, revision: 1, status: 'partial', step_id: 'contact' });
  assert.equal(partial.statusCode, 422);
  assert.equal(partial.body.error.code, 'FINAL_SUBMISSION_REQUIRED');
  assert.equal((await submit(base)).statusCode, 503);
  assert.equal(calls, 0);
});

function sheetsEnvironment() {
  delete process.env.CRM_LEAD_UPSERT_URL;
  delete process.env.CRM_CREATE_WEBHOOK_URL;
  delete process.env.CRM_WEBHOOK_TOKEN;
  process.env.APPS_SCRIPT_URL = 'https://script.google.com/macros/s/test-only/exec';
}

test('existing Apps Script setting saves completed contact and qualification answers with the original flat fields', async () => {
  sheetsEnvironment();
  const calls = [];
  global.fetch = async (url, options) => {
    calls.push({ url, options, body: JSON.parse(options.body) });
    return { ok: true, text: async () => 'ok\n' };
  };
  const partial = await submit({ ...base, form_location: 'main' });
  const complete = await submit({ ...base, form_location: 'main', revision: 1,
    status: 'complete', step_id: 'qualification', answers: tierAAnswers,
    meta_capi_data: { ...base.meta_capi_data, step2_qualified_event_id: qualifiedEventId } });
  assert.equal(partial.statusCode, 200);
  assert.equal(complete.statusCode, 200);
  assert.deepEqual(complete.body, { legacy: true });
  assert.equal(calls.length, 2);
  for (const call of calls) {
    assert.equal(call.url, process.env.APPS_SCRIPT_URL);
    assert.equal(call.options.redirect, 'follow');
    assert.equal(call.options.headers['Content-Type'], 'text/plain;charset=utf-8');
    assert.equal(call.body.lead_id, sessionId);
    assert.equal(call.body.event_id, step1EventId);
    assert.equal(call.body.external_id, 'same-browser-visitor-id');
    assert.equal(call.body.event_time, Date.parse(base.submitted_at) / 1000);
    assert.equal(call.body.whatsapp_number, '+919876543210');
    assert.equal(call.body.full_name, 'Ramesh Patel');
    assert.equal(call.body.form_location, 'main');
  }
  assert.equal(calls[0].body.lead_stage, 'complete');
  assert.equal(calls[1].body.lead_stage, 'complete');
  assert.equal(calls[1].body.business_type, 'Clinic / Doctor / Healthcare');
  assert.equal(calls[1].body.ads_situation, "Getting cheap leads that don't pick up or convert");
  assert.equal(calls[1].body.start_timing, 'Immediately (Within 7 days)');
  assert.equal(calls[1].body.website_or_instagram, 'https://example.test/ · @example');
  assert.equal(calls[1].body.lead_score, 100);
});

test('cached old forms keep forwarding unchanged to Apps Script with server-derived IP', async () => {
  sheetsEnvironment();
  let forwarded;
  global.fetch = async (url, options) => {
    forwarded = JSON.parse(options.body);
    return { ok: true, text: async () => 'ignored' };
  };
  const original = { full_name: 'Ramesh Patel', whatsapp_number: '+919876543210',
    lead_id: 'pl_old', event_id: 'lead_old', lead_stage: 'complete',
    utm_source: 'meta', utm_medium: 'paid_social', business_name_city: 'Example Ahmedabad', ad_budget: '₹30,000–₹50,000', external_id: 'existing-pixel-id' };
  const res = response();
  await leadHandler({ method: 'POST', body: JSON.stringify(original),
    headers: { 'x-forwarded-for': '192.0.2.1, 192.0.2.2' } }, res);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(forwarded, { ...original, is_meta_ad_lead: true, send_meta_events: true, client_ip: '192.0.2.1' });
});

test('Apps Script errors and unrecognized acknowledgements never claim successful delivery', async () => {
  sheetsEnvironment();
  for (const upstream of [
    { ok: false, text: async () => 'ok' },
    { ok: true, text: async () => '<html>Sign in</html>' }
  ]) {
    global.fetch = async () => upstream;
    assert.equal((await submit(base)).statusCode, 502);
  }
  global.fetch = async () => { throw new Error('offline'); };
  assert.equal((await submit(base)).body.error.code, 'SHEETS_UNAVAILABLE');
});

test('failed Sheet responses expose safe classifications without raw Google pages or private URLs', async () => {
  sheetsEnvironment();
  for (const [receipt, url, kind] of [
    ['invalid', '', 'invalid_contact'],
    ['<html>Google error</html>', '', 'html_response'],
    ['<html>Sign in</html>', 'https://accounts.google.com/ServiceLogin', 'authorization_required'],
    ['error: Cannot read properties of null (reading getSheetByName)', '', 'spreadsheet_unavailable'],
    ['error: You do not have permission to access the document', '', 'script_permission_error']
  ]) {
    global.fetch = async () => ({ ok: true, status: 200, url, text: async () => receipt });
    const result = await submit(base);
    assert.equal(result.statusCode, 502);
    assert.equal(result.body.error.code, 'SHEETS_REJECTED');
    assert.equal(result.body.diagnostic.response_kind, kind);
    assert.ok(!JSON.stringify(result.body).includes('<html>'));
    assert.ok(!JSON.stringify(result.body).includes('https://'));
  }
});

test('configured CRM and Apps Script both receive versioned snapshots', async () => {
  sheetsEnvironment();
  upsertEnvironment();
  const called = [];
  global.fetch = async (url, options) => {
    called.push(url);
    return url === process.env.CRM_LEAD_UPSERT_URL
      ? crmReceipt(JSON.parse(options.body)) : { ok: true, text: async () => 'ok' };
  };
  assert.equal((await submit(base)).statusCode, 200);
  assert.deepEqual(called, [process.env.CRM_LEAD_UPSERT_URL, process.env.APPS_SCRIPT_URL]);
  delete process.env.APPS_SCRIPT_URL;
});


test('organic submissions still reach Sheets while server filtering overrides claimed ad eligibility', async () => {
  sheetsEnvironment();
  const calls = [];
  global.fetch = async (url, options) => {
    calls.push(JSON.parse(options.body));
    return { ok: true, text: async () => 'ok' };
  };
  const organic = { ...base, is_meta_ad_lead: true, send_meta_events: true,
    utms: { ...base.utms, utm_source: null, utm_medium: null },
    meta_capi_data: { ...base.meta_capi_data, step1_lead_event_id: null, fbc: 'old-click' } };
  assert.equal((await submit(organic)).statusCode, 200);
  assert.equal((await submit({ ...organic, revision: 1, status: 'complete', step_id: 'qualification', answers: tierAAnswers })).statusCode, 200);
  assert.equal(calls.length, 2);
  for (const body of calls) {
    assert.equal(body.full_name, 'Ramesh Patel');
    assert.equal(body.whatsapp_number, '+919876543210');
    assert.equal(body.send_meta_events, false);
    assert.equal(body.is_meta_ad_lead, false);
    assert.equal(body.event_id, '');
    assert.equal(body.fbc, 'old-click');
  }
  assert.equal(calls[1].business_type, 'Clinic / Doctor / Healthcare');
  delete process.env.APPS_SCRIPT_URL;
});


test('cached partial requests never reach either CRM or Sheets', async () => {
  sheetsEnvironment();
  upsertEnvironment();
  let calls = 0;
  global.fetch = async () => { calls++; throw new Error('Unexpected upstream request'); };
  for (const body of [
    { ...base, revision: 1, status: 'partial', step_id: 'contact' },
    { full_name: 'Cached visitor', whatsapp_number: '+919876543210', lead_stage: 'partial' }
  ]) {
    const result = await submit(body);
    assert.equal(result.statusCode, 422);
    assert.equal(result.body.error.code, 'FINAL_SUBMISSION_REQUIRED');
  }
  assert.equal(calls, 0);
  delete process.env.APPS_SCRIPT_URL;
});

test('browser origin must match the website and X-Form-Origin comes from the server URL', async () => {
  upsertEnvironment();
  const calls = [];
  global.fetch = async (_url, options) => {
    calls.push(options);
    return crmReceipt(JSON.parse(options.body));
  };
  for (const origin of ['https://unrelated.example', 'null', 'https://go.aarambhagency.in.evil.example']) {
    const res = response();
    await leadHandler({ method: 'POST', url: '/api/lead', body: base,
      headers: { host: 'go.aarambhagency.in', 'x-forwarded-proto': 'https', origin } }, res);
    assert.equal(res.statusCode, 403);
    assert.equal(res.body.error.code, 'ORIGIN_NOT_ALLOWED');
  }
  assert.equal(calls.length, 0);
  const res = response();
  await leadHandler({ method: 'POST', url: '/api/lead', body: base,
    headers: { host: 'go.aarambhagency.in', 'x-forwarded-proto': 'https',
      origin: 'https://go.aarambhagency.in', 'x-form-origin': 'https://unrelated.example' } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].headers['X-Form-Origin'], 'https://go.aarambhagency.in');
});

test('CRM receives attribution for non-ad leads without enabling Meta conversion events', async () => {
  upsertEnvironment();
  let forwarded;
  global.fetch = async (_url, options) => {
    forwarded = JSON.parse(options.body);
    return crmReceipt(forwarded);
  };
  const raw = { ...base, utms: { ...base.utms, utm_source: 'newsletter',
    utm_medium: 'email', utm_id: 'campaign-123', utm_source_platform: 'newsletter' },
    meta_capi_data: { ...base.meta_capi_data, fbclid: 'shared-click',
      fbc: 'fb.1.123.shared-click', fbp: 'fb.1.123.browser' } };
  assert.equal((await submit(raw)).statusCode, 200);
  assert.equal(forwarded.meta_capi_data.fbclid, 'shared-click');
  assert.equal(forwarded.meta_capi_data.fbc, 'fb.1.123.shared-click');
  assert.equal(forwarded.meta_capi_data.fbp, 'fb.1.123.browser');
  assert.equal(forwarded.landing_page_url, base.meta_capi_data.event_source_url);
  assert.equal(forwarded.utms.utm_id, 'campaign-123');
  assert.equal(forwarded.utms.utm_source_platform, 'newsletter');
  assert.equal(forwarded.send_meta_events, false);
  assert.equal(forwarded.meta_capi_data.step1_lead_event_id, null);
});

test('configured CRM source ID retains local validation, scoring and retry identity', async () => {
  upsertEnvironment();
  process.env.CRM_FORM_ID = 'website_enquiry';
  const calls = [];
  global.fetch = async (_url, options) => {
    calls.push(options);
    return crmReceipt(JSON.parse(options.body));
  };
  try {
    assert.equal((await submit(base)).statusCode, 200);
    assert.equal((await submit(base)).statusCode, 200);
    const forwarded = JSON.parse(calls[0].body);
    assert.equal(forwarded.form_id, 'website_enquiry');
    assert.equal(forwarded.scoring.lead_score, 15);
    assert.equal(calls[0].headers['Idempotency-Key'], `${sessionId}:1`);
    assert.equal(calls[0].body, calls[1].body);
    assert.equal(base.form_id, 'meta_ads_landing');
  } finally { delete process.env.CRM_FORM_ID; }
});


test('cached completed step-2 snapshots map to the same first CRM revision on every retry', async () => {
  upsertEnvironment();
  const calls = [];
  global.fetch = async (_url, options) => {
    calls.push(options);
    const forwarded = JSON.parse(options.body);
    assert.equal(forwarded.revision, 1);
    assert.equal(forwarded.status, 'complete');
    assert.equal(forwarded.answers.length, 5);
    return crmReceipt(forwarded);
  };
  const oldComplete = { ...base, revision: 2, answers: tierAAnswers,
    meta_capi_data: { ...base.meta_capi_data, step2_qualified_event_id: qualifiedEventId } };
  const first = await submit(oldComplete);
  const replay = await submit(oldComplete);
  assert.equal(first.statusCode, 200);
  assert.equal(first.body.saved_revision, 2);
  assert.deepEqual(first.body, replay.body);
  assert.equal(calls[0].headers['Idempotency-Key'], `${sessionId}:1`);
  assert.equal(calls[0].headers['Idempotency-Key'], calls[1].headers['Idempotency-Key']);
  assert.equal(calls[0].body, calls[1].body);
});
