"use client";

import { useMemo, useState } from "react";
import {
  APPLIANCE_DEFAULTS,
  BATTERY_BAND_TO_PRODUCT_BAND,
  calculateBatterySize,
  type ApplianceInput,
} from "@/lib/calculators";
import ProductCta from "./ProductCta";

const INITIALLY_SELECTED = new Set([
  "router",
  "phone",
  "laptop",
  "lights",
  "fridge",
  "tv",
]);

export default function BatteryCalculator() {
  const [items, setItems] = useState<ApplianceInput[]>(
    APPLIANCE_DEFAULTS.map((a) => ({
      id: a.id,
      watts: a.watts,
      hours: a.hours,
      selected: INITIALLY_SELECTED.has(a.id),
      concurrent: a.concurrentDefault,
    }))
  );

  const result = useMemo(() => calculateBatterySize(items), [items]);
  const productBand = BATTERY_BAND_TO_PRODUCT_BAND[result.band];

  function update(id: string, patch: Partial<ApplianceInput>) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
      <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-ink">Pick what you need to run</h2>
        <p className="mt-1 text-sm text-ink-light">
          Tick appliances, adjust wattage or hours if you know your own numbers, and untick
          &ldquo;runs at the same time&rdquo; for anything that&apos;s just a quick burst (kettle, microwave).
        </p>
        <div className="mt-6 divide-y divide-ink/10">
          {APPLIANCE_DEFAULTS.map((def) => {
            const item = items.find((i) => i.id === def.id)!;
            return (
              <div key={def.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                <label className="flex flex-1 items-start gap-3">
                  <input
                    type="checkbox"
                    checked={item.selected}
                    onChange={(e) => update(def.id, { selected: e.target.checked })}
                    className="mt-1 h-4 w-4 accent-brand"
                  />
                  <span>
                    <span className="block font-medium text-ink">{def.label}</span>
                    {def.note && <span className="block text-xs text-ink-light">{def.note}</span>}
                  </span>
                </label>
                <div className="flex items-center gap-3 pl-7 sm:pl-0">
                  <label className="flex items-center gap-1 text-sm text-ink-light">
                    <input
                      type="number"
                      min={0}
                      value={item.watts}
                      onChange={(e) => update(def.id, { watts: Number(e.target.value) || 0 })}
                      className="w-16 rounded border border-ink/15 px-2 py-1 text-sm"
                    />
                    W
                  </label>
                  <label className="flex items-center gap-1 text-sm text-ink-light">
                    <input
                      type="number"
                      min={0}
                      step={0.25}
                      value={item.hours}
                      onChange={(e) => update(def.id, { hours: Number(e.target.value) || 0 })}
                      className="w-16 rounded border border-ink/15 px-2 py-1 text-sm"
                    />
                    hrs/day
                  </label>
                  <label className="flex items-center gap-1 text-xs text-ink-light" title="Runs at the same time as your other selected appliances">
                    <input
                      type="checkbox"
                      checked={item.concurrent}
                      onChange={(e) => update(def.id, { concurrent: e.target.checked })}
                      className="h-3.5 w-3.5 accent-amber"
                    />
                    same time
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl bg-ink p-6 text-cream sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber">Recommended capacity</p>
          <p className="mt-2 text-4xl font-bold">{result.band}</p>
          <p className="mt-4 text-cream/80">
            A {result.referenceCapacityWh >= 1000 ? `${result.referenceCapacityWh / 1000}kWh` : `${result.referenceCapacityWh}Wh`} station
            would run your selected appliances together for roughly{" "}
            <strong className="text-cream">{result.runtimeHours.toFixed(1)} hours</strong> non-stop.
          </p>
          <dl className="mt-6 space-y-2 border-t border-cream/15 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-cream/70">Total daily energy needed</dt>
              <dd className="font-semibold">{(result.totalWh / 1000).toFixed(2)} kWh</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cream/70">Peak load (running at once)</dt>
              <dd className="font-semibold">{result.peakW} W</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cream/70">Recommended inverter output</dt>
              <dd className="font-semibold">{result.recommendedInverterW} W</dd>
            </div>
          </dl>
          {result.surgeW > result.peakW && (
            <p className="mt-4 rounded-lg bg-amber/15 px-3 py-2 text-xs text-amber">
              Includes headroom for compressor surge (fridge/freezer startup can briefly spike higher
              than its running wattage) — up to {result.surgeW}W.
            </p>
          )}
        </div>

        <ProductCta band={productBand} source="battery-size-calculator" />

        <p className="text-xs text-ink-light">
          This is an estimate based on the wattages and hours you entered, with a 25% margin for
          inverter losses and battery depth-of-discharge. Actual runtime varies by appliance,
          temperature and battery condition.
        </p>
      </div>
    </div>
  );
}
