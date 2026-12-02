import { Link, useParams } from "react-router-dom";
import { Reveal } from "../components/motion";
import { ComingSoon, Container, LevelBadge, MobileBuyBar, PageIntro, WaitlistLink } from "../components/ui";
import { pricingRules, site } from "../config/site";
import { coursesInSector, formatINR, pathMonths, sectorBySlug } from "../lib/catalogue";
import { useSeo } from "../lib/seo";
import NotFound from "./NotFound";

export default function SectorPage() {
  const { slug } = useParams();
  const sector = sectorBySlug(slug);
  useSeo({
    title: sector?.name ?? "Sector not found",
    description: sector
      ? `${sector.name}: ${sector.courseCount} practical courses in order, ${pathMonths(sector.pathDays)} in total. Courses from ${formatINR(sector.fromFee)}.`
      : "",
    path: `/programs/${slug}`,
  });
  if (!sector) return <NotFound />;
  const list = coursesInSector(sector.code);
  const saving = sector.pathListFee - sector.pathFee;

  return (
    <>
      <PageIntro title={sector.name} crumbs={[{ to: "/", label: "Home" }, { to: "/programs", label: "Career sectors" }]}>
        <p>{sector.tagline}</p>
        <div className="mt-4"><ComingSoon /></div>
      </PageIntro>

      <Container className="grid gap-8 py-10 md:py-12 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-10">
        <div>
          <h2 className="font-display text-2xl font-bold">Learning path</h2>
          <p className="mt-2 text-slate">Take the courses in this order. Each one builds on the one before it.</p>
          <ol className="card mt-6 divide-y divide-mist overflow-hidden">
            {list.map((c, i) => (
              <Reveal as="li" key={c.code} delay={Math.min(i, 6) * 50}>
                <Link to={`/courses/${c.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-3 p-4 transition-colors hover:bg-brand-wash/40 sm:grid-cols-[2.25rem_1fr_auto]">
                  <span className="hidden h-8 w-8 items-center justify-center rounded-full bg-paper font-display text-sm font-bold text-slate transition-colors group-hover:bg-brand group-hover:text-white sm:flex">
                    {c.order}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <LevelBadge course={c} />
                      <span className="text-xs text-slate">{c.code}</span>
                    </div>
                    <p className="mt-1.5 font-display text-[17px] font-semibold leading-snug">{c.title}</p>
                    <p className="mt-1 text-sm text-slate">
                      {c.durationDays} days, about {c.learningHours} hours, {c.modulesCount} practical assignments
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-lg font-bold tabular-nums">{formatINR(c.earlyBirdFee)}</p>
                    <s className="text-xs text-slate">{formatINR(c.fee)}</s>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ol>
          {sector.note && (
            <p className="mt-6 rounded-md border border-mist bg-white p-4 text-sm leading-relaxed text-slate">{sector.note}</p>
          )}
        </div>

        <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <div className="card p-6">
            <h2 className="font-display text-lg font-semibold">Full learning path</h2>
            <p className="mt-4 font-display text-4xl font-bold">{formatINR(sector.pathFee)}</p>
            <p className="mt-1 text-sm text-slate">
              Save {formatINR(saving)} compared with {formatINR(sector.pathListFee)} for each course separately.
            </p>
            <dl className="mt-5 space-y-2 border-t border-mist pt-4 text-[15px]">
              <div className="flex justify-between"><dt className="text-slate">Courses</dt><dd className="font-semibold">{sector.courseCount}</dd></div>
              <div className="flex justify-between"><dt className="text-slate">Duration</dt><dd className="font-semibold">{sector.pathDays} days ({pathMonths(sector.pathDays)})</dd></div>
              <div className="flex justify-between"><dt className="text-slate">Learning time</dt><dd className="font-semibold">about {sector.pathHours} hours</dd></div>
              <div className="flex justify-between"><dt className="text-slate">Single course from</dt><dd className="font-semibold">{formatINR(sector.fromFee)}</dd></div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-slate">
              {pricingRules.gstNote} {pricingRules.emiNote}
            </p>
            <WaitlistLink sector={sector} className="btn-primary mt-5 w-full justify-center" />
            {site.comingSoon && <p className="mt-3 text-center text-xs text-slate">{site.launchNote}</p>}
          </div>
        </aside>
        {/* Path summary for phones and tablets (the sidebar is hidden there) */}
        <div className="card p-5 lg:hidden">
          <h2 className="font-display text-lg font-semibold">Full learning path</h2>
          <dl className="mt-3 grid grid-cols-2 gap-3 text-[15px]">
            <div><dt className="text-xs text-slate">Courses</dt><dd className="font-semibold">{sector.courseCount}</dd></div>
            <div><dt className="text-xs text-slate">Duration</dt><dd className="font-semibold">{sector.pathDays} days</dd></div>
            <div><dt className="text-xs text-slate">Learning time</dt><dd className="font-semibold">~{sector.pathHours} hrs</dd></div>
            <div><dt className="text-xs text-slate">You save</dt><dd className="font-semibold text-mint-deep">{formatINR(saving)}</dd></div>
          </dl>
          <p className="mt-3 text-xs text-slate">{pricingRules.gstNote} {pricingRules.emiNote}</p>
        </div>
      </Container>
      <MobileBuyBar label={`Full path, ${sector.courseCount} courses`} price={sector.pathFee} strike={sector.pathListFee}>
        <WaitlistLink sector={sector} className="btn-primary shrink-0" />
      </MobileBuyBar>
    </>
  );
}
