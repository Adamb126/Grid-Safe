import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Container from "@/components/Container";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import Faq from "@/components/Faq";
import EmailCaptureForm from "@/components/EmailCaptureForm";
import ProductCta from "@/components/ProductCta";
import { getAllGuides, getGuide, getGuideSlugs } from "@/lib/guides";
import type { ProductBand } from "@/lib/config";

export async function generateStaticParams() {
  const slugs = await getGuideSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const guide = await getGuide(slug);
    return {
      title: guide.title,
      description: guide.description,
      alternates: { canonical: `/guides/${slug}` },
      openGraph: {
        title: guide.title,
        description: guide.description,
        type: "article",
        publishedTime: guide.date,
      },
    };
  } catch {
    return {};
  }
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let guide;
  try {
    guide = await getGuide(slug);
  } catch {
    notFound();
  }

  const allGuides = await getAllGuides();
  const related = allGuides.filter((g) => g.slug !== slug).slice(0, 2);

  return (
    <Container className="py-12 sm:py-16">
      <ArticleJsonLd
        title={guide.title}
        description={guide.description}
        slug={guide.slug}
        datePublished={guide.date}
        dateModified={guide.updated}
      />
      <article className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">Guide</p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">{guide.title}</h1>
        <p className="mt-4 text-lg text-ink-light">{guide.description}</p>

        <div className="prose prose-neutral mt-8 max-w-none prose-headings:text-ink prose-a:text-brand prose-a:no-underline hover:prose-a:underline prose-strong:text-ink">
          <MDXRemote
            source={guide.content}
            components={{
              ProductLink: ({ band }: { band: ProductBand }) => (
                <ProductCta band={band} source={`guide-${slug}`} />
              ),
            }}
          />
        </div>

        {guide.faq && guide.faq.length > 0 && <Faq items={guide.faq} />}

        <div className="mt-16 rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
          <h2 className="text-xl font-bold text-ink">Get the free preparedness guide</h2>
          <p className="mt-2 text-ink-light">
            The full Irish Power Cut Preparedness checklist, straight to your inbox.
          </p>
          <EmailCaptureForm source={`guide-${slug}`} className="mt-4" />
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-bold text-ink">More guides</h2>
            <ul className="mt-4 space-y-3">
              {related.map((g) => (
                <li key={g.slug}>
                  <a href={`/guides/${g.slug}`} className="font-medium text-brand hover:underline">
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </Container>
  );
}
