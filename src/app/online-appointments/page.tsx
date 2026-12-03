import type { Metadata } from "next";
import { AppointmentsFinalCTA } from "@/components/appointments/AppointmentsFinalCTA";
import { AppointmentsHowItWorksSection } from "@/components/appointments/AppointmentsHowItWorksSection";
import { ConsultationSelectionSection } from "@/components/appointments/ConsultationSelectionSection";
import { OnlineAppointmentsHero } from "@/components/appointments/OnlineAppointmentsHero";
import { buildSocialMetadata } from "@/lib/socialMetadata";

export const metadata: Metadata = buildSocialMetadata("appointments");

export default function OnlineAppointmentsPage() {
  return (
    <>
      <OnlineAppointmentsHero />

      <ConsultationSelectionSection />

      <AppointmentsHowItWorksSection />

      <AppointmentsFinalCTA />
    </>
  );
}
