import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Container, PageIntro } from "../components/ui";
import { site } from "../config/site";
import { courseByCode, coursesInSector, sectorByCode, sectors } from "../lib/catalogue";
import { useSeo } from "../lib/seo";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  useSeo({
    title: "Join the waitlist",
    description: "Join the Wynex waitlist for your chosen course or sector and keep the early-bird price.",
    path: "/contact",
  });
  const [params] = useSearchParams();
  const preCourse = courseByCode(params.get("course") ?? "");
  const [sectorCode, setSectorCode] = useState(preCourse?.sectorCode ?? sectorByCode(params.get("sector") ?? "")?.code ?? "");
  const [courseCode, setCourseCode] = useState(preCourse?.code ?? "");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = {
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      sector: sectorByCode(sectorCode)?.name ?? "",
      course: courseCode ? `${courseCode} ${courseByCode(courseCode)?.title ?? ""}` : "Full path or not sure",
      message: String(form.get("message") ?? "").trim(),
    };
    if (!data.name || !data.email || !data.sector) {
      setError("Add your name, email and the sector you’re interested in.");
      return;
    }
    setError("");
    if (!site.waitlistEndpoint) {
      // No form service configured yet: open the visitor's email app with the details filled in.
      const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Waitlist: " + data.sector)}&body=${encodeURIComponent(body)}`;
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(site.waitlistEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const courseOptions = sectorCode ? coursesInSector(sectorCode) : [];

  return (
    <>
      <PageIntro title={site.comingSoon ? "Join the waitlist" : "Apply or ask a question"}>
        {site.comingSoon ? site.launchNote : "Tell us what you’d like to study and we’ll reply within two working days."}
      </PageIntro>
      <Container className="grid gap-12 py-12 md:grid-cols-[1.4fr_1fr]">
        {status === "sent" ? (
          <div className="rounded-lg border border-brand/40 bg-brand-wash p-8" role="status">
            <h2 className="font-display text-2xl font-bold">You’re on the waitlist</h2>
            <p className="mt-2 leading-relaxed text-ink-soft">
              We’ll email you when enrolment opens for your sector, with your early-bird price.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-5 card p-6 md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold">
                Full name
                <input name="name" autoComplete="name" required className="field" />
              </label>
              <label className="block text-sm font-semibold">
                Phone or WhatsApp
                <input name="phone" type="tel" autoComplete="tel" className="field" placeholder="+91" />
              </label>
            </div>
            <label className="block text-sm font-semibold">
              Email
              <input name="email" type="email" autoComplete="email" required className="field" />
            </label>
            <label className="block text-sm font-semibold">
              Career sector
              <select value={sectorCode} onChange={(e) => { setSectorCode(e.target.value); setCourseCode(""); }} className="field" required>
                <option value="">Choose a sector</option>
                {sectors.map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}
              </select>
            </label>
            <label className="block text-sm font-semibold">
              Course <span className="font-normal text-slate">(optional)</span>
              <select value={courseCode} onChange={(e) => setCourseCode(e.target.value)} className="field" disabled={!sectorCode}>
                <option value="">Full path or not sure yet</option>
                {courseOptions.map((c) => <option key={c.code} value={c.code}>{c.order}. {c.title}</option>)}
              </select>
            </label>
            <label className="block text-sm font-semibold">
              Anything we should know? <span className="font-normal text-slate">(optional)</span>
              <textarea name="message" rows={3} className="field" />
            </label>
            {error && <p className="text-sm font-semibold text-[#B42318]" role="alert">{error}</p>}
            {status === "error" && (
              <p className="text-sm font-semibold text-[#B42318]" role="alert">
                Your details weren’t sent. Check your connection and try again, or email {site.email}.
              </p>
            )}
            <button type="submit" className="btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Joining…" : "Join the waitlist"}
            </button>
            <p className="text-xs text-slate">We use these details only to contact you about Wynex courses.</p>
          </form>
        )}
        <aside className="space-y-6 text-[15px]">
          <div>
            <h2 className="font-display text-lg font-semibold">Email</h2>
            <a className="mt-1 block text-brand hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold">Phone and WhatsApp</h2>
            <p className="mt-1">{site.phone}</p>
            <a className="mt-1 inline-block text-brand hover:underline" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
              Message us on WhatsApp
            </a>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold">Location</h2>
            <p className="mt-1">{site.city}. All courses are online.</p>
          </div>
        </aside>
      </Container>
    </>
  );
}
