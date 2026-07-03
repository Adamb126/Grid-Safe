import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import EmailCaptureForm from "@/components/EmailCaptureForm";

// Target keywords: "power cut checklist Ireland", "free power cut guide Ireland", "storm preparedness guide Ireland"
export const metadata: Metadata = {
  title: "Free Guide — Irish Power Cut Preparedness Guide",
  description:
    "Download the free Irish Power Cut Preparedness Guide: appliance wattages, storm prep steps and what to do in the first hour of an outage.",
  alternates: { canonical: "/free-guide" },
};

const whatsInside = [
  "The full before/during/after power cut checklist for Irish homes",
  "An appliance wattage cheat-sheet so you know what your backup power needs to cover",
  "What to do in the first hour of an outage, in order",
  "How to protect your fridge/freezer contents and avoid a power-surge surprise when supply returns",
];

export default function FreeGuidePage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Free guide</p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
            The Irish Power Cut Preparedness Guide
          </h1>
          <p className="mt-4 text-lg text-ink-light">
            Built for Irish homes, not American doomsday preppers. Plain-English, practical steps
            — plus the numbers you need to work out your own backup power.
          </p>

          <ul className="mt-6 space-y-3">
            {whatsInside.map((item) => (
              <li key={item} className="flex items-start gap-3 text-ink-light">
                <span aria-hidden="true" className="mt-1 text-brand">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm text-ink-light">
            Prefer to read it online first?{" "}
            <Link href="/guides/power-cut-preparedness-checklist" className="font-medium text-brand hover:underline">
              Read the full checklist guide
            </Link>{" "}
            or{" "}
            <Link href="/guides/preparedness-checklist/print" className="font-medium text-brand hover:underline">
              view the printable version
            </Link>
            .
          </p>
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-ink">Get it sent to your inbox</h2>
          <p className="mt-2 text-ink-light">
            One email, no spam. We&apos;ll also let you know before major storm warnings.
          </p>
          <EmailCaptureForm source="free-guide-page" buttonLabel="Send me the guide" className="mt-5" />
        </div>
      </div>
    </Container>
  );
}
