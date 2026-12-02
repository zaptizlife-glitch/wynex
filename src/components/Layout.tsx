import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import logo from "../assets/wynex-logo.png";
import logoLight from "../assets/wynex-logo-light.png";
import { site } from "../config/site";
import { sectors } from "../lib/catalogue";

const nav = [
  { to: "/programs", label: "Career sectors" },
  { to: "/pricing", label: "Pricing" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
];

export function Logo({ light = false, className = "h-9" }: { light?: boolean; className?: string }) {
  return <img src={light ? logoLight : logo} alt="Wynex Institute" className={`w-auto ${className}`} width={720} height={165} />;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // Stop the page scrolling behind the open mobile menu, and close it with Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${
        scrolled ? "border-mist shadow-[0_6px_20px_-14px_rgba(3,19,53,.35)]" : "border-transparent"
      }`}
    >
      <div className={`mx-auto flex max-w-page items-center justify-between px-4 transition-[height] duration-300 sm:px-5 ${scrolled ? "h-14 md:h-16" : "h-16 md:h-[72px]"}`}>
        <Link to="/" aria-label="Wynex Institute home" className="shrink-0">
          <Logo className={`transition-[height] duration-300 ${scrolled ? "h-7 md:h-8" : "h-8 md:h-9"}`} />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `relative rounded-md px-3 py-2 text-[15px] font-medium transition-colors hover:text-brand ${
                  isActive ? "text-brand after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand" : "text-ink-soft"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-primary hidden !min-h-[40px] !px-4 !py-2 sm:inline-flex">
            Join the waitlist
          </Link>
          <button
            className="relative flex h-11 w-11 items-center justify-center rounded-lg text-ink transition-colors hover:bg-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">Menu</span>
            <span aria-hidden className={`absolute h-0.5 w-5 rounded bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span aria-hidden className={`absolute h-0.5 w-5 rounded bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
            <span aria-hidden className={`absolute h-0.5 w-5 rounded bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="absolute inset-x-0 top-full z-40 lg:hidden">
          <button aria-label="Close menu" className="absolute left-0 top-0 h-[100dvh] w-full animate-fade bg-ink/40" onClick={() => setOpen(false)} />
          <nav aria-label="Mobile" className="relative animate-slideDown border-t border-mist bg-white px-4 pb-6 pt-2 shadow-lift">
            {nav.map((n, i) => (
              <NavLink
                key={n.to}
                to={n.to}
                style={{ animationDelay: `${60 + i * 40}ms` }}
                className={({ isActive }) =>
                  `flex min-h-[52px] animate-rise items-center justify-between border-b border-mist text-lg font-medium ${isActive ? "text-brand" : "text-ink"}`
                }
              >
                {n.label}
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-slate" aria-hidden>
                  <path d="M6 3l5 5-5 5" />
                </svg>
              </NavLink>
            ))}
            <Link to="/contact" className="btn-primary mt-5 w-full animate-rise" style={{ animationDelay: "280ms" }}>
              Join the waitlist
            </Link>
            <p className="mt-4 text-center text-sm text-slate">{site.launchNote}</p>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const groups = [
    { title: "Tech & AI", list: sectors.filter((s) => s.tier === "tech") },
    { title: "Professional", list: sectors.filter((s) => s.tier === "professional" || s.tier === "communication") },
    { title: "School & parents", list: sectors.filter((s) => s.tier === "school" || s.tier === "parents") },
  ];
  return (
    <footer className="relative mt-20 overflow-hidden bg-ink text-white/75 md:mt-24">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-brand to-mint" />
      <div className="mx-auto grid max-w-page gap-10 px-5 py-12 sm:grid-cols-2 md:py-14 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light className="h-10" />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/85">{site.tagline}</p>
          <p className="mt-4 text-sm">{site.city}</p>
          <a className="mt-1 inline-block text-sm text-white hover:text-mint" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        {groups.map((g) => (
          <details key={g.title} className="group border-t border-white/10 pt-4 sm:border-0 sm:pt-0" open>
            <summary className="flex cursor-pointer list-none items-center justify-between font-display text-base font-semibold text-white sm:pointer-events-none">
              {g.title}
              <span className="text-white/50 transition-transform group-open:rotate-45 sm:hidden" aria-hidden>+</span>
            </summary>
            <ul className="mt-3 space-y-2 text-sm">
              {g.list.map((s) => (
                <li key={s.code}>
                  <Link className="inline-block py-0.5 transition-colors hover:text-white" to={`/programs/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-page flex-col gap-3 px-5 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Wynex Institute. Certificates are skill credentials, not university degrees.</p>
          <div className="flex gap-5">
            <Link className="hover:text-white" to="/pricing">Pricing</Link>
            <Link className="hover:text-white" to="/privacy">Privacy</Link>
            <Link className="hover:text-white" to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main id="main" key={pathname} className="flex-1 animate-fade">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
