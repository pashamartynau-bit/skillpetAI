export const BILLING_PLANS = {
  monthly: {
    interval: "month",
    label: "Monthly",
    priceCents: 599,
    priceDisplay: "$5.99/month",
  },
  yearly: {
    interval: "year",
    label: "Yearly",
    priceCents: 4999,
    priceDisplay: "$49.99/year",
  },
} as const;

export const CYBER_MONDAY = {
  id: "cyber-monday",
  code: "CYBER40",
  percentOff: 40,
  endsAt: "2026-12-14T07:59:59.000Z",
  endsLabel: "Sunday, December 13 at 11:59 PM Pacific",
} as const;

export function isCyberMondayActive(now = Date.now()) {
  return now <= Date.parse(CYBER_MONDAY.endsAt);
}

export function cyberMondayPriceCents(priceCents: number) {
  return Math.round((priceCents * (100 - CYBER_MONDAY.percentOff)) / 100);
}

export function formatUsd(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export const COURSE_ACCESS_TYPES = {
  free: "free",
  freemium: "freemium",
  paid: "paid",
} as const;

export const FREEMIUM_FREE_CHAPTER_COUNT = 3;

export type BillingPlan = keyof typeof BILLING_PLANS;
export type CourseAccessType = keyof typeof COURSE_ACCESS_TYPES;

export type StripeSubscriptionStatus =
  | "active"
  | "canceled"
  | "incomplete"
  | "incomplete_expired"
  | "past_due"
  | "paused"
  | "trialing"
  | "unpaid"
  | "none";

export function isBillingPlan(value: string | null | undefined): value is BillingPlan {
  return value === "monthly" || value === "yearly";
}

export function isCourseAccessType(value: string | null | undefined): value is CourseAccessType {
  return value === "free" || value === "freemium" || value === "paid";
}

export function normalizeCourseAccessType(value: string | null | undefined): CourseAccessType {
  return isCourseAccessType(value) ? value : "free";
}

export function isSubscriptionActive(status: string | null | undefined) {
  return status === "active" || status === "trialing";
}

