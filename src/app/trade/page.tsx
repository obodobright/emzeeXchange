import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { TradeForm } from "@/components/trade/TradeForm";
import { getRates } from "@/lib/rates";

export default function TradePage() {
  const { coins } = getRates();

  return (
    <div className="py-16 sm:py-24">
      <Container>
        <nav className="mb-10 text-sm text-slate-500">
          <Link href="/" className="transition hover:text-cyan-400">
            ← Back to home
          </Link>
        </nav>
        <TradeForm coins={coins} />
      </Container>
    </div>
  );
}
