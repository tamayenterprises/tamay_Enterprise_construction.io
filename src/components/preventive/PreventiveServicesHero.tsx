import Image from "next/image";
import { appointmentScheduleHref } from "@/lib/onlineAppointments";

const HERO_IMAGE_SRC = "/home-preventive-services/preventive-hero-homeowner-consultation.jpg";
const PREVENTIVE_SCHEDULE_HREF = appointmentScheduleHref("prevention-services");

const TRUST_ITEMS = [
  {
    title: "Seasonal Care",
    description: "Stay prepared as your home’s needs change throughout the year.",
    icon: "seasonal" as const,
  },
  {
    title: "Early Issue Awareness",
    description: "Identify visible warning signs before they become larger concerns.",
    icon: "awareness" as const,
  },
  {
    title: "Ongoing Home Support",
    description: "Build a clearer plan for maintenance, repairs, and future priorities.",
    icon: "support" as const,
  },
] as const;

function TrustIcon({ type }: { type: (typeof TRUST_ITEMS)[number]["icon"] }) {
  const className = "h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-tamay-accent";
  if (type === "seasonal") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 3v2.5M12 18.5V21M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M3 12h2.5M18.5 12H21M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"
        />
        <circle cx="12" cy="12" r="3.25" strokeWidth={1.5} />
      </svg>
    );
  }
  if (type === "awareness") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <circle cx="11" cy="11" r="6.25" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 16l4.5 4.5" />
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

const primaryCtaClass =
  "inline-flex items-center justify-center gap-2 min-h-11 font-bold text-sm tracking-wide px-6 py-3 transition-colors text-center bg-tamay-accent hover:bg-tamay-accent-hover text-[#141c2b] w-full sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tamay-accent";

const secondaryCtaClass =
  "inline-flex items-center justify-center min-h-11 font-bold text-sm tracking-wide px-6 py-3 transition-colors text-center border-2 border-white/85 text-white hover:bg-white/10 w-full sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** Home Preventive Services Hero — same navy/gold split family as Careers / Finance / Appointments. */
export function PreventiveServicesHero() {
  return (
    <>
      <section
        className="relative isolate overflow-hidden bg-[#141c2b] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:flex [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:items-center [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:min-h-[clamp(460px,calc(100svh-81px),640px)]"
        aria-labelledby="preventive-hero-heading"
      >
        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 pb-8 sm:pb-10 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:static [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:py-10 [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:py-12">
          <div className="absolute z-10 top-6 sm:top-8 inset-x-4 sm:inset-x-6 flex items-center gap-2.5 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:hidden">
            <svg className="h-3.5 w-3.5 text-[#c9a227]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
              />
            </svg>
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#c9a227] [text-shadow:0_1px_10px_rgba(20,28,43,0.9)]">
              Home Preventive Services
            </p>
            <span className="h-px w-10 bg-[#c9a227]/70" aria-hidden />
          </div>

          <div
            className="relative -z-10 -mx-4 sm:-mx-6 h-[min(100vw,26rem)] sm:h-[32rem] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:absolute [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:inset-y-0 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:right-0 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:m-0 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:h-full [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:aspect-[16/9] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:w-auto [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:max-w-[58%] [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:max-w-[55%] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:[mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.5)_8%,black_20%)]"
            aria-hidden
          >
            <Image
              src={HERO_IMAGE_SRC}
              alt=""
              fill
              className="object-cover object-[55%_30%] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:object-[60%_32%]"
              sizes="(max-width: 768px) 100vw, 56vw"
              priority
            />
            <div
              className="absolute inset-0 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:hidden"
              style={{
                background: [
                  "linear-gradient(180deg, #141c2b 0%, rgba(20,28,43,0.72) 7%, rgba(20,28,43,0) 14%, rgba(20,28,43,0) 54%, rgba(20,28,43,0.55) 70%, rgba(20,28,43,0.9) 85%, #141c2b 97%)",
                  "linear-gradient(90deg, rgba(20,28,43,0.4) 0%, rgba(20,28,43,0) 16%, rgba(20,28,43,0) 84%, rgba(20,28,43,0.4) 100%)",
                ].join(", "),
              }}
            />
            <div
              className="absolute inset-0 hidden [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:block"
              style={{
                background: "linear-gradient(0deg, rgba(20,28,43,0.35) 0%, rgba(20,28,43,0) 30%)",
              }}
            />
            <div className="absolute bottom-4 right-4 hidden [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:flex items-center gap-2 rounded-full border border-white/20 bg-[#141c2b]/55 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/90">
                Prevent · Maintain · Plan Ahead
              </span>
            </div>
          </div>

          <div className="relative -mt-[5.5rem] sm:-mt-[7rem] max-w-xl [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:mt-0 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:max-w-[25rem] [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:max-w-[30rem]">
            <div className="hidden items-center gap-2.5 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:flex">
              <svg className="h-3.5 w-3.5 text-[#c9a227]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
                />
              </svg>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#c9a227]">
                Home Preventive Services
              </p>
              <span className="h-px w-10 bg-[#c9a227]/70" aria-hidden />
            </div>

            <h1
              id="preventive-hero-heading"
              className="font-heading text-[1.75rem] sm:text-[2.15rem] lg:text-[2.4rem] text-white font-semibold leading-[1.12] text-balance [text-shadow:0_2px_18px_rgba(20,28,43,0.55)] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:mt-3 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:text-[2rem] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:[text-shadow:none] [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:mt-4 [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:text-[2.35rem]"
            >
              Protect Your Home Before
              <br className="hidden sm:block" /> Small Problems Become
              <br className="hidden sm:block" /> <span className="text-[#c9a227]">Big Ones.</span>
            </h1>

            <p className="mt-3 [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:mt-4 text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-md [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:text-sm [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:text-[15px]">
              Seasonal and year-round preventive care designed to identify early concerns, support important home
              systems, and help you stay ahead of unexpected repairs.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:mt-5 [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:mt-6">
              <a href="#preventive-services" className={primaryCtaClass}>
                Explore Preventive Services
                <span aria-hidden>→</span>
              </a>
              <a href={PREVENTIVE_SCHEDULE_HREF} className={secondaryCtaClass}>
                Schedule a Free Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#faf8f5] border-b border-black/5" aria-label="Preventive care priorities">
        <ul className="max-w-6xl mx-auto px-4 sm:px-6 list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 divide-[#0b1628]/08">
          {TRUST_ITEMS.map((item, index) => (
            <li
              key={item.title}
              className={`flex items-start gap-3 min-w-0 py-5 sm:py-6 ${
                index > 0 ? "sm:pl-5 lg:pl-7 sm:border-l sm:border-tamay-accent/30" : "sm:pr-5 lg:pr-7"
              } ${index === 1 ? "sm:pr-5 lg:pr-7" : ""}`}
            >
              <TrustIcon type={item.icon} />
              <div className="min-w-0">
                <p className="font-heading text-[14px] sm:text-[13px] lg:text-[14px] font-semibold text-[#0b1628] leading-snug">
                  {item.title}
                </p>
                <p className="mt-1 text-[13px] sm:text-[12px] lg:text-[13px] text-[#0b1628]/65 leading-snug">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
