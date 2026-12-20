const { forwardToCrm } = require('../lib/crm-forward');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('method');

  let data = req.body;
  if (typeof data === 'string') {
    try { data = JSON.parse(data); } catch (e) { return res.status(400).send('bad json'); }
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return res.status(400).send('bad json');

  const clientIp = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  data.client_ip = clientIp;
  if (data.company_fax_hp) return res.status(200).send('ignored');

  const crmConfigured = Boolean(process.env.CRM_WEBHOOK_URL && process.env.CRM_WEBHOOK_TOKEN);
  const legacyDelivery = process.env.APPS_SCRIPT_URL ? fetch(process.env.APPS_SCRIPT_URL, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data), redirect: 'follow'
    }).then(async (r) => ['ok', 'ignored'].includes((await r.text()).trim())).catch(() => false) : Promise.resolve(false);
  const crmDelivery = crmConfigured
    ? forwardToCrm(data, clientIp, { endpoint: process.env.CRM_WEBHOOK_URL, token: process.env.CRM_WEBHOOK_TOKEN })
    : Promise.resolve();
  const [legacyResult, crmResult] = await Promise.allSettled([legacyDelivery, crmDelivery]);
  const legacy = legacyResult.status === 'fulfilled' && legacyResult.value;
  if (crmConfigured) {
    if (crmResult.status === 'rejected') {
      console.error('CRM lead delivery failed:', crmResult.reason?.message || 'unknown error');
      return res.status(502).send('upstream');
    }
    if (!legacy && process.env.APPS_SCRIPT_URL) console.error('Apps Script lead delivery failed');
    return res.status(200).send('ok');
  }
  return res.status(legacy ? 200 : 502).send(legacy ? 'ok' : 'upstream');
};
