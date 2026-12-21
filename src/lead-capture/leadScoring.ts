export type Qualification = {
  business_category: string | null;
  pain_point: string | null;
  start_timeline: string | null;
  website: string | null;
  instagram: string | null;
};

export type LeadTier = 'Tier A - Hot SQL' | 'Tier B - Warm MQL' | 'Tier C - Low Intent';

export type LeadScore = {
  lead_score: number;
  lead_tier: LeadTier;
  is_qualified: boolean;
};

export const BUSINESS_CATEGORY_BY_ID = {
  healthcare: 'Clinic / Doctor / Healthcare',
  real_estate: 'Real Estate / Construction',
  ecommerce: 'E-commerce / D2C Brand',
  coaching: 'Coaching / EdTech / Agency',
  local_service: 'Local Service / Retail / Other'
} as const;
export const BUSINESS_CATEGORIES = Object.values(BUSINESS_CATEGORY_BY_ID);

export const PAIN_POINT_BY_ID = {
  poor_lead_quality: "Getting cheap leads that don't pick up or convert",
  poor_ad_roi: 'High ad spend with poor ROI / ROAS',
  inconsistent_leads: 'Not getting enough consistent leads or sales',
  exploring: 'Just exploring or researching options'
} as const;
export const PAIN_POINTS = Object.values(PAIN_POINT_BY_ID);

export const START_TIMELINE_BY_ID = {
  within_7_days: 'Immediately (Within 7 days)',
  this_month: 'This month (15-30 days)',
  one_to_three_months: 'In 1-3 months',
  no_timeline: 'Just checking prices / No timeline'
} as const;
export const START_TIMELINES = Object.values(START_TIMELINE_BY_ID);

export function normaliseIndianPhone(value: string): string {
  let digits = value.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2);
  return digits.slice(0, 10);
}

export function calculateLeadScore(data: {
  fullName: string;
  phone: string;
  qualification: Qualification;
}): LeadScore {
  const { fullName, phone, qualification } = data;
  let score = fullName.trim().length >= 2 && /^[6-9]\d{9}$/.test(phone) ? 15 : 0;

  switch (qualification.start_timeline) {
    case 'Immediately (Within 7 days)': score += 30; break;
    case 'This month (15-30 days)': score += 20; break;
    case 'In 1-3 months': score += 10; break;
  }

  switch (qualification.pain_point) {
    case "Getting cheap leads that don't pick up or convert":
    case 'High ad spend with poor ROI / ROAS': score += 25; break;
    case 'Not getting enough consistent leads or sales': score += 15; break;
  }

  switch (qualification.business_category) {
    case 'Clinic / Doctor / Healthcare':
    case 'Real Estate / Construction':
    case 'E-commerce / D2C Brand':
    case 'Coaching / EdTech / Agency': score += 15; break;
    case 'Local Service / Retail / Other': score += 5; break;
  }

  if (qualification.website && qualification.instagram) score += 15;
  else if (qualification.website || qualification.instagram) score += 10;

  score = Math.min(100, score);
  const lead_tier: LeadTier = score >= 80
    ? 'Tier A - Hot SQL'
    : score >= 50 ? 'Tier B - Warm MQL' : 'Tier C - Low Intent';
  return { lead_score: score, lead_tier, is_qualified: score >= 80 };
}
