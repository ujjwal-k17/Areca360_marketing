import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import TheProblem from "@/components/TheProblem";
import WhatChanges from "@/components/WhatChanges";
import ClaudeInventory from "@/components/ClaudeInventory";
import ClaudeLayer from "@/components/ClaudeLayer";
import CreditSenseDeep from "@/components/CreditSenseDeep";
import BuildLessons from "@/components/BuildLessons";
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
        <TheProblem />
        <WhatChanges />
        <ClaudeInventory />
        <ClaudeLayer />
        <CreditSenseDeep />
        <BuildLessons />
        <WhatClaudeProduces />
        <LiveSystem />
        <Platform />
      </main>
      <Footer />
    </>
  );
}
