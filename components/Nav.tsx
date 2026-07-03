import Link from "next/link";
import Container from "./Container";
import { siteConfig } from "@/lib/config";

const links = [
  { href: "/calculator/battery-size", label: "Battery calculator" },
  { href: "/calculator/tariff-savings", label: "Tariff calculator" },
  { href: "/guides", label: "Guides" },
  { href: "/free-guide", label: "Free guide" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  return (
    <header className="border-b border-ink/10 bg-cream/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-cream">
            ⚡
          </span>
          {siteConfig.name}
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-ink-light md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-brand">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/free-guide"
          className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream transition hover:bg-brand md:hidden"
        >
          Free guide
        </Link>
      </Container>
    </header>
  );
}
