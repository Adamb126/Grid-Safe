import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import { getAllGuides } from "@/lib/guides";

// Target keywords: "power cut Ireland guides", "backup power Ireland", "storm preparedness Ireland"
export const metadata: Metadata = {
  title: "Guides — Backup Power & Power Cuts in Ireland",
  description:
    "Plain-English guides on backup power, dynamic tariffs and power cut preparedness for Irish homes and farms.",
  alternates: { canonical: "/guides" },
};

export default async function GuidesIndexPage() {
  const guides = await getAllGuides();

  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">Guides</p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
          Backup power, explained plainly
        </h1>
        <p className="mt-4 text-lg text-ink-light">
          No jargon, no scaremongering — just practical, Irish-specific advice on power cuts,
          dynamic tariffs and choosing the right backup power for your home.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex flex-col rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-brand hover:shadow-sm"
          >
            <h2 className="text-lg font-bold text-ink group-hover:text-brand">{guide.title}</h2>
            <p className="mt-2 flex-1 text-sm text-ink-light">{guide.description}</p>
            <span className="mt-4 text-sm font-semibold text-brand">Read guide →</span>
          </Link>
        ))}
      </div>
    </Container>
  );
}
