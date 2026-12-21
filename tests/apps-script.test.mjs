import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { build } from 'esbuild';

function appsScript(shared) {
  const rows = shared?.rows || [], cache = new Map(), events = shared?.events || [], emails = shared?.emails || [];
  let maxColumns = Math.max(26, ...rows.map(row => row.length));
  function range(r, c, height = 1, width = 1) {
    const result = {
      getValues: () => Array.from({ length: height }, (_, i) => Array.from({ length: width }, (_, j) => rows[r + i - 1]?.[c + j - 1] ?? '')),
      getValue: () => rows[r - 1]?.[c - 1] ?? '',
      getRow: () => r,
      setValues(values) { values.forEach((row, i) => row.forEach((value, j) => {
        rows[r + i - 1] ||= []; rows[r + i - 1][c + j - 1] = value;
      })); return result; },
      setValue(value) { return result.setValues([[value]]); },
      setNumberFormat: () => result, setFontWeight: () => result,
      setBackground: () => result, setFontColor: () => result, setDataValidation: () => result
    };
    return result;
  }
  const sheet = { getRange: range, getLastRow: () => rows.length,
    getMaxColumns: () => maxColumns, insertColumnsAfter: (_, count) => { maxColumns += count; },
    getLastColumn: () => Math.max(0, ...rows.map((row) => row.length)), getName: () => 'Meta Ads Leads' };
  const context = vm.createContext({ console: { log() {}, error() {} },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    CacheService: { getScriptCache: () => ({ get: (key) => cache.get(key), put: (key, value) => cache.set(key, value) }) },
    ContentService: { createTextOutput: (value) => ({ value, setMimeType() { return this; } }), MimeType: { JSON: 'json' } },
    SpreadsheetApp: { flush() {}, getActiveSpreadsheet: () => ({ getSheetByName: () => sheet, insertSheet: () => sheet }) },
    MailApp: { sendEmail: (...args) => emails.push(args) },
    Utilities: { formatDate: () => '2026-12-21 12:00:00', DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' },
      computeDigest: (_, value) => Array.from(createHash('sha256').update(value).digest()) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (key) => ({ CAPI_TOKEN: 'test-only', PIXEL_ID: 'test-pixel', CAPI_TEST_CODE: 'test-code' }[key]) }) },
    UrlFetchApp: { fetch: (_, options) => { events.push(JSON.parse(options.payload).data[0]); return { getResponseCode: () => 200, getContentText: () => '{"events_received":1}' }; } }
  });
  vm.runInContext(fs.readFileSync('integrations/google-apps-script/Code.gs', 'utf8'), context);
  const submit = (lead) => context.doPost({ postData: { contents: JSON.stringify(lead) } }).value;
  const columns = () => Object.fromEntries(rows[0].map((name, i) => [name, i + 1]));
  function qualify(row = 2) {
    const col = rows[0].indexOf('lead') + 1 || rows[0].length + 1;
    range(1, col).setValue('lead'); range(row, col).setValue('QualifiedLead_MetaAds');
    context.processQualifiedRow_(sheet, row, columns(), col);
  }
  return { context, rows, events, emails, submit, qualify, columns, clearCache: () => cache.clear(),
    setCell: (row, key, value) => range(row, columns()[key]).setValue(value) };
}

const contact = { lead_id: 'lead-1', event_id: 'event-1', full_name: 'Example Enquiry',
  whatsapp_number: '+919876543210', form_location: 'top', user_agent: 'test-browser' };

test('Apps Script version check reveals only public routing and creates no lead, mail or Meta event', () => {
  const app = appsScript();
  const data = JSON.parse(app.context.doGet({ parameter: { action: 'health' } }).value);
  assert.deepEqual(data, {
    script_version: '2026-12-21-current-form', lead_destination: 'google_sheets',
    meta_lead_sender: 'apps_script', meta_qualified_sender: 'apps_script',
    auto_qualified_enabled: false, direct_meta_events: false
  });
  assert.equal(app.context.doGet().value, 'Aarambh Meta Ads lead endpoint is live');
  assert.deepEqual(app.rows, []);
  assert.deepEqual(app.emails, []);
  assert.deepEqual(app.events, []);
});

