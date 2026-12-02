import { Link } from "react-router-dom";
import { CountUp, Reveal } from "../components/motion";
import PathTrack from "../components/PathTrack";
import { Container, SectorCard } from "../components/ui";
import { site, tiers, pricingRules } from "../config/site";
import { formatINR, policy, sectors, totals } from "../lib/catalogue";
import { useSeo } from "../lib/seo";

const steps = [
  { title: "Learn in short lessons", body: "Each course runs 5 to 13 days, with 15 to 30 focused lessons you can fit around college or work." },
  { title: "Do the work in every module", body: "Every module ends with a mandatory practical task: an exercise, a case study, or something you build and submit." },
  { title: "Get reviewed by a mentor", body: "AI gives a first check against the rubric. A Wynex mentor reviews, marks and writes feedback. AI never passes you on its own." },
  { title: "Fix it and resubmit", body: `Below ${policy.passMark}%? You get specific feedback and up to ${policy.resubmissions} more attempts within ${policy.resubmitWithinDays} days.` },
  { title: "Finish with a final project", body: "Every course ends with a project you can show an employer or client, plus a verifiable certificate." },
];

export default function Home() {
  useSeo({
    title: "Home",
    description: `${site.name}, Bengaluru. ${totals.sectors} career sectors and ${totals.courses} short practical courses, each module ending in mentor-reviewed work.`,
    path: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: site.name,
      slogan: site.tagline,
      url: site.url,
      logo: `${site.url}/wynex-logo.png`,
      email: site.email,
      address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
    },
  });
  const proSectors = sectors.filter((s) => s.audienceGroup === "Students & professionals" || s.audienceGroup === "Educators");
  const youngSectors = sectors.filter((s) => s.audienceGroup === "School students" || s.audienceGroup === "Parents");
  const priced = tiers.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute -left-32 -top-40 h-[28rem] w-[28rem] animate-drift rounded-full bg-brand/35 blur-[110px]" />
          <div className="absolute -bottom-40 right-[-6rem] h-[26rem] w-[26rem] animate-drift rounded-full bg-mint/25 blur-[110px] [animation-delay:-8s]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_75%)]" />
        </div>
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:py-24">
          <div className="flex min-w-0 flex-col justify-center">
            <p className="inline-flex w-fit animate-rise items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/80">
              <span className="h-2 w-2 rounded-full bg-mint" aria-hidden />
              Bengaluru, online across India
            </p>
            <h1 className="mt-5 animate-rise font-display text-[2.35rem] font-bold leading-[1.05] min-[400px]:text-[2.6rem] tracking-tight [animation-delay:80ms] sm:text-5xl lg:text-[4rem]">
              Experience makes a person an expert.
            </h1>
            <p className="mt-5 max-w-lg animate-rise text-base leading-relaxed text-white/80 [animation-delay:160ms] sm:text-lg">
              Short, practical online courses across {totals.sectors} career sectors. You don’t just watch lessons: every
              module ends with real work that a mentor reviews and marks.
            </p>
            <div className="mt-7 flex animate-rise flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <Link to="/programs" className="btn-primary">See all {totals.sectors} sectors</Link>
              <Link to="/pricing" className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/25 px-5 py-2.5 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white/5">
                View pricing
              </Link>
            </div>
            {site.comingSoon && (
              <p className="mt-6 flex max-w-md animate-rise items-start gap-2.5 text-sm text-white/75 [animation-delay:320ms]">
                <span className="relative mt-1.5 flex h-2 w-2 shrink-0" aria-hidden>
                  <span className="absolute h-full w-full animate-ping rounded-full bg-mint opacity-70" />
                  <span className="relative h-2 w-2 rounded-full bg-mint" />
                </span>
                {site.launchNote}
              </p>
            )}
          </div>
          <PathTrack />
        </Container>
      </section>

      {/* Numbers */}
      <section className="border-b border-mist bg-white">
        <Container className="grid grid-cols-2 gap-y-6 py-8 text-center md:grid-cols-4 md:py-10">
          {[
            { n: totals.sectors, l: "career sectors" },
            { n: totals.courses, l: "courses in order" },
            { n: totals.assignments, l: "practical assignments" },
            { n: 13, l: "days at most per course", prefix: "≤ " },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-display text-3xl font-bold text-ink md:text-4xl">
                {s.prefix}<CountUp to={s.n} />
              </p>
              <p className="mt-1 text-sm text-slate">{s.l}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Sectors */}
      <section>
        <Container className="py-14 md:py-20">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="section-title">Choose a career sector</h2>
              <p className="mt-3 max-w-prose text-slate">
                Each sector is a learning path of 10 to 14 courses, from beginner to a capstone project. Take one course or
                the whole path.
              </p>
            </div>
            <Link to="/programs" className="btn-secondary w-full sm:w-auto">Compare all sectors</Link>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {proSectors.map((s, i) => (
              <Reveal key={s.code} delay={(i % 3) * 80}>
                <SectorCard sector={s} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-white">
        <Container className="grid gap-10 py-14 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <Reveal>
            <h2 className="section-title">How every course works</h2>
            <p className="mt-4 text-slate">The same five steps in every course, so your certificate stands for work you actually did.</p>
            <Link to="/how-it-works" className="btn-secondary mt-6 w-full sm:w-auto">Marks and evaluation</Link>
          </Reveal>
          <ol className="relative space-y-7">
            <span aria-hidden className="absolute bottom-4 left-[19px] top-4 w-0.5 bg-gradient-to-b from-brand to-mint opacity-30" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90} className="relative grid grid-cols-[2.5rem_1fr] gap-4">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand font-display font-bold text-white shadow-[0_0_0_6px_#fff]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-slate">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Fees */}
      <section>
        <Container className="py-14 md:py-20">
          <Reveal>
            <h2 className="section-title">Clear fees, per course</h2>
            <p className="mt-3 max-w-prose text-slate">
              {pricingRules.gstNote} Launch batches get {pricingRules.earlyBirdPercent}% off, and a full sector path costs
              about {pricingRules.pathDiscountPercent}% less than buying its courses one by one.
            </p>
          </Reveal>
          {/* Cards on phones */}
          <div className="mt-8 grid gap-3 md:hidden">
            {priced.map((t, i) => (
              <Reveal key={t.id} delay={i * 80} className="card p-4">
                <p className="font-display text-lg font-semibold">{t.name}</p>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[15px]">
                  {[["Beginner", t.beginner], ["Intermediate", t.intermediate!], ["Advanced", t.advanced!], ["Capstone", t.capstone!]].map(([l, v]) => (
                    <div key={l as string} className="flex justify-between border-b border-mist pb-1.5">
                      <dt className="text-slate">{l}</dt>
                      <dd className="font-semibold tabular-nums">{formatINR(v as number)}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ))}
          </div>
          {/* Table from tablets up */}
          <Reveal className="card mt-8 hidden overflow-hidden md:block">
            <table className="w-full text-left text-[15px]">
              <thead className="bg-paper text-sm text-slate">
                <tr>
                  <th className="px-5 py-3 font-medium">Sector group</th>
                  <th className="px-5 py-3 font-medium">Beginner</th>
                  <th className="px-5 py-3 font-medium">Intermediate</th>
                  <th className="px-5 py-3 font-medium">Advanced</th>
                  <th className="px-5 py-3 font-medium">Capstone</th>
                </tr>
              </thead>
              <tbody>
                {priced.map((t) => (
                  <tr key={t.id} className="border-t border-mist transition-colors hover:bg-brand-wash/40">
                    <th scope="row" className="px-5 py-3.5 font-semibold">{t.name}</th>
                    <td className="px-5 py-3.5 tabular-nums">{formatINR(t.beginner)}</td>
                    <td className="px-5 py-3.5 tabular-nums">{formatINR(t.intermediate!)}</td>
                    <td className="px-5 py-3.5 tabular-nums">{formatINR(t.advanced!)}</td>
                    <td className="px-5 py-3.5 tabular-nums">{formatINR(t.capstone!)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Link to="/pricing" className="btn-secondary mt-6 w-full sm:w-auto">Full pricing and path fees</Link>
        </Container>
      </section>

      {/* School & parents */}
      <section className="bg-mint-wash/60">
        <Container className="py-14 md:py-20">
          <Reveal>
            <h2 className="section-title">For school students and parents</h2>
            <p className="mt-3 max-w-prose text-slate">
              Five-day, project-based courses with child-safe tools. Learners under 18 enrol with a parent’s consent.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {youngSectors.map((s, i) => (
              <Reveal key={s.code} delay={i * 80}>
                <SectorCard sector={s} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Call to action */}
      <section>
        <Container className="pt-14 md:pt-20">
          <Reveal className="relative isolate overflow-hidden rounded-2xl bg-ink px-6 py-12 text-white sm:px-10 md:px-14 md:py-16">
            <div aria-hidden className="absolute -right-20 -top-24 -z-10 h-72 w-72 animate-drift rounded-full bg-brand/40 blur-3xl" />
            <div aria-hidden className="absolute -bottom-24 left-1/3 -z-10 h-60 w-60 animate-drift rounded-full bg-mint/25 blur-3xl [animation-delay:-6s]" />
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Be first in the first batch</h2>
            <p className="mt-3 max-w-prose text-white/80">
              Join the waitlist for the sector you want. We’ll tell you when enrolment opens and hold the early-bird price for you.
            </p>
            <Link to="/contact" className="btn-primary mt-7 w-full sm:w-auto">Join the waitlist</Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
