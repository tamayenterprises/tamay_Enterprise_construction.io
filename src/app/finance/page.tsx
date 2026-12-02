import type { Metadata } from "next";
import { FinanceBenefitsSection } from "@/components/finance/FinanceBenefitsSection";
import { FinanceEligibleProjectsSection } from "@/components/finance/FinanceEligibleProjectsSection";
import { FinanceFinalCTA } from "@/components/finance/FinanceFinalCTA";
import { FinanceHero } from "@/components/finance/FinanceHero";
import { FinanceProcessSection } from "@/components/finance/FinanceProcessSection";
import { buildSocialMetadata } from "@/lib/socialMetadata";

export const metadata: Metadata = buildSocialMetadata("finance");

export default function FinancePage() {
  return (
    <>
      <FinanceHero />

      <FinanceBenefitsSection />

      <FinanceProcessSection />

      <FinanceEligibleProjectsSection />

      <FinanceFinalCTA />
    </>
  );
}
