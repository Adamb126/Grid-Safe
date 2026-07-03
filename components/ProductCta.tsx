import { productTiers, shopifyCollectionUrl, type ProductBand } from "@/lib/config";

export default function ProductCta({ band, source }: { band: ProductBand; source: string }) {
  const tier = productTiers.find((t) => t.band === band) ?? productTiers[0];
  const href = shopifyCollectionUrl(tier.collectionHandle, { utm_source: "gridsafe", utm_medium: "calculator", ref: source, band: tier.band });

  return (
    <div className="rounded-2xl border border-brand/20 bg-brand/5 p-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand">Recommended for you</p>
      <p className="mt-2 text-xl font-bold text-ink">{tier.label} power stations</p>
      <p className="mt-1 text-ink-light">{tier.description}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition hover:bg-brand"
      >
        Shop {tier.label} stations →
      </a>
    </div>
  );
}
