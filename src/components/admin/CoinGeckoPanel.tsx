"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { formatNgn } from "@/lib/rates";
import { fetchLiveMarketQuotes, type LiveQuote } from "@/lib/market";

export function CoinGeckoPanel() {
  const [data, setData] = useState<LiveQuote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const resp = await fetchLiveMarketQuotes(["bitcoin", "ethereum", "ripple"], ["usd", "ngn"], "ngn");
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
          <h2 className="text-lg font-semibold text-white">CoinGecko reference</h2>
          <p className="mt-1 text-sm text-slate-500">
            This panel now uses the same live CoinGecko market source as the public rates section for BTC, ETH, and XRP.
          </p>
        </div>
        <Button variant="secondary" onClick={load} isLoading={isLoading}>
          Refresh
        </Button>
      </div>

      {error ? <p className="mt-4 text-sm text-red-400">{error}</p> : null}

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {data.map((item) => (
          <article key={item.id} className="rounded-2xl border border-surface-border bg-slate-950/70 p-4 shadow-[0_24px_40px_-28px_rgba(56,189,248,0.35)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">{item.symbol}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.name}</h3>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.change24h >= 0 ? "bg-emerald-500/10 text-emerald-200" : "bg-rose-500/10 text-rose-200"}`}>
                {item.change24h >= 0 ? "+" : ""}
                {item.change24h.toFixed(1)}% 24h
              </span>
            </div>
            <dl className="mt-5 space-y-3 text-sm text-slate-300">
              <div className="flex items-center justify-between rounded-xl border border-surface-border/80 bg-slate-900/60 px-3 py-2">
                <dt className="text-slate-400">USD</dt>
                <dd className="font-semibold text-white">{item.prices.usd ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(item.prices.usd) : "—"}</dd>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-surface-border/80 bg-slate-900/60 px-3 py-2">
                <dt className="text-slate-400">NGN</dt>
                <dd className="font-semibold text-white">{item.prices.ngn ? formatNgn(item.prices.ngn) : "—"}</dd>
              </div>
            </dl>
          </article>
        ))}

        {!isLoading && data.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-surface-border bg-slate-950/60 p-6 text-sm text-slate-500 md:col-span-3">
            No live CoinGecko prices are available right now.
          </div>
        ) : null}
      </div>
    </Card>
  );
}

