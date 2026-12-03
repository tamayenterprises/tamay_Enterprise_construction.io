import { SITE } from "@/lib/site";

const STEPS = [
  {
    number: "01",
    title: "Picture the Project",
    body: "Start with the space, improvement, or renovation you want to create.",
    icon: "plan" as const,
  },
  {
    number: "02",
    title: "Explore Your Options",
    body: "See what financing possibilities may be available for your situation and project.",
    icon: "laptop" as const,
  },
  {
    number: "03",
    title: "Decide With More Information",
    body: "Review your options first. Then decide whether moving forward makes sense for you.",
    icon: "handshake" as const,
  },
] as const;

function StepIcon({ type }: { type: (typeof STEPS)[number]["icon"] }) {
  const className = "h-[18px] w-[18px] shrink-0 text-tamay-accent";
  if (type === "plan") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.5 8.5l2 2M14 7l3.5 3.5" />
      </svg>
    );
  }
  if (type === "laptop") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <rect x="4" y="5" width="16" height="11" rx="1.5" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.5 19h19" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.5 10.5l1.75 1.75L14.5 9" />
      </svg>
    );
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M7.5 14.5l2.2-2.2a2.2 2.2 0 013.1 0l.7.7a2.2 2.2 0 003.1 0L19 10.6"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3.5 11.5l3-3.5h3.5l2.8 2.4M20.5 11.5l-3-3.5H15"
      />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 17l2.5 2.2a1.4 1.4 0 001.9-.1L16 16" />
    </svg>
  );
}

const ctaClass =
  "inline-flex items-center justify-center gap-2 min-h-11 font-bold text-sm tracking-wide px-7 py-3 transition-colors text-center bg-tamay-accent hover:bg-tamay-accent-hover text-[#141c2b] w-full sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tamay-accent";

/** Financing — Turn the Idea Into a Plan: dream-to-action journey + financing CTA. */
export function FinanceDreamToActionSection() {
  return (
    <section className="relative bg-[#0b1628]" aria-labelledby="finance-dream-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
            <p className="font-heading text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
              Turn the Idea Into a Plan
            </p>
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
          </div>
          <h2
            id="finance-dream-heading"
            className="mt-4 mx-auto max-w-[42rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.35rem] font-normal leading-[1.18] text-[#faf8f5] text-balance"
          >
            You Don’t Have to Know the Answer Before You Explore Your Options.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[40rem] text-[15px] sm:text-base text-white/75 leading-[1.7]">
            You may already know what you want to change — the question is how to make it work. Exploring financing
            options can help you understand what may fit your project and budget before you decide how to move forward.
          </p>
        </div>

        <ol className="mt-10 lg:mt-12 list-none m-0 p-0 grid grid-cols-1 md:grid-cols-3 gap-y-6 md:gap-y-0 md:gap-x-8 xl:gap-x-10">
          {STEPS.map((step, index) => {
            const last = index === STEPS.length - 1;
            return (
              <li key={step.number} className="relative flex md:block items-start gap-4">
                {!last ? (
                  <>
                    <span
                      className="md:hidden absolute left-[22px] top-12 -bottom-6 w-px bg-tamay-accent/40"
                      aria-hidden
                    />
                    <span
                      className="hidden md:block absolute top-[22px] left-14 -right-8 h-px bg-tamay-accent/40"
                      aria-hidden
                    />
                  </>
                ) : null}
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-tamay-accent/60 bg-[#0b1628] font-heading text-[13px] font-semibold tracking-[0.08em] text-tamay-accent">
                  {step.number}
                </span>
                <div className="min-w-0 md:mt-5">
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

        <div className="mt-10 sm:mt-12 flex flex-col items-center text-center">
          <a href={SITE.financingUrl} target="_blank" rel="noopener noreferrer" className={ctaClass}>
            Explore My Financing Options
            <span aria-hidden>→</span>
          </a>
          <p className="mt-4 max-w-md text-[13px] sm:text-sm text-white/55 leading-relaxed">
            Exploring your options does not mean you have to move forward with a project.
          </p>
        </div>
      </div>
    </section>
  );
}
