import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

const stats = [
  { value: "1000+", label: "Completed trades" },
  { value: "24/7", label: "WhatsApp support" },
  { value: "< 15 min", label: "Typical response" },
];

const testimonials = [
  {
    quote: "Rates were clear and I got my NGN same day. Straightforward process on WhatsApp.",
    name: "Chidi O.",
    role: "Lagos",
  },
  {
    quote: "I use them for USDT regularly. No drama — just fast quotes and payment details.",
    name: "Amina K.",
    role: "Abuja",
  },
];

export function TrustSection() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid gap-6 sm:grid-cols-3">
          {stats.map((s) => (
            <Card key={s.label} className="text-center">
              <p className="text-3xl font-bold text-white">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </Card>
          ))}
        </div>
        <h2 className="mt-20 text-center text-2xl font-semibold text-white sm:text-3xl">Trusted by traders</h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-slate-500">
          Real feedback from people who value speed and clarity.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <Card key={t.name}>
              <p className="text-slate-300">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-600/40 to-teal-700/40 text-sm font-semibold text-cyan-200">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
