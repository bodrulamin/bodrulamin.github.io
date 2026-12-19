import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy, Screen } from "@/content/projects";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  download?: boolean | string;
  external?: boolean;
};

export function Button({ href, children, variant = "primary", download, external }: ButtonProps) {
  const cls =
    variant === "primary"
      ? "bg-accent text-paper border-accent hover:bg-accent-dark hover:border-accent-dark"
      : "bg-paper text-accent border-accent hover:bg-accent-soft";
  const className = `inline-flex items-center gap-2 rounded-[6px] border px-4 py-2 text-base font-semibold transition-colors ${cls}`;
  if (download || external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={className}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** Page title block used by every inner page. */
export function PageHeader({ title, lede, children }: { title: string; lede?: string; children?: React.ReactNode }) {
  return (
    <header className="pb-2 pt-10 md:pt-12">
      <h1 className="text-hero">{title}</h1>
      {lede && <p className="mt-4 max-w-2xl text-lg text-body">{lede}</p>}
      {children}
    </header>
  );
}

/** Section title inside a page: navy heading on a navy rule. */
export function SectionTitle({ id, children, aside }: { id?: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b-[1.5px] border-accent pb-2">
      <h2 id={id} className="scroll-mt-24 text-xl">
        {children}
      </h2>
      {aside}
    </div>
  );
}

/**
 * Case studies two to a row, so the screenshots are large enough to read,
 * with one click to the full write-up. Desktop covers are cropped to the top of the screen;
 * phone apps show two screens side by side on a tinted panel.
 */
export function ProjectGrid({ projects, className = "" }: { projects: readonly CaseStudy[]; className?: string }) {
  return (
    <ul className={`grid gap-x-8 gap-y-12 sm:grid-cols-2 ${className}`}>
      {projects.map((cs, i) => (
        <li key={cs.slug}>
          <Link href={`/work/${cs.slug}/`} className="group flex h-full flex-col">
            <div className="aspect-[16/10] overflow-hidden rounded-t-[4px] border border-line bg-canvas">
              {cs.cover.frame === "phone" ? (
                <div className="flex h-full items-center justify-center gap-3 pt-4">
                  {[cs.cover, cs.screens[0] ?? cs.cover].map((s) => (
                    <Image
                      key={s.src}
                      src={s.src}
                      alt=""
                      width={s.width}
                      height={s.height}
                      sizes="(min-width: 640px) 220px, 40vw"
                      className="h-[110%] w-auto self-start rounded-[12px] border border-line"
                    />
                  ))}
                </div>
              ) : (
                <Image
                  src={cs.cover.src}
                  alt=""
                  width={cs.cover.width}
                  height={cs.cover.height}
                  priority={i === 0}
                  sizes="(min-width: 1152px) 528px, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              )}
            </div>
            <div className="edge-card flex-1">
              {/* The link sits at the right of the name, and drops below it when the two do not fit on one line. */}
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-xl leading-tight text-accent-dark">{cs.name}</h3>
                  {cs.stage && (
                    <span className="whitespace-nowrap rounded-[3px] border border-todo-line bg-todo px-1.5 py-px text-sm font-medium text-ink">
                      {cs.stage.split(":")[0]}
                    </span>
                  )}
                </div>
                <span className="whitespace-nowrap text-base font-semibold text-accent underline decoration-line-strong underline-offset-[0.35em] group-hover:decoration-accent">
                  Read the case study<span className="sr-only"> for {cs.name}</span>
                </span>
              </div>
              <p className="mt-2 text-base leading-relaxed">{cs.summary}</p>
              <p className="mt-2 text-sm text-muted">{cs.stack.slice(0, 4).join(", ")}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

type WorkItem = { name: string; context: string; body: string; href: string | null };

/** Other work, without a case study: one tinted card each. */
export function WorkList({ items, className = "" }: { items: readonly WorkItem[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((w) => (
        <li key={w.name} className="edge-card">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <p className="font-bold text-accent-dark">
              {w.href ? (
                <a href={w.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:underline">
                  {w.name}
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                w.name
              )}
            </p>
            <p className="text-sm font-semibold text-muted">{w.context}</p>
          </div>
          <p className="mt-1 text-base">{w.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** A product screenshot in a quiet frame. Phones get a device-like radius. */
export function Shot({ screen, priority = false, className = "" }: { screen: Screen; priority?: boolean; className?: string }) {
  const radius = screen.frame === "desktop" ? "rounded-[4px]" : "rounded-[22px]";
  return (
    <figure className={className}>
      <div className={`overflow-hidden border border-line bg-raised ${radius} ${screen.frame === "desktop" ? "" : "p-1.5"}`}>
        <Image
          src={screen.src}
          alt={screen.alt}
          width={screen.width}
          height={screen.height}
          priority={priority}
          sizes={screen.frame === "desktop" ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 768px) 260px, 60vw"}
          className={`h-auto w-full ${screen.frame === "desktop" ? "" : "rounded-[17px]"}`}
        />
      </div>
      <figcaption className="mt-2 text-sm text-muted">{screen.caption}</figcaption>
    </figure>
  );
}
