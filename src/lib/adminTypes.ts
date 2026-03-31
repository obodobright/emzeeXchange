export type AdminAuthResponse = {
  token: string;
  admin: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
};

export type Coin = {
  _id: string;
  symbol: string;
  name: string;
  coingeckoId?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type Rate = {
  _id: string;
  buyRate: number;
  sellRate: number;
  date: string; // YYYY-MM-DD
  source?: "manual" | "coingecko";
  coin:Coin;
  createdAt?: string;
  updatedAt?: string;
};

export type RatesListResponse = {
  date: string;
  rates: Rate[];
};

export type CoinGeckoRatesResponse = {
  vs_currencies: string[];
  coins: Array<{
    symbol: string;
    name: string;
    coingeckoId: string;
    prices: Record<string, number> | null;
  }>;
  raw: Record<string, Record<string, number>>;
};

