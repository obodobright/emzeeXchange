export type CoinRate = {
  id: string;
  symbol: string;
  name: string;
  buyRate: number;
  sellRate: number;
};

export type RatesData = {
  updatedAt: string;
  whatsappNumber: string;
  coins: CoinRate[];
};
