import { useMemo, useState } from "react";
import { Container, PageIntro, SectorCard } from "../components/ui";
import { courses, sectors, totals, type Sector } from "../lib/catalogue";
import { useSeo } from "../lib/seo";

const groups: { id: "all" | Sector["audienceGroup"]; label: string }[] = [
  { id: "all", label: "All sectors" },
  { id: "Students & professionals", label: "Students & professionals" },
  { id: "Educators", label: "Teachers" },
  { id: "School students", label: "School students" },
  { id: "Parents", label: "Parents" },
];

export default function Programs() {
  useSeo({
    title: "Career sectors and courses",
    description: `All ${totals.sectors} Wynex career sectors with ${totals.courses} short practical courses, fees and durations.`,
    path: "/programs",
  });
  const [group, setGroup] = useState<(typeof groups)[number]["id"]>("all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return sectors.filter((s) => {
      if (group !== "all" && s.audienceGroup !== group) return false;
      if (!term) return true;
      if (`${s.name} ${s.tagline} ${s.domain}`.toLowerCase().includes(term)) return true;
      return courses.some((c) => c.sectorCode === s.code && c.title.toLowerCase().includes(term));
    });
  }, [group, q]);

  return (
    <>
      <PageIntro title={`${totals.sectors} career sectors, ${totals.courses} courses`}>
        Each sector is an ordered path, from beginner courses to a capstone project. Search by skill or course name.
      </PageIntro>
      <Container className="py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter by audience">
            {groups.map((g) => (
              <button
                key={g.id}
                onClick={() => setGroup(g.id)}
                aria-pressed={group === g.id}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  group === g.id ? "border-ink bg-ink text-white" : "border-mist bg-white text-ink hover:border-brand"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
          <label className="order-first md:order-none md:w-80">
            <span className="sr-only">Search sectors and courses</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search, e.g. Excel, SEO, Python"
              className="field mt-0"
            />
          </label>
        </div>
        <p className="mt-6 text-sm text-slate" aria-live="polite">
          {list.length} {list.length === 1 ? "sector" : "sectors"}
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <div key={s.code} className="animate-rise" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
              <SectorCard sector={s} />
            </div>
          ))}
        </div>
        {list.length === 0 && (
          <div className="mt-6 card p-8 text-center">
            <p className="font-semibold">No sector matches “{q}”.</p>
            <p className="mt-1 text-slate">Try a broader word, or clear the filter.</p>
            <button className="btn-secondary mt-4" onClick={() => { setQ(""); setGroup("all"); }}>Show all sectors</button>
          </div>
        )}
      </Container>
    </>
  );
}
