import RisingTileHero from "@/components/site/RisingTileHero";
import Ticker from "@/components/site/Ticker";
import ProblemSection from "@/components/site/ProblemSection";
import AutomationSection from "@/components/site/AutomationSection";
import ProcessSection from "@/components/site/ProcessSection";
import WhySection from "@/components/site/WhySection";
import MathSection from "@/components/site/MathSection";
import FaqSection from "@/components/site/FaqSection";
import ContactSection from "@/components/site/ContactSection";

export const head = {
  title: "Hyper9 Media — AI-Powered Customer Acquisition for Hardscape Contractors",
  description:
    "Hyper9 Media is an AI-powered customer acquisition agency for hardscape contractors: instant lead response, same-day estimates, organized job photos and invoices that send themselves. Reclaim the foundation of your time.",
};

export default function Home() {
  return (
    <>
      <RisingTileHero />
      <Ticker />
      <ProblemSection />
      <AutomationSection />
      <ProcessSection />
      <WhySection />
      <MathSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}