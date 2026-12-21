"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/lead-capture/serverHelpers.ts
var serverHelpers_exports = {};
__export(serverHelpers_exports, {
  BUSINESS_CATEGORIES: () => BUSINESS_CATEGORIES,
  BUSINESS_CATEGORY_BY_ID: () => BUSINESS_CATEGORY_BY_ID,
  PAIN_POINTS: () => PAIN_POINTS,
  PAIN_POINT_BY_ID: () => PAIN_POINT_BY_ID,
  START_TIMELINES: () => START_TIMELINES,
  START_TIMELINE_BY_ID: () => START_TIMELINE_BY_ID,
  calculateLeadScore: () => calculateLeadScore,
  isMetaAdVisit: () => isMetaAdVisit,
  normaliseIndianPhone: () => normaliseIndianPhone
});
module.exports = __toCommonJS(serverHelpers_exports);

// src/lead-capture/leadScoring.ts
var BUSINESS_CATEGORY_BY_ID = {
  healthcare: "Clinic / Doctor / Healthcare",
  real_estate: "Real Estate / Construction",
  ecommerce: "E-commerce / D2C Brand",
  coaching: "Coaching / EdTech / Agency",
  local_service: "Local Service / Retail / Other"
};
var BUSINESS_CATEGORIES = Object.values(BUSINESS_CATEGORY_BY_ID);
var PAIN_POINT_BY_ID = {
  poor_lead_quality: "Getting cheap leads that don't pick up or convert",
  poor_ad_roi: "High ad spend with poor ROI / ROAS",
  inconsistent_leads: "Not getting enough consistent leads or sales",
  exploring: "Just exploring or researching options"
};
var PAIN_POINTS = Object.values(PAIN_POINT_BY_ID);
var START_TIMELINE_BY_ID = {
  within_7_days: "Immediately (Within 7 days)",
  this_month: "This month (15-30 days)",
  one_to_three_months: "In 1-3 months",
  no_timeline: "Just checking prices / No timeline"
};
var START_TIMELINES = Object.values(START_TIMELINE_BY_ID);
function normaliseIndianPhone(value) {
  let digits = value.replace(/\D/g, "");
  if (digits.length > 10 && digits.startsWith("91")) digits = digits.slice(2);
  return digits.slice(0, 10);
}
function calculateLeadScore(data) {
  const { fullName, phone, qualification } = data;
  let score = fullName.trim().length >= 2 && /^[6-9]\d{9}$/.test(phone) ? 15 : 0;
  switch (qualification.start_timeline) {
    case "Immediately (Within 7 days)":
      score += 30;
      break;
    case "This month (15-30 days)":
      score += 20;
      break;
    case "In 1-3 months":
      score += 10;
      break;
  }
  switch (qualification.pain_point) {
    case "Getting cheap leads that don't pick up or convert":
    case "High ad spend with poor ROI / ROAS":
      score += 25;
      break;
    case "Not getting enough consistent leads or sales":
      score += 15;
      break;
  }
  switch (qualification.business_category) {
    case "Clinic / Doctor / Healthcare":
    case "Real Estate / Construction":
    case "E-commerce / D2C Brand":
    case "Coaching / EdTech / Agency":
      score += 15;
      break;
    case "Local Service / Retail / Other":
      score += 5;
      break;
  }
  if (qualification.website && qualification.instagram) score += 15;
  else if (qualification.website || qualification.instagram) score += 10;
  score = Math.min(100, score);
  const lead_tier = score >= 80 ? "Tier A - Hot SQL" : score >= 50 ? "Tier B - Warm MQL" : "Tier C - Low Intent";
  return { lead_score: score, lead_tier, is_qualified: score >= 80 };
}

// src/lead-capture/adAttribution.ts
var META_SOURCES = /* @__PURE__ */ new Set(["metaads", "meta_ads", "meta", "facebook", "fb", "instagram", "ig", "messenger", "msg", "an", "audience_network"]);
var PAID_MEDIA = /* @__PURE__ */ new Set(["metaads", "meta_ads", "paid", "paid_social", "paidsocial", "cpc", "ppc", "social_paid", "social_ads", "paid_ads", "ads"]);
function label(value) {
  return typeof value === "string" ? value.trim().toLowerCase().replace(/[\s-]+/g, "_") : "";
}
function isMetaAdVisit(utms) {
  return META_SOURCES.has(label(utms?.utm_source)) && PAID_MEDIA.has(label(utms?.utm_medium));
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BUSINESS_CATEGORIES,
  BUSINESS_CATEGORY_BY_ID,
  PAIN_POINTS,
  PAIN_POINT_BY_ID,
  START_TIMELINES,
  START_TIMELINE_BY_ID,
  calculateLeadScore,
  isMetaAdVisit,
  normaliseIndianPhone
});
