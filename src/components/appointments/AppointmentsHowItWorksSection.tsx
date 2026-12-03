const STEPS = [
  {
    number: "01",
    title: "Choose Your Consultation",
    body: "Select the service that best matches what you need help with.",
    icon: "layers" as const,
  },
  {
    number: "02",
    title: "Pick an Available Time",
    body: "Review the available appointment times and choose what works best for you.",
    icon: "calendar" as const,
  },
  {
    number: "03",
    title: "Confirm Your Appointment",
    body: "Complete your booking and receive the details you need for your consultation.",
    icon: "check" as const,
  },
] as const;

function StepIcon({ type }: { type: (typeof STEPS)[number]["icon"] }) {
  const className = "h-[18px] w-[18px] shrink-0 text-tamay-accent";
  if (type === "layers") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l9 5-9 5-9-5 9-5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12.5l9 5 9-5" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5l9 5 9-5" />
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
      <circle cx="12" cy="12" r="8.25" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.5 12.25l2.25 2.25 4.75-4.75" />
    </svg>
  );
}

/** Online Appointments — How It Works: 3-step scheduling process (explanatory only, no CTA). */
export function AppointmentsHowItWorksSection() {
  return (
    <section className="relative bg-[#0b1628]" aria-labelledby="appointments-how-it-works-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
            <p className="font-heading text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
              How It Works
            </p>
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
          </div>
          <h2
            id="appointments-how-it-works-heading"
            className="mt-4 mx-auto max-w-[40rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.35rem] font-normal leading-[1.18] text-[#faf8f5] text-balance"
          >
            Simple to Schedule. Clear From the Start.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[38rem] text-[15px] sm:text-base text-white/75 leading-[1.7]">
            Choose the consultation that matches your needs, select an available time, and confirm your appointment
            online.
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
      </div>
    </section>
  );
}
