import ratesData from "@/data/rates.json";
import type { CoinRate, RatesData } from "@/lib/types";

const data = ratesData as RatesData;

export function getRates(): RatesData {
  return data;
}

export function getCoinById(id: string): CoinRate | undefined {
  return data.coins.find((c) => c.id === id);
}

export function formatNgn(value: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}
