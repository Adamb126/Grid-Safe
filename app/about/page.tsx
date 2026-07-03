import type { Metadata } from "next";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why we started Grid Safe, and why Irish stock and Irish support matter for backup power.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">About</p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
          Why we started Grid Safe
        </h1>

        <div className="prose prose-neutral mt-8 max-w-none prose-headings:text-ink prose-a:text-brand">
          <p>
            After Storm Éowyn left some Irish homes without power for over two weeks, and with
            EirGrid warning of possible electricity shortfalls through 2028, it was clear that
            backup power was moving from a niche interest to something every Irish household
            should at least understand.
          </p>
          <p>
            The problem was that most of the advice out there was either American prepper content
            that didn&apos;t match Irish homes, appliances or weather, or dense technical spec
            sheets that didn&apos;t answer the actual question: <em>what size do I need, and will
            it work for my house?</em>
          </p>
          <p>
            Grid Safe exists to answer that plainly. We built the free calculators so anyone can
            work out their own numbers before spending a cent, and we stock portable power
            stations and home batteries from Anker SOLIX, EcoFlow and Bluetti — held and shipped
            from Ireland, with Irish support if something goes wrong.
          </p>
          <p>
            We&apos;re not a prepper site, and we&apos;re not trying to scare anyone. We&apos;re
            just your knowledgeable neighbour who did the research already.
          </p>
        </div>
      </div>
    </Container>
  );
}
