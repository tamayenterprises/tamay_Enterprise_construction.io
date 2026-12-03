import type { Metadata } from "next";
import { AppointmentsHowItWorksSection } from "@/components/appointments/AppointmentsHowItWorksSection";
import { ConsultationSelectionSection } from "@/components/appointments/ConsultationSelectionSection";
import { OnlineAppointmentsHero } from "@/components/appointments/OnlineAppointmentsHero";
import { SiteContactSection } from "@/components/ui/SiteContactSection";
import { buildSocialMetadata } from "@/lib/socialMetadata";

export const metadata: Metadata = buildSocialMetadata("appointments");

export default function OnlineAppointmentsPage() {
  return (
    <>
      <OnlineAppointmentsHero />

      <ConsultationSelectionSection />

      <AppointmentsHowItWorksSection />

      <SiteContactSection />
    </>
  );
}