for (const paid of [false, true]) test(`actual ${paid ? 'Meta UTM' : 'direct'} website snapshots pass through the API into one complete Sheet row with all seven supplied details`, async () => {
  const compiled = await build({ entryPoints: ['src/lead-capture/payload.ts'], bundle: true, write: false, platform: 'node', format: 'esm' });
  const { buildLeadPayload } = await import(`data:text/javascript;base64,${Buffer.from(compiled.outputFiles[0].contents).toString('base64')}`);
  const handler = createRequire(import.meta.url)('../api/lead.js');
  const app = appsScript();
  const previous = { url: process.env.APPS_SCRIPT_URL, upsert: process.env.CRM_LEAD_UPSERT_URL, fetch: global.fetch };
  process.env.APPS_SCRIPT_URL = 'https://script.google.com/macros/s/test-only/exec';
  delete process.env.CRM_LEAD_UPSERT_URL;
  global.fetch = async (url, options) => {
    assert.equal(url, process.env.APPS_SCRIPT_URL);
    const receipt = app.submit(JSON.parse(options.body));
    return { ok: true, text: async () => receipt };
  };
  const empty = { business_category: null, pain_point: null, start_timeline: null, website: null, instagram: null };
  const qualification = { business_category: 'Clinic / Doctor / Healthcare',
    pain_point: "Getting cheap leads that don't pick up or convert", start_timeline: 'Immediately (Within 7 days)',
    website: 'https://example.test/', instagram: '@example' };
  const input = { sessionId: '11111111-1111-4111-8111-111111111111', step1EventId: '22222222-2222-4222-8222-222222222222',
    fullName: 'Full Form Review', phone: '9876543210', clientIp: null,
    meta: { external_id: paid ? 'shared-visitor' : null, fbclid: paid ? 'actual-click' : null,
      fbc: paid ? 'fb.1.123.actual-click' : null, fbp: paid ? 'fb.1.123.456' : null, client_user_agent: 'test-browser',
      event_source_url: 'https://go.aarambhagency.in/',
      utms: { utm_source: paid ? 'MetaAds' : null, utm_medium: paid ? 'MetaAds' : null, utm_campaign: paid ? 'campaign-name-can-change' : null } } };
  async function send(payload) {
    const res = { code: 200, setHeader() {}, status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; } };
    await handler({ method: 'POST', headers: {}, body: { ...payload, form_location: 'top' } }, res);
    assert.equal(res.code, 200);
  }
  try {
    await send(buildLeadPayload({ ...input, stage: 'step_1_partial', qualification: empty, qualifiedEventId: null }));
    const completed = buildLeadPayload({ ...input, stage: 'step_2_completed', qualification,
      qualifiedEventId: paid ? '33333333-3333-4333-8333-333333333333' : null });
    await send(completed); await send(completed);
    const cols = app.columns(), get = key => app.rows[1][cols[key] - 1];
    assert.equal(app.rows.length, 2);
    assert.equal(get('lead_stage'), 'Complete');
    assert.equal(get('full_name'), input.fullName);
    assert.equal(get('whatsapp_number'), '+919876543210');
    assert.equal(get('business_type'), qualification.business_category);
    assert.equal(get('ads_situation'), qualification.pain_point);
    assert.equal(get('start_timing'), qualification.start_timeline);
    assert.equal(get('website_or_instagram'), qualification.website + ' · ' + qualification.instagram);
    assert.equal(get('website'), qualification.website);
    assert.equal(get('instagram'), qualification.instagram);
    assert.equal(get('lead_score'), '100');
    assert.equal(get('lead_tier'), 'Tier A - Hot SQL');
    assert.equal(get('send_meta_events'), String(paid));
    assert.equal(app.events.length, paid ? 1 : 0);
    if (paid) {
      assert.equal(app.events[0].event_name, 'Lead');
      assert.equal(app.events[0].event_id, input.step1EventId);
      assert.equal(app.events[0].custom_data.utm_campaign, 'campaign-name-can-change');
      assert.equal(app.events[0].user_data.fbc, input.meta.fbc);
    }
    assert.equal(app.emails.length, 2); // one contact alert, one completion alert; retries do not resend
  } finally {
    if (previous.url === undefined) delete process.env.APPS_SCRIPT_URL; else process.env.APPS_SCRIPT_URL = previous.url;
    if (previous.upsert === undefined) delete process.env.CRM_LEAD_UPSERT_URL; else process.env.CRM_LEAD_UPSERT_URL = previous.upsert;
    global.fetch = previous.fetch;
  }
});

