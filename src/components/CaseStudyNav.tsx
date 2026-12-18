"use client";

import { useEffect } from "react";
import { ChevronDown } from "lucide-react";

type Section = { readonly id: string; readonly title: string };

/** Opens the collapsed section that holds the element `id`, if any. */
function reveal(id: string) {
  const target = document.getElementById(id);
  const details = target?.closest("details");
  if (details && !details.open) details.open = true;
}

/**
 * Case study section navigation.
 * Desktop: a sticky numbered list beside the text.
 * Phone and tablet: a sticky "Jump to section" menu under the site header.
 * Following a link opens its section if it is collapsed, and every section
 * opens before printing so the printout is complete.
 */
export function CaseStudyNav({ sections }: { sections: readonly Section[] }) {
  useEffect(() => {
    const onHash = () => reveal(decodeURIComponent(location.hash.slice(1)));
    const onPrint = () => document.querySelectorAll("details").forEach((d) => (d.open = true));
    onHash();
    window.addEventListener("hashchange", onHash);
    window.addEventListener("beforeprint", onPrint);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("beforeprint", onPrint);
    };
  }, []);

  const go = (id: string) => () => reveal(id);

  return (
    <>
      <nav aria-label="Sections" className="no-print hidden lg:block">
        <ol className="sticky top-24 space-y-2 text-[0.92rem]">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} onClick={go(s.id)} className="flex gap-3 text-muted hover:text-ink">
                <span className="w-4 tabular-nums">{i + 1}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <nav aria-label="Sections" className="no-print sticky top-16 z-30 -mx-5 border-b border-line bg-paper/95 px-5 backdrop-blur md:-mx-8 md:px-8 lg:hidden">
        <details className="group/j">
          <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[0.95rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
            Jump to section
            <ChevronDown size={16} aria-hidden="true" className="transition-transform group-open/j:rotate-180" />
          </summary>
          <ol className="grid grid-cols-2 gap-x-6 gap-y-1 pb-3 text-[0.95rem]">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    reveal(s.id);
                    e.currentTarget.closest("details")?.removeAttribute("open");
                  }}
                  className="flex gap-2 py-1.5 text-muted hover:text-ink"
                >
                  <span className="w-4 tabular-nums">{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </details>
      </nav>
    </>
  );
}
