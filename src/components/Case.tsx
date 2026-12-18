import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Container, Icon, Kicker } from "./ui";

export function useTitle(title: string) {
  useEffect(() => {
    const prev = document.title;
    document.title = title;
    return () => {
      document.title = prev;
    };
  }, [title]);
}

export function CaseHeader({
  kicker,
  title,
  dek,
  meta,
  actions,
  note,
  children,
}: {
  kicker: string;
  title: string;
  dek: string;
  meta: [string, ReactNode][];
  actions: ReactNode;
  note?: string;
  children?: ReactNode;
}) {
  return (
    <header>
      <Container className="pt-8 pb-12 sm:pt-12 sm:pb-16">
        <Link to="/#work" className="group inline-flex items-center gap-2 text-[14px] text-ink-3 transition-colors hover:text-ink">
          <Icon.ArrowLeft width={14} height={14} className="transition-transform group-hover:-translate-x-0.5" /> All work
        </Link>
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Kicker>{kicker}</Kicker>
            <h1 className="mt-6 font-display text-[2.9rem] leading-[0.98] sm:text-[4rem] lg:text-[4.6rem]">{title}</h1>
            <p className="mt-6 max-w-[40rem] font-display text-[21px] leading-snug text-ink-2 italic sm:text-[25px]">{dek}</p>
          </div>
          <div className="lg:col-span-4 lg:pt-2">
            <dl className="border-t border-ink text-[14px]">
              {meta.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6rem_1fr] gap-3 border-b border-rule py-3">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">{actions}</div>
            {note && <p className="mt-4 text-[13px] leading-relaxed text-ink-3">{note}</p>}
          </div>
        </div>
        {children && <div className="mt-14">{children}</div>}
      </Container>
    </header>
  );
}

/** Two-column body: sticky contents rail on large screens, a scrolling strip on small ones. */
export function CaseBody({ toc, children }: { toc: [string, string][]; children: ReactNode }) {
  const [active, setActive] = useState(toc[0]?.[0]);
  const listRef = useRef<HTMLOListElement>(null);

  // On small screens the contents strip scrolls sideways; keep the active item in view
  // without moving the page itself.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: link.offsetLeft - 20, behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const els = toc.map(([id]) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [toc]);

  return (
    <Container className="lg:grid lg:grid-cols-12 lg:gap-12">
      <nav
        aria-label="On this page"
        className="sticky top-16 z-30 -mx-5 border-y border-rule bg-paper px-5 sm:-mx-8 sm:px-8 lg:top-24 lg:col-span-3 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:px-0"
      >
        <p className="hidden text-[12px] font-medium tracking-[0.14em] text-ink-3 uppercase lg:block">Contents</p>
        <ol ref={listRef} className="relative flex gap-5 overflow-x-auto py-3 text-[14px] [scrollbar-width:none] lg:mt-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:py-0">
          {toc.map(([id, label], i) => {
            const isActive = active === id;
            return (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`grid grid-cols-[1.6rem_1fr] items-baseline whitespace-nowrap transition-colors lg:border-l lg:py-1.5 lg:pl-3 lg:whitespace-normal ${
                    isActive ? "text-ink lg:border-ink" : "text-ink-3 hover:text-ink lg:border-rule"
                  }`}
                >
                  <span className="tnum text-[12px]">{String(i + 1).padStart(2, "0")}</span>
                  <span>{label}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
      <div className="lg:col-span-9">{children}</div>
    </Container>
  );
}

export function CaseSection({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-12 border-t border-rule pt-8 pb-16 first:border-t-ink sm:pb-20 lg:scroll-mt-4">
      <p className="tnum text-[13px] text-bronze">{String(n).padStart(2, "0")}</p>
      <h2 id={`${id}-title`} className="mt-2 mb-8 max-w-[42rem] font-display text-[1.9rem] leading-[1.12] sm:text-[2.3rem]">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Long-form paragraphs at a comfortable measure. */
export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`max-w-[44rem] space-y-5 text-[17px] leading-[1.7] text-ink-2 ${className}`}>{children}</div>;
}

export function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="max-w-[44rem] border-l-2 border-brass py-1 pl-5">
      {title && <p className="font-medium text-ink">{title}</p>}
      <div className="mt-1 text-[15.5px] leading-relaxed text-ink-2">{children}</div>
    </aside>
  );
}

/** Rows of term and description separated by rules. */
export function Ledger({ rows, termWidth = "14rem" }: { rows: [ReactNode, ReactNode][]; termWidth?: string }) {
  return (
    <dl className="border-b border-rule">
      {rows.map(([k, v], i) => (
        <div
          key={i}
          className="grid gap-1 border-t border-rule py-4 sm:grid-cols-[var(--tw)_1fr] sm:gap-6"
          style={{ ["--tw" as string]: termWidth }}
        >
          <dt className="font-medium text-ink">{k}</dt>
          <dd className="text-[15.5px] leading-relaxed text-ink-2">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function NextProject({ to, label, title }: { to: string; label: string; title: string }) {
  return (
    <Container className="pb-24">
      <Link to={to} className="group block border-t border-ink pt-6">
        <p className="text-[12px] font-medium tracking-[0.14em] text-ink-3 uppercase">{label}</p>
        <p className="mt-3 flex items-center gap-4 font-display text-[2.4rem] leading-none sm:text-[3.4rem]">
          <span className="transition-colors group-hover:text-bronze">{title}</span>
          <Icon.Arrow width={30} height={30} className="transition-transform duration-300 group-hover:translate-x-2" />
        </p>
      </Link>
    </Container>
  );
}
