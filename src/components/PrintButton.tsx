"use client";

export default function PrintButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-olive hover:text-olive-dark print:hidden"
    >
      {children}
    </button>
  );
}