test('Apps Script saves and updates direct leads, emails owners, and sends no Lead or QualifiedLead', () => {
  const app = appsScript();
  const direct = { ...contact, utm_source: 'direct', utm_medium: 'none', page_url: 'https://go.aarambhagency.in/' };
  assert.equal(app.submit({ ...direct, lead_stage: 'partial' }), 'ok');
  assert.equal(app.submit({ ...direct, lead_stage: 'complete', business_type: 'Healthcare' }), 'ok');
  assert.equal(app.rows.length, 2);
  assert.equal(app.rows[1][app.columns().lead_stage - 1], 'Complete');
  assert.equal(app.rows[1][app.columns().business_type - 1], 'Healthcare');
  assert.equal(app.emails.length, 2);
  app.qualify();
  assert.equal(app.events.length, 0);
  assert.equal(app.rows[1][app.columns().meta_lead_sent_at - 1], '');
  assert.equal(app.rows[1][app.columns().qualified_sent_at - 1], '');
});

test('Apps Script accepts the actual MetaAds/MetaAds link, deduplicates Lead, and permits manual qualification', () => {
  const app = appsScript();
  const paid = { ...contact, utm_source: 'MetaAds', utm_medium: 'MetaAds', utm_campaign: 'any-new-campaign',
    page_url: 'https://go.aarambhagency.in/?utm_source=MetaAds&utm_medium=MetaAds&utm_campaign=changed' };
  assert.equal(app.submit({ ...paid, lead_stage: 'partial' }), 'ok');
  assert.equal(app.submit({ ...paid, lead_stage: 'complete' }), 'ok');
  assert.equal(app.events.length, 1);
  assert.equal(app.events[0].event_name, 'Lead');
  app.qualify(); app.qualify();
  assert.deepEqual(app.events.map((event) => event.event_name), ['Lead', 'QualifiedLead_MetaAds']);
  assert.equal(app.rows.length, 2);
});

test('completion emails show current answers and numeric score, omit empty legacy fields, and notify both owners', () => {
  const app = appsScript();
  const website = 'https://example.test/' + 'portfolio/'.repeat(30);
  const data = { ...contact, lead_stage: 'complete', utm_source: 'direct', utm_medium: 'none',
    business_category: 'Clinic / Doctor / Healthcare', pain_point: 'High ad spend with poor ROI / ROAS',
    start_timeline: 'This month (15-30 days)', website, instagram: '@example', lead_score: 75, lead_tier: 'untrusted tier' };
  app.submit(data); app.submit(data);
  const get = key => app.rows[1][app.columns()[key] - 1];
  assert.equal(get('lead_score'), '75');
  assert.equal(get('lead_tier'), 'Tier B - Warm MQL');
  assert.equal(get('auto_score'), 'Warm');
  assert.equal(get('website'), website);
  assert.equal(get('instagram'), '@example');
  assert.ok(get('website_or_instagram').endsWith('@example'));
  assert.equal(get('send_meta_events'), 'false');
  assert.equal(app.emails.length, 1);
  const message = app.emails[0][0];
  assert.equal(message.to, 'aarambhagency.in@gmail.com,daxjoshi4@gmail.com');
  assert.equal(message.name, 'Aarambh Agency');
  assert.equal(message.replyTo, 'aarambhagency.in@gmail.com');
  assert.match(message.subject, /^\[Website\]/);
  assert.ok(message.body.includes('Lead score: 75/100'));
  assert.ok(message.body.includes('Lead tier: Tier B - Warm MQL'));
  assert.ok(message.body.includes(website));
  assert.ok(!/Ad budget:|Decision maker:|Goal:|\(Cold\)/.test(message.body));
  app.qualify();
  assert.equal(app.events.length, 0);
});

