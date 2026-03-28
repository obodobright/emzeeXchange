import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-surface-border py-12">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-white">EmzeeXchange</p>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Buy and sell BTC, USDT, and ETH in Nigeria. Trades are completed securely via WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-slate-400">
          <Link href="/trade" className="hover:text-cyan-400">
            Start trade
          </Link>
          <Link href="/#rates" className="hover:text-cyan-400">
            Live rates
          </Link>
        </div>
      </Container>
      <Container className="mt-8 border-t border-surface-border pt-8">
        <p className="text-center text-xs text-slate-600">
          © {new Date().getFullYear()} EmzeeXchange. Not financial advice. Crypto assets are volatile.
        </p>
      </Container>
    </footer>
  );
}
