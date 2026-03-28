import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Start a trade — EmzeeXchange",
  description: "Select coin and amount, then continue on WhatsApp to complete your trade in Nigeria.",
};

export default function TradeLayout({ children }: { children: ReactNode }) {
  return children;
}
