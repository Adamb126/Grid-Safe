import Link from "next/link";
import Container from "@/components/Container";
import EmailCaptureForm from "@/components/EmailCaptureForm";
import { getAllGuides } from "@/lib/guides";

// Target keywords: "backup power Ireland", "power cut Ireland", "portable power station Ireland",
// "home battery Ireland", "storm power cut Ireland"

export default async function HomePage() {
  const guides = (await getAllGuides()).slice(0, 3);

  return (
    <>
      <section className="border-b border-ink/10 bg-gradient-to-b from-white to-cream">
        <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">
              Anker SOLIX · EcoFlow · Bluetti
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-ink sm:text-5xl">
              Backup power for Irish homes — be ready before the next outage
            </h1>
            <p className="mt-5 text-lg text-ink-light">
              EirGrid has warned of possible electricity shortfalls through 2028, dynamic tariffs
              now punish peak-time usage, and Storm Éowyn left some homes without power for weeks.
              Work out what you actually need — no scare tactics, just plain numbers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/calculator/battery-size"
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition hover:bg-brand"
              >
                Battery size calculator
              </Link>
              <Link
                href="/calculator/tariff-savings"
                className="rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
              >
                Tariff savings calculator
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-white p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Free guide</p>
            <p className="mt-2 text-xl font-bold text-ink">
              The Irish Power Cut Preparedness Guide
            </p>
            <p className="mt-2 text-ink-light">
              Appliance wattages, storm prep steps and what to do in the first hour of an outage —
              straight to your inbox.
            </p>
            <EmailCaptureForm source="home-hero" className="mt-5" />
          </div>
        </Container>
      </section>

      <section className="border-b border-ink/10 bg-ink py-6">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm font-medium text-cream/70">
            <span>Irish stock &amp; support</span>
            <span>Anker SOLIX</span>
            <span>EcoFlow</span>
            <span>Bluetti</span>
            <span>No sign-up needed for calculators</span>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">Two free tools, no sign-up</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Link
              href="/calculator/battery-size"
              className="group rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-brand hover:shadow-sm sm:p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">Calculator</p>
              <h3 className="mt-2 text-xl font-bold text-ink group-hover:text-brand">
                What size battery do I need?
              </h3>
              <p className="mt-3 text-ink-light">
                Tick the appliances you want to keep running during a power cut and get a
                straight recommendation on capacity and inverter size.
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-brand">
                Try the battery calculator →
              </span>
            </Link>
            <Link
              href="/calculator/tariff-savings"
              className="group rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-brand hover:shadow-sm sm:p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">Calculator</p>
              <h3 className="mt-2 text-xl font-bold text-ink group-hover:text-brand">
                How much could I save on a dynamic tariff?
              </h3>
              <p className="mt-3 text-ink-light">
                Charge overnight on the cheap rate, use it during the 5–7pm peak. See daily,
                monthly and yearly savings plus payback time.
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-brand">
                Try the tariff calculator →
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-paper py-16 sm:py-20">
        <Container>
          <div className="flex items-baseline justify-between">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">Featured guides</h2>
            <Link href="/guides" className="text-sm font-semibold text-brand hover:underline">
              All guides →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group flex flex-col rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-brand hover:shadow-sm"
              >
                <h3 className="font-bold text-ink group-hover:text-brand">{guide.title}</h3>
                <p className="mt-2 flex-1 text-sm text-ink-light">{guide.description}</p>
                <span className="mt-4 text-sm font-semibold text-brand">Read guide →</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl rounded-2xl border border-brand/20 bg-brand/5 p-8 text-center sm:p-10">
          <h2 className="text-2xl font-bold text-ink">Don&apos;t wait for the next storm warning</h2>
          <p className="mt-3 text-ink-light">
            Get the free Irish Power Cut Preparedness Guide — practical, no-nonsense, built for
            Irish homes.
          </p>
          <EmailCaptureForm source="home-bottom" className="mt-6 justify-center" />
        </Container>
      </section>
    </>
  );
}
