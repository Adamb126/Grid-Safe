import Script from "next/script";
import { siteConfig } from "@/lib/config";

// Placeholder GA4/GTM snippet. Set NEXT_PUBLIC_GA_ID to enable — leave unset
// to skip loading any analytics script.
export default function GoogleAnalytics() {
  if (!siteConfig.gaMeasurementId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaMeasurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${siteConfig.gaMeasurementId}');
        `}
      </Script>
    </>
  );
}
