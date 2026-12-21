import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  BUSINESS_CATEGORIES, PAIN_POINTS, START_TIMELINES,
  calculateLeadScore, normaliseIndianPhone, type Qualification
} from './leadScoring';
import { captureMetaTracking, fireStep1LeadEvent, type MetaTracking } from './metaTracking';
import { flushPendingWebhooks, sendWebhook, type DeliveryResult } from './webhook';
import { buildLeadPayload, type FormSubmission } from './payload';
import { confirmationStatus, redirectToThankYou } from './confirmation';
import { formProgress } from './formProgress';
import { isMetaAdVisit } from './adAttribution';

const EMPTY_QUALIFICATION: Qualification = {
  business_category: null, pain_point: null, start_timeline: null,
  website: null, instagram: null
};
const CHALLENGE_LABELS = ['Leads don’t respond or convert', 'Low return on ad spend', 'Not enough enquiries or sales', 'Exploring my options'];
const TIMELINE_LABELS = ['Within 7 days', 'This month', 'In 1–3 months', 'Just exploring'];

type SessionIds = { session: string; step1Event: string };

function uuidV4(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function normaliseWebsite(value: string): string | null {
  const raw = value.trim();
  if (!raw) return null;
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(candidate);
    return ['http:', 'https:'].includes(url.protocol) && url.hostname.includes('.') ? url.href : null;
  } catch { return null; }
}

function normaliseInstagram(value: string): string | null {
  const handle = value.trim().replace(/^@/, '');
  return handle ? `@${handle}` : null;
}

function Spinner() {
  return <span aria-hidden="true" className="inline-block h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-white border-t-transparent" />;
}

