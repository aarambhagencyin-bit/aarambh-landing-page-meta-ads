const CONTACT_KEYS = ['full_name', 'whatsapp_number'];
const TRACKING_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'fbc', 'fbp'];

function leadSessionId(data) {
  const value = String(data.lead_id || '').trim();
  if (!/^[A-Za-z0-9._:-]{1,100}$/.test(value)) throw new Error('Invalid landing page lead ID');
  return value;
}

function stepOne(data, clientIp) {
  const answers = Object.fromEntries(CONTACT_KEYS.map((key) => [key, data[key] || '']));
  const tracking = Object.fromEntries(TRACKING_KEYS.map((key) => [key, data[key] || '']));
  return {
    step: 1,
    lead_session_id: leadSessionId(data),
    full_name: data.full_name,
    phone: data.whatsapp_number,
    whatsapp_number: data.whatsapp_number,
    business_name_city: data.business_name_city,
    email: data.email,
    page_url: data.page_url,
    user_agent: data.user_agent,
    event_id: data.event_id,
    answers,
    ...tracking,
    landing_page_url: data.page_url,
    client_user_agent: data.user_agent,
    client_ip_address: clientIp || undefined,
    browser_event_id: data.event_id,
  };
}

function stepTwo(data) {
  const answers = Object.fromEntries(Object.entries(data).filter(([key]) =>
    !['company_fax_hp', 'client_ip', 'user_agent', 'fbp', 'fbc', 'fbclid'].includes(key)
  ));
  const suggested = data.lead_priority === 'high';
  return {
    step: 2,
    lead_session_id: leadSessionId(data),
    answers,
    score: suggested ? 70 : 30,
    qualification: { status: 'pending', suggested, reason: 'Based on the budget selected on the landing page' },
  };
}

async function send(fetcher, endpoint, token, key, payload) {
  const response = await fetcher(endpoint, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}`, 'Idempotency-Key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const error = new Error(`CRM webhook returned ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response;
}

async function forwardToCrm(data, clientIp, config, fetcher = fetch) {
  const { endpoint, token } = config;
  if (!endpoint || !token) throw new Error('CRM webhook is not configured');
  const sessionId = leadSessionId(data);
  if (data.lead_stage === 'partial') {
    await send(fetcher, endpoint, token, `${sessionId}:1`, stepOne(data, clientIp));
    return;
  }
  if (data.lead_stage !== 'complete') throw new Error('Unknown landing page lead stage');
  const finalPayload = stepTwo(data);
  try {
    await send(fetcher, endpoint, token, `${sessionId}:2`, finalPayload);
  } catch (error) {
    if (error.status !== 404) throw error;
    try {
      await send(fetcher, endpoint, token, `${sessionId}:1`, stepOne(data, clientIp));
    } catch (createError) {
      if (createError.status !== 409) throw createError;
    }
    await send(fetcher, endpoint, token, `${sessionId}:2`, finalPayload);
  }
}

module.exports = { forwardToCrm, stepOne, stepTwo };
