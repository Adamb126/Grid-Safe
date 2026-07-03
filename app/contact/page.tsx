import type { Metadata } from "next";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Grid Safe team.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">Contact</p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">Get in touch</h1>
        <p className="mt-4 text-lg text-ink-light">
          Questions about sizing, an order, or something else — send us a message and we&apos;ll
          get back to you.
        </p>

        <div className="mt-8">
          <ContactForm />
        </div>
      </div>
    </Container>
  );
}