test('paid Meta partial counts once; updated qualified data retains real identifiers, campaign and numeric scoring', () => {
  const app = appsScript();
  const paid = { ...contact, utm_source: 'MetaAds', utm_medium: 'MetaAds', utm_campaign: 'any-changing-campaign',
    utm_content: 'creative-7', ad_id: 'ad-123', adset_id: 'set-456', campaign_id: 'campaign-789',
    external_id: 'visitor-123', client_ip: '192.0.2.1', fbp: 'fb.1.123.456', fbc: 'fb.1.123.actual-click',
    page_url: 'https://go.aarambhagency.in/?utm_source=MetaAds&utm_medium=MetaAds&fbclid=actual-click', lead_score: 15 };
  app.submit({ ...paid, lead_stage: 'partial' });
  app.submit({ ...paid, lead_stage: 'complete', business_category: 'Coaching / EdTech / Agency',
    pain_point: 'High ad spend with poor ROI / ROAS', start_timeline: 'This month (15-30 days)', lead_score: 90,
    website: 'https://example.test/', instagram: '@example' });
  assert.equal(app.rows.length, 2);
  assert.equal(app.events.length, 1);
  const lead = app.events[0];
  assert.equal(lead.event_name, 'Lead');
  assert.equal(lead.event_id, paid.event_id);
  assert.equal(lead.user_data.ph[0], createHash('sha256').update('919876543210').digest('hex'));
  assert.equal(lead.user_data.external_id[0], createHash('sha256').update(paid.external_id).digest('hex'));
  assert.equal(lead.user_data.fbc, paid.fbc);
  assert.equal(lead.user_data.fbp, paid.fbp);
  assert.equal(lead.custom_data.utm_campaign, paid.utm_campaign);
  assert.equal(lead.custom_data.lead_score, undefined);
  app.qualify(); app.qualify();
  assert.equal(app.events.length, 2);
  const qualified = app.events[1];
  assert.equal(qualified.event_name, 'QualifiedLead_MetaAds');
  assert.equal(qualified.custom_data.lead_score, 90);
  assert.equal(qualified.custom_data.lead_tier, 'Tier A - Hot SQL');
  assert.equal(qualified.custom_data.campaign_id, paid.campaign_id);
  assert.equal(qualified.custom_data.business_type, 'Coaching / EdTech / Agency');
  assert.equal(app.emails.length, 2);
  assert.match(app.emails[0][0].subject, /^\[Meta Ads\]/);
});

test('stored explicit Meta opt-out also blocks later qualified events despite paid-looking labels', () => {
  const app = appsScript();
  app.submit({ ...contact, lead_stage: 'complete', utm_source: 'MetaAds', utm_medium: 'MetaAds',
    send_meta_events: false, is_meta_ad_lead: false, lead_score: 100 });
  app.qualify();
  assert.equal(app.events.length, 0);
  assert.equal(app.rows[1][app.columns().send_meta_events - 1], 'false');
});

test('owner CAPI test helper requires test mode and never writes a Sheet row or sends emails', () => {
  const app = appsScript();
  let body;
  app.context.UrlFetchApp.fetch = (_, options) => {
    body = JSON.parse(options.payload);
    return { getResponseCode: () => 200, getContentText: () => '{"events_received":1}' };
  };
  app.context.testCapi();
  assert.equal(body.test_event_code, 'test-code');
  assert.equal(body.data[0].event_name, 'Lead');
  assert.ok(body.data[0].user_data.client_user_agent);
  assert.equal(app.rows.length, 0);
  assert.equal(app.emails.length, 0);
  app.context.PropertiesService.getScriptProperties = () => ({ getProperty: () => '' });
  assert.throws(() => app.context.testCapi(), /Set CAPI_TEST_CODE/);
});

