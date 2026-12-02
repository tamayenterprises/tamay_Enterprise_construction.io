import Image from "next/image";
import { OpenLiveChatButton } from "@/components/layout/OpenLiveChatButton";
import { SITE } from "@/lib/site";

const TRUST_ITEMS = [
  {
    title: "Secure Partner Application",
    support: "Explore financing through our approved partner network.",
    icon: "shield" as const,
  },
  {
    title: "Multiple Lending Options",
    support: "Review available options from participating lenders.",
    icon: "layers" as const,
  },
  {
    title: "Flexible Project Sizes",
    support: "Financing may be available for qualifying repairs, improvements, and larger renovations.",
    icon: "home" as const,
  },
  {
    title: "Tamay Project Support",
    support: "Our team helps coordinate the project once you’re ready to move forward.",
    icon: "handshake" as const,
  },
] as const;

function TrustIcon({ type }: { type: (typeof TRUST_ITEMS)[number]["icon"] }) {
  const className = "h-5 w-5";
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
  if (type === "layers") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l9 5-9 5-9-5 9-5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12.5l9 5 9-5" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5l9 5 9-5" />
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

const primaryCtaClass =
  "inline-flex items-center justify-center gap-2 min-h-11 font-bold text-sm tracking-wide px-6 py-3 transition-colors text-center bg-tamay-accent hover:bg-tamay-accent-hover text-[#141c2b] w-full sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tamay-accent";

const secondaryCtaClass =
  "inline-flex items-center justify-center min-h-11 font-bold text-sm tracking-wide px-6 py-3 transition-colors text-center border-2 border-white/85 text-white hover:bg-white/10 w-full sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** Financing final CTA — same visual system as HomeFinalCTA / ConstructionFinalCTA / AssemblyFinalCTA / ReviewsFinalCTA. */
export function FinanceFinalCTA() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden min-h-[640px] lg:min-h-[720px] flex flex-col justify-center scroll-mt-24"
      aria-labelledby="finance-final-cta-heading"
    >
      <div className="absolute inset-0 -z-20" aria-hidden>
        <Image
          src="/gallery/gallery-hero-kitchen.png"
          alt=""
          fill
          className="object-cover object-[68%_center] lg:object-right"
          sizes="100vw"
        />
      </div>

      <div
        className="absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            "linear-gradient(90deg, rgba(20,28,43,0.94) 0%, rgba(20,28,43,0.88) 28%, rgba(20,28,43,0.62) 48%, rgba(20,28,43,0.28) 68%, rgba(20,28,43,0.12) 100%)",
        }}
      />
      <div
        className="absolute inset-0 -z-10 lg:hidden"
        aria-hidden
        style={{
          background:
            "linear-gradient(180deg, rgba(20,28,43,0.72) 0%, rgba(20,28,43,0.82) 45%, rgba(20,28,43,0.9) 100%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-16 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-8 lg:gap-10 xl:gap-12 lg:items-center">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <p className="font-heading text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#c9a227]">
                Ready to Explore Your Options
              </p>
              <span className="hidden sm:block h-px w-10 bg-[#c9a227]/70" aria-hidden />
            </div>

            <h2
              id="finance-final-cta-heading"
              className="mt-4 font-heading text-[1.85rem] sm:text-3xl lg:text-[2.45rem] text-white font-semibold leading-[1.12] text-balance"
            >
              See What Financing
              <br className="hidden sm:block" /> Could Make Possible.
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-white/82 leading-relaxed max-w-md">
              Explore available financing options for your project, or talk with our team if you’re still defining the
              scope.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
              <a
                href={SITE.financingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryCtaClass}
              >
                Check My Financing Options
                <span aria-hidden>→</span>
              </a>
              <OpenLiveChatButton className={secondaryCtaClass}>Talk to Our Team</OpenLiveChatButton>
            </div>
          </div>

          <aside
            className="lg:justify-self-end w-full max-w-md lg:max-w-sm"
            aria-label="Why homeowners explore Tamay financing"
          >
            <div
              className="rounded-2xl border border-white/15 backdrop-blur-md shadow-[0_16px_40px_rgba(0,0,0,0.28)] px-5 py-5 sm:px-6 sm:py-6"
              style={{ backgroundColor: "rgba(20,28,43,0.58)" }}
            >
              <ul className="list-none m-0 p-0 divide-y divide-white/12">
                {TRUST_ITEMS.map((item) => (
                  <li key={item.title} className="flex gap-3 py-3.5 first:pt-0 last:pb-0">
                    <span className="mt-0.5 shrink-0 text-[#c9a227]">
                      <TrustIcon type={item.icon} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-semibold text-white leading-snug">{item.title}</p>
                      <p className="mt-1 text-[13px] text-white/70 leading-snug">{item.support}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="mt-10 md:mt-12 lg:mt-14 flex items-center justify-center gap-4">
          <span className="hidden sm:block h-px w-12 md:w-16 bg-[#c9a227]/55" aria-hidden />
          <p className="font-heading text-base sm:text-lg text-white/95 text-center leading-snug">
            From Our <span className="italic text-[#c9a227]">Family</span> to Yours.
          </p>
          <span className="hidden sm:block h-px w-12 md:w-16 bg-[#c9a227]/55" aria-hidden />
        </div>
      </div>
    </section>
  );
}
