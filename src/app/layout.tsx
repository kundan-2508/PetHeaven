import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pet Heaven | Loving Pet Boarding in Bangalore",
  description: "We're not a business, we're pet lovers in Bangalore! Pet Heaven offers loving home boarding for dogs and cats. Your furry friends get personal care, cuddles, and a cozy stay while you're away.",
  keywords: "pet boarding Bangalore, dog boarding Bangalore, cat boarding Bangalore, pet sitting Bangalore, pet care Bangalore, home boarding Bangalore, dog daycare Bangalore, cat daycare Bangalore, pet hotel Bangalore, loving pet care Bengaluru",
  authors: [{ name: "Pet Heaven" }],
  creator: "Pet Heaven",
  publisher: "Pet Heaven",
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://petheaven.in",
    siteName: "Pet Heaven Bangalore",
    title: "Pet Heaven | Loving Pet Boarding in Bangalore",
    description: "We're not a business, we're pet lovers in Bangalore! Loving home boarding for dogs and cats with personal care and cuddles.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pet Heaven - Loving Pet Boarding",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pet Heaven | Loving Pet Boarding in Bangalore",
    description: "We're not a business, we're pet lovers in Bangalore! Loving home boarding for dogs and cats.",
    images: ["/og-image.png"],
  },
  category: "Pet Services",
  metadataBase: new URL("https://petheaven.in"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFB5A7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Pet Heaven",
    description: "Loving home boarding for dogs and cats in Bangalore. We're not a business, we're pet lovers who provide personal care for your furry friends.",
    image: "/og-image.png",
    priceRange: "₹500-₹1200",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    telephone: "+917483672748",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: [],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Pet Boarding Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cat Boarding",
            description: "Loving home boarding for cats",
          },
          price: "500",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Dog Boarding - Small Breed",
            description: "Loving home boarding for small dogs",
          },
          price: "600",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Dog Boarding - Medium Breed",
            description: "Loving home boarding for medium dogs",
          },
          price: "800",
          priceCurrency: "INR",
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Dog Boarding - Large Breed",
            description: "Loving home boarding for large dogs",
          },
          price: "1200",
          priceCurrency: "INR",
        },
      ],
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://petheaven.in" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
