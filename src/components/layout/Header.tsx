import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-surface-border/80 bg-surface/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-2 font-semibold tracking-tight text-white transition hover:text-cyan-300">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-teal-600 text-sm font-bold text-slate-950 shadow-glow">
            E
          </span>
          <span className="text-lg">
            Emzee<span className="text-cyan-400">Xchange</span>
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/#rates" className="text-slate-400 md:block hidden transition hover:text-white">
            Rates
          </Link>
          <Link href="/#how" className="text-slate-400 md:block hidden transition hover:text-white">
            How it works
          </Link>
          <Link
            href="/trade"
            className="rounded-lg bg-white/5 px-4 py-2 font-medium text-cyan-300 transition hover:bg-white/10"
          >
            Trade
          </Link>
        </nav>
      </Container>
    </header>
  );
}
