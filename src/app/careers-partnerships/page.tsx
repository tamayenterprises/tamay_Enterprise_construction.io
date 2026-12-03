import type { Metadata } from "next";
import { CareersHero } from "@/components/careers/CareersHero";
import { CareersAtTamaySection } from "@/components/careers/CareersAtTamaySection";
import { CareersPathSection } from "@/components/careers/CareersPathSection";
import { CareersOpportunitiesSection } from "@/components/careers/CareersOpportunitiesSection";
import { CareersPartnershipsSection } from "@/components/careers/CareersPartnershipsSection";
import { SiteContactSection } from "@/components/ui/SiteContactSection";
import { CareersJoinFloat } from "@/components/careers/CareersJoinFloat";
import { buildSocialMetadata } from "@/lib/socialMetadata";

export const metadata: Metadata = buildSocialMetadata("careers");

export default function CareersPage() {
  return (
    <>
      <CareersHero />

      <CareersAtTamaySection />

      <CareersPathSection />

      <CareersOpportunitiesSection />

      <CareersPartnershipsSection />

      <SiteContactSection />

      <CareersJoinFloat />
    </>
  );
}
