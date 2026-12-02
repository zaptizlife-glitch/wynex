import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { site, pricingRules } from "../config/site";
import { formatINR, levelLabel, pathMonths, type Course, type Sector } from "../lib/catalogue";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-page px-4 sm:px-5 ${className}`}>{children}</div>;
}

export function PageIntro({ title, children, crumbs }: { title: string; children?: ReactNode; crumbs?: { to: string; label: string }[] }) {
  return (
    <section className="relative overflow-hidden border-b border-mist bg-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-4 top-24 h-48 w-48 rounded-full bg-mint/10 blur-3xl" />
      <Container className="relative py-10 sm:py-12 md:py-16">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-y-1 text-sm text-slate animate-fade">
            {crumbs.map((c, i) => (
              <span key={c.to} className="flex items-center">
                {i > 0 && <span className="mx-2 text-mist" aria-hidden>/</span>}
                <Link className="hover:text-brand" to={c.to}>{c.label}</Link>
              </span>
            ))}
          </nav>
        )}
        <h1 className="max-w-3xl animate-rise font-display text-[2rem] font-bold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">{title}</h1>
        {children && (
          <div className="mt-4 max-w-prose animate-rise text-base leading-relaxed text-slate [animation-delay:120ms] sm:mt-5 sm:text-lg">
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}

export function ComingSoon({ className = "" }: { className?: string }) {
  if (!site.comingSoon) return null;
  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-mint-wash px-2.5 py-0.5 text-xs font-semibold text-mint-deep ${className}`}>
      <span className="relative flex h-1.5 w-1.5" aria-hidden>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
      </span>
      Coming soon
    </span>
  );
}

const levelStyles: Record<string, string> = {
  Beginner: "bg-mint-wash text-mint-deep",
  Intermediate: "bg-brand-wash text-brand-deep",
  Advanced: "bg-[#EEE9FB] text-[#4B2FA0]",
  Capstone: "bg-ink text-white",
  Foundation: "bg-marigold-wash text-[#8A5A0F]",
};
export function LevelBadge({ course }: { course: Course }) {
  const l = levelLabel(course);
  return <span className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${levelStyles[l]}`}>{l}</span>;
}

export function Price({ fee, earlyBird, size = "md" }: { fee: number; earlyBird: number; size?: "md" | "lg" }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className={`font-display font-bold text-ink ${size === "lg" ? "text-4xl" : "text-xl"}`}>{formatINR(earlyBird)}</span>
        <s className="text-sm text-slate">{formatINR(fee)}</s>
        <span className="rounded bg-mint-wash px-1.5 py-0.5 text-xs font-semibold text-mint-deep">-{pricingRules.earlyBirdPercent}%</span>
      </div>
      <p className="mt-1 text-xs text-slate">Early-bird price for launch batches</p>
    </div>
  );
}

export function SectorCard({ sector }: { sector: Sector }) {
  return (
    <Link to={`/programs/${sector.slug}`} className="card card-hover group relative flex h-full flex-col overflow-hidden p-5">
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-mint transition-transform duration-500 group-hover:scale-x-100" />
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-md bg-brand-wash px-2 py-0.5 font-display text-xs font-semibold text-brand-deep">{sector.code}</span>
        <ComingSoon />
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold leading-snug transition-colors group-hover:text-brand">{sector.name}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate">{sector.tagline}</p>
      <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-mist pt-4 text-sm">
        <div>
          <dt className="text-xs text-slate">Courses</dt>
          <dd className="font-semibold">{sector.courseCount}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate">Full path</dt>
          <dd className="font-semibold">{pathMonths(sector.pathDays).replace("about ", "~")}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate">From</dt>
          <dd className="font-semibold text-brand">{formatINR(sector.fromFee)}</dd>
        </div>
      </dl>
    </Link>
  );
}

export function WaitlistLink({ course, sector, className = "btn-primary" }: { course?: Course; sector?: Sector; className?: string }) {
  const q = course ? `?course=${course.code}` : sector ? `?sector=${sector.code}` : "";
  return (
    <Link to={`/contact${q}`} className={className}>
      {site.comingSoon ? "Join the waitlist" : "Apply now"}
    </Link>
  );
}

/** Price and button pinned to the bottom of the screen on phones and tablets. */
export function MobileBuyBar({ label, price, strike, children }: { label: string; price: number; strike?: number; children: ReactNode }) {
  return (
    <>
      <div className="h-24 lg:hidden" aria-hidden />
      <div className="fixed inset-x-0 bottom-0 z-40 animate-slideUp border-t border-mist bg-white px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 shadow-bar lg:hidden">
        <div className="mx-auto flex max-w-page items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-slate">{label}</p>
            <p className="flex items-baseline gap-2">
              <span className="font-display text-xl font-bold">{formatINR(price)}</span>
              {strike && <s className="text-xs text-slate">{formatINR(strike)}</s>}
            </p>
          </div>
          {children}
        </div>
      </div>
    </>
  );
}
