import { useState } from "react";
import { Link } from "react-router-dom";
import { coursesInSector, formatINR, levelLabel, pathMonths, sectorByCode } from "../lib/catalogue";

const featured: [string, string][] = [
  ["DAT", "Data Analytics"],
  ["AIP", "Generative AI"],
  ["DMG", "Digital Marketing"],
  ["SWE", "Web Development"],
];
const dot: Record<string, string> = {
  Beginner: "bg-mint",
  Intermediate: "bg-brand",
  Advanced: "bg-[#8B6BF2]",
  Capstone: "bg-white",
  Foundation: "bg-mint",
};

/** The home-page hero: a sector's full learning path, drawn as an ordered route of courses. */
export default function PathTrack() {
  const [code, setCode] = useState(featured[0][0]);
  const sector = sectorByCode(code)!;
  const list = coursesInSector(code);
  return (
    <div className="relative min-w-0 animate-rise rounded-2xl border border-white/10 bg-white/[.04] p-4 shadow-[0_30px_80px_-30px_rgba(25,81,254,.45)] backdrop-blur-sm [animation-delay:200ms] sm:p-6">
      <div role="tablist" aria-label="Example learning paths" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {featured.map(([c, label]) => {
          const active = c === code;
          return (
            <button
              key={c}
              role="tab"
              aria-selected={active}
              onClick={() => setCode(c)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-300 ${
                active ? "bg-white text-ink shadow" : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <ol key={code} className="relative mt-5" role="tabpanel" aria-label={`${sector.name} learning path`}>
        <span aria-hidden className="path-line absolute bottom-3 left-[7px] top-3 w-0.5 rounded bg-gradient-to-b from-mint via-brand to-white/60" />
        {list.map((c, i) => (
          <li key={c.code} className="relative flex items-baseline gap-3 py-[5px] pl-7 animate-fade" style={{ animationDelay: `${300 + i * 70}ms` }}>
            <span
              className={`absolute left-[2px] top-[10px] h-3 w-3 animate-pop rounded-full ring-[3px] ring-ink ${dot[levelLabel(c)]}`}
              style={{ animationDelay: `${300 + i * 70}ms` }}
              aria-hidden
            />
            <Link to={`/courses/${c.slug}`} className="flex-1 text-[13.5px] leading-snug text-white/90 transition-colors hover:text-mint sm:text-[14px]">
              {c.title}
            </Link>
            <span className="shrink-0 text-xs tabular-nums text-white/50">{c.durationDays}d</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-2 border-t border-white/10 pt-4 text-sm text-white/70">
        <p>{list.length} courses, {pathMonths(sector.pathDays)}</p>
        <p>
          Full path <span className="font-display text-xl font-bold text-white">{formatINR(sector.pathFee)}</span>
        </p>
      </div>
    </div>
  );
}
