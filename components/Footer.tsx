import Link from "next/link";
import Container from "./Container";
import { siteConfig } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="no-print mt-24 border-t border-ink/10 bg-ink text-cream/80">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="text-lg font-bold text-cream">{siteConfig.name}</p>
          <p className="mt-2 text-sm">{siteConfig.tagline}. Irish stock, Irish support.</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber">Calculators</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/calculator/battery-size" className="hover:text-cream">Battery size calculator</Link></li>
            <li><Link href="/calculator/tariff-savings" className="hover:text-cream">Tariff savings calculator</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber">Guides</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/guides" className="hover:text-cream">All guides</Link></li>
            <li><Link href="/free-guide" className="hover:text-cream">Free preparedness guide</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-cream">About</Link></li>
            <li><Link href="/contact" className="hover:text-cream">Contact</Link></li>
          </ul>
        </div>
      </Container>
      <Container className="border-t border-cream/10 py-6 text-xs text-cream/50">
        © {new Date().getFullYear()} {siteConfig.name}. All product links go to our Shopify store.
      </Container>
    </footer>
  );
}
