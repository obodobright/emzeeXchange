import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Provider from "./provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});



export const metadata: Metadata = {
  metadataBase: new URL("https://emzee.exchange"),

  title: {
    default: "Buy BTC, USDT & ETH in Nigeria | Fast Crypto Exchange | Emzee Xchange",
    template: "%s | Emzee Xchange",
  },

  description:
    "Buy and sell BTC, USDT and ETH in Nigeria at competitive NGN rates. Fast, secure crypto exchange with WhatsApp support, instant quotes, and trusted settlement.",

  keywords: [
    "buy bitcoin in nigeria",
    "sell usdt in nigeria",
    "buy usdt nigeria",
    "buy eth nigeria",
    "crypto exchange nigeria",
    "btc to ngn",
    "usdt to ngn",
    "eth to ngn",
    "fast crypto exchange nigeria",
    "secure crypto exchange",
    "whatsapp crypto trade",
  ],

  openGraph: {
    title: "Buy BTC, USDT & ETH in Nigeria | Emzee Xchange",
    description:
      "Fast, secure crypto exchange in Nigeria. Get live NGN rates for BTC, USDT and ETH, then complete your trade with trusted WhatsApp support.",
    url: "https://emzee.exchange/",
    siteName: "Emzee Xchange",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Emzee Xchange crypto exchange platform for Nigeria",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Buy BTC, USDT & ETH in Nigeria | Emzee Xchange",
    description:
      "Fast, secure crypto exchange in Nigeria with live NGN rates and WhatsApp trade support.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://emzee.exchange/",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Emzee Xchange",
  url: "https://emzee.exchange/",
  logo: "https://emzee.exchange/logo1.png",
  description:
    "Emzee Xchange is a fast, secure crypto exchange in Nigeria for BTC, USDT and ETH with competitive NGN rates.",
  areaServed: "Nigeria",
  sameAs: ["https://emzee.exchange/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Provider>
      <html lang="en" className={inter.variable}>
        <body className="font-sans">
          <main>{children}</main>
          <Script
            id="organization-schema"
            type="application/ld+json"
            strategy="afterInteractive"
          >
            {JSON.stringify(organizationSchema)}
          </Script>
        </body>
      </html>
    </Provider>
  );
}
