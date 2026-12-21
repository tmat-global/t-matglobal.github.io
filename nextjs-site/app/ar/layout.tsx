import type { Metadata } from "next";
import { Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContactPill from "@/components/FloatingContactPill";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import CookieBanner from "@/components/CookieBanner";
import SmoothScroll from "@/components/SmoothScroll";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const SITE_URL = "https://www.t-matglobal.com";
const TITLE = "T-Mat Global | خدمات DevOps وأمان السحابة وDevSecOps";
const DESCRIPTION =
  "T-Mat Global شركة تقنية معترف بها من DPIIT في الهند، تقدم خدمات DevOps وDevSecOps وأمان البنية التحتية السحابية والأمن السيبراني والعمليات المُدارة على مدار الساعة.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | T-Mat Global",
  },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/ar/`,
    siteName: "T-Mat Global",
    type: "website",
    locale: "ar_AE",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "T-Mat Global Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "T-Mat Global Technologies Pvt. Ltd.",
  alternateName: "T-Mat Global",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.png`,
  description: DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  areaServed: ["AE", "SA", "QA", "OM", "KW", "BH", "US", "GB", "IN"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "info@t-matglobal.com",
    telephone: "+91-9356307015",
    availableLanguage: ["Arabic", "English"],
  },
  sameAs: ["https://www.linkedin.com/company/tmatglobal/"],
};

export default function ArabicRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${cairo.variable} ${ibmPlexArabic.variable} font-body antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Header locale="ar" />
        <SmoothScroll />
        <main>{children}</main>
        <Footer locale="ar" />
        <FloatingContactPill locale="ar" />
        <WhatsAppButton locale="ar" />
        <ScrollToTop locale="ar" />
        <CookieBanner locale="ar" />
      </body>
    </html>
  );
}