function ButtonArrow() {
  return (
    <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default function LeadCaptureForm({ location }: { location: 'top' | 'main' }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [qualification, setQualification] = useState<Qualification>(EMPTY_QUALIFICATION);
  const [websiteText, setWebsiteText] = useState('');
  const [instagramText, setInstagramText] = useState('');
  const [busy, setBusy] = useState(false);
  const [savingStepOne, setSavingStepOne] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [needsWhatsApp, setNeedsWhatsApp] = useState(false);
  const tracking = useRef<MetaTracking | null>(null);
  const ids = useRef<SessionIds | null>(null);
  const browserLeadSent = useRef(false);
  const stepOneDelivery = useRef<Promise<DeliveryResult> | null>(null);
  const stepOnePayload = useRef<FormSubmission | null>(null);
  const stepTwoPayload = useRef<FormSubmission | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step !== 2) return;
    // Start the new step at its introduction, rather than leaving the visitor
    // at the old Continue button's position halfway down the new questions.
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [step]);

  useEffect(() => {
    tracking.current = captureMetaTracking();
    void flushPendingWebhooks();
    const onOnline = () => { void flushPendingWebhooks(); };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, []);

  function buildPayload(stage: 'step_1_partial' | 'step_2_completed', answers: Qualification,
    qualifiedEventId: string | null): FormSubmission {
    const meta = captureMetaTracking();
    tracking.current = meta;
    const session = ids.current;
    if (!session) throw new Error('Lead session has not started');
    return { ...buildLeadPayload({
      stage, sessionId: session.session, step1EventId: session.step1Event,
      qualifiedEventId, fullName, phone, qualification: answers, meta, clientIp: null
    }), form_location: location };
  }

  function startLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || stepOneDelivery.current) return;
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Enter a valid 10-digit Indian WhatsApp number.');
      return;
    }
    setError('');
    if (!ids.current) {
      ids.current = { session: uuidV4(), step1Event: uuidV4() };
      tracking.current = captureMetaTracking();
    }
    const payload = buildPayload('step_1_partial', EMPTY_QUALIFICATION, null);
    stepOnePayload.current = payload;
    setStep(2);
    saveContactDetails(payload);
  }

  function saveContactDetails(payload: FormSubmission) {
    setSavingStepOne(true);
    setNeedsWhatsApp(false);
    setNotice('Saving your contact details…');
    stepOneDelivery.current = sendWebhook(payload);
    void stepOneDelivery.current.then((result) => {
      setSavingStepOne(false);
      setNotice('');
      setNeedsWhatsApp(!result.delivered);
      if (result.error) setError(result.error.message);
      if (result.delivered) confirmBrowserLead();
    });
  }

  function confirmBrowserLead() {
    if (!browserLeadSent.current && ids.current) {
      browserLeadSent.current = fireStep1LeadEvent(ids.current.step1Event, tracking.current || captureMetaTracking());
    }
  }

  async function finishLead(skip: boolean) {
    if (busy) return;
    setError('');
    const website = normaliseWebsite(websiteText);
    const instagram = normaliseInstagram(instagramText);
    const validInstagram = !instagram || /^@[a-zA-Z0-9._]{1,30}$/.test(instagram);
    if (!skip) {
      if (websiteText.trim() && !website) {
        setError('Enter a valid business website, or leave it empty.');
        return;
      }
      if (!validInstagram) {
        setError('Enter an Instagram @handle, or leave it empty.');
        return;
      }
    }
    // Skipping extra questions keeps valid details already shared. It must not
    // erase answers or block submission on an unfinished optional link.
    const answers = { ...qualification, website, instagram: validInstagram ? instagram : null };
    setBusy(true);
    setNotice('Saving your details…');
    try {
      const stepOneResult = stepOneDelivery.current
        ? await stepOneDelivery.current : { delivered: false, queued: false };
      if (stepOneResult.error) {
        setError(stepOneResult.error.message);
        setNeedsWhatsApp(true);
        return;
      }
      if (!stepOneResult.delivered) {
        setError('Your contact details are still waiting to be saved. Please retry before finishing.');
        setNeedsWhatsApp(true);
        return;
      }
      if (!stepTwoPayload.current) {
        const score = calculateLeadScore({ fullName, phone, qualification: answers });
        const qualifiedEventId = score.lead_score >= 80 ? uuidV4() : null;
        stepTwoPayload.current = buildPayload('step_2_completed', answers, qualifiedEventId);
      }
      const payload = stepTwoPayload.current;
      const stepTwoResult = await sendWebhook(payload);
      if (stepTwoResult.error) {
        setError(stepTwoResult.error.message);
        setNeedsWhatsApp(true);
        return;
      }
      if (stepTwoResult.delivered) confirmBrowserLead();
      redirectToThankYou({
        status: confirmationStatus(stepOneResult, stepTwoResult),
        is_meta_ad_lead: isMetaAdVisit((tracking.current || captureMetaTracking()).utms),
        full_name: fullName.trim(), phone_e164: `91${phone}`, qualification: answers
      });
    } catch {
      redirectToThankYou({
        status: 'failed', is_meta_ad_lead: isMetaAdVisit((tracking.current || captureMetaTracking()).utms), full_name: fullName.trim(),
        phone_e164: `91${phone}`, qualification: answers
      });
    } finally {
      setBusy(false);
    }
  }

  const whatsAppUrl = `https://wa.me/917016160667?text=${encodeURIComponent(
    `Hi Aarambh Agency, I filled out your form. My name is ${fullName.trim()} and my number is +91${phone}.`
  )}`;
  const instagram = normaliseInstagram(instagramText);
  const progress = formProgress({ fullName, phone, qualification: {
    ...qualification,
    website: normaliseWebsite(websiteText),
    instagram: instagram && /^@[a-zA-Z0-9._]{1,30}$/.test(instagram) ? instagram : null
  } });

  return (
    <div className="lead-capture-root" data-form-location={location}>
      <div className="form-header">
        <h2 ref={heading} tabIndex={-1} id={`${location}-form-heading`} className="form-title">{step === 1
          ? <>Book your <mark className="marketing-highlight">free ads review</mark></>
          : 'Help us prepare your call'}</h2>
        <p className="form-subtitle">{step === 1
          ? 'A free 30-minute call. We’ll contact you within 1 working day.'
          : 'These details help us understand your business and prepare your call. All fields are optional.'}</p>
      </div>

      <div className="form-progress-wrap">
        <div className="progress-info">
          <span>Step {step} of 2</span>
          <span className="form-progress-percent">{progress.percent}% added</span>
        </div>
        <div className="progress-track" role="progressbar" aria-label="Form details answered"
          aria-valuenow={progress.percent} aria-valuemin={0} aria-valuemax={100}
          aria-valuetext={`${progress.completed} of ${progress.total} details answered; ${progress.remaining} remaining. Optional details may be skipped.`}>
          <div className="progress-bar" style={{ width: `${progress.percent}%` }} />
        </div>
        {step === 2 && <p className="form-progress-summary" aria-live="polite" aria-atomic="true">
          {progress.remaining ? `${progress.completed} of ${progress.total} details added · optional` : 'Ready to send'}
        </p>}
      </div>

      {step === 1 ? (
        <form className="multi-step-form" onSubmit={startLead} noValidate>
          <div className="form-step active">
            <div className="input-group">
              <label className="step-field-label" htmlFor={`${location}-full-name`}>Full name <span className="required">*</span></label>
              <input id={`${location}-full-name`} className="form-input" type="text" name="fullName" autoComplete="name" required
                placeholder="Your name" value={fullName} onChange={(event) => setFullName(event.target.value)} />
            </div>
            <div className="input-group">
              <label className="step-field-label" htmlFor={`${location}-phone`}>WhatsApp number <span className="required">*</span></label>
              <div className="phone-input-wrap">
                <span className="phone-prefix" aria-label="Country code India">+91</span>
                <input id={`${location}-phone`} className="form-input phone-field" type="tel" name="phone" autoComplete="tel-national" required
                  inputMode="numeric" placeholder="98765 43210" value={phone}
                  onChange={(event) => setPhone(normaliseIndianPhone(event.target.value))} />
              </div>
            </div>
            {error && <p className="mb-3 text-sm form-error" role="alert">{error}</p>}
            <button className="btn btn-cta btn-submit flex w-full items-center justify-center gap-2" type="submit" disabled={busy}>
              {busy && <Spinner />} <span className="btn-label">Continue</span><ButtonArrow />
            </button>
            <p className="field-note form-consent">By continuing, you agree we may save your details and contact you about this enquiry. <a className="underline" href="privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a></p>
          </div>
        </form>
      ) : (
        <form className="multi-step-form" onSubmit={(event) => { event.preventDefault(); void finishLead(false); }} noValidate>
          <div className="form-step active">
            <div className="input-group">
              <label className="step-field-label" htmlFor={`${location}-category`}>Business category</label>
              <select id={`${location}-category`} className="form-input" value={qualification.business_category || ''}
                onChange={(event) => setQualification({ ...qualification, business_category: event.target.value || null })}>
                <option value="">Select your business category</option>
                {BUSINESS_CATEGORIES.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </div>
            <div className="input-group">
              <label className="step-field-label" htmlFor={`${location}-challenge`}>What is your biggest challenge?</label>
              <select id={`${location}-challenge`} className="form-input" value={qualification.pain_point || ''}
                onChange={(event) => setQualification({ ...qualification, pain_point: event.target.value || null })}>
                <option value="">Select your main challenge</option>
                {PAIN_POINTS.map((value, index) => <option key={value} value={value}>{CHALLENGE_LABELS[index]}</option>)}
              </select>
            </div>
            <div className="input-group">
              <label className="step-field-label" htmlFor={`${location}-timeline`}>How soon do you want to start?</label>
              <select id={`${location}-timeline`} className="form-input" value={qualification.start_timeline || ''}
                onChange={(event) => setQualification({ ...qualification, start_timeline: event.target.value || null })}>
                <option value="">Select a start time</option>
                {START_TIMELINES.map((value, index) => <option key={value} value={value}>{TIMELINE_LABELS[index]}</option>)}
              </select>
            </div>
            <div className="form-online-fields grid grid-cols-1 gap-x-5 sm:grid-cols-2">
              <div className="input-group">
                <label className="step-field-label" htmlFor={`${location}-website`}>Business website</label>
                <input id={`${location}-website`} className="form-input" type="text" inputMode="url" placeholder="yourbusiness.com"
                  value={websiteText} onChange={(event) => setWebsiteText(event.target.value)} />
              </div>
              <div className="input-group">
                <label className="step-field-label" htmlFor={`${location}-instagram`}>Instagram handle</label>
                <div className="phone-input-wrap">
                  <span className="phone-prefix" aria-hidden="true">@</span>
                  <input id={`${location}-instagram`} className="form-input phone-field" type="text" placeholder="yourbusiness"
                    value={instagramText.replace(/^@/, '')} onChange={(event) => setInstagramText(event.target.value.replace(/^@/, ''))} />
                </div>
              </div>
            </div>
            {error && <p className="mb-3 text-sm form-error" role="alert">{error}</p>}
            <button className="btn btn-cta btn-submit flex w-full items-center justify-center gap-2" type="submit" disabled={busy || savingStepOne}>
              {(busy || savingStepOne) && <Spinner />} <span className="btn-label">Book My Free Call</span><ButtonArrow />
            </button>
            <button className="form-skip-action text-sm font-semibold form-muted underline disabled:opacity-50" type="button"
              onClick={() => { void finishLead(true); }} disabled={busy || savingStepOne}>Skip &amp; Finish</button>
          </div>
        </form>
      )}

      {notice && <p className="mt-4 text-center text-sm form-muted" role="status" aria-live="polite">{notice}</p>}
      {needsWhatsApp && <div className="form-delivery-actions">
        <button className="btn btn-retry" type="button" disabled={busy || savingStepOne}
          onClick={() => { if (busy || savingStepOne) return;
            if (stepTwoPayload.current) void finishLead(true);
            else if (stepOnePayload.current) saveContactDetails(stepOnePayload.current); }}>
          {stepTwoPayload.current ? 'Retry saving submitted details' : 'Retry saving contact details'}
        </button>
        <a className="btn btn-wa" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
      </div>}
    </div>
  );
}
