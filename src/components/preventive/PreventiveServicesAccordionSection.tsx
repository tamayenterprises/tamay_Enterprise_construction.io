"use client";

import { useId, useState } from "react";
import { appointmentScheduleHref } from "@/lib/onlineAppointments";

const PREVENTIVE_SCHEDULE_HREF = appointmentScheduleHref("prevention-services");

type ServicePanel = {
  id: string;
  title: string;
  summary: string;
  helpHeading: string;
  helpItems: string[];
  secondaryHeading?: string;
  secondaryItems?: string[];
  areasCovered?: string;
  icon: "kitchen" | "bath" | "hvac" | "plumbing" | "electrical" | "exterior" | "appliance";
};

const SERVICES: ServicePanel[] = [
  {
    id: "kitchen",
    title: "Kitchen Tune-Up",
    summary: "Cabinets, fixtures, seals, and high-use areas.",
    helpHeading: "What We Help With",
    helpItems: [
      "Cabinet hardware tightening and adjustments",
      "Cabinet door and drawer alignment",
      "Minor caulking and seal refresh",
      "Functional review of sinks, fixtures, and accessible connections",
      "General wear awareness and maintenance recommendations",
    ],
    secondaryHeading: "What We Also Observe",
    secondaryItems: [
      "Gas shut-off accessibility",
      "Early signs of wear around high-use areas",
      "Care guidance to help extend finishes and fixtures",
    ],
    icon: "kitchen",
  },
  {
    id: "bathroom",
    title: "Bathroom Rejuvenation",
    summary: "Grout, caulking, fixtures, moisture, and everyday bathroom wear.",
    helpHeading: "What We Help With",
    helpItems: [
      "Caulking and grout refresh",
      "Fixture tightening and leak awareness",
      "Ventilation and moisture check",
      "Exhaust fan noise and airflow awareness",
      "Safety-focused adjustments (loose fixtures, handles, and similar items)",
    ],
    secondaryHeading: "What We Also Observe",
    secondaryItems: [
      "Preventive recommendations to reduce moisture-related issues",
      "Guidance on reducing long-term moisture damage",
      "Common everyday wear areas that may need future attention",
    ],
    icon: "bath",
  },
  {
    id: "hvac",
    title: "Seasonal HVAC Preparation",
    summary: "Heating, cooling, airflow, filters, and seasonal readiness.",
    helpHeading: "What We Help With",
    helpItems: [
      "Pre-winter heating readiness",
      "Pre-summer cooling preparation",
      "Filter replacement support where applicable",
      "Safety and efficiency awareness checks",
      "Thermostat operation and settings review",
      "Airflow awareness in main living areas",
    ],
    secondaryHeading: "What We Also Observe",
    secondaryItems: [
      "Unusual noises or vibrations",
      "Homeowner guidance for seasonal system use",
      "Early indicators that may require future attention",
    ],
    icon: "hvac",
  },
  {
    id: "plumbing",
    title: "Plumbing Preventive Care",
    summary: "Leaks, drains, valves, fixtures, water connections, and visible plumbing concerns.",
    helpHeading: "What We Help With",
    helpItems: [
      "Visible leak awareness",
      "Water pressure evaluation",
      "Drain and valve checks",
      "Water heater visible condition overview",
      "Accessible sink, toilet, dishwasher, refrigerator, and laundry connections",
      "Exterior hose bibs and exposed lines",
    ],
    secondaryHeading: "What We Also Observe",
    secondaryItems: [
      "Under-sink moisture signs",
      "Toilet stability and visible supply connections",
      "Slow-drain indicators (without invasive testing)",
      "Recommendations to reduce freeze or clog risks",
      "Seasonal water-use best practices",
    ],
    areasCovered: "Kitchen · Bathroom · Laundry · Refrigerator · Dishwasher · Accessible Exterior Plumbing",
    icon: "plumbing",
  },
  {
    id: "electrical",
    title: "Electrical Safety Review",
    summary: "Panels, outlets, GFCI devices, visible wear, and everyday electrical safety.",
    helpHeading: "What We Help With",
    helpItems: [
      "Accessible panel and breaker awareness",
      "GFCI and outlet functional awareness",
      "Load awareness",
      "Basic everyday electrical safety recommendations",
    ],
    secondaryHeading: "What We Also Observe",
    secondaryItems: [
      "Panel labeling clarity and accessibility",
      "Loose or warm-to-touch outlet covers",
      "Extension cord and power strip usage",
      "Visible signs of electrical wear or aging",
      "Seasonal load-awareness guidance and safety reminders",
    ],
    icon: "electrical",
  },
  {
    id: "exterior",
    title: "Exterior & Roof Awareness",
    summary: "Visible roof areas, drainage, seals, flashing, fascia, and exterior conditions.",
    helpHeading: "What We Help With",
    helpItems: [
      "Visible roof condition awareness",
      "Seasonal gutter cleaning",
      "Downspout drainage checks",
      "Door and window seal review",
      "Visible flashing, seals, fascia, and soffit observations",
    ],
    secondaryHeading: "What We Also Observe",
    secondaryItems: [
      "Gutter attachment stability",
      "Flashing areas around vents and chimneys",
      "Visible fascia and soffit condition",
      "Grading near foundation areas",
      "Debris accumulation points",
    ],
    icon: "exterior",
  },
  {
    id: "appliance",
    title: "Appliance Installation & Replacement",
    summary: "Replacement and installation support for common household appliances.",
    helpHeading: "What We Can Help Install",
    helpItems: [
      "Washer and dryer installation",
      "Refrigerator installation and replacement",
      "Dishwasher installation",
      "Garbage disposal replacement and installation",
      "Range / stove installation and replacement (gas or electric)",
      "Microwave installation and replacement (countertop or over-the-range)",
      "Other common household appliance replacement and installation support",
    ],
    secondaryHeading: "Before We Finish",
    secondaryItems: [
      "Basic connection review (water, drain, electrical, or gas when applicable)",
      "Fit and positioning review",
      "Visible accessible connection check",
      "Initial operational check after installation where applicable",
      "Preventive recommendations for proper use and longevity",
      "Cleanup and basic completion confirmation",
    ],
    icon: "appliance",
  },
];

