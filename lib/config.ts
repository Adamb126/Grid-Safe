// Central site configuration. Non-secret, safe to import from client or server components.

export const siteConfig = {
  name: "Grid Safe",
  tagline: "Backup power for Irish homes",
  description:
    "Backup power for Irish homes — be ready before the next outage. Battery and tariff calculators, plain-English guides, and portable power stations from Anker SOLIX, EcoFlow and Bluetti.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://gridsafe.ie",
  // Toggle this on during a Met Éireann warning (or set NEXT_PUBLIC_STORM_BANNER=true in env).
  // See README.md "Storm banner" section.
  stormBannerEnabled: process.env.NEXT_PUBLIC_STORM_BANNER === "true" || false,
  stormBannerMessage:
    "Storm warning issued for Ireland — check your backup power now.",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID || "",
};

// Placeholder Shopify store. Swap for the real storefront domain when it's live.
// See README.md "Shopify links" section for every place this is used.
export const shopifyBaseUrl =
  process.env.NEXT_PUBLIC_SHOPIFY_URL || "https://gridsafe-store.myshopify.com";

export type ProductBand =
  | "500wh-1kwh"
  | "1kwh-2kwh"
  | "2kwh-3.6kwh"
  | "3.6kwh-plus";

export interface ProductTier {
  band: ProductBand;
  label: string;
  description: string;
  collectionHandle: string;
}

// Placeholder product tiers mapped to Shopify collections. Update collectionHandle
// values once the real store collections exist.
export const productTiers: ProductTier[] = [
  {
    band: "500wh-1kwh",
    label: "500Wh – 1kWh",
    description: "Small power stations for phones, lights, WiFi and short cuts.",
    collectionHandle: "portable-power-500wh-1kwh",
  },
  {
    band: "1kwh-2kwh",
    label: "1kWh – 2kWh",
    description: "Mid-size stations that can run a fridge and essentials for an evening.",
    collectionHandle: "portable-power-1kwh-2kwh",
  },
  {
    band: "2kwh-3.6kwh",
    label: "2kWh – 3.6kWh",
    description: "Bigger stations built for a full power cut, day or night.",
    collectionHandle: "portable-power-2kwh-3-6kwh",
  },
  {
    band: "3.6kwh-plus",
    label: "3.6kWh+",
    description: "Home battery systems for whole-house backup and tariff savings.",
    collectionHandle: "home-battery-systems",
  },
];

export function shopifyCollectionUrl(handle: string, params?: Record<string, string>) {
  const url = new URL(`/collections/${handle}`, shopifyBaseUrl);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value);
    }
  }
  return url.toString();
}
