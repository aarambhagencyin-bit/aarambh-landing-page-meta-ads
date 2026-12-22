const { createHash, createHmac, timingSafeEqual } = require('node:crypto');
const { isIP } = require('node:net');
const {
  BUSINESS_CATEGORY_BY_ID, PAIN_POINT_BY_ID, START_TIMELINE_BY_ID, calculateLeadScore, isMetaAdVisit
} = require('../server/lead-scoring.cjs');

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SLUG = /^[a-z][a-z0-9_]{1,63}$/;
const PHONE_E164 = /^\+[1-9]\d{7,14}$/;
const UTM_KEYS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
  'ad_id', 'adset_id', 'campaign_id'
];
const ANSWER_IDS = {
  business_category: BUSINESS_CATEGORY_BY_ID,
  pain_point: PAIN_POINT_BY_ID,
  start_timeline: START_TIMELINE_BY_ID
};
const ANSWER_LABELS = {
  business_category: 'Business category',
  pain_point: 'What is your biggest challenge?',
  start_timeline: 'How soon do you want to start?',
  website: 'Business Website',
  instagram: 'Business Instagram @handle'
};

function plainObject(value) {
  return value && typeof value === 'object' && !Array.isArray(value);
}

function optionalText(value, limit = 2048) {
  return typeof value === 'string' && value.trim()
    ? value.trim().slice(0, limit) : null;
}

function requestOrigin(req) {
  try { return new URL(req.url).origin; } catch { /* Vercel also supplies relative URLs. */ }
  const host = req.headers?.host;
  const protocol = req.headers?.['x-forwarded-proto'] === 'https' || req.socket?.encrypted ? 'https' : 'http';
  try {
    return host ? new URL(`${protocol}://${host}`).origin :
      process.env.CRM_WEBSITE_ORIGIN ? new URL(process.env.CRM_WEBSITE_ORIGIN).origin : null;
  } catch { return null; }
}

function visitorIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'] || req.headers?.['x-real-ip'] || req.socket?.remoteAddress;
  const value = String(Array.isArray(forwarded) ? forwarded[0] : forwarded || '').split(',')[0].trim();
  return isIP(value) ? value : null;
}

function visitorContext(req) {
  const context = {
    client_ip_address: visitorIp(req),
    client_user_agent: optionalText(req.headers?.['user-agent'], 512) || ''
  };
  return { ...context, signature: contextSignature(context) };
}

function contextSignature(context) {
  return createHmac('sha256', process.env.CRM_WEBHOOK_TOKEN)
    .update(JSON.stringify([context.client_ip_address, context.client_user_agent]))
    .digest('hex');
}

function validVisitorContext(context) {
  if (!plainObject(context) ||
      !(context.client_ip_address === null || isIP(context.client_ip_address)) ||
      typeof context.client_user_agent !== 'string' || context.client_user_agent.length > 512 ||
      typeof context.signature !== 'string' || !/^[a-f0-9]{64}$/.test(context.signature) ||
      !process.env.CRM_WEBHOOK_TOKEN) return false;
  const expected = Buffer.from(contextSignature(context), 'hex');
  return timingSafeEqual(expected, Buffer.from(context.signature, 'hex'));
}

function validAnswerValue(value) {
  if (value === null || typeof value === 'boolean') return true;
  if (typeof value === 'string') return value.length <= 2048;
  if (typeof value === 'number') return Number.isFinite(value);
  return Array.isArray(value) && value.length <= 30 &&
    value.every((item) => typeof item === 'string' && item.length <= 256);
}

function normaliseAnswers(raw) {
  if (!Array.isArray(raw) || raw.length > 100) return null;
  const seen = new Set();
  const answers = [];
  for (const item of raw) {
    if (!plainObject(item) || !SLUG.test(item.question_id || '') ||
        seen.has(item.question_id) ||
        typeof item.label !== 'string' || !item.label.trim() || item.label.length > 160 ||
        typeof item.type !== 'string' || !SLUG.test(item.type) ||
        !Object.hasOwn(item, 'value') || !validAnswerValue(item.value) ||
        !(item.display_value == null ||
          (typeof item.display_value === 'string' && item.display_value.length <= 2048) ||
          (Array.isArray(item.display_value) && item.display_value.length <= 30 &&
            item.display_value.every((value) => typeof value === 'string' && value.length <= 256)))) {
      return null;
    }
    seen.add(item.question_id);
    answers.push({
      question_id: item.question_id,
      label: item.label.trim(),
      type: item.type,
      value: item.value,
      display_value: item.display_value ?? null
    });
  }
  return answers;
}

