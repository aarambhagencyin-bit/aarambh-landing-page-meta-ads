// Sheets deployment: 2026-12-21-current-form.
// /api/lead validates and forwards to this script; it does not send Lead CAPI.
// Apps Script owns paid Lead and manual QualifiedLead delivery on this route.
// Direct leads are saved and notified but never sent to Meta.
const SHEET_NAME = 'Meta Ads Leads';
const NOTIFY_EMAIL = 'aarambhagency.in@gmail.com';
const NOTIFY_EMAILS = ['aarambhagency.in@gmail.com', 'daxjoshi4@gmail.com'];
const NOTIFY_ON_PARTIAL = true;
const SEND_LEAD_ON_PARTIAL = true;
const CAPI_VERSION = 'v24.0';
const SERVICE_NAME = 'meta_ads';
const LEAD_COLUMN_HEADER = 'lead';
const QUALIFIED_EVENT_NAME = 'QualifiedLead_MetaAds';
const NOT_QUALIFIED_LABEL = 'not qualified lead';
const SITE_URL = 'https://go.aarambhagency.in/';
const SEND_CONFIRMATION_EMAIL = true;
const RESPONSE_TIME_TEXT = 'within 1 working day';
const WHATSAPP_LINK = 'https://wa.me/917016160667';
const AUTO_SEND_QUALIFIED_EVENT = false;
// Meta deduplicates browser/server events within 48 hours. Stop uncertain retries
// before that window expires instead of creating a fresh event ID later.
const META_RETRY_WINDOW_SECONDS = 47 * 60 * 60;
const HEADERS = [
  'timestamp','full_name','whatsapp_number','business_type','ad_budget',
  'lead_priority','form_location','utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid',
  'page_url','submitted_at','email','business_name_city','ads_situation','main_goal','start_timing',
  'decision_maker','website_or_instagram','auto_score','lead_id','lead_stage','fbp','fbc','external_id',
  'user_agent','client_ip','qualified_sent_at','meta_lead_sent_at',
  'meta_lead_event_id','meta_lead_event_time','qualified_event_id','qualified_event_time',
  'owner_partial_notified_at','owner_complete_notified_at','confirmation_sent_at',
  'business_category','pain_point','start_timeline','website','instagram','lead_score','lead_tier','is_qualified',
  'ad_id','adset_id','campaign_id','is_meta_ad_lead','send_meta_events'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    // PageView analytics has no access to lead storage / mail / lead events.
    if (data.event_type === 'PageView') return out_(sendPageView_(data) ? 'ok' : 'ignored');
    lock.waitLock(10000);
    if (data.company_fax_hp || data.hp_check) return out_('ignored');
    const isPartial = String(data.lead_stage || '').toLowerCase() === 'partial';
    const name = str_(data.full_name, 80);
    const phone = str_(data.whatsapp_number, 20);
    if (name.length < 2 || !/^\+91[6-9]\d{9}$/.test(phone)) return out_('invalid');
    // The website reuses one lead_id from partial through completion and retries.
    // Old clients without an ID get a deterministic fallback rather than duplicate rows.
    const leadId = str_(data.lead_id || data.lead_session_id || data.event_id || ('phone_' + phone.replace(/\D/g, '')), 100);
    const budget = str_(data.ad_budget, 40);
    const email = cleanEmail_(data.email);
    const priority = isPartial ? '' : priority_(budget);
    const formScore = formScore_(data.lead_score);
    const formTier = formScore == null ? '' : formTier_(formScore);
    const score = isPartial ? '' : formScore == null ? score_(data, priority) : formScore >= 80 ? 'Hot' : formScore >= 50 ? 'Warm' : 'Cold';
    const category = str_(data.business_category || data.business_type, 120);
    const challenge = str_(data.pain_point || data.ads_situation, 256);
    const timing = str_(data.start_timeline || data.start_timing, 100);
    const website = str_(data.website, 2048), instagram = str_(data.instagram, 40);
    const row = {
      timestamp: Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss'),
      full_name: name, whatsapp_number: phone, business_type: category,
      ad_budget: budget, lead_priority: priority, form_location: str_(data.form_location, 20),
      utm_source: str_(data.utm_source, 100), utm_medium: str_(data.utm_medium, 100),
      utm_campaign: str_(data.utm_campaign, 256), utm_content: str_(data.utm_content, 256),
      utm_term: str_(data.utm_term, 256), fbclid: str_(data.fbclid, 512),
      page_url: str_(data.page_url, 2048), submitted_at: str_(data.submitted_at, 40), email: email,
      business_name_city: str_(data.business_name_city, 120), ads_situation: challenge,
      main_goal: str_(data.main_goal, 80), start_timing: timing,
      decision_maker: str_(data.decision_maker, 60), website_or_instagram: str_(data.website_or_instagram || [website, instagram].filter(Boolean).join(' · '), 2200),
      auto_score: score, lead_id: leadId, lead_stage: isPartial ? 'Partial' : 'Complete',
      business_category: category, pain_point: challenge, start_timeline: timing, website: website, instagram: instagram,
      lead_score: formScore == null ? '' : String(formScore), lead_tier: formTier,
      is_qualified: formScore == null ? '' : String(formScore >= 80),
      ad_id: str_(data.ad_id, 100), adset_id: str_(data.adset_id, 100), campaign_id: str_(data.campaign_id, 100),
      is_meta_ad_lead: String(isMetaAdLead_(data)), send_meta_events: String(isMetaAdLead_(data)),
      fbp: str_(data.fbp, 512), fbc: str_(data.fbc, 512), external_id: str_(data.external_id, 100),
      user_agent: str_(data.user_agent, 512), client_ip: str_(data.client_ip, 128), qualified_sent_at: ''
    };
    const sheet = getSheet_();
    const cols = ensureHeaders_(sheet);
    let rowNumber = findRowByLeadId_(sheet, cols, leadId);
    const isNewRow = !rowNumber;
    const wasComplete = rowNumber && stored_(sheet, cols, rowNumber, 'lead_stage') === 'Complete';
    if (rowNumber) updateRow_(sheet, cols, rowNumber, row, isPartial);
    else {
      const values = new Array(sheet.getLastColumn()).fill('');
      HEADERS.forEach(h => { values[cols[h] - 1] = row[h] || ''; });
      const range = sheet.getRange(sheet.getLastRow() + 1, 1, 1, values.length);
      range.setNumberFormat('@');
      range.setValues([values]);
      rowNumber = range.getRow();
    }
    // Persist the row before optional Meta/email work. No expiring cache controls identity.
    SpreadsheetApp.flush();
    const alreadyCounted = !!stored_(sheet, cols, rowNumber, 'meta_lead_sent_at');
    const eventData = { ...data, ...readStoredRow_(sheet, cols, rowNumber) };
    eventData.send_meta_events = data.send_meta_events;
    eventData.is_meta_ad_lead = data.is_meta_ad_lead;
    if (!alreadyCounted && (!isPartial || SEND_LEAD_ON_PARTIAL) && isMetaAdLead_(eventData)) {
      const identity = prepareMetaEvent_(sheet, cols, rowNumber, 'meta_lead', data.event_id || ('lead_' + leadId), data.event_time);
      if (canRetryMeta_(identity.event_time)) {
        try {
          if (sendCapi_({ ...eventData, ...identity }, eventData.lead_priority, eventData.auto_score, eventData.lead_stage)) {
            stampStored_(sheet, cols, rowNumber, 'meta_lead_sent_at');
          }
        } catch (err) { console.error('CAPI error: ' + err); }
      } else console.error('Meta Lead retry window expired; kept the lead in Sheets without sending a new event.');
    }
    if (isPartial) {
      if (NOTIFY_ON_PARTIAL && !wasComplete && !stored_(sheet, cols, rowNumber, 'owner_partial_notified_at')) {
        try {
          notifyOwners_(sourceLabel_(eventData) + ' New partial lead: ' + name + ' (form not finished)',
            name + '\n' + phone + '\n\nThey have entered name + WhatsApp number but have not finished the form yet.' +
            '\nIf they finish it, the same sheet row is completed and you get a second email.' +
            '\n\nSource: ' + (row.utm_source || '-') + ' / ' + (row.utm_campaign || '-') + '\nPage: ' + (row.page_url || '-'));
          stampStored_(sheet, cols, rowNumber, 'owner_partial_notified_at');
        } catch (err) { console.error('Email error (partial): ' + err); }
      }
      return out_('ok');
    }
    if (AUTO_SEND_QUALIFIED_EVENT && eventData.auto_score === 'Hot') {
      try { sendQualifiedRow_(sheet, rowNumber, cols); } catch (err) { console.error('Auto qualified error: ' + err); }
    }
    if (NOTIFY_EMAILS.length && !stored_(sheet, cols, rowNumber, 'owner_complete_notified_at')) {
      try {
        notifyOwners_(sourceLabel_(eventData) + ' ' + (score === 'Hot' ? '🔥 ' : '') + (isNewRow ? 'New lead: ' : 'Form completed: ') + name,
          completionEmail_(eventData));
        stampStored_(sheet, cols, rowNumber, 'owner_complete_notified_at');
      } catch (err) { console.error('Email error: ' + err); }
    }
    if (SEND_CONFIRMATION_EMAIL && email && !stored_(sheet, cols, rowNumber, 'confirmation_sent_at')) {
      try { sendConfirmationEmail_(email, name); stampStored_(sheet, cols, rowNumber, 'confirmation_sent_at'); } catch (err) { console.error('Confirmation email error: ' + err); }
    }
    return out_('ok');
  } catch (err) { return out_('error: ' + err); }
  finally { try { SpreadsheetApp.flush(); } catch (_) {} try { lock.releaseLock(); } catch (_) {} }
}

