import type { Metadata } from "next";
import { FinanceDreamToActionSection } from "@/components/finance/FinanceDreamToActionSection";
import { FinanceEligibleProjectsSection } from "@/components/finance/FinanceEligibleProjectsSection";
import { FinanceFinalCTA } from "@/components/finance/FinanceFinalCTA";
import { FinanceHero } from "@/components/finance/FinanceHero";
import { FinanceImagineSection } from "@/components/finance/FinanceImagineSection";
import { buildSocialMetadata } from "@/lib/socialMetadata";

export const metadata: Metadata = buildSocialMetadata("finance");

export default function FinancePage() {
  return (
    <>
      <FinanceHero />

      <FinanceImagineSection />

      <FinanceDreamToActionSection />

      <FinanceEligibleProjectsSection />

      <FinanceFinalCTA />
    </>
  );
}
