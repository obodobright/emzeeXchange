"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type { CoinRate } from "@/lib/types";
import { formatNgn } from "@/lib/rates";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Coin, Rate } from "@/lib/adminTypes";

type TradeFormProps = {
  coins: Rate[];
};

function parseAmount(raw: string): number {
  const n = parseFloat(raw.replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export function TradeForm({ coins }: TradeFormProps) {
  const [coinId, setCoinId] = useState(coins[0]?.coin.coingeckoId ?? "btc");
  
  const [amount, setAmount] = useState("");
  const [flow, setFlow] = useState<"sell" | "buy">("sell");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selected = useMemo(() => coins.find((c) => c.coin.coingeckoId === coinId) ?? coins[0], [coins, coinId]);

  const ngn = useMemo(() => {
    const amt = parseAmount(amount);
    if (!selected || amt <= 0) return 0;
    return flow === "sell" ? amt * selected.sellRate : amt * selected.buyRate;
  }, [amount, flow, selected]);

  const waUrl = useMemo(() => {
    const amt = parseAmount(amount);
    const sym = selected?.coin.symbol ?? "";
    const amtLabel = amt > 0 ? String(amt) : "(amount)";
    const action = flow === "sell" ? "sell" : "buy";
    const msg = `Hello, I want to ${action} ${amtLabel} ${sym}. Please confirm the rate and next steps.`;
    return buildWhatsAppUrl(msg);
  }, [amount, flow, selected?.coin.symbol]);

  const handleWhatsApp = () => {
    setIsSubmitting(true);
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setTimeout(() => setIsSubmitting(false), 800);
  };

  return (
    <Card className="mx-auto max-w-lg">
      <h1 className="text-xl font-semibold text-white">Start a trade</h1>
      <p className="mt-2 text-sm text-slate-500">
        Choose your coin and amount. We&apos;ll open WhatsApp with a pre-filled message so our team can finalize the
        trade.
      </p>
      <div className="mt-8 space-y-6">
        <Select
          label="Coin"
          value={coinId}
          onChange={(e) => setCoinId(e.target.value)}
          options={coins.map((c) => ({ value: c.coin.coingeckoId ?? "", label: `${c.coin.symbol} — ${c.coin.name}` }))}
        />
        <Input
          label="Amount (crypto)"
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="e.g. 0.5"
        />
        <div className="space-y-2">
          <span className="block text-sm font-medium text-slate-400">I want to</span>
          <div className="flex rounded-xl border border-surface-border p-1">
            <button
              type="button"
              onClick={() => setFlow("sell")}
              className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition ${
                flow === "sell" ? "bg-cyan-500/20 text-cyan-200" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Sell for NGN
            </button>
            <button
              type="button"
              onClick={() => setFlow("buy")}
              className={`flex-1 rounded-lg py-2.5 text-sm font-medium transition ${
                flow === "buy" ? "bg-cyan-500/20 text-cyan-200" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Buy with NGN
            </button>
          </div>
        </div>
        <div className="rounded-xl border border-surface-border bg-slate-900/50 p-4">
          <span className="text-xs uppercase tracking-wide text-slate-500">Estimated NGN equivalent</span>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-white">{formatNgn(ngn)}</p>
          <p className="mt-2 text-xs text-slate-600">Indicative only — final rate confirmed on WhatsApp.</p>
        </div>
        <Button type="button" className="w-full py-3.5 text-base" isLoading={isSubmitting} onClick={handleWhatsApp}>
          Continue on WhatsApp
        </Button>
      </div>
    </Card>
  );
}
