import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { profile } from "../data/profile";
import { PointerGlow } from "./PointerGlow";
import { Container } from "./ui";

const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait a frame so the target exists after a route change.
      requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView());
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash]);
  return null;
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const onProject = location.pathname.startsWith("/projects/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 bg-paper transition-[border-color] duration-300 ${
        scrolled || open ? "border-b border-rule" : "border-b border-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link to="/" className="group flex items-baseline gap-3" aria-label={`${profile.name}, home`}>
          <span className="font-display text-[21px] leading-none tracking-[-0.01em]">{profile.name}</span>
          <span className="hidden text-[13px] text-ink-3 transition-colors group-hover:text-ink sm:inline">
            {profile.role}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7 text-[14.5px]">
            {NAV.map((n) => {
              const current = n.label === "Work" && onProject;
              return (
                <li key={n.href}>
                  <Link
                    to={n.href}
                    aria-current={current ? "page" : undefined}
                    className={`relative py-1 transition-colors hover:text-ink ${current ? "text-ink" : "text-ink-2"}
                      after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:bg-ink after:transition-transform after:duration-300
                      ${current ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="-mr-2 px-2 py-2 text-[14.5px] font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-rule md:hidden">
          <Container>
            <ul className="divide-y divide-rule py-2">
              {NAV.map((n, i) => (
                <li key={n.href}>
                  <Link to={n.href} className="flex items-baseline gap-4 py-4">
                    <span className="tnum w-5 text-[12px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[26px] leading-none">{n.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex gap-6 border-t border-rule py-5 text-[14.5px] text-ink-2">
              <a href={profile.github} target="_blank" rel="noreferrer" className="link">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="on-night relative z-[1] bg-night text-night-muted">
      <Container>
        <div className="grid gap-8 border-t border-night-rule py-10 text-[14px] sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-[20px] text-night-fg">{profile.name}</p>
            <p className="mt-1">
              {profile.role}, {profile.location}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:col-span-4">
            <li>
              <a href={`mailto:${profile.email}`} className="link text-night-fg">
                Email
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="link text-night-fg">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link text-night-fg">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href="/Mantra_Mehta_Resume.pdf" target="_blank" rel="noreferrer" className="link text-night-fg">
                Resume<span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <p className="leading-relaxed sm:col-span-2 lg:col-span-4 lg:text-right">
            Set in Newsreader and Instrument Sans. Built with React, TypeScript and Tailwind CSS.
            <br />© {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}

export function Layout() {
  return (
    <div className="relative isolate min-h-screen">
      <a
        href="#main"
        className="sr-only z-50 bg-ink px-3 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <PointerGlow />
      <ScrollManager />
      <Header />
      <main id="main" className="relative z-[1]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
