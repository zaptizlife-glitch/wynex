// Edit this file to change contact details, launch status and pricing rules.

export const site = {
  name: "Wynex Institute",
  tagline: "Experience makes a person an expert.",
  city: "Bengaluru, Karnataka, India",
  email: "admissions@wynexinstitute.com",
  // Replace with the real numbers before going live.
  phone: "+91 70345 82130",
  whatsapp: "917034582130", // digits only, with country code, for wa.me links
  url: "https://wynexinstitute.com",
  // While true, every course shows "Coming soon" and the button joins the waitlist.
  comingSoon: true,
  launchNote: "Enrolment opens soon. Join the waitlist to lock in the early-bird price.",
  // Optional: a form endpoint (Formspree, Google Apps Script, etc.) that accepts a JSON POST.
  waitlistEndpoint: (import.meta.env.VITE_WAITLIST_ENDPOINT as string | undefined) ?? "",
};

export type Tier = "tech" | "professional" | "communication" | "school" | "parents";

export const tiers: {
  id: Tier;
  name: string;
  sectors: string;
  beginner: number;
  intermediate?: number;
  advanced?: number;
  capstone?: number;
}[] = [
  { id: "tech", name: "Technology & AI", sectors: "Generative AI, Data Analytics, Full-Stack, Cybersecurity, AI Engineering, Cloud & DevOps", beginner: 3999, intermediate: 6499, advanced: 9999, capstone: 11999 },
  { id: "professional", name: "Professional & business", sectors: "Digital Marketing, Finance, Entrepreneurship, UI/UX, Data Privacy, Management, Supply Chain, ESG, Healthcare Admin", beginner: 3499, intermediate: 5499, advanced: 8499, capstone: 9999 },
  { id: "communication", name: "Communication & teaching", sectors: "Professional English, AI-Enabled Teaching", beginner: 2999, intermediate: 4499, advanced: 6999, capstone: 7999 },
  { id: "school", name: "School students", sectors: "Young Innovators (11–14), Future Ready (15–18)", beginner: 1999 },
  { id: "parents", name: "Parents", sectors: "Digital Parenting in the AI Age", beginner: 1499 },
];

export const pricingRules = {
  earlyBirdPercent: 20,
  pathDiscountPercent: 25,
  gstNote: "All fees include 18% GST.",
  emiNote: "Full-path fees can be paid in 3 monthly instalments at no extra cost.",
};

export const levelDays = [
  { level: "Beginner", days: 7, structure: "5 modules × 4 lessons" },
  { level: "Intermediate", days: 10, structure: "6 modules × 4 lessons" },
  { level: "Advanced", days: 13, structure: "6 modules × 5 lessons" },
  { level: "Capstone", days: 13, structure: "5 milestones × 4 lessons" },
  { level: "Foundation (school & parents)", days: 5, structure: "5 modules × 3 lessons" },
];
