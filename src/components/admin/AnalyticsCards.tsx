"use client";

import { Card } from "@/components/ui/Card";

export function AnalyticsCards({
  coinsCount,
  todaysRatesCount,
  selectedDate,
}: {
  coinsCount: number;
  todaysRatesCount: number;
  selectedDate: string;
}) {
  const items = [
    { label: "Coins", value: String(coinsCount) },
    { label: `Rates (${selectedDate})`, value: String(todaysRatesCount) },
  ];

  return (
    <div className="grid  gap-2 md:grid-cols-2">
      {items.map((i) => (
        <Card key={i.label} className="p-5">
          <p className="text-xs uppercase tracking-wide text-slate-600">{i.label}</p>
          <p className="mt-2 text-2xl font-semibold text-white">{i.value}</p>
        </Card>
      ))}
    </div>
  );
}

