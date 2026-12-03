import Image from "next/image";

const HERO_IMAGE_SRC = "/appointments/online-appointments-hero-consultation.jpg";

const TRUST_ITEMS = [
  {
    title: "Free Consultation",
    description: "Start with a conversation.",
    icon: "handshake" as const,
  },
  {
    title: "Choose the Right Service",
    description: "Select the consultation that matches your needs.",
    icon: "layers" as const,
  },
  {
    title: "Reserve Online",
    description: "Pick an available time that works for you.",
    icon: "calendar" as const,
  },
] as const;

function TrustIcon({ type }: { type: (typeof TRUST_ITEMS)[number]["icon"] }) {
  const className = "h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-tamay-accent";
  if (type === "handshake") {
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
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 3v4M16 3v4M3.5 10h17M9 15l2 2 4-4" />
    </svg>
  );
}

const primaryCtaClass =
  "inline-flex items-center justify-center gap-2 min-h-11 font-bold text-sm tracking-wide px-6 py-3 transition-colors text-center bg-tamay-accent hover:bg-tamay-accent-hover text-[#141c2b] w-full sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tamay-accent";

/** Online Appointments Hero — same navy/gold split system as Finance / Assembly / Reviews heroes. */
export function OnlineAppointmentsHero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#141c2b] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:flex [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:items-center [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:min-h-[clamp(460px,calc(100svh-81px),640px)]"
      aria-labelledby="appointments-hero-heading"
    >
      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 pb-8 sm:pb-10 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:static [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:py-10 [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:py-12">
        <div className="absolute z-10 top-6 sm:top-8 inset-x-4 sm:inset-x-6 flex items-center gap-3 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:hidden">
          <p className="font-heading text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#c9a227] [text-shadow:0_1px_10px_rgba(20,28,43,0.9)]">
            Online Appointments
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
            className="object-cover object-[50%_42%] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:object-[55%_45%]"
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
        </div>

        <div className="relative -mt-[5.5rem] sm:-mt-[7rem] max-w-xl [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:mt-0 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:max-w-[25rem] [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:max-w-[29rem]">
          <div className="hidden items-center gap-3 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:flex">
            <p className="font-heading text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#c9a227]">
              Online Appointments
            </p>
            <span className="h-px w-10 bg-[#c9a227]/70" aria-hidden />
          </div>

          <h1
            id="appointments-hero-heading"
            className="font-heading text-[1.9rem] sm:text-[2.3rem] lg:text-[2.5rem] text-white font-semibold leading-[1.1] [text-shadow:0_2px_18px_rgba(20,28,43,0.55)] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:mt-3 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:text-[2.1rem] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:[text-shadow:none] [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:mt-4 [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:text-[2.5rem]"
          >
            Choose the Right Conversation.
            <br />
            We’ll Take It From There.
          </h1>

          <p className="mt-3 [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:mt-4 text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-md [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:text-sm [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:text-[15px]">
            Whether you’re planning a renovation, buying or selling a property, arranging logistics, or scheduling an
            installation, choose the service that best matches what you need and reserve a time that works for you.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:mt-5 [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:mt-6">
            <a href="#consultation-selection" className={primaryCtaClass}>
              Choose My Consultation
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <ul className="relative mt-8 list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-3 divide-y divide-white/10 sm:divide-y-0 border-t border-white/15 sm:pt-5 max-w-[40rem] [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:mt-7 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:pt-4 [@media(min-width:48rem)_and_(min-aspect-ratio:1/1)]:max-w-[34rem] [@media(min-width:64rem)_and_(min-aspect-ratio:1/1)]:max-w-[40rem]">
          {TRUST_ITEMS.map((item, index) => (
            <li
              key={item.title}
              className={`flex items-start gap-3 sm:gap-2.5 min-w-0 py-3 sm:py-0 ${
                index > 0 ? "sm:pl-4 lg:pl-5 sm:border-l sm:border-[#c9a227]/35" : "sm:pr-4 lg:pr-5"
              } ${index === 1 ? "sm:pr-4 lg:pr-5" : ""}`}
            >
              <TrustIcon type={item.icon} />
              <div className="min-w-0">
                <p className="font-heading text-[13px] sm:text-[12px] lg:text-[13px] font-semibold text-white leading-snug">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[12px] sm:text-[11px] lg:text-[12px] text-white/70 leading-snug">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
