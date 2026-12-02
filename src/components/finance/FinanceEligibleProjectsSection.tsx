const CATEGORIES = [
  {
    title: "Kitchen Remodels",
    description:
      "Cabinets, countertops, layout improvements, fixtures, and complete kitchen renovations.",
    icon: "kitchen" as const,
  },
  {
    title: "Bathroom Renovations",
    description: "Full bathroom updates, fixtures, tile, vanities, and accessibility improvements.",
    icon: "bath" as const,
  },
  {
    title: "Home Additions",
    description: "New living space, expansions, and qualifying structural improvement projects.",
    icon: "home" as const,
  },
  {
    title: "Repairs & Improvements",
    description: "Interior and exterior upgrades, repairs, and home improvement work.",
    icon: "tools" as const,
  },
  {
    title: "Assembly & Installation",
    description: "Qualifying installation, furniture, storage, and smaller home-service projects.",
    icon: "assembly" as const,
  },
  {
    title: "Other Qualifying Projects",
    description:
      "Additional home improvement work may be eligible depending on lender requirements and final project scope.",
    icon: "layers" as const,
  },
] as const;

function CategoryIcon({ type }: { type: (typeof CATEGORIES)[number]["icon"] }) {
  const className = "h-5 w-5";
  if (type === "kitchen") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 4v7a2 2 0 002 2h1v7" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6v7" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 4v9" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 20h16" />
      </svg>
    );
  }
  if (type === "bath") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 10V7.5A2.5 2.5 0 019.5 5h0A2.5 2.5 0 0112 7.5V10" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 13h16a1 1 0 011 1v2.5A3.5 3.5 0 0117.5 20h-11A3.5 3.5 0 013 16.5V14a1 1 0 011-1z"
        />
      </svg>
    );
  }
  if (type === "home") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
        />
      </svg>
    );
  }
  if (type === "tools") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M14.7 6.3a4 4 0 00-5.6 5.6L4 17l3 3 5.1-5.1a4 4 0 005.6-5.6l-2.2 2.2-1.8-1.8 2-2z"
        />
      </svg>
    );
  }
  if (type === "assembly") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6v4H9V7z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 11h12v7H6v-7z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 18v2M16 18v2" />
      </svg>
    );
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l9 5-9 5-9-5 9-5z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12.5l9 5 9-5" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5l9 5 9-5" />
    </svg>
  );
}

/** Financing — What You Can Finance: 6 qualifying project categories (ivory, 3×2 / 2-col / 1-col). */
export function FinanceEligibleProjectsSection() {
  return (
    <section className="bg-[#faf8f5]" aria-labelledby="finance-eligible-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
            <p className="font-heading text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
              What You Can Finance
            </p>
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
          </div>
          <h2
            id="finance-eligible-heading"
            className="mt-4 mx-auto max-w-[42rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.35rem] font-normal leading-[1.18] text-[#0b1628] text-balance"
          >
            Financing Options for Different Types of Projects.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[38rem] text-[15px] sm:text-base text-[#0b1628]/75 leading-[1.7]">
            Explore financing possibilities for qualifying home improvement projects, from individual upgrades to
            larger renovations.
          </p>
        </div>

        <ul className="mt-9 sm:mt-11 list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 sm:gap-x-8 xl:gap-x-10">
          {CATEGORIES.map((category, index) => {
            const borderClass = [
              "border-t border-[#0b1628]/[0.08] py-5",
              index === 0 ? "border-t-0 pt-0" : "",
              index < 2 ? "sm:border-t-0 sm:pt-0" : "sm:border-t sm:pt-5",
              index < 3 ? "xl:border-t-0 xl:pt-0" : "xl:border-t xl:pt-8",
              "last:pb-0",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <li key={category.title} className={`flex gap-4 ${borderClass}`}>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-tamay-accent ring-1 ring-tamay-accent/45 bg-tamay-accent/[0.08]">
                  <CategoryIcon type={category.icon} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-[16px] sm:text-[17px] font-semibold leading-snug text-[#0b1628]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] sm:text-[15px] text-[#0b1628]/72 leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
