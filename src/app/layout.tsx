import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Raleway } from "next/font/google";
import { SITE_CONFIG } from "@/data/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-raleway",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#413040",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "INMOB | Inmobiliaria de lujo y propiedades exclusivas",
    template: "%s | INMOB",
  },
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: SITE_CONFIG.monogramUrl,
    apple: SITE_CONFIG.monogramUrl,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    title: "INMOB | Inmobiliaria de lujo y propiedades exclusivas",
    description: SITE_CONFIG.description,
    images: [
      {
        url: SITE_CONFIG.heroImages.main,
        width: 1920,
        height: 1080,
        alt: SITE_CONFIG.heroImages.mainAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "INMOB | Inmobiliaria de lujo y propiedades exclusivas",
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.heroImages.main],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.url}/#website`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.brandName,
      inLanguage: "es",
    },
    {
      "@type": "RealEstateAgent",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.brandName,
      legalName: SITE_CONFIG.contact.legalName,
      url: SITE_CONFIG.url,
      logo: SITE_CONFIG.logoUrl,
      email: SITE_CONFIG.contact.email,
      telephone: SITE_CONFIG.contact.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.contact.streetAddress,
        addressLocality: SITE_CONFIG.contact.locality,
        postalCode: SITE_CONFIG.contact.postalCode,
        addressCountry: "ES",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "20:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "09:00",
          closes: "14:00",
        },
      ],
      sameAs: [
        SITE_CONFIG.social.instagram,
        SITE_CONFIG.social.linkedin,
        SITE_CONFIG.social.youtube,
        SITE_CONFIG.social.facebook,
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${raleway.variable} ${cormorant.variable}`}
    >
      <body className="bg-white text-[#1c1a1b] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#413040] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:uppercase focus:tracking-[0.14em] focus:text-white"
        >
          Saltar al contenido principal
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
