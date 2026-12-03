import type { Metadata } from "next";
import { AppointmentServiceList } from "@/components/appointments/AppointmentServiceList";
import { OnlineAppointmentsHero } from "@/components/appointments/OnlineAppointmentsHero";
import { SiteContactSection } from "@/components/ui/SiteContactSection";
import { ONLINE_APPOINTMENT_SERVICES } from "@/lib/onlineAppointments";
import { buildSocialMetadata } from "@/lib/socialMetadata";

export const metadata: Metadata = buildSocialMetadata("appointments");

export default function OnlineAppointmentsPage() {
  return (
    <>
      <OnlineAppointmentsHero />

      <section
        id="consultation-selection"
        className="py-14 md:py-16 px-4 scroll-mt-24"
        aria-label="Choose your consultation"
      >
        <div className="max-w-4xl mx-auto">
          <AppointmentServiceList services={ONLINE_APPOINTMENT_SERVICES} />
        </div>
      </section>

      <SiteContactSection />
    </>
  );
}
