import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";

const ctaClassName =
  "inline-flex min-w-[240px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 px-8 py-3.5 text-base font-semibold text-slate-950 shadow-glow transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_32px_-4px_rgba(34,211,238,0.35)] active:scale-[0.98]";

const secondaryClassName =
  "inline-flex min-w-[200px] items-center justify-center rounded-xl border border-surface-border bg-surface-elevated px-8 py-3.5 text-base font-medium text-slate-100 transition-all duration-200 hover:border-cyan-500/40 hover:bg-slate-800/80 active:scale-[0.98]";

const heroCta = buildWhatsAppUrl(
  "Hello, I want to start a trade on EmzeeXchange. Please assist me."
);

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.15),transparent)]" />
      <Container className="relative text-center">
        <p className="animate-fade-in mb-4 inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface-elevated/50 px-4 py-1.5 text-xs font-medium text-cyan-300/90">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Serving Nigeria · WhatsApp settlement
        </p>
        <h1 className="animate-slide-up mx-auto max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Buy & Sell BTC, USDT & ETH in Nigeria Instantly
        </h1>
        <p className="animate-slide-up mx-auto mt-6 max-w-2xl text-lg text-slate-400 [animation-delay:80ms] sm:text-xl">
          Fast NGN payouts, competitive rates, and trusted WhatsApp settlement for BTC, USDT, and ETH. Get a quote in minutes and trade with confidence.
        </p>
        <div className="animate-slide-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row [animation-delay:120ms]">
          <a href={heroCta} target="_blank" rel="noopener noreferrer" className={ctaClassName}>
            Start Trade on WhatsApp
          </a>
          <Link href="/trade" className={secondaryClassName}>
            Open trade form
          </Link>
        </div>
      </Container>
    </section>
  );
}
