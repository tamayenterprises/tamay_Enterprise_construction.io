const PARTNER_GROUPS = [
  {
    id: "licensed",
    title: "Licensed Trade Partners",
    items: [
      "Electrical",
      "Plumbing",
      "HVAC",
      "Other properly licensed specialty trades",
    ],
    icon: "licensed" as const,
  },
  {
    id: "specialty",
    title: "Specialty & Renovation Partners",
    items: [
      "Kitchen specialists",
      "Bathroom specialists",
      "Cabinetry & countertops",
      "Tile / surfaces & specialty installation",
    ],
    icon: "specialty" as const,
  },
  {
    id: "project",
    title: "Project-Based & Long-Term Partners",
    items: [
      "Individual project collaboration",
      "Recurring project relationships",
      "Professional referral opportunities where appropriate",
      "Ongoing partnership potential",
    ],
    icon: "project" as const,
  },
] as const;

function PartnerIcon({ type }: { type: (typeof PARTNER_GROUPS)[number]["icon"] }) {
  const className = "h-5 w-5 text-tamay-accent";
  if (type === "licensed") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 3l8 4v6c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V7l8-4z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  if (type === "specialty") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l9 5-9 5-9-5 9-5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12.5l9 5 9-5" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5l9 5 9-5" />
      </svg>
    );
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7h16M4 12h10M4 17h7" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 14l3 3 3-3" />
    </svg>
  );
}

/** Careers — dedicated Partnership Opportunities (subcontractor/partner lane). */
export function CareersPartnershipsSection() {
  return (
    <section
      id="partnerships"
      className="bg-[#0b1628] scroll-mt-24"
      aria-labelledby="careers-partnerships-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
            Partnership Opportunities
          </p>
          <h2
            id="careers-partnerships-heading"
            className="mt-4 mx-auto max-w-[40rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.25rem] font-normal leading-[1.2] text-[#faf8f5] text-balance"
          >
            Build With Tamay as a Trusted Professional Partner.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[42rem] text-[15px] sm:text-base text-white/70 leading-[1.7]">
            We work with licensed trades, specialty professionals, crews, and companies that value clear scopes,
            professional communication, quality work, and reliable coordination.
          </p>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PARTNER_GROUPS.map((group) => (
            <article key={group.id} className="text-center md:text-left">
              <div className="flex justify-center md:justify-start">
                <PartnerIcon type={group.icon} />
              </div>
              <h3 className="mt-3.5 font-heading text-[1.05rem] sm:text-[1.12rem] font-semibold leading-snug text-[#faf8f5]">
                {group.title}
              </h3>
              <ul className="mt-3 space-y-1.5 list-none m-0 p-0">
                {group.items.map((item) => (
                  <li key={item} className="text-[14px] text-white/65 leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 flex justify-center">
          <a
            href="/careers-partnerships/subcontractor-apply"
            className="inline-flex min-h-11 items-center justify-center bg-tamay-accent px-7 py-3 text-sm font-bold tracking-wide text-[#141c2b] transition-colors hover:bg-tamay-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tamay-accent"
          >
            Apply as a Partner
          </a>
        </div>

        <div className="mt-10 sm:mt-12 mx-auto max-w-2xl border-t border-tamay-accent/25 pt-8 sm:pt-10">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-6 sm:px-8 sm:py-7 text-center">
            <div className="flex justify-center" aria-hidden>
              <svg className="h-5 w-5 text-tamay-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 3l8 4v6c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V7l8-4z"
                />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <p className="mt-3 text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-tamay-accent">
              Already in the Onboarding Process?
            </p>
            <h3 className="mt-2.5 font-heading text-[1.15rem] sm:text-[1.3rem] font-semibold leading-snug text-[#faf8f5]">
              Already Spoke With Our Team?
            </h3>
            <p className="mt-2.5 mx-auto max-w-md text-[14px] sm:text-[15px] text-white/65 leading-relaxed">
              If you’ve been invited to join Tamay’s partner network, continue your onboarding through our Partner
              Management System{" "}
              <span className="text-white/80">(please register as a Subcontractor — not as an Employee or Client)</span>.
            </p>
            <a
              href="https://tamay-enterprises-management-system.vercel.app/sign-in"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center justify-center border border-white/70 px-6 py-3 text-sm font-bold tracking-wide text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Continue Partner Onboarding →
            </a>
            <p className="mt-3.5 text-[12px] sm:text-[13px] text-white/45 leading-relaxed">
              For invited or approved partners continuing registration, documentation, or onboarding. When you create
              your account, choose <span className="text-white/65">Subcontractor</span> (not Employee or Client).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
