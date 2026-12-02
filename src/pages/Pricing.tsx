import { Link } from "react-router-dom";
import { Reveal } from "../components/motion";
import { Container, PageIntro } from "../components/ui";
import { levelDays, pricingRules, site, tiers } from "../config/site";
import { formatINR, pathMonths, sectors } from "../lib/catalogue";
import { useSeo } from "../lib/seo";

export default function Pricing() {
  useSeo({
    title: "Pricing",
    description: "Wynex course fees by level and sector, full-path prices, early-bird offer and duration. All fees include GST.",
    path: "/pricing",
  });
  return (
    <>
      <PageIntro title="Pricing">
        You pay per course, or for a full sector path at a lower total. {pricingRules.gstNote}
      </PageIntro>

      <Container className="space-y-14 py-10 md:space-y-16 md:py-12">
        <section>
          <h2 className="font-display text-2xl font-bold">Fee per course</h2>
          <p className="mt-2 text-slate">
            Regular fee shown. Launch batches pay {pricingRules.earlyBirdPercent}% less.
          </p>
          <div className="mt-6 grid gap-3 md:hidden">
            {tiers.map((t, i) => (
              <Reveal key={t.id} delay={i * 60} className="card p-4">
                <p className="font-display text-lg font-semibold">{t.name}</p>
                <p className="mt-0.5 text-sm text-slate">{t.sectors}</p>
                {t.intermediate ? (
                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[15px]">
                    {([["Beginner · 7d", t.beginner], ["Intermediate · 10d", t.intermediate], ["Advanced · 13d", t.advanced!], ["Capstone · 13d", t.capstone!]] as [string, number][]).map(([l, v]) => (
                      <div key={l} className="border-b border-mist pb-1.5">
                        <dt className="text-xs text-slate">{l}</dt>
                        <dd className="font-semibold tabular-nums">{formatINR(v)}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="mt-3 text-[15px]"><span className="font-semibold">{formatINR(t.beginner)}</span><span className="text-slate"> per 5-day course</span></p>
                )}
              </Reveal>
            ))}
          </div>
          <div className="card mt-6 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[680px] text-left text-[15px]">
              <thead className="bg-paper text-sm text-slate">
                <tr>
                  <th className="px-4 py-3 font-medium">Sector group</th>
                  <th className="px-4 py-3 font-medium">Beginner<br /><span className="font-normal">7 days</span></th>
                  <th className="px-4 py-3 font-medium">Intermediate<br /><span className="font-normal">10 days</span></th>
                  <th className="px-4 py-3 font-medium">Advanced<br /><span className="font-normal">13 days</span></th>
                  <th className="px-4 py-3 font-medium">Capstone<br /><span className="font-normal">13 days</span></th>
                </tr>
              </thead>
              <tbody>
                {tiers.map((t) => (
                  <tr key={t.id} className="border-t border-mist align-top">
                    <th scope="row" className="px-4 py-3">
                      <span className="font-semibold">{t.name}</span>
                      <span className="mt-0.5 block text-sm font-normal text-slate">{t.sectors}</span>
                    </th>
                    {t.intermediate ? (
                      <>
                        <td className="px-4 py-3 font-semibold tabular-nums">{formatINR(t.beginner)}</td>
                        <td className="px-4 py-3 font-semibold tabular-nums">{formatINR(t.intermediate)}</td>
                        <td className="px-4 py-3 font-semibold tabular-nums">{formatINR(t.advanced!)}</td>
                        <td className="px-4 py-3 font-semibold tabular-nums">{formatINR(t.capstone!)}</td>
                      </>
                    ) : (
                      <td colSpan={4} className="px-4 py-3">
                        <span className="font-semibold tabular-nums">{formatINR(t.beginner)}</span>
                        <span className="text-slate"> per 5-day course</span>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold">Full sector paths</h2>
          <p className="mt-2 max-w-prose text-slate">
            Every course in a sector, in order, for about {pricingRules.pathDiscountPercent}% less than buying them one by
            one. {pricingRules.emiNote}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 md:hidden">
            {sectors.map((s) => (
              <Link key={s.code} to={`/programs/${s.slug}`} className="card card-hover flex items-center justify-between gap-3 p-4">
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug">{s.name}</span>
                  <span className="mt-0.5 block text-sm text-slate">{s.courseCount} courses, {s.pathDays} days</span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block font-display font-bold tabular-nums">{formatINR(s.pathFee)}</span>
                  <s className="text-xs text-slate">{formatINR(s.pathListFee)}</s>
                </span>
              </Link>
            ))}
          </div>
          <div className="card mt-6 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[720px] text-left text-[15px]">
              <thead className="bg-paper text-sm text-slate">
                <tr>
                  <th className="px-4 py-3 font-medium">Sector</th>
                  <th className="px-4 py-3 font-medium">Courses</th>
                  <th className="px-4 py-3 font-medium">Duration</th>
                  <th className="px-4 py-3 font-medium">Separately</th>
                  <th className="px-4 py-3 font-medium">Full path</th>
                </tr>
              </thead>
              <tbody>
                {sectors.map((s) => (
                  <tr key={s.code} className="border-t border-mist transition-colors hover:bg-brand-wash/40">
                    <th scope="row" className="px-4 py-3 font-semibold">
                      <Link to={`/programs/${s.slug}`} className="hover:text-brand">{s.name}</Link>
                    </th>
                    <td className="px-4 py-3 tabular-nums">{s.courseCount}</td>
                    <td className="px-4 py-3">{s.pathDays} days, {pathMonths(s.pathDays)}</td>
                    <td className="px-4 py-3 tabular-nums text-slate"><s>{formatINR(s.pathListFee)}</s></td>
                    <td className="px-4 py-3 font-semibold tabular-nums">{formatINR(s.pathFee)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold">Course length by level</h2>
            <table className="mt-5 w-full text-left text-[15px]">
              <tbody>
                {levelDays.map((l) => (
                  <tr key={l.level} className="border-t border-mist">
                    <th scope="row" className="py-2.5 pr-4 font-semibold">{l.level}</th>
                    <td className="py-2.5 pr-4">{l.days} days</td>
                    <td className="py-2.5 text-slate">{l.structure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-slate">No course runs longer than 13 days. Plan for about 2 hours a day.</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">What every fee includes</h2>
            <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed">
              <li>All lessons and course material</li>
              <li>Mentor review and written feedback on every assignment</li>
              <li>Up to 2 resubmissions on any assignment below the pass mark</li>
              <li>Final project review and a verifiable certificate</li>
            </ul>
            <p className="mt-5 text-sm text-slate">
              Refund terms are shared in writing before you pay. Questions? Write to{" "}
              <a className="font-semibold text-brand hover:underline" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </section>
      </Container>
    </>
  );
}
