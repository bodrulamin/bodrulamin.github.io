import Link from "next/link";
import Image from "next/image";
import type { Screen } from "@/content/projects";

/** "Open to opportunities" with a steady green dot. */
export function Status({ label = "Open to opportunities" }: { label?: string }) {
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
    <header className="border-b border-line pb-10 pt-14 md:pb-14 md:pt-20">
      <h1 className="text-[clamp(2.2rem,1.6rem+2.4vw,3.4rem)] leading-[1.08] tracking-[-0.015em]">{title}</h1>
      {lede && <p className="mt-5 max-w-2xl text-lg text-body">{lede}</p>}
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
