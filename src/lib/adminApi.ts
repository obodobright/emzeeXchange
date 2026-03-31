import type {
  AdminAuthResponse,
  Coin,
  CoinGeckoRatesResponse,
  RatesListResponse,
} from "@/lib/adminTypes";

const TOKEN_KEY = "admin_token";

console.log(process.env.NEXT_PUBLIC_BACKEND_URL,"the env")
function getBaseUrl() {
  return (process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000").replace(/\/$/, "");
}

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${getBaseUrl()}${path}`;
  const token = getAdminToken();

  const headers = new Headers(init?.headers || {});
  headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(url, {
    ...init,
    headers,
    cache: "no-store",
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const message = data?.error || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return data as T;
}

export async function adminLogin(email: string, password: string): Promise<AdminAuthResponse> {
  return apiFetch<AdminAuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchAdminProfile() {
  return apiFetch<{ admin: { id: string; email: string; name: string; role: string } }>(
    "/api/auth/profile"
  );
}

export async function fetchCoins(): Promise<Coin[]> {
  return apiFetch<Coin[]>("/api/coins", { method: "GET" });
}

export async function createCoin(input: {
  symbol: string;
  name: string;
  coingeckoId?: string;
}): Promise<Coin> {
  return apiFetch<Coin>("/api/coins", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function fetchRates(date?: string): Promise<RatesListResponse> {
  const qs = date ? `?date=${encodeURIComponent(date)}` : "";
  return apiFetch<RatesListResponse>(`/api/rates${qs}`, { method: "GET" });
}

export async function createOrUpdateRate(input: {
  coinId: string;
  buyRate: number;
  sellRate: number;
  date?: string;
}) {
  return apiFetch("/api/rates", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function fetchCoinGeckoRates(vsCurrencies = "usd,ngn"): Promise<CoinGeckoRatesResponse> {
  const qs = `?vs_currencies=${encodeURIComponent(vsCurrencies)}`;
  return apiFetch<CoinGeckoRatesResponse>(`/api/coingecko/rates${qs}`, { method: "GET" });
}

