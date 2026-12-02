import { Link } from "react-router-dom";
import { Container, PageIntro } from "../components/ui";
import { pricingRules, site } from "../config/site";
import { policy } from "../lib/catalogue";
import { useSeo } from "../lib/seo";

const faqs: { q: string; a: string }[] = [
  { q: "When do courses start?", a: `${site.launchNote} Waitlist members hear first.` },
  { q: "How long is each course?", a: "Beginner courses take 7 days, Intermediate 10 days, Advanced and Capstone 13 days. School and parent courses take 5 days. Plan for about 2 hours a day." },
  { q: "Do I have to take every course in a sector?", a: "No. You can take a single course, or the full path at a lower total fee. Some later courses list an earlier one to complete first." },
  { q: "How much do courses cost?", a: `Single courses cost ₹1,499 to ₹11,999 depending on the sector and level. Launch batches get ${pricingRules.earlyBirdPercent}% off. ${pricingRules.gstNote}` },
  { q: "Can I pay in instalments?", a: pricingRules.emiNote },
  { q: "How is my work checked?", a: `Every module has a practical assignment. AI gives a first check against the rubric, then a mentor marks it and writes feedback. The pass mark is ${policy.passMark}%.` },
  { q: "What if I fail an assignment?", a: `You get specific feedback and can resubmit within ${policy.resubmitWithinDays} days, up to ${policy.resubmissions} times.` },
  { q: "Are the courses online?", a: "Yes. All courses are online. You need a laptop or desktop and a stable internet connection." },
  { q: "Is the certificate a degree?", a: "No. It is a skill credential with a unique ID that employers can verify. It is not a university degree." },
  { q: "Can school students join?", a: "Yes. The Young Innovators (ages 11–14) and Future Ready (ages 15–18) sectors are built for them. Learners under 18 need a parent’s consent to enrol." },
];

export default function Faq() {
  useSeo({
    title: "Frequently asked questions",
    description: "Answers about Wynex course dates, fees, duration, assessment and certificates.",
    path: "/faq",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  });
  return (
    <>
      <PageIntro title="Frequently asked questions" />
      <Container className="max-w-3xl py-12">
        <div className="divide-y divide-mist card">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
                {f.q}
                <span className="text-xl text-slate transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-slate">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-slate">
          Still have a question? <Link to="/contact" className="font-semibold text-brand hover:underline">Contact us</Link>.
        </p>
      </Container>
    </>
  );
}
