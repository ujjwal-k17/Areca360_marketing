import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import ClaudeLayer from "@/components/ClaudeLayer";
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
        <ClaudeLayer />
        <WhatClaudeProduces />
        <LiveSystem />
        <Platform />
      </main>
      <Footer />
    </>
  );
}