function normaliseTracking(data) {
  const raw = data.meta_capi_data;
  if (raw != null && !plainObject(raw)) return null;
  if (data.utms != null && !plainObject(data.utms)) return null;
  const utms = {};
  const keys = new Set([...UTM_KEYS, ...Object.keys(data.utms || {})
    .filter((key) => /^utm_[a-z0-9_]{1,64}$/.test(key)).slice(0, 30)]);
  for (const key of keys) utms[key] = optionalText(data.utms?.[key], 256);
  if (raw == null) return { meta_capi_data: undefined, utms };
  return {
    meta_capi_data: {
      external_id: optionalText(raw.external_id, 100),
      step1_lead_event_id: optionalText(raw.step1_lead_event_id, 64),
      step2_qualified_event_id: optionalText(raw.step2_qualified_event_id, 64),
      fbclid: optionalText(raw.fbclid, 512),
      fbc: optionalText(raw.fbc, 512),
      fbp: optionalText(raw.fbp, 512),
      client_ip_address: optionalText(raw.client_ip_address, 128),
      client_user_agent: optionalText(raw.client_user_agent, 512) || '',
      event_source_url: optionalText(raw.event_source_url, 2048) || ''
    },
    utms
  };
}

function knownFormAnswers(data) {
  if (data.form_version !== '1' ||
      data.status !== 'complete' || data.step_id !== 'qualification' ||
      ![1, 2].includes(data.revision) || !/^\+91[6-9]\d{9}$/.test(data.contact.phone_e164) ||
      data.contact.full_name.length < 2) return null;

  const qualification = {
    business_category: null, pain_point: null, start_timeline: null,
    website: null, instagram: null
  };
  const answers = [];
  for (const item of data.answers) {
    const id = item.question_id;
    if (!Object.hasOwn(ANSWER_LABELS, id) || typeof item.value !== 'string' || !item.value) return null;
    if (Object.hasOwn(ANSWER_IDS, id)) {
      const label = ANSWER_IDS[id][item.value];
      if (!label || item.type !== 'single_select') return null;
      qualification[id] = label;
      answers.push({ ...item, label: ANSWER_LABELS[id], display_value: label });
    } else if (id === 'website') {
      let url;
      try { url = new URL(item.value); } catch { return null; }
      if (item.type !== 'url' || !['http:', 'https:'].includes(url.protocol) ||
          !url.hostname.includes('.')) return null;
      qualification.website = url.href;
      answers.push({ ...item, label: ANSWER_LABELS[id], value: url.href, display_value: url.href });
    } else if (id === 'instagram') {
      if (item.type !== 'text' || !/^@[a-zA-Z0-9._]{1,30}$/.test(item.value)) return null;
      qualification.instagram = item.value;
      answers.push({ ...item, label: ANSWER_LABELS[id], display_value: item.value });
    }
  }
  const scoring = calculateLeadScore({
    fullName: data.contact.full_name,
    phone: data.contact.phone_e164.slice(3),
    qualification
  });
  const meta = data.meta_capi_data;
  if (!meta || (data.send_meta_events && !UUID_V4.test(meta.step1_lead_event_id || ''))) return null;
  if (data.send_meta_events && scoring.is_qualified && data.status === 'complete' &&
      !UUID_V4.test(meta.step2_qualified_event_id || '')) return null;
  if (!data.send_meta_events) {
    meta.external_id = null;
    meta.step1_lead_event_id = null;
  }
  meta.step2_qualified_event_id = data.send_meta_events && scoring.is_qualified && data.status === 'complete'
    ? meta.step2_qualified_event_id : null;
  const lead = { ...data, answers, scoring, meta_capi_data: meta };
  Object.defineProperty(lead, 'qualification', { value: qualification });
  return lead;
}

