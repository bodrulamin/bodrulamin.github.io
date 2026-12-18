"use client";

export function PrintButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-[3px] border border-line-strong px-5 py-2.5 text-[0.95rem] font-medium text-ink transition-colors hover:border-ink"
    >
      {children}
    </button>
  );
}
