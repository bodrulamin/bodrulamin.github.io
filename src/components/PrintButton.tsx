"use client";

export function PrintButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-[6px] border border-accent bg-paper px-4 py-2 text-base font-semibold text-accent transition-colors hover:border-ink"
    >
      {children}
    </button>
  );
}