function normaliseSubmission(raw) {
  if (!plainObject(raw) || JSON.stringify(raw).length > 65536 || raw.schema_version !== 2 ||
      typeof raw.form_id !== 'string' || !SLUG.test(raw.form_id) ||
      typeof raw.form_version !== 'string' ||
      !/^[A-Za-z0-9][A-Za-z0-9._-]{0,39}$/.test(raw.form_version) ||
      !UUID_V4.test(raw.lead_session_id || '') ||
      !Number.isInteger(raw.revision) || raw.revision < 1 || raw.revision > 1000 ||
      !['partial', 'complete'].includes(raw.status) ||
      typeof raw.step_id !== 'string' || !SLUG.test(raw.step_id) ||
      typeof raw.submitted_at !== 'string' || Number.isNaN(Date.parse(raw.submitted_at)) ||
      !plainObject(raw.contact)) return null;
  const fullName = typeof raw.contact.full_name === 'string'
    ? raw.contact.full_name.trim() : '';
  const phone = raw.contact.phone_e164;
  if (fullName.length > 200 || typeof phone !== 'string' || !PHONE_E164.test(phone)) return null;
  const answers = normaliseAnswers(raw.answers);
  const tracking = normaliseTracking(raw);
  if (!answers || !tracking) return null;
  const data = {
    schema_version: 2,
    is_meta_ad_lead: isMetaAdVisit(tracking.utms),
    send_meta_events: isMetaAdVisit(tracking.utms),
    form_id: raw.form_id,
    form_version: raw.form_version,
    lead_session_id: raw.lead_session_id,
    revision: raw.revision,
    status: raw.status,
    step_id: raw.step_id,
    submitted_at: raw.submitted_at,
    landing_page_url: tracking.meta_capi_data?.event_source_url || optionalText(raw.landing_page_url),
    referrer_url: optionalText(raw.referrer_url),
    contact: { full_name: fullName, phone_e164: phone },
    answers,
    scoring: null,
    ...tracking
  };
  return data.form_id === 'meta_ads_landing' ? knownFormAnswers(data) : data;
}

function legacyPayload(lead) {
  return {
    is_meta_ad_lead: lead.is_meta_ad_lead,
    send_meta_events: lead.send_meta_events,
    lead_session_id: lead.lead_session_id,
    submission_stage: lead.status === 'partial' ? 'step_1_partial' : 'step_2_completed',
    submitted_at: lead.submitted_at,
    contact: {
      full_name: lead.contact.full_name,
      phone_raw: lead.contact.phone_e164.slice(3),
      phone_e164: lead.contact.phone_e164.slice(1)
    },
    qualification: lead.qualification,
    scoring: lead.scoring,
    meta_capi_data: lead.meta_capi_data,
    utms: lead.utms
  };
}

function error(res, status, code, message) {
  return res.status(status).json({ error: { code, message } });
}

function sheetsPayload(lead, req, location) {
  const answers = lead.qualification;
  return {
    is_meta_ad_lead: lead.is_meta_ad_lead,
    send_meta_events: lead.send_meta_events,
    lead_id: lead.lead_session_id,
    event_id: lead.meta_capi_data.step1_lead_event_id || '',
    event_time: Math.floor(Date.parse(lead.submitted_at) / 1000),
    lead_stage: lead.status,
    full_name: lead.contact.full_name,
    whatsapp_number: lead.contact.phone_e164,
    business_type: answers.business_category || '',
    ads_situation: answers.pain_point || '',
    start_timing: answers.start_timeline || '',
    website_or_instagram: [answers.website, answers.instagram].filter(Boolean).join(' · '),
    // Preserve the existing flat field names, and include the complete new
    // answer snapshot for Apps Script implementations that store extra fields.
    business_category: answers.business_category || '',
    pain_point: answers.pain_point || '',
    start_timeline: answers.start_timeline || '',
    website: answers.website || '',
    instagram: answers.instagram || '',
    lead_score: lead.scoring.lead_score,
    lead_tier: lead.scoring.lead_tier,
    is_qualified: lead.scoring.is_qualified,
    form_location: location === 'main' ? 'main' : 'top',
    page_url: lead.meta_capi_data.event_source_url,
    submitted_at: lead.status === 'partial' ? '' : lead.submitted_at,
    company_fax_hp: '',
    ...Object.fromEntries(Object.entries(lead.utms).map(([key, value]) =>
      [key, value || (key === 'utm_source' ? 'direct' : 'none')])),
    fbclid: lead.meta_capi_data.fbclid || 'none',
    fbp: lead.meta_capi_data.fbp || '',
    fbc: lead.meta_capi_data.fbc || '',
    external_id: lead.meta_capi_data.external_id || '',
    user_agent: lead.meta_capi_data.client_user_agent,
    client_ip: String(req.headers?.['x-forwarded-for'] || '').split(',')[0].trim()
  };
}

