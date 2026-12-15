import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { BookingProvider } from "@/context/BookingContext";
import { ToastProvider } from "@/context/ToastContext";
import { CartProvider } from "@/context/CartContext";
import AuthSessionProvider from "@/components/providers/SessionProvider";
import {
  SITE_CONFIG,
  generateOpenGraph,
  generateTwitterCard,
} from "@/lib/seoUtils";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.title,
    template: "%s - Oastel",
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords.join(", "),
  authors: [{ name: SITE_CONFIG.author }],
  creator: SITE_CONFIG.author,
  publisher: SITE_CONFIG.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: generateOpenGraph(SITE_CONFIG.title, SITE_CONFIG.description),
  twitter: generateTwitterCard(SITE_CONFIG.title, SITE_CONFIG.description),
  verification: {
    google: "your-google-verification-code", // Add your Google Search Console verification
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  category: "travel",
  icons: {
    icon: "/favicons/favicon.ico",
    shortcut: "/favicons/favicon.ico",
    apple: "/favicons/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MHMBTQFQ"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
            `,
          }}
        />
        {/* Existing Google Analytics measurement */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-WVE732NMTC"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-WVE732NMTC');
            `,
          }}
        />
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              name: "Oastel",
              description:
                "Cameron Highlands tours, transfers and adventures including Mossy Forest tours, sunrise tours, and Land Rover rides",
              url: SITE_CONFIG.url,
              logo: `${SITE_CONFIG.url}/images/logo.png`,
              address: {
                "@type": "PostalAddress",
                addressRegion: "Cameron Highlands",
                addressCountry: "MY",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+60196592141",
                contactType: "customer service",
                availableLanguage: "English",
              },
              sameAs: ["https://www.instagram.com/oastelvibe"],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Cameron Highlands Tours & Transfers",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "TourPackage",
                      name: "Mossy Forest Tours Cameron Highlands",
                      description:
                        "Explore the mystical Mossy Forest in Cameron Highlands with our guided tours",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "TourPackage",
                      name: "Sunrise Tours Cameron Highlands",
                      description:
                        "Experience breathtaking sunrise views with our Cameron Highlands sunrise tours",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Cameron Highlands Transfers",
                      description:
                        "Comfortable van transfers across Cameron Highlands and to other destinations",
                    },
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={`${poppins.variable}`}>
        <AuthSessionProvider>
          <ToastProvider>
            <CartProvider>
              <Navbar />
              <main>
                <BookingProvider>{children}</BookingProvider>
              </main>
              <Footer />
            </CartProvider>
          </ToastProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