function doGet(e) {
  // Public configuration/version only: no Sheet reads, emails or Meta events.
  if (e && e.parameter && e.parameter.action === 'health') return json_({
    script_version: '2026-12-21-current-form',
    lead_destination: 'google_sheets',
    meta_lead_sender: 'apps_script',
    meta_qualified_sender: 'apps_script',
    auto_qualified_enabled: AUTO_SEND_QUALIFIED_EVENT,
    direct_meta_events: false
  });
  if (e && e.parameter && e.parameter.action === 'recent') return json_(recentActivity_());
  return out_('Aarambh Meta Ads lead endpoint is live');
}
function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
const POPUP_DAYS = 7;
const POPUP_MAX_ITEMS = 15;
const HIDE_COLUMN_HEADER = 'hide_popup';
function recentActivity_(debug) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (!sh || sh.getLastRow() < 2) return { items: [] };
  const lastCol = sh.getLastColumn();
  const head = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(h => String(h).trim());
  const idx = {};
  head.forEach((h, i) => { if (h && idx[h] === undefined) idx[h] = i; });
  const hideIdx = head.findIndex(h => h.toLowerCase() === HIDE_COLUMN_HEADER);
  const startRow = Math.max(2, sh.getLastRow() - 299);
  const rows = sh.getRange(startRow, 1, sh.getLastRow() - startRow + 1, lastCol).getValues();
  const now = Date.now(), cutoff = now - POPUP_DAYS * 24 * 3600 * 1000, items = [], why = [];
  rows.forEach((r, n) => {
    const skip = reason => { if (debug) why.push('row ' + (startRow + n) + ': skipped, ' + reason); };
    const val = i => r[i] instanceof Date ? r[i].toISOString() : String(r[i] == null ? '' : r[i]).trim();
    const get = h => idx[h] === undefined ? '' : val(idx[h]);
    if (get('lead_stage') === 'Partial') return skip('form not finished (Partial)');
    if (/test/i.test(get('full_name')) || get('utm_source') === 'test' || /example\.com/i.test(get('page_url'))) return skip('looks like a test lead');
    if (hideIdx >= 0 && val(hideIdx)) return skip('hide_popup is filled');
    const type = get('business_type'), parts = get('business_name_city').split(',');
    let city = parts.length > 1 ? parts[parts.length - 1].trim() : '';
    if (!type || !/^[\p{L} .'-]{2,28}$/u.test(city)) return skip('no usable city in Business name and city');
    city = city.replace(/\b\p{L}/gu, c => c.toUpperCase());
    let ts = Date.parse(get('submitted_at'));
    if (isNaN(ts)) ts = Date.parse(get('timestamp').replace(' ', 'T') + '+05:30');
    if (isNaN(ts)) return skip('no valid date');
    if (ts < cutoff) return skip('older than ' + POPUP_DAYS + ' days');
    if (ts > now + 5 * 60 * 1000) return skip('date is in the future');
    if (debug) why.push('row ' + (startRow + n) + ': OK -> ' + type + ', ' + city + ', ' + Math.round((now - ts) / 60000) + ' min ago');
    items.push({ type: type, city: city, ts: ts });
  });
  items.sort((a, b) => b.ts - a.ts);
  const result = { items: items.slice(0, POPUP_MAX_ITEMS) };
  if (debug) result.why = why;
  return result;
}
function debugRecent() {
  const res = recentActivity_(true);
  console.log(res.why.join('\n') || 'No rows found in the sheet');
  console.log('Usable for the pop-up: ' + res.items.length + ' (the website needs at least 3)');
}
function priority_(b) {
  b = String(b || '');
  if (/under/i.test(b)) return 'Low';
  if (/over/i.test(b)) return 'High';
  const n = Number((b.match(/[\d,]+/) || [''])[0].replace(/,/g, ''));
  return !n ? '' : n >= 30000 ? 'High' : n >= 15000 ? 'Medium' : 'Low';
}
function score_(d, priority) {
  return ((priority === 'Medium' || priority === 'High') && /^(this week|this month)$/i.test(str_(d.start_timing, 40)) &&
    /^(yes|together with a partner)$/i.test(str_(d.decision_maker, 60))) ? 'Hot' : 'Cold';
}
function formScore_(value) {
  if (value == null || String(value).trim() === '') return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 && number <= 100 ? Math.round(number) : null;
}
function formTier_(score) { return score >= 80 ? 'Tier A - Hot SQL' : score >= 50 ? 'Tier B - Warm MQL' : 'Tier C - Low Intent'; }
function sourceLabel_(data) { return isMetaAdLead_(data) ? '[Meta Ads]' : '[Website]'; }
function completionEmail_(d) {
  const lines = [String(d.full_name || ''), String(d.whatsapp_number || '')];
  const add = (label, value) => { if (value != null && String(value).trim() && String(value).toLowerCase() !== 'none') lines.push(label + ': ' + value); };
  if (d.email) lines.push(d.email);
  lines.push('');
  add('Business category', d.business_category || d.business_type);
  add('Business and city', d.business_name_city);
  add('Main challenge', d.pain_point || d.ads_situation);
  add('Start time', d.start_timeline || d.start_timing);
  add('Website', d.website);
  add('Instagram', d.instagram);
  if (!d.website && !d.instagram) add('Website / Instagram', d.website_or_instagram);
  // Older forms can still supply these; blank legacy questions are omitted.
  add('Goal', d.main_goal); add('Ad budget', d.ad_budget); add('Decision maker', d.decision_maker);
  const score = formScore_(d.lead_score);
  if (score != null) { add('Lead score', score + '/100'); add('Lead tier', formTier_(score)); }
  else add('Legacy budget/timing rating', d.auto_score);
  lines.push('');
  add('Source', d.utm_source || 'direct'); add('Campaign', d.utm_campaign); add('Page', d.page_url);
  lines.push('', 'Form completed. This enquiry updates the same contact row.');
  return lines.join('\n');
}
function notifyOwners_(subject, body) {
  if (NOTIFY_EMAILS.length) MailApp.sendEmail({ to: NOTIFY_EMAILS.join(','), subject: subject, body: body,
    name: 'Aarambh Agency', replyTo: NOTIFY_EMAIL || undefined });
}
function sendConfirmationEmail_(to, name) {
  const first = String(name || '').trim().split(/\s+/)[0] || 'there';
  MailApp.sendEmail({ to: to, subject: 'We have your details, ' + first + ' | Aarambh Agency',
    body: 'Hi ' + first + ',\n\nThank you for your enquiry. Our team will review your business and call you on WhatsApp ' +
      RESPONSE_TIME_TEXT + ' with 3 ideas to get you more customers.\n\nIf you would like to talk sooner, message us on WhatsApp: ' +
      WHATSAPP_LINK + '\n\nAarambh Agency\nAhmedabad, India',
    name: 'Aarambh Agency', replyTo: NOTIFY_EMAIL || undefined });
}
function cleanEmail_(v) {
  const e = String(v == null ? '' : v).trim().toLowerCase().slice(0, 100);
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) ? e : '';
}
function str_(v, max) { return String(v == null ? '' : v).trim().slice(0, max); }
function out_(msg) { return ContentService.createTextOutput(msg); }
function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    ensureSheetWidth_(sh, HEADERS.length);
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
  return sh;
}
function ensureSheetWidth_(sh, width) {
  const current = sh.getMaxColumns();
  if (current < width) sh.insertColumnsAfter(current, width - current);
}
function findRowByLeadId_(sh, cols, leadId) {
  if (!leadId || !cols['lead_id'] || sh.getLastRow() < 2) return 0;
  const ids = sh.getRange(2, cols['lead_id'], sh.getLastRow() - 1, 1).getValues();
  for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]).trim() === leadId) return i + 2;
  return 0;
}
function updateRow_(sh, cols, rowNum, row, isPartial) {
  const range = sh.getRange(rowNum, 1, 1, sh.getLastColumn()), cur = range.getValues()[0];
  if (isPartial && cols['lead_stage'] && String(cur[cols['lead_stage'] - 1]).trim() === 'Complete') return;
  const keep = { timestamp: 1, lead_id: 1, qualified_sent_at: 1, meta_lead_sent_at: 1,
    meta_lead_event_id: 1, meta_lead_event_time: 1, qualified_event_id: 1, qualified_event_time: 1,
    owner_partial_notified_at: 1, owner_complete_notified_at: 1, confirmation_sent_at: 1 };
  HEADERS.forEach(h => { if (!keep[h] && cols[h] && row[h] !== '' && row[h] != null) cur[cols[h] - 1] = row[h]; });
  range.setNumberFormat('@'); range.setValues([cur]);
}
function ensureHeaders_(sh) {
  let lastCol = Math.max(sh.getLastColumn(), 1);
  const head = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(h => String(h).trim()), map = {};
  head.forEach((h, i) => { if (h && !map[h]) map[h] = i + 1; });
  const missing = HEADERS.filter(h => !map[h]);
  if (missing.length) {
    ensureSheetWidth_(sh, lastCol + missing.length);
    sh.getRange(1, lastCol + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
    missing.forEach((h, index) => { map[h] = lastCol + index + 1; });
  }
  return map;
}
function findLeadCol_(sh) {
  const head = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0];
  for (let i = 0; i < head.length; i++) if (String(head[i]).trim().toLowerCase() === LEAD_COLUMN_HEADER.toLowerCase()) return i + 1;
  return 0;
}
function ensureLeadColumn_(sh) {
  let col = findLeadCol_(sh);
  if (!col) { col = sh.getLastColumn() + 1; sh.getRange(1, col).setValue(LEAD_COLUMN_HEADER); }
  const range = sh.getRange(2, col, Math.max(sh.getMaxRows() - 1, 1), 1), vals = range.getValues();
  let changed = false;
  vals.forEach(r => {
    const v = String(r[0]).trim().toLowerCase();
    if (v === 'qualified lead' && r[0] !== QUALIFIED_EVENT_NAME) { r[0] = QUALIFIED_EVENT_NAME; changed = true; }
    else if (v === 'not qualified lead' && r[0] !== NOT_QUALIFIED_LABEL) { r[0] = NOT_QUALIFIED_LABEL; changed = true; }
  });
  range.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList([QUALIFIED_EVENT_NAME, NOT_QUALIFIED_LABEL], true).setAllowInvalid(false).build());
  if (changed) range.setValues(vals);
}
function sha256_(v) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(v), Utilities.Charset.UTF_8);
  return bytes.map(b => ('0' + (b & 0xFF).toString(16)).slice(-2)).join('');
}
function metaCustomData_(d, extra) {
  const result = { service: SERVICE_NAME, business_type: d.business_category || d.business_type || '', ...extra };
  const score = formScore_(d.lead_score);
  // Contact capture alone is not a quality judgement. Qualification data is
  // included only when those answers are available, without another Lead send.
  if (String(d.lead_stage || extra.lead_stage || '').toLowerCase() !== 'partial') {
    if (score != null) { result.lead_score = score; result.lead_tier = formTier_(score); }
    else if (d.auto_score) result.lead_score = d.auto_score;
  }
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ad_id', 'adset_id', 'campaign_id'].forEach(key => {
    const value = str_(d[key], 256);
    if (value && value.toLowerCase() !== 'none') result[key] = value;
  });
  return result;
}
function sendCapi_(d, priority, score, stage) {
  if (!isMetaAdLead_(d)) return false;
  const props = PropertiesService.getScriptProperties(), token = props.getProperty('CAPI_TOKEN'), pixelId = props.getProperty('PIXEL_ID');
  if (!token || !pixelId || !d.event_id) return false;
  const phone = String(d.whatsapp_number || '').replace(/\D/g, ''), parts = String(d.full_name || '').trim().toLowerCase().split(/\s+/);
  const user = { country: [sha256_('in')] };
  if (phone) user.ph = [sha256_(phone)];
  if (metaName_(parts[0])) user.fn = [sha256_(metaName_(parts[0]))];
  if (parts.length > 1 && metaName_(parts[parts.length - 1])) user.ln = [sha256_(metaName_(parts[parts.length - 1]))];
  const em = cleanEmail_(d.email); if (em) user.em = [sha256_(em)];
  if (d.fbp) user.fbp = String(d.fbp);
  if (d.fbc) user.fbc = String(d.fbc);
  if (d.user_agent) user.client_user_agent = String(d.user_agent);
  if (d.client_ip) user.client_ip_address = String(d.client_ip);
  if (d.external_id) user.external_id = [sha256_(String(d.external_id))];
  const body = { data: [{ event_name: 'Lead', event_time: Number(d.event_time) || Math.floor(Date.now() / 1000), event_id: String(d.event_id),
    event_source_url: String(d.page_url || ''), action_source: 'website', user_data: user,
    custom_data: metaCustomData_(d, { lead_priority: priority || '', lead_rating: score || '', lead_stage: stage || '' }) }] };
  const testCode = props.getProperty('CAPI_TEST_CODE'); if (testCode) body.test_event_code = testCode;
  const res = UrlFetchApp.fetch('https://graph.facebook.com/' + CAPI_VERSION + '/' + pixelId + '/events?access_token=' + encodeURIComponent(token),
    { method: 'post', contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true });
  console.log('CAPI response: ' + res.getResponseCode() + ' ' + res.getContentText());
  return metaAccepted_(res);
}
function isQualified_(status) { return String(status || '').trim().toLowerCase() === QUALIFIED_EVENT_NAME.toLowerCase(); }
function onSheetEdit(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    if (!e || !e.range) return;
    const sh = e.range.getSheet(); if (sh.getName() !== SHEET_NAME) return;
    const leadCol = findLeadCol_(sh); if (!leadCol) return;
    const r = e.range; if (leadCol < r.getColumn() || leadCol > r.getLastColumn()) return;
    const cols = ensureHeaders_(sh);
    for (let row = r.getRow(); row <= r.getLastRow(); row++) {
      if (row < 2) continue;
      try { processQualifiedRow_(sh, row, cols, leadCol); } catch (err) { console.error('Qualified row ' + row + ': ' + err); }
    }
  } catch (err) { console.error('onSheetEdit error: ' + err); }
  finally { try { SpreadsheetApp.flush(); } catch (_) {} try { lock.releaseLock(); } catch (_) {} }
}
function processQualifiedRow_(sh, row, cols, leadCol) {
  const vals = sh.getRange(row, 1, 1, sh.getLastColumn()).getValues()[0];
  const get = h => cols[h] ? String(vals[cols[h] - 1] == null ? '' : vals[cols[h] - 1]).trim() : '';
  if (!isQualified_(vals[leadCol - 1]) || get('qualified_sent_at') || !get('whatsapp_number')) return;
  sendQualifiedRow_(sh, row, cols);
}
function sendQualifiedRow_(sh, row, cols) {
  if (stored_(sh, cols, row, 'qualified_sent_at')) return;
  const data = readStoredRow_(sh, cols, row);
  if (!data.whatsapp_number || !isMetaAdLead_(data)) return;
  const identity = prepareMetaEvent_(sh, cols, row, 'qualified',
    'qualified_' + sha256_(data.lead_id || data.whatsapp_number).slice(0, 24));
  if (!canRetryMeta_(identity.event_time)) {
    console.error('Qualified Lead retry window expired; no new event sent.');
    return;
  }
  if (sendQualifiedCapi_({ ...data, ...identity })) stampStored_(sh, cols, row, 'qualified_sent_at');
}