function sheetsResponseKind(text, url = '') {
  if (text === 'ok') return 'saved';
  if (text === 'ignored') return 'ignored';
  if (text === 'invalid') return 'invalid_contact';
  if (text === 'Aarambh Meta Ads lead endpoint is live') return 'expected_greeting';
  if (/accounts\.google\.com/i.test(url) || /ServiceLogin|id="identifierId"|Sign in.*Google Accounts/i.test(text)) return 'authorization_required';
  if (/^error:/i.test(text)) {
    if (/null.*(?:getSheetByName|getSheets)|(?:active spreadsheet|spreadsheet).*(?:not found|not available)/i.test(text)) return 'spreadsheet_unavailable';
    if (/permission|authorization|access denied/i.test(text)) return 'script_permission_error';
    if (/quota|too many times|limit exceeded/i.test(text)) return 'script_quota_error';
    return 'apps_script_error';
  }
  if (/<(?:!doctype|html|head|body)[\s>]/i.test(text)) return 'html_response';
  return 'unexpected_response';
}

async function postToSheets(data) {
  try {
    const upstream = await fetch(process.env.APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
      redirect: 'follow',
      signal: AbortSignal.timeout(20000)
    });
    const receipt = (await upstream.text()).trim();
    if (!upstream.ok || !['ok', 'ignored'].includes(receipt)) {
      return { ok: false, code: 'SHEETS_REJECTED', message: 'The Google Sheets submission was not confirmed',
        diagnostic: { upstream_status: upstream.status || null, response_kind: sheetsResponseKind(receipt, upstream.url) } };
    }
    return { ok: true };
  } catch {
    return { ok: false, code: 'SHEETS_UNAVAILABLE', message: 'The Google Sheets connection is unavailable' };
  }
}

