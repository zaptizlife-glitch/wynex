import sectorsData from "../data/sectors.json";
import coursesData from "../data/courses.json";
import policyData from "../data/policy.json";
import type { Tier } from "../config/site";

export type Assignment = { type: string; task: string; submit: string; marks: number };
export type Module = { number: number; title: string; assignment: Assignment };
export type Course = {
  code: string;
  slug: string;
  sectorCode: string;
  sectorSlug: string;
  order: number;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Foundation";
  isCapstone: boolean;
  levelTag: string;
  modulesCount: number;
  lessonsPerModule: number;
  totalLessons: number;
  durationDays: number;
  learningHours: number;
  summary: string;
  audience: string;
  objectives: string[];
  prerequisiteCode?: string;
  modules: Module[];
  finalProject: { title: string; brief: string; submit: string; marks: number };
  weightage: { label: string; marks: number }[];
  note?: string;
  fee: number;
  earlyBirdFee: number;
};
export type Sector = {
  number: number;
  code: string;
  slug: string;
  name: string;
  domain: string;
  tagline: string;
  audienceGroup: "Students & professionals" | "Educators" | "School students" | "Parents";
  courseCount: number;
  note?: string;
  tier: Tier;
  pathDays: number;
  pathHours: number;
  pathListFee: number;
  pathFee: number;
  fromFee: number;
};
export type Policy = {
  passMark: number;
  resubmissions: number;
  resubmitWithinDays: number;
  flow: string[];
  rubric: { criterion: string; weight: number }[];
  note: string;
};

export const sectors = sectorsData as Sector[];
export const courses = coursesData as Course[];
export const policy = policyData as Policy;

const sectorBySlugMap = new Map(sectors.map((s) => [s.slug, s]));
const sectorByCodeMap = new Map(sectors.map((s) => [s.code, s]));
const courseBySlugMap = new Map(courses.map((c) => [c.slug, c]));
const courseByCodeMap = new Map(courses.map((c) => [c.code, c]));

export const sectorBySlug = (slug?: string) => (slug ? sectorBySlugMap.get(slug) : undefined);
export const sectorByCode = (code: string) => sectorByCodeMap.get(code);
export const courseBySlug = (slug?: string) => (slug ? courseBySlugMap.get(slug) : undefined);
export const courseByCode = (code: string) => courseByCodeMap.get(code);
export const coursesInSector = (code: string) =>
  courses.filter((c) => c.sectorCode === code).sort((a, b) => a.order - b.order);

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
export const formatINR = (n: number) => inr.format(n);

export const levelLabel = (c: Course) => (c.isCapstone ? "Capstone" : c.level);

/** About how many months a full path takes when courses are taken back to back. */
export const pathMonths = (days: number) => {
  const months = days / 30;
  return months < 1.5 ? "about 1 month" : `about ${Math.round(months * 2) / 2} months`;
};

export const totals = {
  sectors: sectors.length,
  courses: courses.length,
  assignments: courses.reduce((n, c) => n + c.modules.length, 0),
};
