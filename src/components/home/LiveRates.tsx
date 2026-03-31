"use client";

import { useMemo, useState, useTransition } from "react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { formatNgn } from "@/lib/rates";
import { Rate } from "@/lib/adminTypes";

type LiveRatesProps = {
  coins: Rate[];
  updatedAt: string;
};

type Flow = "sell" | "buy";

function parseAmount(raw: string): number {
  const n = parseFloat(raw.replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export function LiveRates({ coins, updatedAt }: LiveRatesProps) {
  const [amount, setAmount] = useState("1");
  const [coinId, setCoinId] = useState(coins[0]?.coin.coingeckoId ?? "btc");
  const [flow, setFlow] = useState<Flow>("sell");
  const [isPending, startTransition] = useTransition();

  const selected = useMemo(() => coins.find((c) => c.coin.coingeckoId === coinId) ?? coins[0], [coins, coinId]);

  const ngnEstimate = useMemo(() => {
    const amt = parseAmount(amount);
    if (!selected || amt <= 0) return 0;
    if (flow === "sell") return amt * selected.sellRate;
    return amt * selected.buyRate;
  }, [amount, flow, selected]);

  const handleRefresh = () => {
    startTransition(() => {
      // Simulated refresh — data is static for V1
      setAmount("1");
    });
  };

  
  const updatedLabel = new Date(updatedAt).toLocaleString("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <section id="rates" className="scroll-mt-24 py-16">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Live rates</h2>
            <p className="mt-2 text-slate-500">Indicative NGN prices — confirm on WhatsApp before you send funds.</p>
          </div>
          <p className="text-sm text-slate-600">Last updated {updatedLabel}</p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-surface-border">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-surface-border bg-slate-900/50 text-slate-400">
                <th className="px-6 py-4 font-medium">Asset</th>
                <th className="px-6 py-4 font-medium">Buy (NGN)</th>
                <th className="px-6 py-4 font-medium">Sell (NGN)</th>
              </tr>
            </thead>
            <tbody>
              {coins.map((c) => (
                <tr key={c._id} className="border-b border-surface-border/60 transition hover:bg-white/[0.02]">
                  <td className="px-6 py-4">
                    <span className="font-semibold text-white">{c.coin.name}</span>
                    <span className="ml-2 text-slate-500">{c.coin.symbol}</span>
                  </td>
                  <td className="px-6 py-4 text-emerald-400/90">{formatNgn(c.buyRate)}</td>
                  <td className="px-6 py-4 text-cyan-300/90">{formatNgn(c.sellRate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Card className="mt-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold text-white">Quick calculator</h3>
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isPending}
              className="self-start rounded-lg border border-surface-border px-3 py-1.5 text-xs text-slate-400 transition hover:border-cyan-500/40 hover:text-cyan-300 disabled:opacity-50"
            >
              {isPending ? "Refreshing…" : "Refresh quote"}
            </button>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Enter an amount in crypto. <span className="text-slate-400">Sell</span> shows estimated NGN you receive;{" "}
            <span className="text-slate-400">Buy</span> shows estimated NGN you pay.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Select
              label="Coin"
              value={coinId}
              onChange={(e) => setCoinId(e.target.value)}
              options={coins.map((c) => ({ value: c.coin.coingeckoId ??"", label: `${c.coin.symbol} — ${c.coin.name}` }))}
            />
            <Input label="Amount (crypto)" type="text" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 0.5" />
            <div className="space-y-2">
              <span className="block text-sm font-medium text-slate-400">You want to</span>
              <div className="flex rounded-xl border border-surface-border p-1">
                <button
                  type="button"
                  onClick={() => setFlow("sell")}
                  className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${
                    flow === "sell" ? "bg-cyan-500/20 text-cyan-200" : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  Sell crypto
                </button>
                <button
                  type="button"
                  onClick={() => setFlow("buy")}
                  className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${
                    flow === "buy" ? "bg-cyan-500/20 text-cyan-200" : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  Buy crypto
                </button>
              </div>
            </div>
            <div className="flex flex-col justify-end rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
              <span className="text-xs uppercase tracking-wide text-slate-500">Estimated NGN</span>
              <span className="mt-1 text-2xl font-semibold tabular-nums text-white">{formatNgn(ngnEstimate)}</span>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
