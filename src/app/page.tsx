"use client";
import { Hero } from "@/components/home/Hero";
import { SupportedCoins } from "@/components/home/SupportedCoins";
import { HowItWorks } from "@/components/home/HowItWorks";
import { TrustSection } from "@/components/home/TrustSection";
import { LiveRates } from "@/components/home/LiveRates";
import { getRates } from "@/lib/rates";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { fetchCoins, fetchRates } from "@/lib/adminApi";
import { Coin, Rate } from "@/lib/adminTypes";
import { useEffect, useState } from "react";
import { useFetchCoins, useFetchRate } from "@/components/hooks";

export default function HomePage() {
  const {  updatedAt } = getRates();

const {coins} = useFetchCoins();
const {rates:newRate} = useFetchRate()


  return (
    <>
    <Header />
      <Hero />
      <SupportedCoins coins={coins ?? []} />
      <LiveRates  coins={newRate ?? []} updatedAt={updatedAt} />
      <HowItWorks />
      <TrustSection />
      <Footer />
    </>
  );
}
