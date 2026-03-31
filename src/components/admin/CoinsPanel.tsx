"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { createCoin, fetchCoins } from "@/lib/adminApi";
import type { Coin } from "@/lib/adminTypes";

export function CoinsPanel() {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [symbol, setSymbol] = useState("");
  const [name, setName] = useState("");
  const [coingeckoId, setCoingeckoId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sorted = useMemo(
    () => [...coins].sort((a, b) => a.symbol.localeCompare(b.symbol)),
    [coins]
  );

  async function load() {
    setIsLoading(true);
    setError(null);
    try {
      const list = await fetchCoins();
      setCoins(list);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load coins");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const onCreate = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      const created = await createCoin({
        symbol: symbol.trim(),
        name: name.trim(),
        coingeckoId: coingeckoId.trim() || undefined,
      });
      setCoins((prev) => [created, ...prev]);
      setSymbol("");
      setName("");
      setCoingeckoId("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create coin");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Coins</h2>
          <p className="mt-1 text-sm text-slate-500">Create and manage supported assets.</p>
        </div>
        <Button variant="secondary" onClick={load} isLoading={isLoading}>
          Refresh
        </Button>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Input label="Symbol" placeholder="BTC" value={symbol} onChange={(e) => setSymbol(e.target.value)} />
        <Input label="Name" placeholder="Bitcoin" value={name} onChange={(e) => setName(e.target.value)} />
        <Input
          label="CoinGecko ID (optional)"
          placeholder="bitcoin"
          value={coingeckoId}
          onChange={(e) => setCoingeckoId(e.target.value)}
        />
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button
          onClick={onCreate}
          isLoading={isSubmitting}
          disabled={!symbol.trim() || !name.trim()}
        >
          Create coin
        </Button>
        {error ? <p className="text-sm text-red-400">{error}</p> : null}
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-surface-border">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-surface-border bg-slate-900/50 text-slate-400">
              <th className="px-6 py-4 font-medium">Symbol</th>
              <th className="px-6 py-4 font-medium">Name</th>
              <th className="px-6 py-4 font-medium">CoinGecko ID</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((c) => (
              <tr key={c._id} className="border-b border-surface-border/60 hover:bg-white/[0.02]">
                <td className="px-6 py-4 font-semibold text-white">{c.symbol}</td>
                <td className="px-6 py-4 text-slate-300">{c.name}</td>
                <td className="px-6 py-4 text-slate-500">{c.coingeckoId || "-"}</td>
                <td className="px-6 py-4">
                  <span className="rounded-full border border-surface-border bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                    {c.isActive === false ? "Inactive" : "Active"}
                  </span>
                </td>
              </tr>
            ))}
            {!isLoading && sorted.length === 0 ? (
              <tr>
                <td className="px-6 py-6 text-slate-500" colSpan={4}>
                  No coins yet. Create your first coin above.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

