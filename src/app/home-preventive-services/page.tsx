import type { Metadata } from "next";
import { PreventiveServicesHero } from "@/components/preventive/PreventiveServicesHero";
import { PreventionFirstSection } from "@/components/preventive/PreventionFirstSection";
import { PreventiveServicesAccordionSection } from "@/components/preventive/PreventiveServicesAccordionSection";
import { PreventiveHowItWorksSection } from "@/components/preventive/PreventiveHowItWorksSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteContactSection } from "@/components/ui/SiteContactSection";
import { ServiceAppointmentSection } from "@/components/appointments/ServiceAppointmentSection";
import { SitePhoto } from "@/components/images/SitePhoto";
import { buildSocialMetadata } from "@/lib/socialMetadata";
import { SiteText } from "@/components/copy/SiteText";

export const metadata: Metadata = buildSocialMetadata("preventive");

const whoWeSupport = [
  {
    title: "Homeowners",
    text: "Seasonal readiness and preventive care.",
  },
  {
    title: "Real Estate Professionals",
    text: "Move-in and move-out property readiness.",
  },
  {
    title: "Warranty Providers",
    text: "Preventive evaluations that support long-term system performance.",
  },
];

function PreventivePhoto({
  slot,
  alt,
  className = "aspect-[16/10]",
}: {
  slot: string;
  alt: string;
  className?: string;
}) {
  return (
    <figure className={`relative ${className} overflow-hidden rounded-sm`}>
      <SitePhoto slot={slot} alt={alt} sizes="(max-width: 768px) 100vw, 600px" />
    </figure>
  );
}

export default function HomePreventiveServicesPage() {
  return (
    <>
      <PreventiveServicesHero />

      <PreventionFirstSection />

      <PreventiveServicesAccordionSection />

      <PreventiveHowItWorksSection />

      <section className="py-14 bg-tamay-primary text-white px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <SectionHeading copyKey="preventive.support" light title="Additional Homeowner Support" />
            <div className="space-y-4 text-gray-200 leading-relaxed -mt-4">
              <SiteText k="preventive.support.heading" as="h3" className="font-heading text-lg font-semibold text-white">
                Technical Written Summary
              </SiteText>
              <SiteText k="preventive.support.body1" as="p" multiline>
                If, during our preventive services, we observe a condition that may require attention—such as roof wear, plumbing concerns, or early equipment deterioration—we notify the homeowner and provide a technical written summary describing what was found.
              </SiteText>
              <SiteText k="preventive.support.body2" as="p" multiline>
                This summary is meant to help the homeowner communicate clearly with their insurance or warranty provider. We do not call or contact providers on behalf of the homeowner. Instead, we offer the correct terminology, explanation, and context so the homeowner can send an accurate and professional message on their own.
              </SiteText>
              <SiteText k="preventive.support.body3" as="p" multiline>
                Our goal is simply to help the homeowner express why timely attention is important and how delaying repairs could increase future costs or risks.
              </SiteText>
            </div>
          </div>
          <PreventivePhoto
            slot="preventiveServices.homeownerSupport"
            alt="Professional reviewing a technical summary document with a client"
            className="aspect-[4/3]"
          />
        </div>
      </section>

      <section className="py-14 max-w-6xl mx-auto px-4">
        <SectionHeading copyKey="preventive.who" title="Who We Support" />
        <div className="grid md:grid-cols-3 gap-8 -mt-2">
          {whoWeSupport.map((group, index) => (
            <div key={group.title} className="bg-gray-50 p-6 text-center border-t-4 border-tamay-primary">
              <SiteText k={`preventive.who.item${index + 1}.title`} as="h3" className="font-heading text-tamay-primary font-semibold text-lg mb-3">
                {group.title}
              </SiteText>
              <SiteText k={`preventive.who.item${index + 1}.text`} as="p" className="text-sm text-gray-600 leading-relaxed" multiline>
                {group.text}
              </SiteText>
            </div>
          ))}
        </div>
        <SiteText k="preventive.who.cta" as="p" className="font-heading text-2xl text-tamay-primary font-semibold text-center mt-12">
          Join the Home Preventive Services Program today.
        </SiteText>
      </section>

      <ServiceAppointmentSection serviceId="prevention-services" />

      <SiteContactSection />
    </>
  );
}
