"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { fetchCoinGeckoRates } from "@/lib/adminApi";
import type { CoinGeckoRatesResponse } from "@/lib/adminTypes";

export function CoinGeckoPanel() {
  const [data, setData] = useState<CoinGeckoRatesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const resp = await fetchCoinGeckoRates("usd,ngn");
      setData(resp);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch CoinGecko rates");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <Card>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">CoinGecko (reference)</h2>
          <p className="mt-1 text-sm text-slate-500">
            Pull today&apos;s spot prices in USD/NGN for coins that have a `coingeckoId`.
          </p>
        </div>
        <Button variant="secondary" onClick={load} isLoading={isLoading}>
          Refresh
        </Button>
      </div>

      {error ? <p className="mt-4 text-sm text-red-400">{error}</p> : null}

      <div className="mt-6 overflow-x-auto rounded-2xl border border-surface-border">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-surface-border bg-slate-900/50 text-slate-400">
              <th className="px-6 py-4 font-medium">Coin</th>
              <th className="px-6 py-4 font-medium">ID</th>
              <th className="px-6 py-4 font-medium">USD</th>
              <th className="px-6 py-4 font-medium">NGN</th>
            </tr>
          </thead>
          <tbody>
            {(data?.coins ?? []).map((c) => (
              <tr key={c.coingeckoId} className="border-b border-surface-border/60 hover:bg-white/[0.02]">
                <td className="px-6 py-4">
                  <span className="font-semibold text-white">{c.symbol}</span>
                  <span className="ml-2 text-slate-500">{c.name}</span>
                </td>
                <td className="px-6 py-4 text-slate-500">{c.coingeckoId}</td>
                <td className="px-6 py-4 text-slate-300">{c.prices?.usd ?? "-"}</td>
                <td className="px-6 py-4 text-slate-300">{c.prices?.ngn ?? "-"}</td>
              </tr>
            ))}
            {!isLoading && (data?.coins?.length ?? 0) === 0 ? (
              <tr>
                <td className="px-6 py-6 text-slate-500" colSpan={4}>
                  No CoinGecko-enabled coins found. Set `coingeckoId` on coins first.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

