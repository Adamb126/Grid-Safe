import type { Metadata } from "next";
import Container from "@/components/Container";
import BatteryCalculator from "@/components/BatteryCalculator";
import Faq from "@/components/Faq";
import EmailCaptureForm from "@/components/EmailCaptureForm";

// Target keywords: "battery backup Ireland", "power cut Ireland", "portable power station Ireland",
// "how big a battery do I need", "power station size calculator"
export const metadata: Metadata = {
  title: "Battery Size Calculator — What Size Power Station Do You Need?",
  description:
    "Work out what size portable power station or home battery you need for a power cut. Pick your appliances and get a plain-English recommendation for Irish homes.",
  alternates: { canonical: "/calculator/battery-size" },
  openGraph: {
    title: "Battery Size Calculator for Irish Homes",
    description:
      "Pick your appliances and find out what size battery backup you actually need for a power cut.",
  },
};

const faqItems = [
  {
    question: "How much battery capacity do I need for a power cut in Ireland?",
    answer:
      "It depends on what you want to keep running. A small 500Wh–1kWh station covers phones, WiFi and lights for a night. A 2kWh+ station can keep a fridge running plus lights and devices for a full day. Use the calculator above with your own appliances for a precise answer.",
  },
  {
    question: "Do I need to size for the fridge's surge wattage or its running wattage?",
    answer:
      "Both. A fridge or freezer typically runs at 100–150W but its compressor can briefly surge to 400–600W on startup. Your inverter needs to handle the surge even though your battery capacity is really sized around the running wattage over time.",
  },
  {
    question: "Will a portable power station run my boiler during a power cut?",
    answer:
      "Most gas and oil boilers just need power for their control board and circulating pump — typically 100–150W — so a small-to-mid power station can keep your heating and hot water working, which matters a lot during an Irish winter outage.",
  },
  {
    question: "What's the difference between Wh and W?",
    answer:
      "Watts (W) measure how much power something draws right now. Watt-hours (Wh) measure total energy used over time — watts multiplied by hours. Battery capacity is usually listed in Wh (or kWh, which is 1,000Wh); appliance power draw is usually listed in W.",
  },
];

export default function BatterySizeCalculatorPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">Free calculator</p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
          What size battery do you need for a power cut?
        </h1>
        <p className="mt-4 text-lg text-ink-light">
          Tick the appliances you want to keep running, adjust the wattage if you know your own
          numbers, and we&apos;ll recommend a capacity band and inverter size — no sign-up needed.
        </p>
      </div>

      <div className="mt-10">
        <BatteryCalculator />
      </div>

      <div className="mt-16 max-w-2xl rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
        <h2 className="text-xl font-bold text-ink">Want the full checklist?</h2>
        <p className="mt-2 text-ink-light">
          Get our free Irish Power Cut Preparedness Guide — appliance wattages, storm prep steps
          and what to do in the first hour of an outage.
        </p>
        <EmailCaptureForm source="battery-calculator-page" className="mt-4" />
      </div>

      <Faq items={faqItems} />
    </Container>
  );
}
