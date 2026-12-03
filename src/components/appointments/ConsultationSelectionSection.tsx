import Image from "next/image";
import {
  ONLINE_APPOINTMENT_SERVICES,
  appointmentScheduleHref,
  type OnlineAppointmentService,
} from "@/lib/onlineAppointments";

type ConsultationCardConfig = {
  serviceId: string;
  title: string;
  description: string;
  image: string;
  icon: "hardhat" | "home" | "truck" | "wrench" | "shield" ;
};

/** Display order + approved presentation copy. Booking IDs stay tied to ONLINE_APPOINTMENT_SERVICES. */
const CONSULTATION_CARDS: readonly ConsultationCardConfig[] = [
  {
    serviceId: "construction",
    title: "Construction Consultation",
    description:
      "Planning a renovation, addition, kitchen, bathroom, basement, or home improvement project? Start here.",
    image: "/appointments/construction.png",
    icon: "hardhat",
  },
  {
    serviceId: "real-estate",
    title: "Real Estate Consultation",
    description:
      "Buying, selling, investing, or preparing a property for the market? Talk with our real estate team.",
    image: "/appointments/real-estate-for-sale.png",
    icon: "home",
  },
  {
    serviceId: "logistics",
    title: "Logistics Consultation",
    description:
      "Need delivery, transportation, moving, or coordinated logistics support? Let’s review the details.",
    image: "/appointments/logistics.png",
    icon: "truck",
  },
  {
    serviceId: "assembly-installation",
    title: "Assembly & Installation Consultation",
    description: "Furniture, storage systems, wall-mounted installations, or multi-unit assembly support.",
    image: "/appointments/assembly-installation.png",
    icon: "wrench",
  },
  {
    serviceId: "prevention-services",
    title: "Prevention Services Consultation",
    description: "A one-on-one session to discuss your prevention needs.",
    image: "/appointments/prevention-services.png",
    icon: "shield",
  },
] as const;

function ServiceIcon({ type }: { type: ConsultationCardConfig["icon"] }) {
  const className = "h-4 w-4";
  if (type === "hardhat") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 14h16v2.5A2.5 2.5 0 0117.5 19h-11A2.5 2.5 0 014 16.5V14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 14V10a6 6 0 0112 0v4" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v2" />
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
  if (type === "truck") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7h11v10H3V7z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10h4l3 3v4h-7v-7z" />
        <circle cx="7" cy="18" r="1.5" strokeWidth={1.5} />
        <circle cx="17.5" cy="18" r="1.5" strokeWidth={1.5} />
      </svg>
    );
  }
  if (type === "wrench") {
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

function resolveService(serviceId: string): OnlineAppointmentService {
  const service = ONLINE_APPOINTMENT_SERVICES.find((item) => item.id === serviceId);
  if (!service) {
    throw new Error(`Missing appointment service configuration for "${serviceId}"`);
  }
  return service;
}

const ctaClass =
  "inline-flex items-center justify-center gap-2 min-h-11 w-full font-bold text-sm tracking-wide px-5 py-3 transition-colors text-center bg-tamay-accent hover:bg-tamay-accent-hover text-[#141c2b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tamay-accent";

/** Online Appointments — Choose Your Consultation: premium 3 + 2 card selection. */
export function ConsultationSelectionSection() {
  return (
    <section
      id="consultation-selection"
      className="bg-[#faf8f5] scroll-mt-24"
      aria-labelledby="consultation-selection-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
            <p className="font-heading text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
              Choose Your Consultation
            </p>
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
          </div>
          <h2
            id="consultation-selection-heading"
            className="mt-4 mx-auto max-w-[42rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.35rem] font-normal leading-[1.18] text-[#0b1628] text-balance"
          >
            Start With the Service That Best Matches What You Need.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[40rem] text-[15px] sm:text-base text-[#0b1628]/75 leading-[1.7]">
            Each appointment is designed to help us understand your needs, answer the right questions, and guide you
            toward the next step. Choose the consultation that best fits your project or service request.
          </p>
        </div>

        <ul className="mt-9 sm:mt-11 list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-5 sm:gap-6">
          {CONSULTATION_CARDS.map((card, index) => {
            const service = resolveService(card.serviceId);
            const scheduleHref = appointmentScheduleHref(service.id);
            const placement =
              index < 3
                ? "xl:col-span-2"
                : index === 3
                  ? "xl:col-span-2 xl:col-start-2"
                  : "xl:col-span-2";

            return (
              <li
                key={service.id}
                className={`flex flex-col overflow-hidden rounded-2xl border border-[#0b1628]/[0.08] bg-[#fffcf8] shadow-[0_10px_28px_rgba(11,22,40,0.06)] ${placement}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#141c2b]/5">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full text-tamay-accent ring-1 ring-tamay-accent/45 bg-tamay-accent/[0.08]">
                    <ServiceIcon type={card.icon} />
                  </span>

                  <h3 className="mt-3.5 font-heading text-[1.15rem] sm:text-[1.2rem] font-semibold leading-snug text-[#0b1628]">
                    {card.title}
                  </h3>

                  <p className="mt-1.5 text-[12px] sm:text-[13px] font-medium tracking-wide text-[#0b1628]/55">
                    {service.durationLabel} · {service.priceLabel}
                  </p>

                  <p className="mt-2.5 text-[14px] sm:text-[15px] text-[#0b1628]/72 leading-relaxed flex-1">
                    {card.description}
                  </p>

                  <a href={scheduleHref} className={`${ctaClass} mt-5`}>
                    View Available Times
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