function sendQualifiedCapi_(d) {
  if (!isMetaAdLead_(d)) return false;
  const props = PropertiesService.getScriptProperties(), token = props.getProperty('CAPI_TOKEN'), pixelId = props.getProperty('PIXEL_ID');
  if (!token || !pixelId) { console.error('Qualified: CAPI_TOKEN / PIXEL_ID missing'); return false; }
  const phone = String(d.whatsapp_number || '').replace(/\D/g, ''), parts = String(d.full_name || '').trim().toLowerCase().split(/\s+/);
  const user = { country: [sha256_('in')] };
  if (phone) user.ph = [sha256_(phone)];
  if (metaName_(parts[0])) user.fn = [sha256_(metaName_(parts[0]))];
  if (parts.length > 1 && metaName_(parts[parts.length - 1])) user.ln = [sha256_(metaName_(parts[parts.length - 1]))];
  const em = cleanEmail_(d.email); if (em) user.em = [sha256_(em)];
  if (d.fbp) user.fbp = String(d.fbp);
  if (d.fbc) user.fbc = String(d.fbc);
  if (d.external_id) user.external_id = [sha256_(String(d.external_id))];
  if (d.user_agent) user.client_user_agent = String(d.user_agent);
  if (d.client_ip) user.client_ip_address = String(d.client_ip);
  const hasUa = !!d.user_agent;
  const event = { event_name: QUALIFIED_EVENT_NAME, event_time: Number(d.event_time) || Math.floor(Date.now() / 1000),
    event_id: d.event_id || ('qualified_' + sha256_(phone).slice(0, 24)), action_source: hasUa ? 'website' : 'other', user_data: user,
    custom_data: metaCustomData_(d, { lead_priority: d.lead_priority || '', lead_rating: d.auto_score || '', lead_status: 'qualified' }) };
  if (hasUa) event.event_source_url = d.page_url || SITE_URL;
  const body = { data: [event] };
  const testCode = props.getProperty('CAPI_TEST_CODE'); if (testCode) body.test_event_code = testCode;
  const res = UrlFetchApp.fetch('https://graph.facebook.com/' + CAPI_VERSION + '/' + pixelId + '/events?access_token=' + encodeURIComponent(token),
    { method: 'post', contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true });
  const code = res.getResponseCode(); console.log('Qualified CAPI response: ' + code + ' ' + res.getContentText());
  return metaAccepted_(res);
}
function createQualifiedTrigger() {
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === 'onSheetEdit') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('onSheetEdit').forSpreadsheet(SpreadsheetApp.getActiveSpreadsheet()).onEdit().create();
  console.log('Trigger created for onSheetEdit');
}
function testCapi() {
  if (!PropertiesService.getScriptProperties().getProperty('CAPI_TEST_CODE')) throw new Error('Set CAPI_TEST_CODE before running the test to avoid a live test lead.');
  sendCapi_({ event_id: 'test_' + Date.now(), full_name: 'Aarambh Test', whatsapp_number: '+917016160667',
    utm_source: 'MetaAds', utm_medium: 'MetaAds', utm_campaign: 'owner-test-events',
    page_url: SITE_URL, user_agent: 'Aarambh Apps Script Test Events diagnostic',
    business_type: 'Coaching / EdTech / Agency' }, '', '', 'Partial');
}
function setupSheet() {
  const sh = getSheet_(), cols = ensureHeaders_(sh); ensureLeadColumn_(sh);
  const lastCol = sh.getLastColumn();
  sh.getRange(1, 1, 1, lastCol).setFontWeight('bold').setBackground('#0B1F3A').setFontColor('#FFFFFF');
  sh.setFrozenRows(1);
  HEADERS.forEach(h => sh.getRange(2, cols[h], Math.max(sh.getMaxRows() - 1, 1), 1).setNumberFormat('@'));
  sh.setColumnWidths(1, lastCol, 150);
}
function testRow() {
  doPost({ postData: { contents: JSON.stringify({ full_name: 'Test Lead', whatsapp_number: '+919876543210',
    email: NOTIFY_EMAIL, business_type: 'Real estate', business_name_city: 'Test Realty, Ahmedabad',
    ads_situation: 'Yes, but results are poor', main_goal: 'More enquiries on WhatsApp or calls',
    ad_budget: '₹15,000–30,000', start_timing: 'This week', decision_maker: 'Yes', form_location: 'main',
    utm_source: 'test', page_url: 'https://example.com', submitted_at: new Date().toISOString() }) } });
}
function testPartialFlow() {
  const id = 'pl_test_' + Date.now();
  doPost({ postData: { contents: JSON.stringify({ lead_stage: 'partial', lead_id: id, full_name: 'Partial Test',
    whatsapp_number: '+919876543210', form_location: 'top', page_url: 'https://example.com', utm_source: 'direct' }) } });
  Utilities.sleep(1500);
  doPost({ postData: { contents: JSON.stringify({ lead_stage: 'complete', lead_id: id, full_name: 'Partial Test',
    whatsapp_number: '+919876543210', email: NOTIFY_EMAIL, business_type: 'Real estate', business_name_city: 'Test Realty, Ahmedabad',
    ads_situation: 'Never tried', main_goal: 'More bookings or appointments', ad_budget: '₹15,000–30,000', start_timing: 'This week',
    decision_maker: 'Yes', form_location: 'top', page_url: 'https://example.com', submitted_at: new Date().toISOString() }) } });
}

