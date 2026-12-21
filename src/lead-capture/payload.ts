import {
  BUSINESS_CATEGORY_BY_ID, PAIN_POINT_BY_ID, START_TIMELINE_BY_ID,
  calculateLeadScore, type Qualification
} from './leadScoring';
import type { MetaTracking, Utms } from './metaTracking';
import { isMetaAdVisit } from './adAttribution';

export type AnswerValue = string | number | boolean | string[] | null;
export type FormAnswer = {
  question_id: string;
  label: string;
  type: string;
  value: AnswerValue;
  display_value: string | string[] | null;
};

export type FormSubmission = {
  schema_version: 2;
  form_id: string;
  form_version: string;
  form_location?: 'top' | 'main';
  is_meta_ad_lead: boolean;
  send_meta_events: boolean;
  lead_session_id: string;
  revision: number;
  status: 'partial' | 'complete';
  step_id: string;
  submitted_at: string;
  landing_page_url: string;
  referrer_url: string | null;
  visitor_context?: {
    client_ip_address: string | null;
    client_user_agent: string;
    signature: string;
  };
  contact: { full_name: string; phone_e164: string };
  answers: FormAnswer[];
  scoring: {
    lead_score: number;
    lead_tier: string;
    is_qualified: boolean;
  } | null;
  meta_capi_data?: {
    external_id: string | null;
    step1_lead_event_id: string | null;
    step2_qualified_event_id: string | null;
    fbclid: string | null;
    fbc: string | null;
    fbp: string | null;
    client_ip_address: string | null;
    client_user_agent: string;
    event_source_url: string;
  };
  utms?: Utms;
};

function reverseChoices(choices: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(choices).map(([id, label]) => [label, id]));
}
const CATEGORY_IDS = reverseChoices(BUSINESS_CATEGORY_BY_ID);
const PAIN_IDS = reverseChoices(PAIN_POINT_BY_ID);
const TIMELINE_IDS = reverseChoices(START_TIMELINE_BY_ID);

function answer(question_id: string, label: string, type: string, value: string,
  display_value = value): FormAnswer {
  return { question_id, label, type, value, display_value };
}

export function answersFromQualification(qualification: Qualification): FormAnswer[] {
  const answers: FormAnswer[] = [];
  if (qualification.business_category) answers.push(answer(
    'business_category', 'Business category', 'single_select',
    CATEGORY_IDS[qualification.business_category], qualification.business_category
  ));
  if (qualification.pain_point) answers.push(answer(
    'pain_point', 'What is your biggest challenge?', 'single_select',
    PAIN_IDS[qualification.pain_point], qualification.pain_point
  ));
  if (qualification.start_timeline) answers.push(answer(
    'start_timeline', 'How soon do you want to start?', 'single_select',
    TIMELINE_IDS[qualification.start_timeline], qualification.start_timeline
  ));
  if (qualification.website) answers.push(answer(
    'website', 'Business Website', 'url', qualification.website
  ));
  if (qualification.instagram) answers.push(answer(
    'instagram', 'Business Instagram @handle', 'text', qualification.instagram
  ));
  return answers;
}

type LeadInput = {
  sessionId: string;
  step1EventId: string;
  qualifiedEventId: string | null;
  fullName: string;
  phone: string;
  qualification: Qualification;
  meta: MetaTracking;
  clientIp: string | null;
};

function buildSnapshot(input: LeadInput, formVersion: string, revision: number,
  status: FormSubmission['status'], stepId: string): FormSubmission {
  const complete = status === 'complete';
  const eligible = isMetaAdVisit(input.meta.utms);
  return {
    schema_version: 2,
    is_meta_ad_lead: eligible,
    send_meta_events: eligible,
    form_id: 'meta_ads_landing',
    form_version: formVersion,
    lead_session_id: input.sessionId,
    revision,
    status,
    step_id: stepId,
    submitted_at: new Date().toISOString(),
    landing_page_url: input.meta.event_source_url,
    referrer_url: input.meta.referrer_url,
    contact: {
      full_name: input.fullName.trim(),
      phone_e164: `+91${input.phone}`
    },
    answers: revision === 1 ? [] : answersFromQualification(input.qualification),
    scoring: calculateLeadScore({
      fullName: input.fullName,
      phone: input.phone,
      qualification: revision > 1 ? input.qualification : {
        business_category: null, pain_point: null, start_timeline: null,
        website: null, instagram: null
      }
    }),
    meta_capi_data: {
      external_id: eligible ? input.meta.external_id : null,
      step1_lead_event_id: eligible ? input.step1EventId : null,
      step2_qualified_event_id: eligible && complete ? input.qualifiedEventId : null,
      fbclid: eligible ? input.meta.fbclid : null,
      fbc: eligible ? input.meta.fbc : null,
      fbp: eligible ? input.meta.fbp : null,
      client_ip_address: input.clientIp,
      client_user_agent: input.meta.client_user_agent,
      event_source_url: input.meta.event_source_url
    },
    utms: input.meta.utms
  };
}

export function buildLeadPayload(input: LeadInput & {
  stage: 'step_1_partial' | 'step_2_completed';
}): FormSubmission {
  const complete = input.stage === 'step_2_completed';
  return buildSnapshot(input, '1', complete ? 2 : 1,
    complete ? 'complete' : 'partial', complete ? 'qualification' : 'contact');
}

export function buildProgressivePayload(input: LeadInput & {
  revision: number;
  status: FormSubmission['status'];
  stepId: string;
}): FormSubmission {
  return buildSnapshot(input, '2', input.revision, input.status, input.stepId);
}
