"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full bg-ink px-4 py-2 text-xs font-semibold text-cream"
    >
      Print / Save as PDF
    </button>
  );
}
