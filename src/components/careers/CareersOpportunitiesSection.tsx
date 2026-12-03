import { careerApplyHref } from "@/lib/careerRoles";

const SALES_APPLY_HREF = careerApplyHref("sales-growth");

const OPPORTUNITIES = [
  {
    id: "technical",
    title: "Technical Career Path",
    subline: "Junior Technician → Technician → Lead Technician → Instructor",
    description:
      "Build hands-on skills, develop across multiple trades, and grow into leadership and instruction.",
    cta: "View Career Path →",
    href: "#career-paths",
    icon: "path" as const,
  },
  {
    id: "sales",
    title: "Sales & Growth Opportunities",
    subline: null as string | null,
    description:
      "Help connect clients with the right Tamay services while supporting company growth, relationships, and new opportunities.",
    cta: "Join Our Team →",
    href: SALES_APPLY_HREF,
    icon: "growth" as const,
  },
  {
    id: "partnerships",
    title: "Professional & Trade Partnerships",
    subline: null as string | null,
    description:
      "Work with Tamay through licensed trades, specialty services, project-based collaboration, or long-term professional partnerships.",
    cta: "Explore Partnerships →",
    href: "#partnerships",
    icon: "handshake" as const,
  },
] as const;

function OpportunityIcon({ type }: { type: (typeof OPPORTUNITIES)[number]["icon"] }) {
  const className = "h-5 w-5 text-tamay-accent";
  if (type === "path") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 19h4v-6H4v6zM10 19h4V8h-4v11zM16 19h4V4h-4v15z" />
      </svg>
    );
  }
  if (type === "growth") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 19V9M10 19V5M16 19v-7M20 19H3" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.5 8.5l3-3 2.5 1" />
      </svg>
    );
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M8.5 12.5l2.2 2.2L15.5 10M7 7h.01M17 7h.01M7 17h.01M17 17h.01"
      />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.5 8.5A7.5 7.5 0 0112 4.5 7.5 7.5 0 0119.5 8.5 7.5 7.5 0 0112 19.5 7.5 7.5 0 014.5 8.5z" />
    </svg>
  );
}

/** Careers — Opportunities at Tamay: three clear growth lanes. */
export function CareersOpportunitiesSection() {
  return (
    <section className="bg-[#faf8f5]" aria-labelledby="careers-opportunities-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
            Opportunities at Tamay
          </p>
          <h2
            id="careers-opportunities-heading"
            className="mt-4 mx-auto max-w-[36rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.25rem] font-normal leading-[1.2] text-[#0b1628] text-balance"
          >
            Different Ways to Grow With Us.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[40rem] text-[15px] sm:text-base text-[#0b1628]/75 leading-[1.7]">
            Whether you want to build a career inside Tamay or work with us as a professional partner, there are
            different ways to become part of what we’re building.
          </p>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {OPPORTUNITIES.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col border border-tamay-accent/25 bg-white/70 px-5 py-6 sm:px-6 sm:py-7 shadow-[0_8px_24px_rgba(11,22,40,0.04)]"
            >
              <OpportunityIcon type={item.icon} />
              <h3 className="mt-3.5 font-heading text-[1.05rem] sm:text-[1.15rem] font-semibold leading-snug text-[#0b1628]">
                {item.title}
              </h3>
              {item.subline ? (
                <p className="mt-2 text-[12px] sm:text-[13px] font-medium tracking-wide text-tamay-accent leading-snug">
                  {item.subline}
                </p>
              ) : null}
              <p className="mt-2.5 flex-1 text-[14px] sm:text-[15px] text-[#0b1628]/72 leading-relaxed">
                {item.description}
              </p>
              <a
                href={item.href}
                className="mt-5 inline-flex items-center text-sm font-bold tracking-wide text-[#0b1628] transition-colors hover:text-tamay-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tamay-accent"
              >
                {item.cta}
              </a>
            </article>
          ))}
        </div>

        <p className="mt-8 mx-auto max-w-[34rem] text-center text-[13px] text-[#0b1628]/55 leading-relaxed">
          Future leadership and operations opportunities may open as Tamay continues to grow — the primary technical
          path remains Junior Technician through Instructor.
        </p>
      </div>
    </section>
  );
}
