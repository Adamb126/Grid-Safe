import { siteConfig } from "@/lib/config";
import Container from "./Container";

// Toggle via NEXT_PUBLIC_STORM_BANNER=true (see README.md "Storm banner").
export default function StormBanner() {
  if (!siteConfig.stormBannerEnabled) return null;

  return (
    <div className="no-print bg-amber text-ink">
      <Container className="flex flex-wrap items-center justify-center gap-2 py-2 text-sm font-medium">
        <span aria-hidden="true">⚡</span>
        <span>{siteConfig.stormBannerMessage}</span>
        <a href="/calculator/battery-size" className="underline underline-offset-2 hover:no-underline">
          Start here
        </a>
      </Container>
    </div>
  );
}
