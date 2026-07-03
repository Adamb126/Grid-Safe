"use client";

import { useMemo, useState } from "react";
import { calculateTariffSavings, BATTERY_PRICE_PRESETS } from "@/lib/calculators";
import type { ProductBand } from "@/lib/config";
import ProductCta from "./ProductCta";

const CAPACITY_PRESETS = [1, 2, 3.6, 5, 10];

function capacityToProductBand(capacity: number): ProductBand {
  if (capacity <= 1) return "500wh-1kwh";
  if (capacity <= 2) return "1kwh-2kwh";
  if (capacity <= 3.6) return "2kwh-3.6kwh";
  return "3.6kwh-plus";
}

export default function TariffCalculator() {
  const [capacityKwh, setCapacityKwh] = useState(2);
  const [cheapRate, setCheapRate] = useState(0.08);
  const [peakRate, setPeakRate] = useState(0.45);
  const [cyclesPerDay, setCyclesPerDay] = useState(1);
  const [efficiencyPct, setEfficiencyPct] = useState(90);
  const [batteryPrice, setBatteryPrice] = useState(BATTERY_PRICE_PRESETS[2]);

  const result = useMemo(
    () =>
      calculateTariffSavings({
        capacityKwh,
        cheapRate,
        peakRate,
        cyclesPerDay,
        efficiency: efficiencyPct / 100,
        batteryPrice,
      }),
    [capacityKwh, cheapRate, peakRate, cyclesPerDay, efficiencyPct, batteryPrice]
  );

  function selectCapacity(c: number) {
    setCapacityKwh(c);
    setBatteryPrice(BATTERY_PRICE_PRESETS[c] ?? batteryPrice);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
      <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-ink">Your setup</h2>

        <div className="mt-6">
          <p className="text-sm font-medium text-ink">Battery usable capacity</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CAPACITY_PRESETS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => selectCapacity(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  capacityKwh === c
                    ? "bg-ink text-cream"
                    : "border border-ink/15 text-ink-light hover:border-brand"
                }`}
              >
                {c}kWh
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <NumberField
            label="Overnight cheap rate (€/kWh)"
            value={cheapRate}
            step={0.01}
            onChange={setCheapRate}
          />
          <NumberField label="Peak rate (€/kWh)" value={peakRate} step={0.01} onChange={setPeakRate} />
          <NumberField
            label="Cycles per day"
            value={cyclesPerDay}
            step={0.5}
            onChange={setCyclesPerDay}
          />
          <NumberField
            label="Round-trip efficiency (%)"
            value={efficiencyPct}
            step={1}
            onChange={setEfficiencyPct}
          />
          <NumberField
            label="Battery price (€)"
            value={batteryPrice}
            step={50}
            onChange={setBatteryPrice}
          />
        </div>

        <p className="mt-6 text-xs text-ink-light">
          Estimates only. Actual savings depend on your supplier&apos;s tariff, how consistently you
          charge overnight and discharge at peak, and battery degradation over time. This is not
          financial advice.
        </p>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl bg-ink p-6 text-cream sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber">Estimated savings</p>
          <dl className="mt-4 space-y-3">
            <div className="flex justify-between border-b border-cream/15 pb-3">
              <dt className="text-cream/70">Per day</dt>
              <dd className="text-xl font-bold">€{result.dailySaving.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-b border-cream/15 pb-3">
              <dt className="text-cream/70">Per month</dt>
              <dd className="text-xl font-bold">€{result.monthlySaving.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cream/70">Per year</dt>
              <dd className="text-2xl font-bold text-amber">€{result.yearlySaving.toFixed(0)}</dd>
            </div>
          </dl>
          <div className="mt-6 rounded-lg bg-cream/10 px-4 py-3">
            <p className="text-sm text-cream/80">Simple payback period</p>
            <p className="text-lg font-bold">
              {result.paybackYears ? `${result.paybackYears.toFixed(1)} years` : "—"}
            </p>
          </div>
        </div>

        <ProductCta band={capacityToProductBand(capacityKwh)} source="tariff-savings-calculator" />
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  step,
  onChange,
}: {
  label: string;
  value: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      <input
        type="number"
        value={value}
        step={step}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="mt-1 w-full rounded-lg border border-ink/15 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
      />
    </label>
  );
}
