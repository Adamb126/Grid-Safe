// Pure calculation logic for both calculators, kept separate from the React
// components so the numbers are easy to unit-test and reason about.

import type { ProductBand } from "./config";

export interface ApplianceDefault {
  id: string;
  label: string;
  watts: number;
  hours: number;
  concurrentDefault: boolean;
  surgeWatts?: number;
  note?: string;
}

export const APPLIANCE_DEFAULTS: ApplianceDefault[] = [
  { id: "router", label: "WiFi router", watts: 10, hours: 24, concurrentDefault: true },
  { id: "phone", label: "Phone charging", watts: 10, hours: 2, concurrentDefault: true },
  { id: "laptop", label: "Laptop", watts: 60, hours: 4, concurrentDefault: true },
  { id: "lights", label: "LED lights x4", watts: 40, hours: 5, concurrentDefault: true },
  {
    id: "fridge",
    label: "Fridge/freezer",
    watts: 150,
    hours: 24,
    concurrentDefault: true,
    surgeWatts: 600,
    note: "Running load ~150W, but the compressor can surge to ~600W on startup.",
  },
  { id: "tv", label: "TV", watts: 100, hours: 4, concurrentDefault: true },
  {
    id: "boiler",
    label: "Gas/oil boiler controls & pump",
    watts: 150,
    hours: 3,
    concurrentDefault: true,
  },
  { id: "cpap", label: "CPAP machine", watts: 40, hours: 8, concurrentDefault: true },
  { id: "blanket", label: "Electric blanket", watts: 100, hours: 3, concurrentDefault: true },
  {
    id: "chestfreezer",
    label: "Chest freezer",
    watts: 100,
    hours: 24,
    concurrentDefault: true,
    surgeWatts: 400,
    note: "Also has a compressor surge, similar to a fridge/freezer.",
  },
  { id: "microwave", label: "Microwave", watts: 1000, hours: 0.25, concurrentDefault: false },
  { id: "kettle", label: "Kettle", watts: 2000, hours: 0.15, concurrentDefault: false },
];

export interface ApplianceInput {
  id: string;
  watts: number;
  hours: number;
  selected: boolean;
  concurrent: boolean;
}

export type BatteryBand = "500Wh–1kWh" | "1–2kWh" | "2–3.6kWh" | "3.6kWh+";

export const BATTERY_BAND_TO_PRODUCT_BAND: Record<BatteryBand, ProductBand> = {
  "500Wh–1kWh": "500wh-1kwh",
  "1–2kWh": "1kwh-2kwh",
  "2–3.6kWh": "2kwh-3.6kwh",
  "3.6kWh+": "3.6kwh-plus",
};

const INVERTER_LOSS_FACTOR = 1.25;

// Representative usable capacity (Wh) used only for the plain-English runtime
// sentence, picked from the low end of each band.
const BAND_REFERENCE_WH: Record<BatteryBand, number> = {
  "500Wh–1kWh": 500,
  "1–2kWh": 1000,
  "2–3.6kWh": 2000,
  "3.6kWh+": 3600,
};

const COMMON_INVERTER_SIZES = [300, 600, 1000, 1800, 2200, 3000, 3600];

export interface BatteryCalcResult {
  totalWh: number;
  peakW: number;
  surgeW: number;
  band: BatteryBand;
  recommendedInverterW: number;
  runtimeHours: number;
  referenceCapacityWh: number;
}

export function calculateBatterySize(items: ApplianceInput[]): BatteryCalcResult {
  const selected = items.filter((i) => i.selected);

  const rawWh = selected.reduce((sum, i) => sum + i.watts * i.hours, 0);
  const totalWh = Math.round(rawWh * INVERTER_LOSS_FACTOR);

  const concurrentItems = selected.filter((i) => i.concurrent);
  const peakW = concurrentItems.reduce((sum, i) => sum + i.watts, 0) || 0;

  const surgeExtra = selected.reduce((sum, i) => {
    const def = APPLIANCE_DEFAULTS.find((d) => d.id === i.id);
    if (def?.surgeWatts && i.concurrent) {
      return sum + Math.max(0, def.surgeWatts - i.watts);
    }
    return sum;
  }, 0);
  const surgeW = peakW + surgeExtra;

  const band = getBatteryBand(totalWh);
  const referenceCapacityWh = BAND_REFERENCE_WH[band];
  const effectivePeak = peakW > 0 ? peakW : selected.reduce((s, i) => s + i.watts, 0) || 1;
  const runtimeHours = referenceCapacityWh / effectivePeak;

  const recommendedInverterW =
    COMMON_INVERTER_SIZES.find((size) => size >= surgeW) ??
    COMMON_INVERTER_SIZES[COMMON_INVERTER_SIZES.length - 1];

  return { totalWh, peakW, surgeW, band, recommendedInverterW, runtimeHours, referenceCapacityWh };
}

export function getBatteryBand(totalWh: number): BatteryBand {
  if (totalWh <= 1000) return "500Wh–1kWh";
  if (totalWh <= 2000) return "1–2kWh";
  if (totalWh <= 3600) return "2–3.6kWh";
  return "3.6kWh+";
}

// --- Tariff savings calculator ---

export interface TariffInputs {
  capacityKwh: number;
  cheapRate: number;
  peakRate: number;
  cyclesPerDay: number;
  efficiency: number; // 0-1
  batteryPrice: number;
}

export interface TariffResult {
  dailySaving: number;
  monthlySaving: number;
  yearlySaving: number;
  paybackYears: number | null;
}

export function calculateTariffSavings(inputs: TariffInputs): TariffResult {
  const { capacityKwh, cheapRate, peakRate, cyclesPerDay, efficiency, batteryPrice } = inputs;
  const effectiveCheapCost = cheapRate / Math.max(efficiency, 0.01);
  const dailySaving = Math.max(0, capacityKwh * cyclesPerDay * (peakRate - effectiveCheapCost));
  const monthlySaving = dailySaving * 30;
  const yearlySaving = dailySaving * 365;
  const paybackYears = yearlySaving > 0 ? batteryPrice / yearlySaving : null;

  return { dailySaving, monthlySaving, yearlySaving, paybackYears };
}

export const BATTERY_PRICE_PRESETS: Record<number, number> = {
  1: 599,
  2: 999,
  3.6: 1799,
  5: 2799,
  10: 4999,
};