// Attribution helper shared in behavior with the website. Campaign names are unrestricted.
function isMetaAdLead_(data) {
  data = data || {};
  // An explicit opt-out wins over a URL or UTM label.
  function denied(value) { return value === false || /^(false|0|no)$/i.test(String(value)); }
  if (denied(data.send_meta_events) || denied(data.is_meta_ad_lead)) return false;
  function normalize(value) { return String(value == null ? '' : value).trim().toLowerCase().replace(/[\s-]+/g, '_'); }
  function urlValue(key) {
    var match = String(data.page_url || '').split('#')[0].match(new RegExp('[?&]' + key + '=([^&#]*)'));
    try { return match ? decodeURIComponent(match[1].replace(/\+/g, ' ')) : ''; } catch (_) { return ''; }
  }
  var source = normalize(data.utm_source == null ? urlValue('utm_source') : data.utm_source);
  var medium = normalize(data.utm_medium == null ? urlValue('utm_medium') : data.utm_medium);
  var sources = ['metaads', 'meta_ads', 'meta', 'facebook', 'fb', 'instagram', 'ig', 'messenger', 'msg', 'an', 'audience_network'];
  var media = ['metaads', 'meta_ads', 'paid', 'paid_social', 'paidsocial', 'cpc', 'ppc', 'social_paid', 'social_ads', 'paid_ads', 'ads'];
  return sources.indexOf(source) >= 0 && media.indexOf(medium) >= 0;
}


