import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createHash } from 'node:crypto';

function appsScript() {
  const rows = [], cache = new Map(), events = [], emails = [];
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
    getLastColumn: () => Math.max(0, ...rows.map((row) => row.length)), getName: () => 'Meta Ads Leads' };
  const context = vm.createContext({ console: { log() {}, error() {} },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    CacheService: { getScriptCache: () => ({ get: (key) => cache.get(key), put: (key, value) => cache.set(key, value) }) },
    ContentService: { createTextOutput: (value) => ({ value, setMimeType() { return this; } }), MimeType: { JSON: 'json' } },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => sheet, insertSheet: () => sheet }) },
    MailApp: { sendEmail: (...args) => emails.push(args) },
    Utilities: { formatDate: () => '2026-12-21 12:00:00', DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' },
      computeDigest: (_, value) => Array.from(createHash('sha256').update(value).digest()) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (key) => ({ CAPI_TOKEN: 'test-only', PIXEL_ID: 'test-pixel', CAPI_TEST_CODE: 'test-code' }[key]) }) },
    UrlFetchApp: { fetch: (_, options) => { events.push(JSON.parse(options.payload).data[0]); return { getResponseCode: () => 200, getContentText: () => '{}' }; } }
  });
  vm.runInContext(fs.readFileSync('integrations/google-apps-script/Code.gs', 'utf8'), context);
  const submit = (lead) => context.doPost({ postData: { contents: JSON.stringify(lead) } }).value;
  const columns = () => Object.fromEntries(rows[0].map((name, i) => [name, i + 1]));
  function qualify() {
    const col = rows[0].length + 1;
    range(1, col).setValue('lead'); range(2, col).setValue('QualifiedLead_MetaAds');
    context.processQualifiedRow_(sheet, 2, columns(), col);
  }
  return { context, rows, events, emails, submit, qualify, columns };
}

const contact = { lead_id: 'lead-1', event_id: 'event-1', full_name: 'Example Enquiry',
  whatsapp_number: '+919876543210', form_location: 'top', user_agent: 'test-browser' };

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
