import ratesData from "@/data/rates.json";
import type { RatesData } from "@/lib/types";

const data = ratesData as RatesData;

const ENV_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348137120806";

export function getWhatsAppNumber(): string {
  if (ENV_NUMBER) {
    const n = ENV_NUMBER.replace(/\D/g, "");
    if (n.length >= 10) return n;
  }
  return String(data.whatsappNumber).replace(/\D/g, "");
}

export function buildWhatsAppUrl(message: string): string {
  const num = getWhatsAppNumber();
  const text = encodeURIComponent(message.trim());
  return `https://wa.me/${num}?text=${text}`;
}
