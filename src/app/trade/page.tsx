"use client";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { TradeForm } from "@/components/trade/TradeForm";
import {  useFetchRate } from "@/components/hooks";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function TradePage() {
  const {rates:newRate} = useFetchRate()

  return (
    <>
    <Header />
    <div className="py-16 sm:py-24">
      <Container>
        <nav className="mb-10 text-sm text-slate-500">
          <Link href="/" className="transition hover:text-cyan-400">
            ← Back to home
          </Link>
        </nav>
        <TradeForm coins={newRate ?? []} />
      </Container>
    </div>
    <Footer />
    </>
  );
}
