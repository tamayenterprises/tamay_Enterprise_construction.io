import Image from "next/image";

const PROJECT_MOMENTS = [
  {
    title: "Kitchen Renovation",
    description: "A space designed around the way you actually live.",
    image: "/gallery/gallery-hero-kitchen.png",
    objectPosition: "object-[50%_45%]",
  },
  {
    title: "Bathroom Transformation",
    description: "Comfort, function, and a finish you’ll enjoy every day.",
    image: "/gallery/gallery-hero-bathroom.png",
    objectPosition: "object-[50%_40%]",
  },
  {
    title: "More Space for Home",
    description: "An addition, finished basement, or improvement that gives your home room to grow.",
    image: "/construction/home-additions.png",
    objectPosition: "object-[50%_55%]",
  },
] as const;

/** Financing — Imagine What’s Possible: aspirational project visualization (no CTA). */
export function FinanceImagineSection() {
  return (
    <section className="bg-[#faf8f5]" aria-labelledby="finance-imagine-heading">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-14 lg:py-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
            <p className="font-heading text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-tamay-accent">
              Imagine What’s Possible
            </p>
            <span className="hidden sm:block h-px w-8 bg-tamay-accent/70" aria-hidden />
          </div>
          <h2
            id="finance-imagine-heading"
            className="mt-4 mx-auto max-w-[40rem] font-heading text-[1.55rem] sm:text-[2rem] lg:text-[2.35rem] font-normal leading-[1.18] text-[#0b1628] text-balance"
          >
            What Could Your Home Look Like Next?
          </h2>
          <p className="mt-3.5 mx-auto max-w-[40rem] text-[15px] sm:text-base text-[#0b1628]/75 leading-[1.7]">
            That kitchen you’ve been thinking about. The bathroom that finally works for your family. The extra space
            your home has been missing. Your next project may be closer than it feels.
          </p>
        </div>

        <ul className="mt-9 sm:mt-11 list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 xl:gap-5">
          {PROJECT_MOMENTS.map((moment, index) => (
            <li
              key={moment.title}
              className={`relative overflow-hidden min-h-[22rem] sm:min-h-[24rem] xl:min-h-[28rem] ${
                index === 2 ? "md:col-span-2 xl:col-span-1" : ""
              }`}
            >
              <Image
                src={moment.image}
                alt=""
                fill
                className={`object-cover ${moment.objectPosition}`}
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
              <div
                className="absolute inset-0"
                aria-hidden
                style={{
                  background:
                    "linear-gradient(180deg, rgba(11,22,40,0.08) 0%, rgba(11,22,40,0.15) 42%, rgba(11,22,40,0.78) 78%, rgba(11,22,40,0.92) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="block h-px w-10 bg-tamay-accent/80 mb-3.5" aria-hidden />
                <h3 className="font-heading text-[1.2rem] sm:text-[1.3rem] font-semibold leading-snug text-[#faf8f5]">
                  {moment.title}
                </h3>
                <p className="mt-1.5 text-[14px] sm:text-[15px] text-white/80 leading-relaxed max-w-[20rem]">
                  {moment.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 sm:mt-14 lg:mt-16 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 sm:w-14 bg-tamay-accent/65" aria-hidden />
            <span className="h-1.5 w-1.5 rounded-full bg-tamay-accent/80" aria-hidden />
            <span className="h-px w-10 sm:w-14 bg-tamay-accent/65" aria-hidden />
          </div>
          <p className="mx-auto max-w-[34rem] font-heading text-[1.2rem] sm:text-[1.45rem] lg:text-[1.6rem] font-normal leading-[1.35] text-[#0b1628] text-balance">
            Don’t start with “Can I pay for the whole project today?”
            <br className="hidden sm:block" /> Start by seeing what may be possible.
          </p>
        </div>
      </div>
    </section>
  );
}
