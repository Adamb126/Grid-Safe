import type { FaqItem } from "@/lib/guides";

// Renders an FAQ list plus matching FAQPage JSON-LD schema.
export default function Faq({ items }: { items: FaqItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold text-ink">Frequently asked questions</h2>
      <dl className="mt-6 space-y-6">
        {items.map((item) => (
          <div key={item.question} className="border-b border-ink/10 pb-6">
            <dt className="font-semibold text-ink">{item.question}</dt>
            <dd className="mt-2 text-ink-light">{item.answer}</dd>
          </div>
        ))}
      </dl>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
