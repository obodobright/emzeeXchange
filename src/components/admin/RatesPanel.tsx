"use client";

import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { createOrUpdateRate, fetchCoins, fetchRates } from "@/lib/adminApi";
import type { Coin, Rate } from "@/lib/adminTypes";
import { formatNgn } from "@/lib/rates";
import { formatNumber, formatNumberNoComma } from "@/lib/utils";

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export function RatesPanel({
  onCountsChange,
}: {
  onCountsChange?: (args: { coinsCount: number; ratesCount: number; date: string }) => void;
}) {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [rates, setRates] = useState<Rate[]>([]);
  const [date, setDate] = useState(today());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [coinId, setCoinId] = useState("");
  const [buyRate, setBuyRate] = useState("");
  const [sellRate, setSellRate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const coinOptions = useMemo(() => {
    const list = [...coins].sort((a, b) => a.symbol.localeCompare(b.symbol));
    return [
      { value: "", label: "Select coin" },
      ...list.map((c) => ({ value: c._id, label: `${c.symbol} — ${c.name}` })),
    ];
  }, [coins]);

  async function load() {
    setIsLoading(true);
    setError(null);
    try {
      const [coinsList, ratesResp] = await Promise.all([fetchCoins(), fetchRates(date)]);
      setCoins(coinsList);
      setRates(ratesResp.rates);
      if (!coinId && coinsList[0]?._id) setCoinId(coinsList[0]._id);
      onCountsChange?.({ coinsCount: coinsList.length, ratesCount: ratesResp.rates.length, date });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load rates");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  const submit = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      const b = Number(formatNumberNoComma(buyRate));
      const s = Number(formatNumberNoComma(sellRate));
      if (!coinId) throw new Error("Select a coin");
      if (!Number.isFinite(b) || b <= 0) throw new Error("Enter a valid buy rate");
      if (!Number.isFinite(s) || s <= 0) throw new Error("Enter a valid sell rate");

      await createOrUpdateRate({ coinId, buyRate: b, sellRate: s, date });
      setBuyRate("");
      setSellRate("");
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save rate");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-white">Trading rates</h2>
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.25em] text-cyan-100">Manual</span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Set NGN buy/sell pricing for your desk after comparing the live reference rates above.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Input label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <Button variant="secondary" onClick={load} isLoading={isLoading}>
            Refresh
          </Button>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 px-4 py-3 text-sm text-cyan-50/90">
        Use the live CoinGecko reference above as your benchmark while entering manual rates for the selected day.
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Select label="Coin" value={coinId} onChange={(e) => setCoinId(e.target.value)} options={coinOptions} />
        <Input
          label="Buy rate (NGN)"
          placeholder="e.g. 1650"
          inputMode="decimal"
          value={buyRate}
          onChange={(e) => {
            const raw = e.target.value.replace(/[^0-9.]/g, "");
            setBuyRate(formatNumber(raw));
          }}
        // onChange={(e) => setBuyRate(e.target.value)}
        />
        <Input
          onChange={(e) => {
            const raw = e.target.value.replace(/[^0-9.]/g, "");
            setSellRate(formatNumber(raw));
          }}
          label="Sell rate (NGN)"
          placeholder="e.g. 1580"
          inputMode="decimal"
          value={sellRate}
        // onChange={(e) => setSellRate(e.target.value)}
        />
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button onClick={submit} isLoading={isSubmitting} disabled={!coinId || !buyRate || !sellRate}>
          Save rate
        </Button>
        {error ? <p className="text-sm text-red-400">{error}</p> : null}
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-surface-border">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-surface-border bg-slate-900/50 text-slate-400">
              <th className="px-6 py-4 font-medium">Coin</th>
              <th className="px-6 py-4 font-medium">Buy (NGN)</th>
              <th className="px-6 py-4 font-medium">Sell (NGN)</th>
              <th className="px-6 py-4 font-medium">Source</th>
            </tr>
          </thead>
          <tbody>
            {rates.map((r) => {
              const coin = typeof r.coin === "string" ? null : r.coin;
              return (
                <tr key={r._id} className="border-b border-surface-border/60 hover:bg-white/[0.02]">
                  <td className="px-6 py-4">
                    <span className="font-semibold text-white">{coin?.symbol ?? "—"}</span>
                    <span className="ml-2 text-slate-500">{coin?.name ?? ""}</span>
                  </td>
                  <td className="px-6 py-4 text-emerald-400/90">{formatNgn(r.buyRate)}</td>
                  <td className="px-6 py-4 text-cyan-300/90">{formatNgn(r.sellRate)}</td>
                  <td className="px-6 py-4 text-slate-500">{r.source ?? "manual"}</td>
                </tr>
              );
            })}
            {!isLoading && rates.length === 0 ? (
              <tr>
                <td className="px-6 py-6 text-slate-500" colSpan={4}>
                  No rates found for {date}. Add rates above.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