async function forwardToSheets(data, res) {
  const result = await postToSheets(data);
  return result.ok ? res.status(200).json({ legacy: true }) : res.status(502).json({
    error: { code: result.code, message: result.message }, ...(result.diagnostic ? { diagnostic: result.diagnostic } : {})
  });
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const siteOrigin = requestOrigin(req);
  const browserOrigin = req.headers?.origin;
  if (browserOrigin && browserOrigin !== siteOrigin) {
    return error(res, 403, 'ORIGIN_NOT_ALLOWED', 'This form must be submitted from the website.');
  }
  const action = req.query?.action || new URLSearchParams(String(req.url || '').split('?')[1] || '').get('action');
  if (req.method === 'GET' && action === 'health') {
    // Configuration only: never contact upstreams, expose URLs/tokens, save a
    // test lead, send mail, or fire a conversion just to diagnose connectivity.
    const upsert = Boolean(process.env.CRM_LEAD_UPSERT_URL);
    const sheets = Boolean(process.env.APPS_SCRIPT_URL);
    const crmToken = Boolean(process.env.CRM_WEBHOOK_TOKEN);
    const complete = upsert ? crmToken : sheets || (crmToken && Boolean(process.env.CRM_STEP2_UPDATE_URL));
    const status = {
      destination: upsert ? 'crm_upsert' : sheets ? 'google_sheets' : process.env.CRM_CREATE_WEBHOOK_URL ? 'crm_legacy' : 'unconfigured',
      google_sheets_also_configured: upsert && sheets,
      contact_route_configured: false,
      submission_policy: 'completed_only',
      completion_route_configured: complete,
      upstream_connectivity_verified: false
    };
    const verify = req.query?.verify || new URLSearchParams(String(req.url || '').split('?')[1] || '').get('verify');
    if (sheets && verify === '1') {
      const configured = String(process.env.APPS_SCRIPT_URL).trim();
      let endpoint;
      try { endpoint = new URL(configured); } catch { /* Report configuration only. */ }
      const deployment = endpoint?.pathname.match(/\/s\/([^/]+)\/exec\/?$/)?.[1];
      status.apps_script_url_format_valid = endpoint?.hostname === 'script.google.com' && Boolean(deployment);
      status.deployment_suffix = deployment ? deployment.slice(-8) : null;
      if (status.apps_script_url_format_valid) {
        try {
          // A GET calls only doGet; the supplied script's normal greeting does
          // not touch Sheets, send email, or send Meta events.
          const upstream = await fetch(configured, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(8000) });
          const receipt = (await upstream.text()).trim();
          const kind = sheetsResponseKind(receipt, upstream.url);
          status.upstream_connectivity_verified = upstream.ok && kind === 'expected_greeting';
          status.upstream = { http_status: upstream.status, response_kind: kind };
        } catch { status.upstream = { response_kind: 'connection_failed' }; }
      }
    }
    return res.status(200).json(status);
  }
  if (req.method === 'GET' && action === 'visitor-context') {
    if (!process.env.CRM_LEAD_UPSERT_URL || !process.env.CRM_WEBHOOK_TOKEN) {
      return res.status(200).json({ required: false });
    }
    return res.status(200).json({ required: true, context: visitorContext(req) });
  }
  if (req.method !== 'POST') return error(res, 405, 'METHOD_NOT_ALLOWED', 'Use POST');
  let raw = req.body;
  if (typeof raw === 'string') {
    try { raw = JSON.parse(raw); } catch { return error(res, 400, 'INVALID_JSON', 'Invalid JSON'); }
  }
  // Older cached forms and queues must not create leads at the contact step.
  if (plainObject(raw) && (raw.status === 'partial' || raw.lead_stage === 'partial')) {
    return error(res, 422, 'FINAL_SUBMISSION_REQUIRED', 'Please reload the page and finish the form before submitting.');
  }
  // Cached copies of the old landing page still send the original flat shape.
  if (plainObject(raw) && raw.schema_version == null && process.env.APPS_SCRIPT_URL) {
    if (JSON.stringify(raw).length > 65536 ||
        typeof raw.full_name !== 'string' || raw.full_name.trim().length < 2 ||
        typeof raw.whatsapp_number !== 'string' || !/^\+91[6-9]\d{9}$/.test(raw.whatsapp_number) ||
        !['partial', 'complete'].includes(raw.lead_stage)) {
      return error(res, 422, 'INVALID_SUBMISSION', 'Invalid lead submission');
    }
    const eligible = isMetaAdVisit(raw);
    return forwardToSheets({ ...raw,
      is_meta_ad_lead: eligible,
      send_meta_events: eligible,
      event_id: eligible ? raw.event_id : '',
      fbclid: eligible ? raw.fbclid : '',
      fbc: eligible ? raw.fbc : '',
      fbp: eligible ? raw.fbp : '',
      external_id: eligible ? raw.external_id : '',
      client_ip: String(req.headers?.['x-forwarded-for'] || '').split(',')[0].trim()
    }, res);
  }
  const lead = normaliseSubmission(raw);
  if (!lead) return error(res, 422, 'INVALID_SUBMISSION', 'Invalid lead submission');
  if (raw.visitor_context != null && !validVisitorContext(raw.visitor_context)) {
    return error(res, 422, 'INVALID_VISITOR_CONTEXT', 'Visitor context expired or invalid; please retry this form step');
  }
  if (lead.meta_capi_data) {
    // A signed server-issued context freezes network identity across retries.
    lead.meta_capi_data.client_ip_address = raw.visitor_context
      ? raw.visitor_context.client_ip_address : visitorIp(req);
    lead.meta_capi_data.client_user_agent = raw.visitor_context
      ? raw.visitor_context.client_user_agent : optionalText(req.headers?.['user-agent'], 512) || '';
  }

  const upsert = Boolean(process.env.CRM_LEAD_UPSERT_URL);
  // Retain the already-deployed Google Sheets integration for both revisions.
  // A configured upsert explicitly selects the newer CRM contract instead.
  if (!upsert && process.env.APPS_SCRIPT_URL && lead.form_id === 'meta_ads_landing') {
    return forwardToSheets(sheetsPayload(lead, req, raw.form_location), res);
  }
  const legacy = !upsert && lead.form_id === 'meta_ads_landing';
  const url = upsert ? process.env.CRM_LEAD_UPSERT_URL :
    lead.status === 'partial' ? process.env.CRM_CREATE_WEBHOOK_URL : process.env.CRM_STEP2_UPDATE_URL;
  const token = process.env.CRM_WEBHOOK_TOKEN;
  if ((!upsert && !legacy) || !url || !token) {
    return error(res, 503, 'CRM_ROUTE_UNAVAILABLE', 'CRM route is not configured');
  }

  // The page keeps its local question/scoring identity. The CRM source can
  // require a different form ID, which is configured only on the server.
  // Final-only submissions are revision 1, including queued completed snapshots
  // from the earlier page that numbered them by UI step (revision 2).
  const crmLead = upsert && lead.form_id === 'meta_ads_landing'
    ? { ...lead, form_id: process.env.CRM_FORM_ID?.trim() || lead.form_id, revision: 1 } : lead;
  const idempotencyKey = upsert ? `${crmLead.lead_session_id}:${crmLead.revision}` : createHash('sha256')
    .update(`${lead.lead_session_id}:${lead.status === 'partial' ? 'step_1_partial' : 'step_2_completed'}`)
    .digest('hex');
  try {
    const upstream = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(siteOrigin ? {
          Origin: siteOrigin,
          'X-Form-Origin': siteOrigin
        } : {}),
        'Idempotency-Key': idempotencyKey
      },
      body: JSON.stringify(upsert ? crmLead : legacyPayload(lead)),
      redirect: 'error',
      signal: AbortSignal.timeout(7000)
    });
    if (!upstream.ok) {
      let detail;
      try { detail = await upstream.json(); } catch { /* Use a safe fallback. */ }
      const status = upstream.status === 409 ? 409 :
        [400, 401, 403, 422].includes(upstream.status) ? upstream.status : 502;
      const code = typeof detail?.error?.code === 'string' && /^[A-Z][A-Z0-9_]{0,63}$/.test(detail.error.code)
        ? detail.error.code : status === 409 ? 'REVISION_CONFLICT' :
          status === 422 || status === 400 ? 'CRM_REJECTED' : 'CRM_UNAVAILABLE';
      const message = typeof detail?.error?.message === 'string' && detail.error.message.length <= 300
        ? detail.error.message : 'CRM did not accept the lead';
      return error(res, status, code, message);
    }
    if (legacy) return res.status(200).json({ legacy: true });
    let receipt;
    try { receipt = await upstream.json(); } catch { return error(res, 502, 'INVALID_CRM_RECEIPT', 'CRM returned an invalid receipt'); }
    if (!plainObject(receipt) || typeof receipt.lead_id !== 'string' || !receipt.lead_id ||
        receipt.lead_session_id !== lead.lead_session_id ||
        !Number.isInteger(receipt.saved_revision) || receipt.saved_revision < crmLead.revision ||
        !['partial', 'complete'].includes(receipt.status) ||
        (lead.status === 'complete' && receipt.status !== 'complete')) {
      return error(res, 502, 'INVALID_CRM_RECEIPT', 'CRM returned an invalid receipt');
    }
    if (process.env.APPS_SCRIPT_URL && lead.form_id === 'meta_ads_landing') {
      // Keep Sheets rows and owner emails, but let the CRM source own the
      // server-side Meta event so two integrations cannot send it twice.
      const sheetsResult = await postToSheets({
        ...sheetsPayload(lead, req, raw.form_location), send_meta_events: false
      });
      if (!sheetsResult.ok) return res.status(502).json({
        error: { code: sheetsResult.code, message: sheetsResult.message },
        ...(sheetsResult.diagnostic ? { diagnostic: sheetsResult.diagnostic } : {})
      });
    }
    return res.status(upstream.status === 201 ? 201 : 200).json({
      lead_id: receipt.lead_id,
      lead_session_id: receipt.lead_session_id,
      // Acknowledge the matching local snapshot to cached page versions too.
      saved_revision: lead.form_id === 'meta_ads_landing' ? lead.revision : receipt.saved_revision,
      status: receipt.status
    });
  } catch {
    return error(res, 502, 'CRM_UNAVAILABLE', 'CRM is unavailable');
  }
};
