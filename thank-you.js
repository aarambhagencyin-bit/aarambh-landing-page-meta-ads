/* Personalisation reads existing browser storage. This script sends no Lead or mail. */
(function initThankYouPage() {
  const allowed = ['received', 'partial_only', 'queued', 'failed'];
  const urlStatus = new URLSearchParams(window.location.search).get('delivery');
  let confirmation = {};
  try {
    const saved = JSON.parse(sessionStorage.getItem('aarambh_form_confirmation') || 'null');
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) confirmation = saved;
  } catch (_) { /* The page works without browser storage. */ }
  const status = allowed.includes(urlStatus) ? urlStatus
    : allowed.includes(confirmation.status) ? confirmation.status : 'unknown';
  const value = (input, max = 256) => typeof input === 'string' ? input.trim().slice(0, max) : '';
  const fullName = value(confirmation.full_name, 80);
  const firstName = fullName.split(/\s+/)[0].slice(0, 40);
  const answers = confirmation.qualification && typeof confirmation.qualification === 'object' &&
    !Array.isArray(confirmation.qualification) ? confirmation.qualification : {};
  const phone = value(confirmation.phone_e164, 20).replace(/\D/g, '');
  const validPhone = /^91[6-9]\d{9}$/.test(phone);
  const set = (id, text) => { const node = document.getElementById(id); if (node) node.textContent = text; };
  const show = (id, visible) => { const node = document.getElementById(id); if (node) node.toggleAttribute('hidden', !visible); };
  const personalised = (text) => firstName ? firstName + ', ' + text : text[0].toUpperCase() + text.slice(1);
  const contactSaved = status === 'received' || status === 'partial_only';
  document.getElementById('ty-card').dataset.delivery = status;
  show('ty-icon-check', contactSaved);
  show('ty-icon-wa', !contactSaved);

  if (status === 'received') {
    set('ty-eyebrow', 'Your request is received');
    set('ty-title', personalised('here’s what happens next.'));
    set('ty-lead', 'Thanks for sharing your business with us. Our team will review your details and call you on WhatsApp within 1 working day.');
    set('ty-action-note', 'Optional: share a good time for us to call. Your details are already saved.');
    set('ty-journey-title', 'From your enquiry to a clearer plan');
    set('ty-journey-note', 'A free review, with room for your questions.');
  } else if (status === 'partial_only') {
    set('ty-eyebrow', 'Your contact details are received');
    set('ty-title', personalised('we have your number.'));
    set('ty-lead', 'Our team will call you on WhatsApp within 1 working day. We couldn’t confirm that your business answers were saved. Send them on WhatsApp to help us prepare.');
    set('ty-wa-label', 'Send my business details');
  } else if (status === 'queued') {
    set('ty-eyebrow', 'Your request is waiting to be sent');
    set('ty-title', personalised('let’s get your details to us.'));
    set('ty-lead', 'We haven’t confirmed delivery yet. A copy is kept in this browser for retry. You can send your details on WhatsApp now so our team can follow up.');
    set('ty-wa-label', 'Send my details on WhatsApp');
  } else if (status === 'failed') {
    set('ty-eyebrow', 'One step to reach our team');
    set('ty-title', personalised('let’s get your details to us.'));
    set('ty-lead', 'We couldn’t confirm that your form was saved. Send your details on WhatsApp so our team can review your business and arrange your free call.');
    set('ty-wa-label', 'Send my details on WhatsApp');
  }

  if (contactSaved) {
    set('ty-response-title', 'Keep an eye on WhatsApp.');
    set('ty-response-detail', validPhone
      ? 'We’ll contact you on the number ending in ' + phone.slice(-4) + ' to arrange your free 30-minute review.'
      : 'We’ll contact you on the number you shared to arrange your free 30-minute review.');
    set('ty-step-1-label', 'We review your business');
    set('ty-step-2-time', 'Within 1 working day');
  } else if (status !== 'unknown') {
    set('ty-response-title', 'Send once. We’ll take it from there.');
    set('ty-response-detail', 'Your message includes the details you entered. Review it in WhatsApp, then tap Send.');
    set('ty-step-1-label', 'Share your details on WhatsApp');
    set('ty-step-1-time', 'Your next step');
    set('ty-step-1-detail', 'Use the button above to send your business details directly to our team.');
  }

  const category = value(answers.business_category, 120);
  const challenge = value(answers.pain_point);
  const timing = value(answers.start_timeline, 100);
  const categories = {
    'Clinic / Doctor / Healthcare': 'Healthcare',
    'Real Estate / Construction': 'Real estate & construction',
    'E-commerce / D2C Brand': 'E-commerce & D2C',
    'Coaching / EdTech / Agency': 'Coaching, education & agencies',
    'Local Service / Retail / Other': 'Local service, retail & other'
  };
  const focuses = {
    "Getting cheap leads that don't pick up or convert": 'Better-quality enquiries',
    'High ad spend with poor ROI / ROAS': 'A better return on your ad spend',
    'Not getting enough consistent leads or sales': 'More consistent leads & sales',
    'Just exploring or researching options': 'Explore the right approach for your business'
  };
  const timings = {
    'Immediately (Within 7 days)': 'Within the next 7 days',
    'This month (15-30 days)': 'This month · 15–30 days',
    'In 1-3 months': 'In 1–3 months',
    'Just checking prices / No timeline': 'Exploring · no set timeline'
  };
  const hasBrief = !!(category || challenge || timing);
  show('ty-brief-details', hasBrief);
  for (const [key, text] of [['category', categories[category] || category],
    ['focus', focuses[challenge] || challenge], ['timing', timings[timing] || timing]]) {
    show('ty-brief-' + key + '-row', !!text);
    set('ty-brief-' + key, text);
  }
  if (hasBrief) {
    set('ty-brief-eyebrow', 'Your review brief');
    set('ty-brief-title', 'A conversation built around your business.');
    set('ty-brief-note', status === 'received'
      ? 'Based on the details you shared in your form.'
      : 'From your answers in this browser. Send them on WhatsApp to confirm they reach us.');
    if (status === 'received' && focuses[challenge]) {
      const details = {
        "Getting cheap leads that don't pick up or convert": 'We’ll review your answers with a focus on reaching people who are more likely to respond and buy.',
        'High ad spend with poor ROI / ROAS': 'We’ll review your answers with a focus on where your ad spend could work harder.',
        'Not getting enough consistent leads or sales': 'We’ll review your answers with a focus on building a more consistent flow of enquiries.',
        'Just exploring or researching options': 'We’ll review your answers and explore which approach could suit your business.'
      };
      set('ty-step-1-detail', details[challenge]);
    }
  }

  const summary = [
    ['Name', fullName], ['WhatsApp', validPhone ? '+' + phone : ''],
    ['Business category', category], ['Main challenge', challenge], ['Start timeline', timing],
    ['Website', value(answers.website, 2048)], ['Instagram', value(answers.instagram, 40)]
  ].filter((item) => item[1]);
  const message = summary.length
    ? 'Hi Aarambh Agency, I filled out your form:\n' + summary.map(([label, text]) => label + ': ' + text).join('\n')
    : 'Hi Aarambh Agency, I would like a free 30-minute review of my Facebook and Instagram ads.';
  document.getElementById('thankyou-wa-btn').href = 'https://wa.me/917016160667?text=' + encodeURIComponent(message);
})();
