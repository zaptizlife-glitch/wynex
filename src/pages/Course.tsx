import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { Reveal } from "../components/motion";
import { ComingSoon, Container, LevelBadge, MobileBuyBar, PageIntro, Price, WaitlistLink } from "../components/ui";
import { pricingRules, site } from "../config/site";
import { courseBySlug, courseByCode, coursesInSector, policy, sectorByCode } from "../lib/catalogue";
import { useSeo } from "../lib/seo";
import NotFound from "./NotFound";

export default function CoursePage() {
  const { slug } = useParams();
  const course = courseBySlug(slug);
  const sector = course ? sectorByCode(course.sectorCode) : undefined;

  const jsonLd = useMemo(
    () =>
      course && {
        "@context": "https://schema.org",
        "@type": "Course",
        name: course.title,
        description: course.summary,
        courseCode: course.code,
        provider: { "@type": "EducationalOrganization", name: site.name, url: site.url },
        educationalLevel: course.levelTag,
        timeRequired: `P${course.durationDays}D`,
        offers: { "@type": "Offer", price: course.earlyBirdFee, priceCurrency: "INR", category: "Paid" },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `PT${course.learningHours}H` },
      },
    [course],
  );
  useSeo({
    title: course ? `${course.title} (${course.code})` : "Course not found",
    description: course ? `${course.summary} ${course.durationDays} days, ${course.modulesCount} practical assignments.` : "",
    path: `/courses/${slug}`,
    jsonLd: jsonLd || undefined,
  });
  if (!course || !sector) return <NotFound />;

  const path = coursesInSector(sector.code);
  const idx = path.findIndex((c) => c.code === course.code);
  const prev = path[idx - 1];
  const next = path[idx + 1];
  const prereq = course.prerequisiteCode ? courseByCode(course.prerequisiteCode) : undefined;

  return (
    <>
      <PageIntro
        title={course.title}
        crumbs={[
          { to: "/programs", label: "Career sectors" },
          { to: `/programs/${sector.slug}`, label: sector.name },
        ]}
      >
        <div className="flex flex-wrap items-center gap-2 text-base">
          <LevelBadge course={course} />
          <span className="text-sm text-slate">{course.code}, course {course.order} of {path.length}</span>
          <ComingSoon />
        </div>
        <p className="mt-4">{course.summary}</p>
      </PageIntro>

      <Container className="grid gap-10 py-10 md:py-12 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-12">
        <div className="min-w-0 space-y-12">
          <section>
            <dl className="card grid grid-cols-2 gap-4 p-5 sm:grid-cols-4">
              {[
                ["Duration", `${course.durationDays} days`],
                ["Learning time", `about ${course.learningHours} hrs`],
                ["Lessons", `${course.modulesCount} × ${course.lessonsPerModule}`],
                ["Assignments", `${course.modules.length} + final project`],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-slate">{k}</dt>
                  <dd className="mt-0.5 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Who it’s for</h2>
            <p className="mt-3 max-w-prose leading-relaxed text-slate">{course.audience}</p>
            {prereq && (
              <p className="mt-3 text-[15px]">
                Complete first:{" "}
                <Link className="font-semibold text-brand hover:underline" to={`/courses/${prereq.slug}`}>
                  {prereq.title}
                </Link>
              </p>
            )}
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">What you’ll be able to do</h2>
            <ul className="mt-4 space-y-2.5">
              {course.objectives.map((o) => (
                <li key={o} className="flex gap-3 leading-relaxed">
                  <svg className="mt-1 h-4 w-4 shrink-0 text-brand" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M3 8.5l3 3 7-7" />
                  </svg>
                  {o}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">Modules and practical work</h2>
            <p className="mt-2 text-slate">Every module ends with a task you must submit before moving on.</p>
            <ol className="mt-6 space-y-3">
              {course.modules.map((m, i) => (
                <Reveal as="li" key={m.number} delay={i * 60}>
                  <details className="group card transition-shadow open:border-brand/40 open:shadow-lift">
                    <summary className="flex min-h-[56px] cursor-pointer list-none items-start gap-3 p-4 sm:gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-wash font-display text-sm font-bold text-brand-deep transition-colors group-open:bg-brand group-open:text-white">
                        {m.number}
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-[17px] font-semibold leading-snug">{m.title}</span>
                        <span className="mt-0.5 block text-sm text-slate">{m.assignment.type}, {m.assignment.marks} marks</span>
                      </span>
                      <svg className="mt-1.5 h-4 w-4 shrink-0 text-slate transition-transform group-open:rotate-180" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <path d="M4 6l4 4 4-4" />
                      </svg>
                    </summary>
                    <div className="animate-fade space-y-2 border-t border-mist px-4 py-4 text-[15px] leading-relaxed sm:pl-16">
                      <p><span className="font-semibold">Task: </span>{m.assignment.task}</p>
                      <p><span className="font-semibold">You submit: </span>{m.assignment.submit}</p>
                    </div>
                  </details>
                </Reveal>
              ))}
            </ol>
          </section>

          <section className="relative isolate overflow-hidden rounded-2xl bg-ink p-6 text-white md:p-8">
            <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-52 w-52 rounded-full bg-brand/40 blur-3xl" />
            <p className="text-sm text-white/70">Final project, {course.finalProject.marks} marks</p>
            <h2 className="mt-1 font-display text-2xl font-bold">{course.finalProject.title}</h2>
            <p className="mt-3 leading-relaxed text-white/85">{course.finalProject.brief}</p>
            <p className="mt-3 text-[15px] text-white/85"><span className="font-semibold text-white">You submit: </span>{course.finalProject.submit}</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold">How you’re marked</h2>
            <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-6">
              <table className="w-full text-left text-[15px]">
                <caption className="pb-2 text-left text-sm text-slate">Marks out of 100</caption>
                <tbody>
                  {course.weightage.map((w) => (
                    <tr key={w.label} className="border-t border-mist">
                      <td className="py-2 pr-4">{w.label}</td>
                      <td className="py-2 text-right font-semibold tabular-nums">{w.marks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <table className="w-full text-left text-[15px]">
                <caption className="pb-2 text-left text-sm text-slate">Rubric for each assignment</caption>
                <tbody>
                  {policy.rubric.map((r) => (
                    <tr key={r.criterion} className="border-t border-mist">
                      <td className="py-2 pr-4">{r.criterion}</td>
                      <td className="py-2 text-right font-semibold tabular-nums">{r.weight}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-slate">
              Pass mark {policy.passMark}%. Work below that can be resubmitted within {policy.resubmitWithinDays} days, up to{" "}
              {policy.resubmissions} times. {policy.note}{" "}
              <Link to="/how-it-works" className="font-semibold text-brand hover:underline">See the full process</Link>
            </p>
            {course.note && <p className="mt-3 text-sm text-slate">{course.note}</p>}
          </section>

          <nav className="grid gap-3 border-t border-mist pt-8 sm:grid-cols-2" aria-label="Other courses in this path">
            {prev ? (
              <Link to={`/courses/${prev.slug}`} className="card card-hover p-4">
                <span className="text-sm text-slate">Previous course</span>
                <span className="mt-1 block font-semibold">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link to={`/courses/${next.slug}`} className="card card-hover p-4 sm:text-right">
                <span className="text-sm text-slate">Next course</span>
                <span className="mt-1 block font-semibold">{next.title}</span>
              </Link>
            )}
          </nav>
        </div>

        <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <div className="card p-5 sm:p-6">
            <Price fee={course.fee} earlyBird={course.earlyBirdFee} size="lg" />
            <p className="mt-3 text-sm text-slate">{pricingRules.gstNote}</p>
            <ul className="mt-5 space-y-2 border-t border-mist pt-4 text-[15px]">
              <li>{course.durationDays} days online, about {course.learningHours} hours</li>
              <li>{course.modules.length} mentor-reviewed assignments</li>
              <li>Final project and verifiable certificate</li>
            </ul>
            <WaitlistLink course={course} className="btn-primary mt-5 w-full justify-center" />
            {site.comingSoon && <p className="mt-3 text-center text-xs text-slate">{site.launchNote}</p>}
            <p className="mt-5 border-t border-mist pt-4 text-sm text-slate">
              Want the whole path? <Link to={`/programs/${sector.slug}`} className="font-semibold text-brand hover:underline">All {path.length} courses</Link> cost less together.
            </p>
          </div>
        </aside>
      </Container>
      <MobileBuyBar label={`${course.durationDays} days, early-bird price`} price={course.earlyBirdFee} strike={course.fee}>
        <WaitlistLink course={course} className="btn-primary shrink-0" />
      </MobileBuyBar>
    </>
  );
}
