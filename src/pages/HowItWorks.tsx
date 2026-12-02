import { Container, PageIntro } from "../components/ui";
import { policy } from "../lib/catalogue";
import { useSeo } from "../lib/seo";

const weightage = [
  { level: "Beginner", rows: [15, 45, 25, 10, 5] },
  { level: "Intermediate", rows: [10, 45, 30, 10, 5] },
  { level: "Advanced", rows: [10, 40, 35, 10, 5] },
  { level: "Capstone", rows: [5, 40, 40, 10, 5] },
  { level: "Foundation", rows: [20, 40, 30, 10, 0] },
];
const parts = ["Knowledge checks", "Module assignments", "Final project", "Documentation & presentation", "Professional skills"];

export default function HowItWorks() {
  useSeo({
    title: "How it works",
    description: "How Wynex courses are assessed: a practical task in every module, mentor review, a 60% pass mark and resubmissions.",
    path: "/how-it-works",
  });
  return (
    <>
      <PageIntro title="How courses and marks work">
        Every module ends with a practical task. A mentor checks each one, so a Wynex certificate shows work you actually
        did.
      </PageIntro>
      <Container className="space-y-14 py-10 md:space-y-16 md:py-12">
        <section>
          <h2 className="font-display text-2xl font-bold">From submission to certificate</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {policy.flow.map((step, i) => (
              <li key={step} className="card card-hover p-5">
                <span className="font-display text-sm font-bold text-brand">Step {i + 1}</span>
                <p className="mt-1.5 font-semibold leading-snug">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-prose text-slate">{policy.note}</p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold">Types of practical work</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Practical exercise", "A hands-on task with a tool, such as building a spreadsheet model or running a scan."],
              ["Case study", "Analyse a realistic situation and recommend what to do, with reasons."],
              ["Research task", "Find, check and cite real examples or data, then summarise them."],
              ["Project submission", "Build something complete, like an app, a campaign or a report, and submit it."],
            ].map(([t, b]) => (
              <div key={t} className="card card-hover p-5">
                <h3 className="font-display text-lg font-semibold">{t}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate">{b}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold">Marks by level (out of 100)</h2>
          <div className="mt-6 overflow-x-auto card">
            <table className="w-full min-w-[600px] text-left text-[15px]">
              <thead className="bg-paper text-sm text-slate">
                <tr>
                  <th className="sticky left-0 bg-paper px-4 py-3 font-medium">Part</th>
                  {weightage.map((w) => <th key={w.level} className="px-4 py-3 font-medium">{w.level}</th>)}
                </tr>
              </thead>
              <tbody>
                {parts.map((p, i) => (
                  <tr key={p} className="border-t border-mist">
                    <th scope="row" className="sticky left-0 bg-white px-4 py-3 font-semibold">{p}</th>
                    {weightage.map((w) => (
                      <td key={w.level} className="px-4 py-3 tabular-nums">{w.rows[i] || "–"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold">Rubric for each assignment</h2>
            <table className="mt-5 w-full text-left text-[15px]">
              <tbody>
                {policy.rubric.map((r) => (
                  <tr key={r.criterion} className="border-t border-mist">
                    <td className="py-2.5 pr-4">{r.criterion}</td>
                    <td className="py-2.5 text-right font-semibold tabular-nums">{r.weight}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">Passing and resubmitting</h2>
            <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed">
              <li>The pass mark is {policy.passMark}% for every assignment and the final project.</li>
              <li>Below that, you get written feedback and can resubmit within {policy.resubmitWithinDays} days.</li>
              <li>You can resubmit up to {policy.resubmissions} times.</li>
              <li>The certificate is issued only after every assignment and the final project pass.</li>
            </ul>
          </div>
        </section>
      </Container>
    </>
  );
}
