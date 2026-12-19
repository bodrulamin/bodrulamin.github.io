import Link from "next/link";
import Image from "next/image";
import type { CaseStudy, Screen } from "@/content/projects";

/** "Open to conversations" with a steady green dot. */
export function Status({ label = "Open to conversations" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.95rem] text-body">
      <span className="relative inline-flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-signal/25 scale-[1.9]" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-signal" />
      </span>
      {label}
    </span>
  );
}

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
      ? "bg-ink text-paper hover:bg-accent border-ink hover:border-accent"
      : "bg-transparent text-ink border-line-strong hover:border-ink";
  const className = `inline-flex items-center gap-2 rounded-[3px] border px-5 py-2.5 text-[0.95rem] font-medium transition-colors ${cls}`;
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
    <header className="border-b border-line pb-8 pt-10 md:pb-10 md:pt-14">
      <h1 className="text-[clamp(2rem,1.5rem+2vw,3rem)] leading-[1.08] tracking-[-0.015em]">{title}</h1>
      {lede && <p className="mt-4 max-w-2xl text-[1.0625rem] text-body md:text-lg">{lede}</p>}
      {children}
    </header>
  );
}

/** Section title inside a page: serif heading with a hairline above. */
export function SectionTitle({ id, children, aside }: { id?: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-4">
      <h2 id={id} className="text-2xl md:text-[1.75rem]">
        {children}
      </h2>
      {aside}
    </div>
  );
}

/**
 * Case studies as a compact grid: every project visible at once, one click
 * to the full write-up. Desktop covers are cropped to the top of the screen;
 * phone apps show two screens side by side on a tinted panel.
 */
export function ProjectGrid({ projects, className = "" }: { projects: readonly CaseStudy[]; className?: string }) {
  return (
    <ul className={`grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
      {projects.map((cs, i) => (
        <li key={cs.slug}>
          <Link href={`/work/${cs.slug}/`} className="group block">
            <div className="aspect-[16/10] overflow-hidden rounded-[4px] border border-line bg-sunken">
              {cs.cover.frame === "phone" ? (
                <div className="flex h-full items-center justify-center gap-3 pt-4">
                  {[cs.cover, cs.screens[0] ?? cs.cover].map((s) => (
                    <Image
                      key={s.src}
                      src={s.src}
                      alt=""
                      width={s.width}
                      height={s.height}
                      sizes="140px"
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
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              )}
            </div>
            <p className="mt-4 text-sm text-muted">
              {cs.kind}
              {cs.stage && <span className="ml-2 rounded-[3px] border border-todo-line bg-todo px-1.5 py-px text-[0.78rem] font-medium text-ink">{cs.stage.split(":")[0]}</span>}
            </p>
            <h3 className="mt-1 text-2xl leading-tight group-hover:text-accent">{cs.name}</h3>
            <p className="mt-2 text-[0.98rem] leading-relaxed">{cs.summary}</p>
            <p className="mt-2 text-sm text-muted">{cs.stack.slice(0, 4).join(", ")}</p>
            <span className="mt-3 inline-block text-[0.95rem] font-medium text-ink underline decoration-line-strong underline-offset-[0.35em] group-hover:decoration-ink">
              Read the case study<span className="sr-only"> for {cs.name}</span>
            </span>
          </Link>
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
