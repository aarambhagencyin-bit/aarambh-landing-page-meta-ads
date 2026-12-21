import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  BUSINESS_CATEGORIES, PAIN_POINTS, START_TIMELINES,
  calculateLeadScore, normaliseIndianPhone, type Qualification
} from './leadScoring';
import { captureMetaTracking, fetchClientIp, fireStep1LeadEvent, type MetaTracking } from './metaTracking';
import { flushPendingWebhooks, sendWebhook, type DeliveryResult } from './webhook';
import { buildLeadPayload, type FormSubmission } from './payload';
import { confirmationStatus, redirectToThankYou } from './confirmation';
import { formProgress } from './formProgress';
import { isMetaAdVisit } from './adAttribution';

const EMPTY_QUALIFICATION: Qualification = {
  business_category: null, pain_point: null, start_timeline: null,
  website: null, instagram: null
};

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
  return <span aria-hidden="true" className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />;
}

function OptionCard({ value, selected, onClick }: {
  value: string; selected: boolean; onClick: () => void;
}) {
  return (
    <button type="button" className={`btn-option ${selected ? 'selected' : ''}`} aria-pressed={selected} onClick={onClick}>
      <span className="opt-label">{value}</span>
      <span aria-hidden="true" className="ml-3 text-lg">{selected ? '✓' : '○'}</span>
    </button>
  );
}

