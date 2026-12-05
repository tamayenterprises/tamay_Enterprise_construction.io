const STEPS = [
  {
    number: "01",
    title: "Tell Us About Your Home",
    body: "We learn about your property, current concerns, and maintenance priorities.",
    icon: "consult" as const,
  },
  {
    number: "02",
    title: "Review & Observe",
    body: "We complete the selected preventive services and observe accessible areas for visible signs that may need attention.",
    icon: "observe" as const,
  },
  {
    number: "03",
    title: "Recommend",
    body: "We explain what we found and provide practical maintenance or next-step recommendations.",
    icon: "recommend" as const,
  },
  {
    number: "04",
    title: "Maintain",
    body: "Schedule seasonal or ongoing preventive visits based on your property’s needs.",
    icon: "maintain" as const,
  },
] as const;

function StepIcon({ type }: { type: (typeof STEPS)[number]["icon"] }) {
  const className = "h-[18px] w-[18px] shrink-0 text-tamay-accent";
  if (type === "consult") {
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
  if (type === "observe") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 4h8v14H8V4z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 8h3M10.5 11h3" />
        <circle cx="15.5" cy="16.5" r="3.25" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.8 18.8L20 21" />
      </svg>
    );
  }
  if (type === "recommend") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 4h9v14H8V4z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 8.5h4M10.5 12h4M10.5 15.5h2.5" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 17.5l1.5 1.5 3-3" />
      </svg>
    );
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 3v4M16 3v4M3.5 10h17M9 15l2 2 4-4" />
    </svg>
  );
}

/** Preventive Services — How It Works: 4-step process (informational only, no CTA/photo/accordion). */
export function PreventiveHowItWorksSection() {
  return (
    <section className="bg-[#faf8f5]" aria-labelledby="preventive-how-it-works-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
              How It Works
            </p>
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
          </div>
          <h2
            id="preventive-how-it-works-heading"
            className="mt-4 mx-auto max-w-[40rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.25rem] font-normal leading-[1.2] text-[#0b1628] text-balance"
          >
            Simple Preventive Care. Clear Next Steps.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[40rem] text-[15px] sm:text-base text-[#0b1628]/75 leading-[1.7]">
            From the first conversation to ongoing maintenance, we keep the process simple, practical, and focused on
            what your home needs.
          </p>
        </div>

        <ol className="mt-10 lg:mt-12 list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-y-8 sm:gap-y-10 xl:gap-y-0 xl:gap-x-6">
          {STEPS.map((step, index) => {
            const last = index === STEPS.length - 1;
            return (
              <li key={step.number} className="relative flex sm:block items-start gap-4 text-left sm:text-center">
                {!last ? (
                  <>
                    <span
                      className="sm:hidden absolute left-[21px] top-12 bottom-[-2rem] w-px bg-tamay-accent/40"
                      aria-hidden
                    />
                    <span
                      className="hidden xl:block absolute top-[22px] left-[calc(50%+1.5rem)] right-[-1.5rem] h-px bg-tamay-accent/40"
                      aria-hidden
                    />
                  </>
                ) : null}

                <span className="relative z-[1] flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-tamay-accent/65 bg-[#faf8f5] font-heading text-[13px] font-semibold tracking-[0.08em] text-tamay-accent sm:mx-auto">
                  {step.number}
                </span>

                <div className="min-w-0 sm:mt-4">
                  <div className="flex items-center gap-2.5 sm:justify-center">
                    <StepIcon type={step.icon} />
                    <h3 className="font-heading text-[16px] sm:text-[17px] font-semibold leading-snug text-[#0b1628]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[14px] sm:text-[15px] text-[#0b1628]/72 leading-relaxed sm:mx-auto sm:max-w-[16rem]">
                    {step.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
