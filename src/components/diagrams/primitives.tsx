import { ArrowDown, Database } from "lucide-react";

/**
 * Small diagram kit in the site's own language: hairline boxes, ink text,
 * one accent tone for "the part this diagram is about". Everything stacks
 * vertically on small screens, so no diagram ever scrolls sideways.
 */

type Tone = "default" | "accent" | "muted" | "db" | "warn";

const toneClass: Record<Tone, string> = {
  default: "border-line-strong bg-raised",
  accent: "border-accent bg-accent-soft",
  muted: "border-line bg-sunken",
  db: "border-line-strong bg-raised",
  warn: "border-todo-line bg-todo",
};

export function Box({
  title,
  children,
  tone = "default",
  className = "",
}: {
  title: React.ReactNode;
  children?: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div className={`min-w-0 rounded-[4px] border px-4 py-3 ${toneClass[tone]} ${className}`}>
      <p className="flex items-center gap-2 font-sans text-[0.95rem] font-semibold leading-snug text-ink">
        {tone === "db" && <Database size={15} aria-hidden="true" className="shrink-0 text-accent" />}
        {title}
      </p>
      {children && <div className="mt-1 text-[0.88rem] leading-snug text-body">{children}</div>}
    </div>
  );
}

/** A downward connector with an optional label: what travels along it. */
export function Down({ label }: { label?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-2 py-1.5 text-[0.82rem] text-muted" aria-hidden={label ? undefined : true}>
      <ArrowDown size={16} aria-hidden="true" className="shrink-0 text-line-strong" />
      {label && <span>{label}</span>}
    </div>
  );
}

/** Side-by-side boxes on wider screens, stacked on phones. */
export function Row({ children, cols = 2 }: { children: React.ReactNode; cols?: 2 | 3 | 4 }) {
  const c = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return <div className={`grid gap-3 ${c}`}>{children}</div>;
}

/** A numbered sequence: each step is a box, joined by connectors. */
export function Steps({
  steps,
}: {
  steps: readonly { title: React.ReactNode; body?: React.ReactNode; tone?: Tone; actor?: string }[];
}) {
  return (
    <ol className="space-y-0">
      {steps.map((s, i) => (
        <li key={i}>
          {i > 0 && <Down />}
          <div className={`flex gap-3 rounded-[4px] border px-4 py-3 ${toneClass[s.tone ?? "default"]}`}>
            <span className="mt-px w-5 shrink-0 font-sans text-[0.9rem] font-semibold tabular-nums text-accent">{i + 1}</span>
            <div className="min-w-0">
              {s.actor && <p className="text-[0.8rem] text-muted">{s.actor}</p>}
              <p className="font-sans text-[0.95rem] font-semibold leading-snug text-ink">{s.title}</p>
              {s.body && <div className="mt-1 text-[0.88rem] leading-snug text-body">{s.body}</div>}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** One diagram with its title and a sentence saying how to read it. */
export function Fig({ title, caption, children }: { title: string; caption?: React.ReactNode; children: React.ReactNode }) {
  return (
    <figure className="rounded-[4px] border border-line bg-paper p-4 md:p-6">
      <h3 className="font-sans text-base font-semibold text-ink">{title}</h3>
      {caption && <p className="mt-1 max-w-2xl text-[0.92rem] text-muted">{caption}</p>}
      <div className="mt-5">{children}</div>
    </figure>
  );
}

/** A small aside inside a diagram: a rule the picture depends on. */
export function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 border-l-2 border-accent pl-3 text-[0.9rem] leading-snug text-body">{children}</p>;
}
