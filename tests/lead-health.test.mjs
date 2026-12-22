import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const handler = createRequire(import.meta.url)('../api/lead.js');
const names = ['APPS_SCRIPT_URL', 'CRM_LEAD_UPSERT_URL', 'CRM_CREATE_WEBHOOK_URL', 'CRM_STEP2_UPDATE_URL', 'CRM_WEBHOOK_TOKEN'];
async function health(environment, query = { action: 'health' }) {
  for (const key of names) delete process.env[key];
  Object.assign(process.env, environment);
  let calls = 0;
  global.fetch = async () => { calls++; throw new Error('Health checks must never call an upstream'); };
  const res = { code: 200, headers: {}, setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; }, json(value) { this.body = value; return this; } };
  await handler({ method: 'GET', query, url: '/api/lead?action=health' }, res);
  assert.equal(calls, 0);
  assert.equal(res.headers['Cache-Control'], 'no-store');
  assert.equal(res.code, 200);
  assert.equal(res.body.upstream_connectivity_verified, false);
  for (const value of Object.values(environment)) assert.ok(!JSON.stringify(res.body).includes(value));
  return res.body;
}
test('health detects contact-only CRM fallback that explains partial_only without sending a lead', async () => {
  const status = await health({ CRM_CREATE_WEBHOOK_URL: 'https://private-crm.example/create', CRM_WEBHOOK_TOKEN: 'private-test-token' });
  assert.equal(status.destination, 'crm_legacy');
  assert.equal(status.contact_route_configured, false);
  assert.equal(status.completion_route_configured, false);
});
test('health reports Sheets precedence over legacy CRM, and upsert precedence over Sheets', async () => {
  const environment = { APPS_SCRIPT_URL: 'https://script.google.com/macros/s/private/exec',
    CRM_CREATE_WEBHOOK_URL: 'https://private-crm.example/create', CRM_WEBHOOK_TOKEN: 'private-test-token' };
  let status = await health(environment);
  assert.equal(status.destination, 'google_sheets');
  assert.equal(status.contact_route_configured, false);
  assert.equal(status.completion_route_configured, true);
  status = await health({ ...environment, CRM_LEAD_UPSERT_URL: 'https://private-crm.example/upsert' });
  assert.equal(status.destination, 'crm_upsert');
  assert.equal(status.submission_policy, 'completed_only');
  assert.equal(status.google_sheets_also_configured, true);
});
test('health reports absent configuration and missing CRM credentials without claiming readiness', async () => {
  let status = await health({});
  assert.equal(status.destination, 'unconfigured');
  assert.equal(status.contact_route_configured, false);
  assert.equal(status.completion_route_configured, false);
  status = await health({ CRM_LEAD_UPSERT_URL: 'https://private-crm.example/upsert' }, undefined);
  assert.equal(status.contact_route_configured, false);
  assert.equal(status.completion_route_configured, false);
});

test('explicit upstream verification performs only a GET and reports safe connection diagnostics', async () => {
  await health({ APPS_SCRIPT_URL: 'https://script.google.com/macros/s/deployment-12345678/exec' });
  global.fetch = async (url, options) => {
    assert.equal(options.method, 'GET');
    assert.equal(options.body, undefined);
    return { ok: true, status: 200, url, text: async () => 'Aarambh Meta Ads lead endpoint is live' };
  };
  const res = { setHeader() {}, status() { return this; }, json(body) { this.body = body; return this; } };
  await handler({ method: 'GET', query: { action: 'health', verify: '1' } }, res);
  assert.equal(res.body.upstream_connectivity_verified, true);
  assert.equal(res.body.deployment_suffix, '12345678');
  assert.equal(res.body.upstream.response_kind, 'expected_greeting');
  global.fetch = async () => ({ ok: true, status: 200, url: 'https://accounts.google.com/ServiceLogin', text: async () => '<html>Sign in</html>' });
  await handler({ method: 'GET', query: { action: 'health', verify: '1' } }, res);
  assert.equal(res.body.upstream_connectivity_verified, false);
  assert.equal(res.body.upstream.response_kind, 'authorization_required');
  assert.ok(!JSON.stringify(res.body).includes('script.google.com'));
});