// Durable delivery state. New columns are appended; existing/custom columns stay intact.
function stored_(sh, cols, row, key) {
  return cols[key] ? String(sh.getRange(row, cols[key]).getValue() || '').trim() : '';
}
function readStoredRow_(sh, cols, row) {
  const values = sh.getRange(row, 1, 1, sh.getLastColumn()).getValues()[0];
  const data = {};
  Object.keys(cols).forEach(key => { data[key] = values[cols[key] - 1] == null ? '' : values[cols[key] - 1]; });
  return data;
}
function stampStored_(sh, cols, row, key) {
  sh.getRange(row, cols[key]).setNumberFormat('@')
    .setValue(Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss'));
}
function prepareMetaEvent_(sh, cols, row, prefix, suggestedId, suggestedTime) {
  const idKey = prefix + '_event_id', timeKey = prefix + '_event_time';
  let id = stored_(sh, cols, row, idKey), time = stored_(sh, cols, row, timeKey);
  if (!id) {
    id = String(suggestedId).slice(0, 120);
    sh.getRange(row, cols[idKey]).setNumberFormat('@').setValue(id);
  }
  if (!time) {
    const now = Math.floor(Date.now() / 1000), original = Number(suggestedTime);
    time = String(Number.isInteger(original) && original > 0 && original <= now + 60 ? Math.min(original, now) : now);
    sh.getRange(row, cols[timeKey]).setNumberFormat('@').setValue(time);
  }
  SpreadsheetApp.flush();
  return { event_id: id, event_time: Number(time) };
}
function canRetryMeta_(eventTime) {
  const age = Math.floor(Date.now() / 1000) - Number(eventTime);
  return age >= 0 && age < META_RETRY_WINDOW_SECONDS;
}
function metaAccepted_(response) {
  if (response.getResponseCode() !== 200) return false;
  try { return Number(JSON.parse(response.getContentText()).events_received) > 0; }
  catch (_) { return false; }
}
function metaName_(value) { return String(value || '').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}]/gu, ''); }

