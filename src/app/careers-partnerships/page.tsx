import type { Metadata } from "next";
import { CareersHero } from "@/components/careers/CareersHero";
import { CareersAtTamaySection } from "@/components/careers/CareersAtTamaySection";
import { CareersPathSection } from "@/components/careers/CareersPathSection";
import { SiteContactSection } from "@/components/ui/SiteContactSection";
import { CareerRoleCard } from "@/components/careers/CareerRoleCard";
import { CareersJoinFloat } from "@/components/careers/CareersJoinFloat";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CAREER_ROLE_GROUPS } from "@/lib/careerRoles";
import { buildSocialMetadata } from "@/lib/socialMetadata";

/** Sales + Partnerships remain; technical employee role cards superseded by Your Path at Tamay. */
const REMAINING_OPPORTUNITY_GROUPS = CAREER_ROLE_GROUPS.filter(
  (group) => group.id === "subcontractor-partnerships" || group.id === "sales-growth",
);

export const metadata: Metadata = buildSocialMetadata("careers");

export default function CareersPage() {
  return (
    <>
      <CareersHero />

      <CareersAtTamaySection />

      <CareersPathSection />

      <section className="py-14 bg-gray-50 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeading copyKey="careers.roles" title="Careers & Partnerships Opportunities" />
          <div className="mt-10 grid sm:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {REMAINING_OPPORTUNITY_GROUPS.map((group) => (
              <div
                key={group.id}
                id={group.id === "subcontractor-partnerships" ? "partnerships" : undefined}
                className={group.id === "subcontractor-partnerships" ? "scroll-mt-24" : undefined}
              >
                <CareerRoleCard group={group} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteContactSection />

      <CareersJoinFloat />
    </>
  );
}