test('Apps Script explicit opt-out blocks conversion requests and direct retries remain deduplicated without event_id', () => {
  const app = appsScript();
  assert.equal(app.context.sendCapi_({ ...contact, utm_source: 'MetaAds', utm_medium: 'MetaAds', send_meta_events: false }), false);
  assert.equal(app.context.sendQualifiedCapi_({ ...contact, utm_source: 'MetaAds', utm_medium: 'MetaAds', is_meta_ad_lead: false }), false);
  const direct = { ...contact, event_id: '', lead_stage: 'complete', utm_source: 'direct' };
  assert.equal(app.submit(direct), 'ok'); assert.equal(app.submit(direct), 'ok');
  assert.equal(app.rows.length, 2);
  assert.equal(app.emails.length, 1);
  assert.equal(app.events.length, 0);
});

const paidContact = { ...contact, utm_source: 'MetaAds', utm_medium: 'MetaAds',
  page_url: 'https://go.aarambhagency.in/?utm_source=MetaAds&utm_medium=MetaAds' };

test('paid PageViews keep their browser identity and time, never create leads, and duplicate posts are suppressed', () => {
  const app = appsScript();
  const visit = { event_type: 'PageView', event_id: '11111111-1111-4111-8111-111111111111',
    event_time: Math.floor(Date.now() / 1000), utm_source: 'MetaAds', utm_medium: 'MetaAds',
    page_url: paidContact.page_url, user_agent: 'browser', client_ip: '192.0.2.1',
    external_id: 'same-browser-id', fbp: 'fb.1.123.456', fbc: 'fb.1.123.real-click' };
  assert.equal(app.submit(visit), 'ok');
  assert.equal(app.submit(visit), 'ok');
  assert.equal(app.events.length, 1);
  const event = app.events[0];
  assert.equal(event.event_name, 'PageView');
  assert.equal(event.event_id, visit.event_id);
  assert.equal(event.event_time, visit.event_time);
  assert.equal(event.user_data.external_id[0], createHash('sha256').update(visit.external_id).digest('hex'));
  assert.equal(event.user_data.fbp, visit.fbp);
  assert.equal(event.user_data.ph, undefined);
  assert.equal(event.user_data.country, undefined);
  assert.equal(app.rows.length, 0);
  assert.equal(app.emails.length, 0);
  for (const change of [{ utm_source: 'direct' }, { event_time: visit.event_time - 600 },
    { event_time: visit.event_time + 600 }, { page_url: 'https://other.example/' }]) {
    assert.equal(app.submit({ ...visit, ...change }), 'ignored');
  }
  assert.equal(app.events.length, 1);
});

test('Lead sends real matching data, normalized names and the original event time; qualification retains matching IP', () => {
  const app = appsScript(), time = Math.floor(Date.now() / 1000) - 600;
  app.submit({ ...paidContact, full_name: "Ramesh O'Patel", lead_stage: 'partial', event_time: time,
    external_id: 'shared-browser-id', client_ip: '192.0.2.1', fbp: 'fb.1.123.456' });
  app.qualify();
  const [lead, qualified] = app.events;
  assert.equal(lead.event_time, time);
  assert.equal(lead.user_data.ph[0], createHash('sha256').update('919876543210').digest('hex'));
  assert.equal(lead.user_data.ln[0], createHash('sha256').update('opatel').digest('hex'));
  assert.equal(lead.user_data.external_id[0], createHash('sha256').update('shared-browser-id').digest('hex'));
  assert.equal(qualified.user_data.client_ip_address, '192.0.2.1');
});

test('repeated partial and complete posts remain one row and one Lead after cache expiry and a fresh execution', () => {
  let app = appsScript();
  for (let i = 0; i < 3; i++) assert.equal(app.submit({ ...paidContact, lead_stage: 'partial' }), 'ok');
  app.clearCache();
  app = appsScript(app); // same Sheet, fresh script execution/cache
  for (let i = 0; i < 3; i++) assert.equal(app.submit({ ...paidContact, lead_stage: 'complete' }), 'ok');
  assert.equal(app.submit({ ...paidContact, lead_stage: 'complete', website_or_instagram: 'https://new-details.example/' }), 'ok');
  assert.equal(app.rows.length, 2);
  assert.equal(app.events.length, 1);
  assert.equal(app.emails.length, 2); // one partial alert and one completion update
  assert.equal(app.rows[1][app.columns().website_or_instagram - 1], 'https://new-details.example/');
  assert.equal(app.rows[1][app.columns().meta_lead_event_id - 1], 'event-1');
});