// Real-time paid PageViews are paired with the browser by event_id. No contact
// information is invented for anonymous visitors. This function never opens Sheets.
function sendPageView_(d) {
  if (!isMetaAdLead_(d) || !/^[0-9a-f-]{36}$/i.test(String(d.event_id || ''))) return false;
  const age = Math.floor(Date.now() / 1000) - Number(d.event_time);
  if (!Number.isInteger(Number(d.event_time)) || age < -60 || age > 300) return false;
  if (!String(d.page_url || '').startsWith(SITE_URL)) return false;
  const props = PropertiesService.getScriptProperties(), token = props.getProperty('CAPI_TOKEN'), pixelId = props.getProperty('PIXEL_ID');
  if (!token || !pixelId || !d.user_agent) return false;
  const cache = CacheService.getScriptCache(), key = 'pv_' + String(d.event_id);
  if (cache.get(key)) return true;
  const user = { client_user_agent: String(d.user_agent) };
  if (d.client_ip) user.client_ip_address = str_(d.client_ip, 128);
  if (d.external_id) user.external_id = [sha256_(String(d.external_id))];
  if (d.fbp) user.fbp = str_(d.fbp, 200);
  if (d.fbc) user.fbc = str_(d.fbc, 300);
  const body = { data: [{ event_name: 'PageView', event_time: Number(d.event_time), event_id: String(d.event_id),
    event_source_url: str_(d.page_url, 2048), action_source: 'website', user_data: user,
    custom_data: { service: SERVICE_NAME } }] };
  const testCode = props.getProperty('CAPI_TEST_CODE'); if (testCode) body.test_event_code = testCode;
  const response = UrlFetchApp.fetch('https://graph.facebook.com/' + CAPI_VERSION + '/' + pixelId + '/events?access_token=' + encodeURIComponent(token),
    { method: 'post', contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true });
  const ok = metaAccepted_(response);
  if (ok) cache.put(key, '1', 21600);
  else console.error('PageView CAPI rejected: HTTP ' + response.getResponseCode());
  return ok;
}
