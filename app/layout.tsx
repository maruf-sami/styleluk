import type { Metadata } from "next";
import "./globals.css";
import "./brand-header.css";
import GoogleAnalytics from "./integrations/google-analytics";
import GoogleTagManager from "./integrations/google-tag-manager";
import MetaPixel from "./integrations/meta-pixel";
export const metadata: Metadata = {
  metadataBase: new URL("https://styleluk.com"),
  title: {
    default: "STYLE LUK | Premium Men's Streetwear",
    template: "%s | STYLE LUK",
  },
  description:
    "Discover STYLE LUK — premium men's casual wear, cargo pants and streetwear in Bangladesh. Shop your favourite styles with nationwide delivery.",
  keywords: [
    "STYLE LUK",
    "men's fashion Bangladesh",
    "cargo pants Bangladesh",
    "streetwear Bangladesh",
    "casual wear for men",
  ],
  openGraph: {
    title: "STYLE LUK | Premium Men's Streetwear",
    description: "Explore modern men's fashion and streetwear at STYLE LUK.",
    url: "https://styleluk.com",
    siteName: "STYLE LUK",
    type: "website",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "STYLE LUK",
  url: "https://styleluk.com",
  description: "Men's casual fashion and streetwear brand in Bangladesh.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mirpur",
    addressRegion: "Dhaka",
    addressCountry: "BD",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c"),
          }}
        />
        <GoogleTagManager />
        <GoogleAnalytics />
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
