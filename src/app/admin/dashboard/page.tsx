"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminAuthGuard } from "@/components/admin/AdminAuthGuard";
import { AdminShell } from "@/components/admin/AdminShell";
import { AnalyticsCards } from "@/components/admin/AnalyticsCards";
import { CoinsPanel } from "@/components/admin/CoinsPanel";
import { RatesPanel } from "@/components/admin/RatesPanel";
import { CoinGeckoPanel } from "@/components/admin/CoinGeckoPanel";
import { fetchCoins, fetchRates } from "@/lib/adminApi";

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function AdminDashboardPage() {
  const backendUrl = (process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000").replace(/\/$/, "");
  const [coinsCount, setCoinsCount] = useState(0);
  const [ratesCount, setRatesCount] = useState(0);
  const [selectedDate, setSelectedDate] = useState(today());
  const [isBootLoading, setIsBootLoading] = useState(true);

  const subtitle = useMemo(
    () => "Create coins, set manual buy/sell rates, and use CoinGecko as a reference.",
    []
  );

  useEffect(() => {
    const boot = async () => {
      try {
        const [coins, rates] = await Promise.all([fetchCoins(), fetchRates(selectedDate)]);
        setCoinsCount(coins.length);
        setRatesCount(rates.rates.length);
      } catch {
        // Panels will show their own errors
      } finally {
        setIsBootLoading(false);
      }
    };
    void boot();
  }, [selectedDate]);

  return (
    <AdminAuthGuard>
      <AdminShell title="Dashboard" subtitle={subtitle}>
        <div className="space-y-6">
          <div className={isBootLoading ? "opacity-60" : ""}>
            <AnalyticsCards
              coinsCount={coinsCount}
              todaysRatesCount={ratesCount}
              selectedDate={selectedDate}
            />
          </div>

          <div className="grid gap-6">
            <CoinsPanel />
            <RatesPanel
              onCountsChange={({ coinsCount: cc, ratesCount: rc, date }) => {
                setCoinsCount(cc);
                setRatesCount(rc);
                setSelectedDate(date);
              }}
            />
            <CoinGeckoPanel />
          </div>
        </div>
      </AdminShell>
    </AdminAuthGuard>
  );
}