export default function LeadCaptureForm({ location }: { location: 'top' | 'main' }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [botField, setBotField] = useState('');
  const [qualification, setQualification] = useState<Qualification>(EMPTY_QUALIFICATION);
  const [websiteText, setWebsiteText] = useState('');
  const [instagramText, setInstagramText] = useState('');
  const [busy, setBusy] = useState(false);
  const [savingStepOne, setSavingStepOne] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [needsWhatsApp, setNeedsWhatsApp] = useState(false);
  const [clientIp, setClientIp] = useState<string | null>(null);
  const tracking = useRef<MetaTracking | null>(null);
  const ids = useRef<SessionIds | null>(null);
  const stepOneDelivery = useRef<Promise<DeliveryResult> | null>(null);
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
    setClientIp(tracking.current.client_ip_address);
    void fetchClientIp().then(setClientIp);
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
      qualifiedEventId, fullName, phone, qualification: answers, meta, clientIp
    }), form_location: location };
  }

  function startLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || stepOneDelivery.current) return;
    if (botField.trim()) {
      window.location.assign('thank-you.html');
      return;
    }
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
      fireStep1LeadEvent(ids.current.step1Event, tracking.current);
    }
    const payload = buildPayload('step_1_partial', EMPTY_QUALIFICATION, null);
    setStep(2);
    setSavingStepOne(true);
    setNotice('Saving your contact details…');
    stepOneDelivery.current = sendWebhook(payload);
    void stepOneDelivery.current.then((result) => {
      setSavingStepOne(false);
      setNotice(result.delivered ? '' : 'We could not reach the CRM yet. You can also message us on WhatsApp.');
      if (!result.delivered) setNeedsWhatsApp(true);
    });
  }

  async function finishLead(skip: boolean) {
    if (busy) return;
    setError('');
    let answers = EMPTY_QUALIFICATION;
    if (!skip) {
      const website = normaliseWebsite(websiteText);
      if (websiteText.trim() && !website) {
        setError('Enter a valid business website, or leave it empty.');
        return;
      }
      const instagram = normaliseInstagram(instagramText);
      if (instagram && !/^@[a-zA-Z0-9._]{1,30}$/.test(instagram)) {
        setError('Enter an Instagram @handle, or leave it empty.');
        return;
      }
      answers = { ...qualification, website, instagram };
    }
    setBusy(true);
    setNotice('Saving your details…');
    try {
      const stepOneResult = stepOneDelivery.current
        ? await stepOneDelivery.current : { delivered: false, queued: false };
      const score = calculateLeadScore({ fullName, phone, qualification: answers });
      const qualifiedEventId = score.lead_score >= 80 ? uuidV4() : null;
      const payload = buildPayload('step_2_completed', answers, qualifiedEventId);
      const stepTwoResult = await sendWebhook(payload);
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
      <div className="form-header text-center">
        <h2 ref={heading} tabIndex={-1} id={`${location}-form-heading`} className="form-title">{step === 1 ? "Let's get you more customers" : 'Make your free review count'}</h2>
        <p className="form-subtitle">{step === 1
          ? 'Share your name and WhatsApp number. We will call you within 1 working day.'
          : 'A few more answers help us prepare advice for your business, before we call.'}</p>
      </div>

      <div className="form-progress-wrap">
        <div className="progress-info">
          <span>Step {step} of 2</span>
          <span className="form-progress-percent">{progress.percent}% complete</span>
        </div>
        <div className="progress-track" role="progressbar" aria-label="Form details answered"
          aria-valuenow={progress.percent} aria-valuemin={0} aria-valuemax={100}
          aria-valuetext={`${progress.completed} of ${progress.total} details answered; ${progress.remaining} remaining. Optional details may be skipped.`}>
          <div className="progress-bar" style={{ width: `${progress.percent}%` }} />
        </div>
        <p className="form-progress-summary" aria-live="polite" aria-atomic="true">
          {progress.completed} of {progress.total} details answered
          <span aria-hidden="true"> · </span>
          {progress.remaining ? `${progress.remaining} left` : 'Ready to send'}
        </p>
      </div>

      {step === 2 && <aside className="form-completion-note">
        <strong>Don't miss the chance to get specific advice.</strong>
        <p>Your business, biggest challenge and start timeline help us focus the free call on what matters to you.
          Add your website or Instagram so we can see your current marketing, too.</p>
        <p className="form-completion-optional">These details are optional. Share what you know—you can still finish without all 7.</p>
      </aside>}

      {step === 1 ? (
        <form className="multi-step-form" onSubmit={startLead} noValidate>
          <div className="form-step active">
            <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
              <label htmlFor={`${location}-fax`}>Leave this blank</label>
              <input id={`${location}-fax`} name="company_fax_hp" type="text" autoComplete="off"
                tabIndex={-1} value={botField} onChange={(event) => setBotField(event.target.value)} />
            </div>
            <p className="step-question">See what Meta ads can do for your business.</p>
            <p className="step-hint">Takes about 30 seconds. First, how can we reach you?</p>
            <div className="input-group">
              <label className="step-field-label" htmlFor={`${location}-full-name`}>Full name <span className="required">*</span></label>
              <input id={`${location}-full-name`} className="form-input" type="text" name="fullName" autoComplete="off" required
                placeholder="Your name" value={fullName} onChange={(event) => setFullName(event.target.value)} />
            </div>
            <div className="input-group">
              <label className="step-field-label" htmlFor={`${location}-phone`}>WhatsApp number <span className="required">*</span></label>
              <div className="phone-input-wrap">
                <span className="phone-prefix" aria-label="Country code India">+91</span>
                <input id={`${location}-phone`} className="form-input phone-field" type="tel" name="phone" autoComplete="off" required
                  inputMode="numeric" placeholder="98765 43210" value={phone}
                  onChange={(event) => setPhone(normaliseIndianPhone(event.target.value))} />
              </div>
              <p className="field-note">By continuing, you agree we may save your details and contact you about this enquiry. <a className="underline" href="privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a></p>
            </div>
            {error && <p className="mb-3 text-sm form-error" role="alert">{error}</p>}
            <button className="btn btn-cta btn-submit flex w-full items-center justify-center gap-2" type="submit" disabled={busy}>
              {busy && <Spinner />} Continue →
            </button>
          </div>
        </form>
      ) : (
        <form className="multi-step-form" onSubmit={(event) => { event.preventDefault(); void finishLead(false); }} noValidate>
          <div className="form-step active">
            <div className="input-group">
              <label className="step-field-label" htmlFor={`${location}-category`}>Business category <span className="optional-tag">(optional)</span></label>
              <select id={`${location}-category`} className="form-input" value={qualification.business_category || ''}
                onChange={(event) => setQualification({ ...qualification, business_category: event.target.value || null })}>
                <option value="">Select your business category</option>
                {BUSINESS_CATEGORIES.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </div>
            <fieldset className="step-fieldset mb-5">
              <legend className="step-field-label">What is your biggest challenge? <span className="optional-tag">(optional)</span></legend>
              <div className="options-grid--compact grid grid-cols-1 gap-2 sm:grid-cols-2">
                {PAIN_POINTS.map((value) => <OptionCard key={value} value={value}
                  selected={qualification.pain_point === value}
                  onClick={() => setQualification({ ...qualification,
                    pain_point: qualification.pain_point === value ? null : value })} />)}
              </div>
            </fieldset>
            <fieldset className="step-fieldset mb-5">
              <legend className="step-field-label">How soon do you want to start? <span className="optional-tag">(optional)</span></legend>
              <div className="options-grid--compact grid grid-cols-1 gap-2 sm:grid-cols-2">
                {START_TIMELINES.map((value) => <OptionCard key={value} value={value}
                  selected={qualification.start_timeline === value}
                  onClick={() => setQualification({ ...qualification,
                    start_timeline: qualification.start_timeline === value ? null : value })} />)}
              </div>
            </fieldset>
            <div className="grid grid-cols-1 gap-x-3 sm:grid-cols-2">
              <div className="input-group">
                <label className="step-field-label" htmlFor={`${location}-website`}>Business Website <span className="optional-tag">(Optional)</span></label>
                <input id={`${location}-website`} className="form-input" type="text" inputMode="url" placeholder="yourbusiness.com"
                  value={websiteText} onChange={(event) => setWebsiteText(event.target.value)} />
              </div>
              <div className="input-group">
                <label className="step-field-label" htmlFor={`${location}-instagram`}>Business Instagram @handle <span className="optional-tag">(Optional)</span></label>
                <div className="phone-input-wrap">
                  <span className="phone-prefix" aria-hidden="true">@</span>
                  <input id={`${location}-instagram`} className="form-input phone-field" type="text" placeholder="yourbusiness"
                    value={instagramText.replace(/^@/, '')} onChange={(event) => setInstagramText(event.target.value.replace(/^@/, ''))} />
                </div>
              </div>
            </div>
            {error && <p className="mb-3 text-sm form-error" role="alert">{error}</p>}
            <button className="btn btn-cta btn-submit flex w-full items-center justify-center gap-2" type="submit" disabled={busy || savingStepOne}>
              {(busy || savingStepOne) && <Spinner />} Get My Free Plan
            </button>
            <button className="mt-3 w-full text-center text-sm font-semibold form-muted underline disabled:opacity-50" type="button"
              onClick={() => { void finishLead(true); }} disabled={busy || savingStepOne}>Skip &amp; Finish</button>
          </div>
        </form>
      )}

      {notice && <p className="mt-4 text-center text-sm form-muted" role="status" aria-live="polite">{notice}</p>}
      {needsWhatsApp && <a className="btn btn-wa mt-3 flex w-full justify-center" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>}
    </div>
  );
}
