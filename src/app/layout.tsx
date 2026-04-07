import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Provider from "./provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});



export const metadata: Metadata = {
  metadataBase: new URL("https://emzee-xchange.vercel.app"),

  title: {
    default: "Emzee Xchange - Fast & Secure Crypto Exchange Platform",
    template: "%s | Emzee Xchange",
  },

  description:
    "Emzee Xchange is a fast, secure, and reliable cryptocurrency exchange platform. Buy, sell, and swap Bitcoin, Ethereum, and other digital assets at the best rates with seamless transactions.",

  keywords: [
    "crypto exchange",
    "buy bitcoin",
    "sell crypto",
    "swap crypto",
    "cryptocurrency trading",
    "bitcoin exchange Nigeria",
    "secure crypto platform",
    "fast crypto transactions",
  ],

  openGraph: {
    title: "Emzee Xchange - Fast & Secure Crypto Exchange",
    description:
      "Trade cryptocurrencies بسهولة with Emzee Xchange. Enjoy fast transactions, secure wallet integration, and the best exchange rates.",
    url: "https://emzee-xchange.vercel.app",
    siteName: "Emzee Xchange",
    images: [
      {
        url: "/og-image.png", // replace with your actual image
        width: 1200,
        height: 630,
        alt: "Emzee Xchange Crypto Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Emzee Xchange - Crypto Exchange Platform",
    description:
      "Buy, sell, and swap crypto instantly with Emzee Xchange. Secure, fast, and reliable.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://emzee-xchange.vercel.app",
  },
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
      </body>
    </html>

    </Provider>
    
  );
}
