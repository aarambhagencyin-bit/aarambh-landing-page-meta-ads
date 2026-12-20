const assert = require('node:assert/strict');
const test = require('node:test');
const handler = require('../api/lead');

function response() {
  return { status(code) { this.code = code; return this; }, send(body) { this.body = body; return this; } };
}

test('existing Apps Script delivery still works without CRM configuration', async () => {
  const originalFetch = global.fetch;
  const originalApps = process.env.APPS_SCRIPT_URL;
  const originalCrmUrl = process.env.CRM_WEBHOOK_URL;
  const originalCrmToken = process.env.CRM_WEBHOOK_TOKEN;
  try {
    process.env.APPS_SCRIPT_URL = 'https://script.example/lead';
    delete process.env.CRM_WEBHOOK_URL;
    delete process.env.CRM_WEBHOOK_TOKEN;
    const calls = [];
    global.fetch = async (url) => { calls.push(url); return { text: async () => 'ok' }; };
    const res = response();
    await handler({ method: 'POST', body: { full_name: 'Asha', lead_id: 'lead-123', lead_stage: 'partial' }, headers: {} }, res);
    assert.equal(res.code, 200);
    assert.deepEqual(calls, ['https://script.example/lead']);
  } finally {
    global.fetch = originalFetch;
    if (originalApps === undefined) delete process.env.APPS_SCRIPT_URL; else process.env.APPS_SCRIPT_URL = originalApps;
    if (originalCrmUrl === undefined) delete process.env.CRM_WEBHOOK_URL; else process.env.CRM_WEBHOOK_URL = originalCrmUrl;
    if (originalCrmToken === undefined) delete process.env.CRM_WEBHOOK_TOKEN; else process.env.CRM_WEBHOOK_TOKEN = originalCrmToken;
  }
});
