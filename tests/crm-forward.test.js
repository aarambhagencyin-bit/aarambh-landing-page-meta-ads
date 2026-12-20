const assert = require('node:assert/strict');
const test = require('node:test');
const { forwardToCrm, stepOne, stepTwo } = require('../lib/crm-forward');

const sample = {
  lead_id: 'lead-123', event_id: 'event-123', full_name: 'Asha Shah',
  whatsapp_number: '+919876543210', page_url: 'https://go.aarambhagency.in/?utm_source=MetaAds',
  user_agent: 'Browser', utm_source: 'MetaAds', fbclid: 'click-123', fbc: 'fb.1.123.click-123',
};

test('partial and complete submissions keep one CRM lead session', async () => {
  const calls = [];
  const fetcher = async (_url, options) => { calls.push(options); return { ok: true, status: 201 }; };
  const config = { endpoint: 'https://crm.example/api/webhooks/lead-forms/source-1', token: 'server-secret' };
  await forwardToCrm({ ...sample, lead_stage: 'partial' }, '203.0.113.1', config, fetcher);
  await forwardToCrm({ ...sample, lead_stage: 'complete', ad_budget: '₹30,000+', lead_priority: 'high' }, '203.0.113.1', config, fetcher);
  assert.deepEqual(calls.map((call) => call.headers['Idempotency-Key']), ['lead-123:1', 'lead-123:2']);
  assert.deepEqual(calls.map((call) => JSON.parse(call.body).lead_session_id), ['lead-123', 'lead-123']);
  assert.equal(JSON.parse(calls[0].body).phone, '+919876543210');
  assert.equal(JSON.parse(calls[0].body).whatsapp_number, '+919876543210');
  assert.equal(JSON.parse(calls[1].body).answers.ad_budget, '₹30,000+');
  assert.equal(JSON.parse(calls[1].body).score, 70);
  assert.equal(calls[0].headers.Authorization, 'Bearer server-secret');
});

test('completion retries when the partial submission finishes during recovery', async () => {
  const keys = [];
  const statuses = [404, 409, 200];
  const fetcher = async (_url, options) => {
    keys.push(options.headers['Idempotency-Key']);
    const status = statuses.shift();
    return { ok: status === 200, status };
  };
  await forwardToCrm({ ...sample, lead_stage: 'complete' }, '', { endpoint: 'https://crm.example/lead', token: 'secret' }, fetcher);
  assert.deepEqual(keys, ['lead-123:2', 'lead-123:1', 'lead-123:2']);
});

test('completed submission creates contact first when partial delivery was missed', async () => {
  const keys = [];
  const fetcher = async (_url, options) => {
    keys.push(options.headers['Idempotency-Key']);
    return keys.length === 1 ? { ok: false, status: 404 } : { ok: true, status: 201 };
  };
  await forwardToCrm({ ...sample, lead_stage: 'complete' }, '', { endpoint: 'https://crm.example/lead', token: 'secret' }, fetcher);
  assert.deepEqual(keys, ['lead-123:2', 'lead-123:1', 'lead-123:2']);
});

test('client honeypot and tracking-only data do not enter sales answers', () => {
  const first = stepOne(sample, '203.0.113.1');
  assert.equal(first.browser_event_id, 'event-123');
  assert.equal(first.fbc, 'fb.1.123.click-123');
  const second = stepTwo({ ...sample, lead_priority: 'low', company_fax_hp: 'bot', main_goal: 'More enquiries' });
  assert.equal(second.answers.company_fax_hp, undefined);
  assert.equal(second.answers.main_goal, 'More enquiries');
  assert.equal(second.score, 30);
});
