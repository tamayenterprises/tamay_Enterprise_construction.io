import Image from "next/image";

const LEVELS = [
  {
    number: "01",
    title: "Junior Technician",
    description:
      "Learn the fundamentals, support the team, and build strong habits through supervised hands-on work.",
    image: "/careers/junior-technician-mentorship.jpg",
    objectPosition: "object-[50%_30%]",
    icon: "hardhat" as const,
  },
  {
    number: "02",
    title: "Technician",
    description: "Develop verified skills across multiple trades and perform work to Tamay standards.",
    image: "/careers/technician-skilled-work.jpg",
    objectPosition: "object-[50%_35%]",
    icon: "tools" as const,
  },
  {
    number: "03",
    title: "Lead Technician",
    description: "Take ownership in the field, help coordinate work, and lead by example.",
    image: "/careers/lead-technician-field-coordination.jpg",
    objectPosition: "object-[50%_35%]",
    icon: "team" as const,
  },
  {
    number: "04",
    title: "Instructor",
    description: "Train, evaluate, and help develop the next generation of Tamay professionals.",
    image: "/careers/instructor-training-coaching.jpg",
    objectPosition: "object-[50%_35%]",
    icon: "teach" as const,
  },
] as const;

function LevelIcon({ type }: { type: (typeof LEVELS)[number]["icon"] }) {
  const className = "h-4 w-4 text-tamay-accent";
  if (type === "hardhat") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14h16v2.5A2.5 2.5 0 0117.5 19h-11A2.5 2.5 0 014 16.5V14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 14V10a6 6 0 0112 0v4" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v2" />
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
          d="M14.7 6.3a4 4 0 015.2 5.2l-2.1-2.1-2.3.6-.6 2.3 2.1 2.1a4 4 0 01-5.2-5.2M13.8 10.2L4.6 19.4a1.4 1.4 0 01-2-2l9.2-9.2"
        />
      </svg>
    );
  }
  if (type === "team") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11a3 3 0 100-6 3 3 0 000 6zM8 13a3 3 0 100-6 3 3 0 000 6z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.5 19a4.5 4.5 0 019 0M11.5 19a4.5 4.5 0 019 0" />
      </svg>
    );
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 14l-1.5 4h3L12 14zM8.5 7.5a3.5 3.5 0 117 0v1.2c0 1.4-.7 2.7-1.9 3.5L12 14"
      />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 20h10" />
    </svg>
  );
}

/** Careers — Your Path at Tamay: 4-level technical employee progression with growth loop. */
export function CareersPathSection() {
  return (
    <section id="career-paths" className="bg-[#faf8f5] scroll-mt-24" aria-labelledby="careers-path-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
            <p className="font-heading text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
              Your Path at Tamay
            </p>
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
          </div>
          <h2
            id="careers-path-heading"
            className="mt-4 mx-auto max-w-[40rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.35rem] font-normal leading-[1.18] text-[#0b1628] text-balance"
          >
            Start Where You Are. Grow Into What’s Next.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[42rem] text-[15px] sm:text-base text-[#0b1628]/75 leading-[1.7]">
            At Tamay, we do not just fill positions — we develop professionals. Our career path is designed to help team
            members grow from hands-on learning into leadership, instruction, and long-term impact.
          </p>
        </div>

        <ol className="mt-10 lg:mt-12 list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 xl:gap-5">
          {LEVELS.map((level, index) => {
            const last = index === LEVELS.length - 1;
            return (
              <li key={level.number} className="relative flex flex-col">
                {!last ? (
                  <>
                    <span
                      className="sm:hidden absolute left-1/2 top-full z-10 -translate-x-1/2 -mt-1 text-tamay-accent/80 font-heading text-lg leading-none"
                      aria-hidden
                    >
                      ↓
                    </span>
                    <span
                      className="hidden xl:flex absolute top-[42%] -right-3 z-10 h-6 w-6 items-center justify-center rounded-full bg-[#faf8f5] text-tamay-accent font-heading text-sm"
                      aria-hidden
                    >
                      →
                    </span>
                  </>
                ) : null}

                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-tamay-accent/35 bg-[#0b1628] shadow-[0_12px_30px_rgba(11,22,40,0.12)]">
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <Image
                      src={level.image}
                      alt=""
                      fill
                      className={`object-cover ${level.objectPosition}`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    />
                    <div
                      className="absolute inset-0"
                      aria-hidden
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(11,22,40,0.05) 0%, rgba(11,22,40,0.35) 70%, rgba(11,22,40,0.85) 100%)",
                      }}
                    />
                    <span className="absolute left-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-tamay-accent/70 bg-[#0b1628]/75 font-heading text-[12px] font-semibold tracking-[0.08em] text-tamay-accent">
                      {level.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <div className="flex items-center gap-2.5">
                      <LevelIcon type={level.icon} />
                      <h3 className="font-heading text-[16px] sm:text-[17px] font-semibold leading-snug text-[#faf8f5]">
                        {level.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-[13px] sm:text-[14px] text-white/70 leading-relaxed">{level.description}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 sm:mt-12 text-center">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
            <div className="flex w-full items-center justify-center gap-3" aria-hidden>
              <span className="hidden sm:block h-px flex-1 max-w-[6rem] bg-tamay-accent/55" />
              <svg className="h-5 w-5 text-tamay-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 12a8 8 0 0114.5-4.5M20 12a8 8 0 01-14.5 4.5"
                />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.5 5.5V8.5H15.5M5.5 18.5V15.5H8.5" />
              </svg>
              <span className="hidden sm:block h-px flex-1 max-w-[6rem] bg-tamay-accent/55" />
            </div>
            <p className="font-heading text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-tamay-accent">
              Build · Develop · Lead · Teach · Grow Together
            </p>
            <p className="max-w-[36rem] text-[14px] sm:text-[15px] text-[#0b1628]/72 leading-relaxed">
              Our Instructors help train and develop new Junior Technicians, keeping the cycle of growth and opportunity
              moving forward at Tamay.
            </p>
            <p className="sm:hidden text-[13px] text-[#0b1628]/55 leading-snug">
              Instructor develops new Junior Technicians
            </p>
            <a
              href="/careers-partnerships/apply"
              className="mt-5 inline-flex min-h-11 items-center justify-center bg-tamay-accent px-7 py-3 text-sm font-bold tracking-wide text-[#141c2b] transition-colors hover:bg-tamay-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tamay-accent"
            >
              Join Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
