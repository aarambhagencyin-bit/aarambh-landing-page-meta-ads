import type { Qualification } from './leadScoring';

// This measures answered details, not delivery or eligibility for the call.
export function formProgress(input: { fullName: string; phone: string; qualification: Qualification }) {
  const { fullName, phone, qualification } = input;
  const completed = [
    fullName.trim().length >= 2,
    /^[6-9]\d{9}$/.test(phone),
    Boolean(qualification.business_category),
    Boolean(qualification.pain_point),
    Boolean(qualification.start_timeline),
    Boolean(qualification.website),
    Boolean(qualification.instagram)
  ].filter(Boolean).length;
  return { completed, total: 7, remaining: 7 - completed, percent: Math.round(completed / 7 * 100) };
}
