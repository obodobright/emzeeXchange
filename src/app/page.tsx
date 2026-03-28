import { Hero } from "@/components/home/Hero";
import { SupportedCoins } from "@/components/home/SupportedCoins";
import { HowItWorks } from "@/components/home/HowItWorks";
import { TrustSection } from "@/components/home/TrustSection";
import { LiveRates } from "@/components/home/LiveRates";
import { getRates } from "@/lib/rates";

export default function HomePage() {
  const { coins, updatedAt } = getRates();

  return (
    <>
      <Hero />
      <SupportedCoins coins={coins} />
      <LiveRates coins={coins} updatedAt={updatedAt} />
      <HowItWorks />
      <TrustSection />
    </>
  );
}
