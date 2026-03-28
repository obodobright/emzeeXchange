import { Container } from "@/components/ui/Container";

const steps = [
  {
    n: "01",
    title: "Check live rates",
    body: "See buy and sell prices for BTC, USDT, and ETH — always in Naira.",
  },
  {
    n: "02",
    title: "Tell us what you need",
    body: "Use the trade form or message us on WhatsApp with coin and amount.",
  },
  {
    n: "03",
    title: "Complete on WhatsApp",
    body: "Our team confirms details, shares payment info, and settles fast.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 border-y border-surface-border bg-slate-950/40 py-20">
      <Container>
        <h2 className="text-center text-2xl font-semibold text-white sm:text-3xl">How it works</h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-slate-500">Three simple steps from quote to payout.</p>
        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <li
              key={s.n}
              className="relative rounded-2xl border border-surface-border bg-surface-elevated/40 p-8 transition hover:border-cyan-500/30 hover:shadow-card"
            >
              <span className="font-mono text-3xl font-bold text-cyan-500/30">{s.n}</span>
              <h3 className="mt-4 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
