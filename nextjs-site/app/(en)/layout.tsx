import type { Metadata } from "next";
import Script from "next/script";
import { Oswald, Poppins } from "next/font/google";
import "../globals.css";
import { buildWebSiteSchema } from "@/lib/schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContactPill from "@/components/FloatingContactPill";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import CookieBanner from "@/components/CookieBanner";
import SmoothScroll from "@/components/SmoothScroll";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const SITE_URL = "https://www.t-matglobal.com";
const DEFAULT_TITLE =
  "DevOps Services India | Cloud Security | T-Mat Global";
const DEFAULT_DESCRIPTION =
  "T-Mat Global is a DPIIT-recognized company in India offering DevOps, cloud security, DevSecOps and production support for teams in the US, UAE and UK.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | T-Mat Global",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: ["DevOps services India","cloud security services","DevSecOps services","CI/CD security","managed DevOps","Kubernetes security"],
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION || process.env.NEXT_PUBLIC_BING_VERIFICATION
    ? {
        verification: {
          ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
            ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
            : {}),
          ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
            ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION } }
            : {}),
        },
      }
    : {}),
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: "T-Mat Global",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "T-Mat Global Technologies: DevOps, Cloud Security and DevSecOps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "T-Mat Global Technologies Pvt. Ltd.",
  alternateName: "T-Mat Global",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.png`,
  description: DEFAULT_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  areaServed: ["US", "AE", "GB", "IN"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "info@t-matglobal.com",
    telephone: "+91-9356307015",
    availableLanguage: ["English"],
  },
  sameAs: ["https://www.linkedin.com/company/tmatglobal/"],
};

const webSiteJsonLd = buildWebSiteSchema("en");
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${oswald.variable} ${poppins.variable} font-body antialiased`}
      >
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        <Header locale="en" />
        <SmoothScroll />
        <main>{children}</main>
        <Footer locale="en" />
        <FloatingContactPill locale="en" />
        <WhatsAppButton locale="en" />
        <ScrollToTop locale="en" />
        <CookieBanner locale="en" />
      </body>
    </html>
  );
}
