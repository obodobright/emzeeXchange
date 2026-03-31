import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Coin } from "@/lib/adminTypes";
import type { CoinRate } from "@/lib/types";

const icons: Record<string, string> = {
  BTC: "₿",
  USDT: "₮",
  ETH: "Ξ",
};

type SupportedCoinsProps = {
  coins: Coin[];
};

export function SupportedCoins({ coins }: SupportedCoinsProps) {
  return (
    <section className="py-16">
      <Container>
        <h2 className="text-center text-2xl font-semibold text-white sm:text-3xl">Supported coins</h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-slate-500">
          Trade the assets Nigerians use most — quoted in NGN with transparent buy and sell prices.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-4 grid-cols-2 ">
          {coins.map((coin) => (
            <Card key={coin._id} className="group text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 text-2xl transition group-hover:from-cyan-950/50 group-hover:to-slate-900">
                {icons[coin.symbol] ?? "◆"}
              </div>
              <h3 className="text-lg font-semibold text-white">{coin.name}</h3>
              <p className="text-sm text-slate-500">{coin.symbol}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
