import { useEffect, useRef, useState, type ReactNode, type SVGProps } from "react";
import { Link } from "react-router-dom";

type IconProps = SVGProps<SVGSVGElement>;
const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const Icon = {
  Github: (p: IconProps) => (
    <svg {...base} {...p} fill="currentColor" stroke="none">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  ),
  Linkedin: (p: IconProps) => (
    <svg {...base} {...p} fill="currentColor" stroke="none">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  ),
  Arrow: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  ArrowDown: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  ),
  ArrowLeft: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  ),
  External: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M8 6h10v10M18 6 6 18" />
    </svg>
  ),
  Close: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  ),
  Expand: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  ),
};

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[80rem] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

/** Small uppercase label with a short brass rule. Used sparingly, above section titles. */
export function Kicker({ children, className = "", night }: { children: ReactNode; className?: string; night?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[12px] font-medium tracking-[0.14em] uppercase ${night ? "text-night-muted" : "text-ink-3"} ${className}`}
    >
      <span aria-hidden className="h-px w-6 bg-brass" />
      {children}
    </p>
  );
}

export function SectionHeading({
  kicker,
  title,
  intro,
  id,
  aside,
}: {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-12 grid gap-6 border-t border-ink pt-6 sm:mb-16 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <Kicker>{kicker}</Kicker>
      </div>
      <div className="lg:col-span-8">
        <h2 id={id} className="font-display text-[2rem] leading-[1.1] sm:text-[2.6rem]">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">{intro}</p>}
        {aside}
      </div>
    </div>
  );
}

/** Plain-text list separated by thin dots, in place of pill badges. */
export function InlineList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-2.5 gap-y-1 text-[14px] text-ink-3 ${className}`}>
      {items.map((s, i) => (
        <li key={s} className="flex items-center gap-2.5">
          {i > 0 && <span aria-hidden className="size-[3px] rounded-full bg-rule-strong" />}
          {s}
        </li>
      ))}
    </ul>
  );
}

const btnBase =
  "group/btn inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[14.5px] font-medium transition-colors duration-200";
const btnVariants = {
  primary: "bg-ink text-paper hover:bg-[#33302a]",
  secondary: "border border-rule-strong text-ink hover:border-ink hover:bg-paper-2",
  night: "border border-night-rule text-night-fg hover:border-night-muted hover:bg-night-2",
};

/** Anchor styled as a button. Internal paths render a router Link. */
export function ButtonLink({
  href,
  children,
  variant = "secondary",
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof btnVariants;
  external?: boolean;
  className?: string;
}) {
  const cls = `${btnBase} ${btnVariants[variant]} ${className}`;
  if (href.startsWith("/") && !href.startsWith("/#") && !external) {
    return (
      <Link to={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Underlined link with a trailing arrow that nudges on hover. */
export function ArrowLink({
  href,
  children,
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const inner = (
    <>
      <span className="link">{children}</span>
      {external ? (
        <Icon.External width={13} height={13} className="shrink-0 transition-transform duration-200 group-hover/a:-translate-y-px group-hover/a:translate-x-px" />
      ) : (
        <Icon.Arrow width={14} height={14} className="shrink-0 transition-transform duration-200 group-hover/a:translate-x-0.5" />
      )}
    </>
  );
  const cls = `group/a inline-flex items-center gap-1.5 ${className}`;
  if (!external && href.startsWith("/") && !href.startsWith("/#")) {
    return (
      <Link to={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {inner}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** Verdict label that mirrors the AgentTrace UI: text plus a symbol, never color alone. */
export function Verdict({ kind }: { kind: "PASS" | "INCONCLUSIVE" | "ERRORED" }) {
  const styles = {
    PASS: "border-pass/50 text-pass",
    INCONCLUSIVE: "border-warn/50 text-warn",
    ERRORED: "border-warn/50 text-warn",
  }[kind];
  const mark = kind === "PASS" ? "✓" : "◐";
  return (
    <span className={`inline-flex items-center gap-1.5 border px-1.5 py-px font-mono text-[11px] font-medium tracking-wide ${styles}`}>
      <span aria-hidden>{mark}</span>
      {kind}
    </span>
  );
}

/** Fades content in once it scrolls into view. Disabled by reduced-motion CSS. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
