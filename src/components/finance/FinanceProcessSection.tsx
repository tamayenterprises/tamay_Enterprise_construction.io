const STEPS = [
  {
    number: "01",
    title: "Check Your Options",
    body: "Start through the secure financing partner application and provide the information requested.",
    icon: "laptop" as const,
  },
  {
    number: "02",
    title: "Review Available Offers",
    body: "Compare qualifying lenders, terms, rates, and payment options made available through the partner network.",
    icon: "checklist" as const,
  },
  {
    number: "03",
    title: "Choose What Works for You",
    body: "Select the financing option that best fits your project needs and financial preferences.",
    icon: "handshake" as const,
  },
  {
    number: "04",
    title: "Move Forward With Your Project",
    body: "Once financing and project details are finalized, Tamay coordinates the next steps for your project.",
    icon: "home" as const,
  },
] as const;

function StepIcon({ type }: { type: (typeof STEPS)[number]["icon"] }) {
  const className = "h-[18px] w-[18px] shrink-0 text-tamay-accent";
  if (type === "laptop") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <rect x="4" y="5" width="16" height="11" rx="1.5" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.5 19h19" />
      </svg>
    );
  }
  if (type === "checklist") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 5.25H7.5A2.25 2.25 0 0 0 5.25 7.5v11.25A2.25 2.25 0 0 0 7.5 21h9a2.25 2.25 0 0 0 2.25-2.25V7.5A2.25 2.25 0 0 0 16.5 5.25H15M9 5.25a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5M9 5.25a1.5 1.5 0 0 0 1.5 1.5h3a1.5 1.5 0 0 0 1.5-1.5M9 13.5l2 2 4-4"
        />
      </svg>
    );
  }
  if (type === "handshake") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M2.5 11.5l3-3.5h3.5l3 2.5M21.5 11.5l-3-3.5H15l-4.2 3.6a1.4 1.4 0 001.9 2.05L15 12l4.5 3.5"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M5.5 14l3.5 3.2a1.3 1.3 0 001.85-.1M9.5 14.8l2.6 2.4a1.3 1.3 0 001.85-.1M12.5 13.8l2.8 2.6a1.3 1.3 0 001.85-.1l2.35-2.3"
        />
      </svg>
    );
  }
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

/** Financing — How Financing Works: 4-step process (vertical on mobile, 2 × 2 on tablet, 4-across on desktop). */
export function FinanceProcessSection() {
  return (
    <section className="relative bg-[#0b1628]" aria-labelledby="finance-process-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
            <p className="font-heading text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
              How Financing Works
            </p>
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
          </div>
          <h2
            id="finance-process-heading"
            className="mt-4 mx-auto max-w-[40rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.35rem] font-normal leading-[1.18] text-[#faf8f5] text-balance"
          >
            A Simple Path From Options to Project.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[36rem] text-[15px] sm:text-base text-white/75 leading-[1.7]">
            Explore available financing options, review what works for you, and then coordinate the next steps for your
            Tamay project.
          </p>
        </div>

        <ol className="mt-10 lg:mt-12 list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-y-6 md:gap-y-10 md:gap-x-10 xl:gap-x-8">
          {STEPS.map((step, index) => {
            const last = index === STEPS.length - 1;
            return (
              <li key={step.number} className="relative flex xl:block items-start gap-4">
                {!last ? (
                  <>
                    <span
                      className="md:hidden absolute left-[22px] top-12 -bottom-6 w-px bg-tamay-accent/40"
                      aria-hidden
                    />
                    <span
                      className="hidden xl:block absolute top-[22px] left-14 -right-8 h-px bg-tamay-accent/40"
                      aria-hidden
                    />
                  </>
                ) : null}
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-tamay-accent/60 bg-[#0b1628] font-heading text-[13px] font-semibold tracking-[0.08em] text-tamay-accent">
                  {step.number}
                </span>
                <div className="min-w-0 xl:mt-5">
                  <div className="flex items-center gap-2.5">
                    <StepIcon type={step.icon} />
                    <h3 className="font-heading text-[16px] sm:text-[17px] font-semibold leading-snug text-[#faf8f5]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-[14px] sm:text-[15px] text-white/70 leading-relaxed">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
