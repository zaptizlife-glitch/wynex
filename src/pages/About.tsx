import { Link } from "react-router-dom";
import { Container, PageIntro } from "../components/ui";
import { site } from "../config/site";
import { totals } from "../lib/catalogue";
import { useSeo } from "../lib/seo";

export default function About() {
  useSeo({ title: "About", description: `${site.name} is an online, practice-first institute based in Bengaluru.`, path: "/about" });
  return (
    <>
      <PageIntro title="About Wynex Institute">{site.tagline}</PageIntro>
      <Container className="grid gap-12 py-12 md:grid-cols-[1.3fr_1fr]">
        <div className="max-w-prose space-y-5 text-[17px] leading-relaxed">
          <p>
            Wynex Institute is an online institute based in Bengaluru. We teach practical, job-ready skills in short
            courses, and we judge progress by the work learners produce, not by hours watched.
          </p>
          <p>
            Our catalogue covers {totals.sectors} career sectors and {totals.courses} courses, from AI and data to finance,
            design, healthcare administration and teaching, plus courses for school students and parents. Each sector is
            an ordered path, so learners always know what to take next.
          </p>
          <p>
            Every module ends with a practical assignment, {totals.assignments.toLocaleString("en-IN")} in all. AI helps
            with a first check, and a Wynex mentor always reviews, marks and gives feedback.
          </p>
          <p className="text-slate">
            Wynex certificates are skill credentials. They are not university degrees, and we don’t claim university
            affiliation or statutory accreditation.
          </p>
        </div>
        <aside className="card p-6">
          <h2 className="font-display text-xl font-semibold">What we believe</h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-relaxed">
            <li><span className="font-semibold">Practice over theory.</span> Every lesson leads to something you do.</li>
            <li><span className="font-semibold">Short and focused.</span> No course runs longer than 13 days.</li>
            <li><span className="font-semibold">Honest outcomes.</span> We publish only results we can verify.</li>
            <li><span className="font-semibold">Clear fees.</span> Prices are on every course page, GST included.</li>
          </ul>
          <Link to="/programs" className="btn-primary mt-6">Explore the sectors</Link>
        </aside>
      </Container>
    </>
  );
}
