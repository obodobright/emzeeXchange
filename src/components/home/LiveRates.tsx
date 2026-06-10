"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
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

type LiveRateItem = {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
};

function parseAmount(raw: string): number {
  const n = parseFloat(raw.replace(/,/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export function LiveRates({ coins, updatedAt }: LiveRatesProps) {
  const [amount, setAmount] = useState("1");
  const [coinId, setCoinId] = useState(coins[0]?.coin.coingeckoId ?? "btc");
  const [flow, setFlow] = useState<Flow>("sell");
  const [isPending, startTransition] = useTransition();
  const [liveRates, setLiveRates] = useState<LiveRateItem[]>([]);
  const [isLoadingLive, setIsLoadingLive] = useState(true);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState(updatedAt);

  const selected = useMemo(() => coins.find((c) => c.coin.coingeckoId === coinId) ?? coins[0], [coins, coinId]);

  const ngnEstimate = useMemo(() => {
    const amt = parseAmount(amount);
    if (!selected || amt <= 0) return 0;
    if (flow === "sell") return amt * selected.sellRate;
    return amt * selected.buyRate;
  }, [amount, flow, selected]);

  useEffect(() => {
    let isMounted = true;

    const loadLiveRates = async () => {
      try {
        setIsLoadingLive(true);
        setLiveError(null);

        const res = await fetch(
          "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,ripple&vs_currencies=ngn&include_24h_change=true",
          { cache: "no-store" }
        );

        if (!res.ok) {
          throw new Error("Failed to fetch the latest crypto prices");
        }

        const data = await res.json();

        if (!isMounted) return;

        const nextRates: LiveRateItem[] = [
          {
            id: "bitcoin",
            name: "Bitcoin",
            symbol: "BTC",
            price: Number(data.bitcoin?.ngn ?? 0),
            change24h: Number(data.bitcoin?.ngn_24h_change ?? 0),
          },
          {
            id: "ethereum",
            name: "Ethereum",
            symbol: "ETH",
            price: Number(data.ethereum?.ngn ?? 0),
            change24h: Number(data.ethereum?.ngn_24h_change ?? 0),
          },
          {
            id: "ripple",
            name: "XRP",
            symbol: "XRP",
            price: Number(data.ripple?.ngn ?? 0),
            change24h: Number(data.ripple?.ngn_24h_change ?? 0),
          },
        ];

        setLiveRates(nextRates);
        setLastUpdated(new Date().toISOString());
      } catch (error) {
        if (!isMounted) return;
        setLiveError("Live market data is temporarily unavailable. Prices will update automatically when the API responds.");
      } finally {
        if (isMounted) {
          setIsLoadingLive(false);
        }
      }
    };

    void loadLiveRates();
    const interval = window.setInterval(() => {
      void loadLiveRates();
    }, 30000);

    return () => {
      isMounted = false;
      window.clearInterval(interval);
    };
  }, []);

  const tickerItems = useMemo(() => (liveRates.length ? [...liveRates, ...liveRates] : []), [liveRates]);

  const updatedLabel = new Date(lastUpdated).toLocaleString("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const handleRefresh = () => {
    startTransition(() => {
      setAmount("1");
      void fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,ripple&vs_currencies=ngn&include_24h_change=true",
        { cache: "no-store" }
      )
        .then((res) => res.json())
        .then((data) => {
          setLiveRates([
            {
              id: "bitcoin",
              name: "Bitcoin",
              symbol: "BTC",
              price: Number(data.bitcoin?.ngn ?? 0),
              change24h: Number(data.bitcoin?.ngn_24h_change ?? 0),
            },
            {
              id: "ethereum",
              name: "Ethereum",
              symbol: "ETH",
              price: Number(data.ethereum?.ngn ?? 0),
              change24h: Number(data.ethereum?.ngn_24h_change ?? 0),
            },
            {
              id: "ripple",
              name: "XRP",
              symbol: "XRP",
              price: Number(data.ripple?.ngn ?? 0),
              change24h: Number(data.ripple?.ngn_24h_change ?? 0),
            },
          ]);
          setLastUpdated(new Date().toISOString());
          setLiveError(null);
        })
        .catch(() => {
          setLiveError("Unable to refresh live market data right now.");
        });
    });
  };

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

        <div className="mt-10 rounded-3xl border border-surface-border bg-[linear-gradient(135deg,rgba(15,23,42,0.98),rgba(17,24,39,0.98))] p-4 shadow-[0_24px_60px_-30px_rgba(6,182,212,0.35)] sm:p-5">
          <div className="flex flex-col gap-3 border-b border-surface-border/80 pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Market pulse</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Live BTC, ETH & XRP rates</h3>
              <p className="mt-1 text-sm text-slate-400">Prices update every 30 seconds.</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(52,211,153,0.12)]" />
              Updating live from CoinGecko
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-surface-border/80 bg-slate-950/70 p-3">
            <div
              className="flex items-stretch gap-4 will-change-transform hover:[animation-play-state:paused]"
              style={{ animation: "ticker 22s linear infinite", width: "max-content" }}
            >
              {tickerItems.map((item, index) => (
                <article
                  key={`${item.id}-${index}`}
                  className="min-w-[260px] rounded-2xl border border-surface-border/90 bg-[linear-gradient(135deg,rgba(15,23,42,0.98),rgba(30,41,59,0.92))] p-4 shadow-[0_18px_40px_-24px_rgba(34,211,238,0.35)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.symbol}</p>
                      <h4 className="mt-1 text-lg font-semibold text-white">{item.name}</h4>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.change24h >= 0 ? "bg-emerald-500/10 text-emerald-300" : "bg-rose-500/10 text-rose-200"}`}>
                      {item.change24h >= 0 ? "+" : ""}
                      {item.change24h.toFixed(1)}% 24h
                    </span>
                  </div>
                  <p className="mt-4 text-2xl font-semibold text-white tabular-nums">{formatNgn(item.price)}</p>
                  <p className="mt-1 text-xs text-slate-400">Price in NGN · auto-refreshing</p>
                </article>
              ))}
            </div>
          </div>

          {liveError ? (
            <p className="mt-3 text-sm text-amber-200/90">{liveError}</p>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <span>Last update: {updatedLabel}</span>
            <span>{isLoadingLive ? "Fetching latest market data…" : "Market data refreshed automatically every 30 seconds"}</span>
          </div>
        </div>

        <style jsx global>{`
          @keyframes ticker {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>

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
              options={coins.map((c) => ({ value: c.coin.coingeckoId ?? "", label: `${c.coin.symbol} — ${c.coin.name}` }))}
            />
            <Input label="Amount (crypto)" type="text" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 0.5" />
            <div className="space-y-2">
              <span className="block text-sm font-medium text-slate-400">You want to</span>
              <div className="flex rounded-xl border border-surface-border p-1">
                <button
                  type="button"
                  onClick={() => setFlow("sell")}
                  className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${flow === "sell" ? "bg-cyan-500/20 text-cyan-200" : "text-slate-500 hover:text-slate-300"
                    }`}
                >
                  Sell crypto
                </button>
                <button
                  type="button"
                  onClick={() => setFlow("buy")}
                  className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${flow === "buy" ? "bg-cyan-500/20 text-cyan-200" : "text-slate-500 hover:text-slate-300"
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
