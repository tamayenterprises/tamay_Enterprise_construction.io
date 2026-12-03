const PILLARS = [
  {
    id: "mission",
    title: "Our Mission",
    copy: "Build better spaces while developing better professionals — creating an environment where learning, quality, responsibility, and leadership grow together.",
    microLine: null as string | null,
    icon: "target" as const,
  },
  {
    id: "why",
    title: "Why Tamay",
    copy: "Work inside a structured environment with clear standards, real projects, professional systems, and a defined path to build skills and take on more responsibility.",
    microLine: "Clear Standards · Real Development · Long-Term Growth",
    icon: "layers" as const,
  },
  {
    id: "thrive",
    title: "Who Thrives Here",
    copy: "People who take pride in quality, show up with accountability, communicate professionally, accept feedback, and want to keep learning and growing.",
    microLine: "Pride · Reliability · Accountability · Learning · Leadership",
    icon: "people" as const,
  },
] as const;

function PillarIcon({ type }: { type: (typeof PILLARS)[number]["icon"] }) {
  const className = "h-5 w-5 text-tamay-accent";
  if (type === "target") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="8" strokeWidth={1.5} />
        <circle cx="12" cy="12" r="4" strokeWidth={1.5} />
        <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (type === "layers") {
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
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11a3 3 0 100-6 3 3 0 000 6zM8 13a3 3 0 100-6 3 3 0 000 6z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.5 19a4.5 4.5 0 019 0M11.5 19a4.5 4.5 0 019 0" />
    </svg>
  );
}

/** Careers — combined editorial Mission / Why / Who bridge before Your Path. */
export function CareersAtTamaySection() {
  return (
    <section className="bg-[#faf8f5]" aria-labelledby="careers-at-tamay-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
            Careers at Tamay
          </p>
          <h2
            id="careers-at-tamay-heading"
            className="mt-4 mx-auto max-w-[36rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.25rem] font-normal leading-[1.2] text-[#0b1628] text-balance"
          >
            Build Good Work. Grow With Purpose.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[40rem] text-[15px] sm:text-base text-[#0b1628]/75 leading-[1.7]">
            At Tamay, we’re building more than projects. We’re creating a professional environment where people can
            develop skills, take ownership of their work, and grow into greater responsibility over time.
          </p>
        </div>

        <div className="mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-0">
          {PILLARS.map((pillar, index) => (
            <article
              key={pillar.id}
              className={[
                "px-1 sm:px-4 lg:px-7 py-7 lg:py-2 text-center lg:text-left",
                index > 0 ? "border-t border-tamay-accent/20 lg:border-t-0 lg:border-l" : "",
              ].join(" ")}
            >
              <div className="flex justify-center lg:justify-start">
                <PillarIcon type={pillar.icon} />
              </div>
              <h3 className="mt-3.5 font-heading text-[1.05rem] sm:text-[1.15rem] font-semibold leading-snug text-[#0b1628]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#0b1628]/72 leading-relaxed">{pillar.copy}</p>
              {pillar.microLine ? (
                <p className="mt-3.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-tamay-accent/90 leading-relaxed">
                  {pillar.microLine}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
