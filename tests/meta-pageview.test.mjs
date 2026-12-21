import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const handler = createRequire(import.meta.url)('../api/meta-pageview.js');
const paid = {
  event_id: '11111111-1111-4111-8111-111111111111', event_time: Math.floor(Date.now() / 1000),
  event_source_url: 'https://go.aarambhagency.in/?utm_source=MetaAds&utm_medium=MetaAds',
  external_id: 'browser-identity', fbp: 'fb.1.123.456', fbc: 'fb.1.123.actual-click',
  full_name: 'Must never be forwarded', client_ip_address: 'untrusted-browser-ip'
};
async function submit(body, headers = {}, method = 'POST') {
  const res = { code: 200, setHeader() {}, status(code) { this.code = code; return this; }, json(value) { this.body = value; return this; } };
  await handler({ body, method, headers: { host: 'go.aarambhagency.in', origin: 'https://go.aarambhagency.in',
    'user-agent': 'real-browser-agent', 'x-forwarded-for': '192.0.2.1, 192.0.2.2', ...headers } }, res);
  return res;
}
test('PageView forwards the shared event ID and visitor ID using HTTP IP/UA, with no lead fields', async () => {
  process.env.META_PAGEVIEW_RELAY_ENABLED = 'true';
  process.env.APPS_SCRIPT_URL = 'https://script.example.test/exec';
  let forwarded;
  global.fetch = async (_, options) => { forwarded = JSON.parse(options.body); return { ok: true, text: async () => 'ok' }; };
  assert.equal((await submit(paid)).code, 200);
  assert.equal(forwarded.event_type, 'PageView');
  assert.equal(forwarded.event_id, paid.event_id);
  assert.equal(forwarded.event_time, paid.event_time);
  assert.equal(forwarded.external_id, paid.external_id);
  assert.equal(forwarded.client_ip, '192.0.2.1');
  assert.equal(forwarded.user_agent, 'real-browser-agent');
  assert.equal(forwarded.full_name, undefined);
  assert.equal(forwarded.lead_stage, undefined);
});
test('plain and organic PageViews cannot acquire paid status from submitted old UTMs', async () => {
  let calls = 0; global.fetch = async () => { calls++; };
  const res = await submit({ ...paid, event_source_url: 'https://go.aarambhagency.in/',
    utms: { utm_source: 'MetaAds', utm_medium: 'MetaAds' } });
  assert.deepEqual(res.body, { skipped: true });
  assert.equal(calls, 0);
});
test('PageView rejects cross-site, stale, malformed and cross-origin events before contacting Meta', async () => {
  let calls = 0; global.fetch = async () => { calls++; };
  for (const change of [{ event_time: paid.event_time - 600 }, { event_time: paid.event_time + 600 },
    { event_id: '' }, { event_source_url: 'https://other.example/' }, { event_source_url: 'https://go.aarambhagency.in/api/lead' }]) {
    assert.equal((await submit({ ...paid, ...change })).code, 422);
  }
  assert.equal((await submit(paid, { origin: 'https://other.example' })).code, 403);
  assert.equal((await submit('invalid json')).code, 400);
  assert.equal((await submit(paid, {}, 'GET')).code, 405);
  assert.equal(calls, 0);
});
test('PageView reports a rejected old script or timeout without touching the lead endpoint', async () => {
  process.env.META_PAGEVIEW_RELAY_ENABLED = 'true';
  process.env.APPS_SCRIPT_URL = 'https://script.example.test/exec';
  global.fetch = async () => ({ ok: true, text: async () => 'invalid' });
  assert.equal((await submit(paid)).code, 502);
  global.fetch = async () => { throw new Error('timeout'); };
  assert.equal((await submit(paid)).code, 502);
  delete process.env.APPS_SCRIPT_URL;
  assert.equal((await submit(paid)).code, 503);
});
test('PageView relay stays off until deliberately enabled, avoiding an overlapping partner sender', async () => {
  delete process.env.META_PAGEVIEW_RELAY_ENABLED;
  let calls = 0; global.fetch = async () => { calls++; };
  assert.deepEqual((await submit(paid)).body, { skipped: true });
  assert.equal(calls, 0);
});
