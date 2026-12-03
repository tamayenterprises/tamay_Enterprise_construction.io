const PILLARS = [
  {
    id: "earlier",
    title: "Catch Issues Earlier",
    copy: "Identify visible signs of wear before they develop into larger problems.",
    icon: "search" as const,
  },
  {
    id: "protect",
    title: "Protect Your Investment",
    copy: "Support the condition and longevity of important home systems and finishes.",
    icon: "shield" as const,
  },
  {
    id: "seasons",
    title: "Prepare for the Seasons",
    copy: "Stay ahead of heating, cooling, moisture, drainage, and exterior concerns.",
    icon: "calendar" as const,
  },
  {
    id: "plan",
    title: "Plan With Confidence",
    copy: "Receive practical recommendations that help you understand what may need attention next.",
    icon: "checklist" as const,
  },
] as const;

function PillarIcon({ type }: { type: (typeof PILLARS)[number]["icon"] }) {
  const className = "h-5 w-5 text-tamay-accent";
  if (type === "search") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <circle cx="11" cy="11" r="6.25" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 16l4.5 4.5" />
      </svg>
    );
  }
  if (type === "shield") {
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
  if (type === "calendar") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 3v4M16 3v4M3.5 10h17" />
      </svg>
    );
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 5h11v14H8z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h3M5 12h3M5 16h3" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 9.5h5M11 13h5M11 16.5h3.5" />
    </svg>
  );
}

/** Preventive Services — Prevention First editorial bridge before service list. */
export function PreventionFirstSection() {
  return (
    <section className="bg-[#faf8f5]" aria-labelledby="prevention-first-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
              Prevention First
            </p>
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
          </div>
          <h2
            id="prevention-first-heading"
            className="mt-4 mx-auto max-w-[36rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.25rem] font-normal leading-[1.2] text-[#0b1628] text-balance"
          >
            A Better Way to Care for Your Home.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[40rem] text-[15px] sm:text-base text-[#0b1628]/75 leading-[1.7]">
            Most expensive home problems do not begin as expensive problems. Preventive care helps identify warning
            signs earlier, maintain important systems, and plan ahead with greater confidence.
          </p>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
          {PILLARS.map((pillar, index) => (
            <article
              key={pillar.id}
              className={[
                "px-1 sm:px-5 xl:px-6 py-6 sm:py-7 xl:py-2 text-center",
                index > 0 ? "border-t border-tamay-accent/20" : "",
                index % 2 === 1 ? "sm:border-l sm:border-tamay-accent/20" : "",
                index < 2 ? "sm:border-b sm:border-tamay-accent/20 xl:border-b-0" : "",
                index > 0 ? "xl:border-t-0" : "",
                index > 0 ? "xl:border-l xl:border-tamay-accent/20" : "",
              ].join(" ")}
            >
              <div className="flex justify-center">
                <PillarIcon type={pillar.icon} />
              </div>
              <h3 className="mt-3.5 font-heading text-[1.05rem] sm:text-[1.1rem] font-semibold leading-snug text-[#0b1628]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#0b1628]/72 leading-relaxed">{pillar.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
