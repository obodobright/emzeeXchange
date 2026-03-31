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
  title: "EmzeeXchange — Buy & Sell Crypto in Nigeria",
  description:
    "Fast payouts and trusted WhatsApp settlement. Live BTC, USDT, and ETH rates in Naira for users in Nigeria.",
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
