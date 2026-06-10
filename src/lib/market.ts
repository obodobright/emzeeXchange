export type LiveQuote = {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  prices: Record<string, number>;
};

const COINGECKO_LABELS: Record<string, { name: string; symbol: string }> = {
  bitcoin: { name: "Bitcoin", symbol: "BTC" },
  ethereum: { name: "Ethereum", symbol: "ETH" },
  ripple: { name: "XRP", symbol: "XRP" },
};

export async function fetchLiveMarketQuotes(
  ids = ["bitcoin", "ethereum", "ripple"],
  vsCurrencies = ["ngn"],
  primaryCurrency = "ngn",
): Promise<LiveQuote[]> {
  const currencies = Array.from(new Set(vsCurrencies.map((item) => item.toLowerCase())));

  const response = await fetch(
    `https://api.coingecko.com/api/v3/simple/price?ids=${ids.join(",")}&vs_currencies=${currencies.join(",")}&include_24h_change=true`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch live market data from CoinGecko");
  }

  const data = (await response.json()) as Record<string, Record<string, number>>;

  return ids.map((id) => {
    const entry = data[id] ?? {};
    const label = COINGECKO_LABELS[id] ?? { name: id, symbol: id.toUpperCase() };
    const prices = currencies.reduce<Record<string, number>>((acc, currency) => {
      if (typeof entry[currency] === "number") {
        acc[currency] = entry[currency];
      }
      return acc;
    }, {});

    const price = Number(entry[primaryCurrency] ?? 0);
    const change24h = Number(entry[`${primaryCurrency}_24h_change`] ?? 0);

    return {
      id,
      name: label.name,
      symbol: label.symbol,
      price,
      change24h,
      prices,
    };
  });
}
