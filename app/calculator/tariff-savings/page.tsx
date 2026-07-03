import type { Metadata } from "next";
import Container from "@/components/Container";
import TariffCalculator from "@/components/TariffCalculator";
import Faq from "@/components/Faq";
import EmailCaptureForm from "@/components/EmailCaptureForm";

// Target keywords: "dynamic tariff Ireland", "dynamic electricity tariff savings",
// "home battery payback Ireland", "cheap night rate electricity Ireland", "battery storage savings"
export const metadata: Metadata = {
  title: "Dynamic Tariff Savings Calculator — Home Battery Payback in Ireland",
  description:
    "See how much a home battery could save you on Ireland's dynamic electricity tariffs — charge cheap overnight, use it during the 5–7pm peak. Estimate savings and payback time.",
  alternates: { canonical: "/calculator/tariff-savings" },
  openGraph: {
    title: "Dynamic Tariff Savings Calculator for Ireland",
    description:
      "Charge cheap overnight, use it at peak. Estimate your savings and payback time on a home battery.",
  },
};

const faqItems = [
  {
    question: "What is a dynamic electricity tariff?",
    answer:
      "Dynamic tariffs, launched by Irish suppliers from June 2026, charge different rates depending on the time of day — usually a cheap overnight rate and an expensive peak rate roughly 5–7pm when national demand is highest. A home battery lets you charge on the cheap rate and use that stored power during the expensive peak instead of buying it live.",
  },
  {
    question: "How much can I actually save with a home battery on a dynamic tariff?",
    answer:
      "It depends on your capacity, how consistently you cycle it daily, and the gap between your cheap and peak rates. Use the calculator above with your own supplier's rates — a wider gap between overnight and peak rates and a larger, more heavily used battery both increase savings.",
  },
  {
    question: "Is there a grant for home battery storage in Ireland?",
    answer:
      "As of mid-2026, SEAI does not offer a grant for standalone battery storage (unlike solar panels). Battery storage is currently a self-funded purchase, which is why payback time from tariff arbitrage matters when choosing a system.",
  },
  {
    question: "Does round-trip efficiency matter for savings?",
    answer:
      "Yes. No battery is 100% efficient — some energy is lost converting AC to DC and back during charging and discharging. A typical home battery has 85–95% round-trip efficiency, meaning you need to buy slightly more cheap-rate electricity than you'll actually get back out at peak time.",
  },
];

export default function TariffSavingsCalculatorPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">Free calculator</p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
          How much could a home battery save you on a dynamic tariff?
        </h1>
        <p className="mt-4 text-lg text-ink-light">
          Charge overnight on the cheap rate, use it during the 5–7pm peak. Enter your own rates
          below for an estimate of daily, monthly and yearly savings, plus a simple payback time.
        </p>
      </div>

      <div className="mt-10">
        <TariffCalculator />
      </div>

      <div className="mt-16 max-w-2xl rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
        <h2 className="text-xl font-bold text-ink">Want the full breakdown?</h2>
        <p className="mt-2 text-ink-light">
          Read our guide on making money from dynamic tariffs in Ireland, or grab the free
          preparedness guide for outage-proofing your home too.
        </p>
        <EmailCaptureForm source="tariff-calculator-page" className="mt-4" />
      </div>

      <Faq items={faqItems} />
    </Container>
  );
}