function ServiceIcon({ type }: { type: ServicePanel["icon"] }) {
  const className = "h-5 w-5 text-tamay-accent";
  if (type === "kitchen") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10h16v10H4V10zM7 10V7a5 5 0 0110 0v3" />
      </svg>
    );
  }
  if (type === "bath") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14v5a3 3 0 01-3 3H8a3 3 0 01-3-3v-5zM7 12V8a2 2 0 012-2h1" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v2" />
      </svg>
    );
  }
  if (type === "hvac") {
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
  if (type === "plumbing") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 4h3v5H8V4zM13 9h3v11h-3V9zM8 9h8" />
      </svg>
    );
  }
  if (type === "electrical") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 3L6 13h5l-1 8 7-10h-5l1-8z" />
      </svg>
    );
  }
  if (type === "exterior") {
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
      <rect x="5" y="4" width="14" height="16" rx="1.5" strokeWidth={1.5} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  );
}

/** Preventive Services — compact single-open accordion of all service categories. */
export function PreventiveServicesAccordionSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <section
      id="preventive-services"
      className="bg-[#faf8f5] scroll-mt-24"
      aria-labelledby="preventive-services-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
              Our Preventive Services
            </p>
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
          </div>
          <h2
            id="preventive-services-heading"
            className="mt-4 mx-auto max-w-[42rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.25rem] font-normal leading-[1.2] text-[#0b1628] text-balance"
          >
            Preventive Care for the Parts of Your Home You Depend on Most.
          </h2>
          <p className="mt-3.5 mx-auto max-w-[40rem] text-[15px] sm:text-base text-[#0b1628]/75 leading-[1.7]">
            Choose a service below to see what we help with, what we observe, and how preventive care can help you plan
            ahead.
          </p>
        </div>

        <ul className="mt-10 lg:mt-12 list-none m-0 p-0 space-y-2.5 max-w-4xl mx-auto">
          {SERVICES.map((service, index) => {
            const open = openIndex === index;
            const triggerId = `${baseId}-trigger-${index}`;
            const panelId = `${baseId}-panel-${index}`;
            return (
              <li
                key={service.id}
                className={`overflow-hidden rounded-lg bg-white ring-1 transition-shadow ${
                  open ? "ring-tamay-accent/45 shadow-[0_8px_24px_rgba(11,22,40,0.06)]" : "ring-[#0b1628]/[0.08]"
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-start gap-3 sm:gap-3.5 px-4 sm:px-5 py-3.5 sm:py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-tamay-accent"
                  >
                    <span className="mt-0.5 shrink-0">
                      <ServiceIcon type={service.icon} />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-heading text-[15px] sm:text-base font-semibold leading-snug text-[#0b1628]">
                        {service.title}
                      </span>
                      <span className="mt-1 block text-[13px] sm:text-[14px] text-[#0b1628]/65 leading-snug">
                        {service.summary}
                      </span>
                      <span className="mt-1.5 inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-semibold tracking-wide text-tamay-accent">
                        View Details
                      </span>
                    </span>
                    <svg
                      className={`mt-1 h-5 w-5 shrink-0 text-tamay-accent transition-transform duration-200 motion-reduce:transition-none ${
                        open ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  inert={!open}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#0b1628]/[0.06] bg-[#f7f4ef] px-4 sm:px-5 py-4 sm:py-5 space-y-5">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0b1628]/55 mb-2.5">
                          {service.helpHeading}
                        </p>
                        <ul className="list-none m-0 p-0 space-y-2">
                          {service.helpItems.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-[14px] sm:text-[15px] text-[#0b1628]/80 leading-snug"
                            >
                              <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rotate-45 bg-tamay-accent" aria-hidden />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {service.secondaryHeading && service.secondaryItems ? (
                        <div>
                          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0b1628]/55 mb-2.5">
                            {service.secondaryHeading}
                          </p>
                          <ul className="list-none m-0 p-0 space-y-2">
                            {service.secondaryItems.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-[14px] sm:text-[15px] text-[#0b1628]/75 leading-snug"
                              >
                                <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rotate-45 bg-tamay-accent/70" aria-hidden />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {service.areasCovered ? (
                        <div>
                          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0b1628]/55 mb-2">
                            Common Areas Covered
                          </p>
                          <p className="text-[14px] sm:text-[15px] text-[#0b1628]/75 leading-relaxed">
                            {service.areasCovered}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 lg:mt-12 text-center">
          <p className="text-[14px] sm:text-[15px] text-[#0b1628]/65 leading-relaxed">
            Not sure which service you need? Start with a free consultation.
          </p>
          <a
            href={PREVENTIVE_SCHEDULE_HREF}
            className="mt-4 inline-flex min-h-11 items-center justify-center bg-tamay-accent px-7 py-3 text-sm font-bold tracking-wide text-[#141c2b] transition-colors hover:bg-tamay-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tamay-accent"
          >
            Schedule a Preventive Services Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
