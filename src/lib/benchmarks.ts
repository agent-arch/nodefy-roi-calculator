export type Industry =
  | "ecommerce"
  | "b2b-saas"
  | "healthcare"
  | "hospitality"
  | "retail"
  | "professional-services"
  | "real-estate"
  | "other";

export const industryLabels: Record<Industry, string> = {
  ecommerce: "E-commerce",
  "b2b-saas": "B2B SaaS",
  healthcare: "Healthcare",
  hospitality: "Hospitality",
  retail: "Retail",
  "professional-services": "Professional Services",
  "real-estate": "Real Estate",
  other: "Overig",
};

export interface Benchmark {
  avgRoasMin: number;
  avgRoasMax: number;
  nodefyRoasMin: number;
  nodefyRoasMax: number;
  avgCpaMin: number;
  avgCpaMax: number;
  improvementFactor: number; // e.g. 1.55 = 55% improvement
}

export const benchmarks: Record<Industry, Benchmark> = {
  ecommerce: {
    avgRoasMin: 4, avgRoasMax: 6,
    nodefyRoasMin: 6, nodefyRoasMax: 10,
    avgCpaMin: 15, avgCpaMax: 25,
    improvementFactor: 1.6,
  },
  "b2b-saas": {
    avgRoasMin: 3, avgRoasMax: 5,
    nodefyRoasMin: 5, nodefyRoasMax: 8,
    avgCpaMin: 80, avgCpaMax: 150,
    improvementFactor: 1.55,
  },
  healthcare: {
    avgRoasMin: 3, avgRoasMax: 4,
    nodefyRoasMin: 5, nodefyRoasMax: 7,
    avgCpaMin: 40, avgCpaMax: 80,
    improvementFactor: 1.65,
  },
  hospitality: {
    avgRoasMin: 5, avgRoasMax: 8,
    nodefyRoasMin: 8, nodefyRoasMax: 14,
    avgCpaMin: 10, avgCpaMax: 20,
    improvementFactor: 1.7,
  },
  retail: {
    avgRoasMin: 4, avgRoasMax: 6,
    nodefyRoasMin: 6, nodefyRoasMax: 10,
    avgCpaMin: 12, avgCpaMax: 22,
    improvementFactor: 1.6,
  },
  "professional-services": {
    avgRoasMin: 2, avgRoasMax: 4,
    nodefyRoasMin: 4, nodefyRoasMax: 7,
    avgCpaMin: 100, avgCpaMax: 200,
    improvementFactor: 1.5,
  },
  "real-estate": {
    avgRoasMin: 3, avgRoasMax: 5,
    nodefyRoasMin: 5, nodefyRoasMax: 9,
    avgCpaMin: 60, avgCpaMax: 120,
    improvementFactor: 1.55,
  },
  other: {
    avgRoasMin: 3, avgRoasMax: 5,
    nodefyRoasMin: 5, nodefyRoasMax: 8,
    avgCpaMin: 30, avgCpaMax: 80,
    improvementFactor: 1.5,
  },
};

export interface FormData {
  industry: Industry;
  monthlyAdSpend: number;
  platforms: string[];
  currentRoas: number | null;
  currentCpa: number | null;
  monthlyVisitors: number | null;
  conversionRate: number | null;
  primaryGoal: string;
  growthTarget: number;
  timeline: string;
}

export interface ProjectedResults {
  currentRoas: number;
  projectedRoas: number;
  roasImprovement: number;
  currentCpa: number;
  projectedCpa: number;
  cpaReduction: number;
  currentMonthlyRevenue: number;
  projectedMonthlyRevenue: number;
  currentConversionRate: number;
  projectedConversionRate: number;
  additionalAnnualRevenue: number;
  costSavings: number;
  netRoi: number;
}

export function calculateResults(data: FormData): ProjectedResults {
  const b = benchmarks[data.industry];

  // Current ROAS: use user input or industry average
  const currentRoas = data.currentRoas ?? (b.avgRoasMin + b.avgRoasMax) / 2;
  const projectedRoas = currentRoas * b.improvementFactor;
  const roasImprovement = ((projectedRoas - currentRoas) / currentRoas) * 100;

  // Current CPA: use user input or industry average
  const currentCpa = data.currentCpa ?? (b.avgCpaMin + b.avgCpaMax) / 2;
  const projectedCpa = currentCpa / b.improvementFactor;
  const cpaReduction = ((currentCpa - projectedCpa) / currentCpa) * 100;

  // Revenue calculations
  const currentMonthlyRevenue = data.monthlyAdSpend * currentRoas;
  const projectedMonthlyRevenue = data.monthlyAdSpend * projectedRoas;

  // Conversion rate
  const currentConversionRate = data.conversionRate ?? getDefaultConversionRate(data.industry);
  const projectedConversionRate = currentConversionRate * (1 + (b.improvementFactor - 1) * 0.6);

  // Annual impact
  const additionalAnnualRevenue = (projectedMonthlyRevenue - currentMonthlyRevenue) * 12;

  // Cost savings: fewer wasted clicks/impressions
  const wasteReduction = 0.15 + (b.improvementFactor - 1) * 0.2;
  const costSavings = data.monthlyAdSpend * wasteReduction * 12;

  // Net ROI: additional revenue + savings - estimated Nodefy fee (15% of ad spend)
  const estimatedFee = data.monthlyAdSpend * 0.15 * 12;
  const netRoi = additionalAnnualRevenue + costSavings - estimatedFee;

  return {
    currentRoas: Math.round(currentRoas * 100) / 100,
    projectedRoas: Math.round(projectedRoas * 100) / 100,
    roasImprovement: Math.round(roasImprovement),
    currentCpa: Math.round(currentCpa),
    projectedCpa: Math.round(projectedCpa),
    cpaReduction: Math.round(cpaReduction),
    currentMonthlyRevenue: Math.round(currentMonthlyRevenue),
    projectedMonthlyRevenue: Math.round(projectedMonthlyRevenue),
    currentConversionRate: Math.round(currentConversionRate * 100) / 100,
    projectedConversionRate: Math.round(projectedConversionRate * 100) / 100,
    additionalAnnualRevenue: Math.round(additionalAnnualRevenue),
    costSavings: Math.round(costSavings),
    netRoi: Math.round(netRoi),
  };
}

function getDefaultConversionRate(industry: Industry): number {
  const rates: Record<Industry, number> = {
    ecommerce: 2.5,
    "b2b-saas": 3.0,
    healthcare: 2.2,
    hospitality: 4.0,
    retail: 2.8,
    "professional-services": 2.0,
    "real-estate": 1.8,
    other: 2.5,
  };
  return rates[industry];
}

export const defaultFormData: FormData = {
  industry: "ecommerce",
  monthlyAdSpend: 10000,
  platforms: [],
  currentRoas: null,
  currentCpa: null,
  monthlyVisitors: null,
  conversionRate: null,
  primaryGoal: "all",
  growthTarget: 50,
  timeline: "6",
};
