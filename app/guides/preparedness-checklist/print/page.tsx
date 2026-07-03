import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Irish Power Cut Preparedness Checklist — Printable Version",
  description: "A printable, one-page power cut preparedness checklist for Irish homes.",
  robots: { index: false, follow: true },
};

const sections: { heading: string; items: string[] }[] = [
  {
    heading: "Before a storm or warning",
    items: [
      "Charge phones, power banks and any portable power stations fully",
      "Charge a torch or two — avoid open flames/candles where possible",
      "Fill a few bottles/containers with drinking water in case the pump-fed supply is affected",
      "Bring in or secure anything loose in the garden that could damage lines in wind",
      "Check you have some cash — card readers and ATMs need power too",
      "Fill the car with fuel if a storm is forecast",
      "Know how to put your boiler/heating on manual or safely shut down if needed",
      "Check on elderly or vulnerable neighbours and family who may need extra support",
    ],
  },
  {
    heading: "During the outage",
    items: [
      "Keep the fridge and freezer closed as much as possible — a full freezer stays cold ~48 hours, a fridge ~4 hours",
      "Switch off or unplug sensitive electronics in case of a power surge when supply returns",
      "Use your backup power for essentials first: fridge, medical devices, lights, phone charging",
      "Report the outage to ESB Networks (1850 372 999) if it isn't already listed on their powercheck map",
      "Keep one phone conserved/off in case you need it for an emergency call",
      "Run the boiler/pump on backup power in short bursts if capacity is limited",
    ],
  },
  {
    heading: "After power returns",
    items: [
      "Wait a few minutes before switching everything back on to avoid overloading the circuit",
      "Check the fridge/freezer temperature before trusting food that was without power for a long time",
      "Recharge all power banks and power stations for the next event",
      "Reset clocks, WiFi router and any smart home devices",
      "Note what worked and what didn't — update this checklist for next time",
    ],
  },
];

const wattageCheatSheet = [
  { item: "WiFi router", watts: "10W" },
  { item: "Phone charging", watts: "10W" },
  { item: "Laptop", watts: "60W" },
  { item: "LED light (each)", watts: "10W" },
  { item: "Fridge/freezer (running)", watts: "150W (surge ~600W)" },
  { item: "TV", watts: "100W" },
  { item: "Boiler controls & pump", watts: "150W" },
  { item: "CPAP machine", watts: "40W" },
  { item: "Electric blanket", watts: "100W" },
  { item: "Microwave", watts: "1000W" },
  { item: "Kettle", watts: "2000W" },
];

export default function PreparednessChecklistPrintPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10 print:px-0 print:py-0">
      <div className="no-print mb-6 flex items-center justify-between rounded-lg bg-paper p-4 text-sm text-ink-light">
        <span>Use your browser&apos;s print dialogue and choose &ldquo;Save as PDF&rdquo;.</span>
        <PrintButton />
      </div>

      <header className="border-b-2 border-ink pb-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">Grid Safe</p>
        <h1 className="mt-1 text-2xl font-bold text-ink">Irish Power Cut Preparedness Checklist</h1>
        <p className="mt-1 text-sm text-ink-light">gridsafe.ie — keep this somewhere you can find it without power</p>
      </header>

      {sections.map((section) => (
        <section key={section.heading} className="mt-6">
          <h2 className="text-lg font-bold text-ink">{section.heading}</h2>
          <ul className="mt-2 space-y-1.5">
            {section.items.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink-light">
                <span aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 border border-ink" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-6">
        <h2 className="text-lg font-bold text-ink">Appliance wattage cheat-sheet</h2>
        <table className="mt-2 w-full text-sm text-ink-light">
          <tbody>
            {wattageCheatSheet.map((row) => (
              <tr key={row.item} className="border-b border-ink/10">
                <td className="py-1.5 pr-4">{row.item}</td>
                <td className="py-1.5 text-right font-medium text-ink">{row.watts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-bold text-ink">Useful numbers</h2>
        <div className="mt-2 grid gap-1.5 text-sm text-ink-light sm:grid-cols-2">
          <p>ESB Networks (report an outage): 1850 372 999</p>
          <p>Emergency services: 999 or 112</p>
          <p>GP/pharmacy: ______________________</p>
          <p>Neighbour/family contact: ______________________</p>
        </div>
      </section>

      <p className="mt-8 text-xs text-ink-light">
        Source: gridsafe.ie/guides/power-cut-preparedness-checklist — for the full guide and our
        battery size calculator, visit gridsafe.ie
      </p>
    </div>
  );
}
