const { isMetaAdVisit } = require('../server/lead-scoring.cjs');
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const text = (value, limit) => typeof value === 'string' ? value.trim().slice(0, limit) : '';

// Separate from lead capture: a page visit can never create a Sheet row or Lead.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  let data = req.body;
  try { if (typeof data === 'string') data = JSON.parse(data); }
  catch { return res.status(400).json({ error: 'Invalid JSON' }); }
  if (!data || Array.isArray(data) || JSON.stringify(data).length > 8192 ||
      !UUID.test(data.event_id || '') || !Number.isInteger(data.event_time) ||
      data.event_time > Date.now() / 1000 + 60 || data.event_time < Date.now() / 1000 - 300) {
    return res.status(422).json({ error: 'Invalid PageView' });
  }
  let page;
  try { page = new URL(data.event_source_url); }
  catch { return res.status(422).json({ error: 'Invalid page URL' }); }
  const host = String(req.headers?.host || '');
  if (!['http:', 'https:'].includes(page.protocol) || page.host !== host ||
      !['/', '/index.html', '/thank-you.html', '/thank-you'].includes(page.pathname)) {
    return res.status(422).json({ error: 'Invalid page URL' });
  }
  if (req.headers?.origin && req.headers.origin !== page.origin) {
    return res.status(403).json({ error: 'Invalid origin' });
  }
  const utms = /\/thank-you(?:\.html)?$/.test(page.pathname)
    ? data.utms : Object.fromEntries(page.searchParams);
  if (!isMetaAdVisit(utms || {})) return res.status(200).json({ skipped: true });
  // The screenshots already show another server PageView sender. Enable this
  // relay only after excluding/replacing its overlapping events for this site.
  if (process.env.META_PAGEVIEW_RELAY_ENABLED !== 'true') return res.status(200).json({ skipped: true });
  if (!process.env.APPS_SCRIPT_URL) return res.status(503).json({ error: 'Analytics connection unavailable' });
  const payload = {
    event_type: 'PageView', event_id: data.event_id, event_time: data.event_time,
    page_url: page.href, utm_source: text(utms.utm_source, 100), utm_medium: text(utms.utm_medium, 100),
    external_id: text(data.external_id, 100), fbp: text(data.fbp, 200), fbc: text(data.fbc, 300),
    user_agent: text(req.headers?.['user-agent'], 512),
    client_ip: String(req.headers?.['x-forwarded-for'] || '').split(',')[0].trim()
  };
  try {
    const upstream = await fetch(process.env.APPS_SCRIPT_URL, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload), redirect: 'follow', signal: AbortSignal.timeout(6500)
    });
    if (!upstream.ok || (await upstream.text()).trim() !== 'ok') {
      return res.status(502).json({ error: 'PageView not confirmed' });
    }
    return res.status(200).json({ accepted: true });
  } catch { return res.status(502).json({ error: 'Analytics connection unavailable' }); }
};