test('completion arriving before a partial cannot create another lead or downgrade the saved answers', () => {
  const app = appsScript();
  assert.equal(app.submit({ ...paidContact, lead_stage: 'complete', business_type: 'Healthcare' }), 'ok');
  assert.equal(app.submit({ ...paidContact, lead_stage: 'partial' }), 'ok');
  assert.equal(app.rows.length, 2);
  assert.equal(app.events.length, 1);
  assert.equal(app.emails.length, 1);
  assert.equal(app.rows[1][app.columns().lead_stage - 1], 'Complete');
  assert.equal(app.rows[1][app.columns().business_type - 1], 'Healthcare');
});

test('uncertain Meta delivery retries reuse the persisted browser event ID and timestamp', () => {
  const app = appsScript(), attempts = [];
  app.context.UrlFetchApp.fetch = (_, options) => {
    attempts.push(JSON.parse(options.payload).data[0]);
    if (attempts.length === 1) throw new Error('response lost after sending');
    return { getResponseCode: () => 200, getContentText: () => '{"events_received":1}' };
  };
  assert.equal(app.submit({ ...paidContact, lead_stage: 'partial' }), 'ok');
  assert.equal(app.submit({ ...paidContact, lead_stage: 'complete', event_id: 'different-on-retry' }), 'ok');
  assert.equal(app.submit({ ...paidContact, lead_stage: 'complete' }), 'ok');
  assert.equal(attempts.length, 2);
  assert.equal(attempts[0].event_id, 'event-1');
  assert.equal(attempts[1].event_id, attempts[0].event_id);
  assert.equal(attempts[1].event_time, attempts[0].event_time);
  assert.ok(app.rows[1][app.columns().meta_lead_sent_at - 1]);
});

test('missing legacy IDs use a stable fallback and direct leads still save without Meta events', () => {
  const app = appsScript();
  const direct = { ...contact, lead_id: '', event_id: '', utm_source: 'direct', utm_medium: 'none' };
  for (const stage of ['partial', 'complete', 'complete']) assert.equal(app.submit({ ...direct, lead_stage: stage }), 'ok');
  assert.equal(app.rows.length, 2);
  assert.equal(app.events.length, 0);
  assert.equal(app.emails.length, 2);
});

test('new enquiries from the same phone remain separate while each qualifies only once', () => {
  const app = appsScript();
  app.submit({ ...paidContact, lead_stage: 'complete' });
  app.submit({ ...paidContact, lead_id: 'new-enquiry', event_id: 'new-event', lead_stage: 'complete' });
  app.qualify(2); app.qualify(2); app.qualify(3); app.qualify(3);
  assert.equal(app.rows.length, 3);
  const leads = app.events.filter((event) => event.event_name === 'Lead');
  const qualified = app.events.filter((event) => event.event_name === 'QualifiedLead_MetaAds');
  assert.equal(leads.length, 2);
  assert.equal(qualified.length, 2);
  assert.notEqual(qualified[0].event_id, qualified[1].event_id);
});

test('completion emails and owner alerts are not repeated on successful retries', () => {
  const app = appsScript();
  for (let i = 0; i < 3; i++) app.submit({ ...paidContact, lead_stage: 'complete', email: 'example@example.test' });
  assert.equal(app.emails.length, 2); // one owner alert, one confirmation to the lead
});

test('unconfirmed Meta attempts cannot be resent outside the safe deduplication window', () => {
  const app = appsScript(), attempts = [];
  app.context.UrlFetchApp.fetch = (_, options) => {
    attempts.push(JSON.parse(options.payload).data[0]);
    throw new Error('uncertain delivery');
  };
  app.submit({ ...paidContact, lead_stage: 'partial' });
  const originalTime = Number(app.rows[1][app.columns().meta_lead_event_time - 1]);
  app.context.Date = class extends Date { static now() { return (originalTime + 49 * 3600) * 1000; } };
  app.submit({ ...paidContact, lead_stage: 'complete' });
  assert.equal(attempts.length, 1);
  assert.equal(app.rows.length, 2);
  assert.equal(app.rows[1][app.columns().lead_stage - 1], 'Complete');
});
