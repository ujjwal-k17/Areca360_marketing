import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import ClaudeInventory from "@/components/ClaudeInventory";
import ClaudeLayer from "@/components/ClaudeLayer";
import Areca360Deep from "@/components/Areca360Deep";
import CreditSenseDeep from "@/components/CreditSenseDeep";
import WhatClaudeProduces from "@/components/WhatClaudeProduces";
import LiveSystem from "@/components/LiveSystem";
import Platform from "@/components/Platform";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <ClaudeInventory />
        <ClaudeLayer />
        <Areca360Deep />
        <CreditSenseDeep />
        <WhatClaudeProduces />
        <LiveSystem />
        <Platform />
      </main>
      <Footer />
    </>
  );
}
