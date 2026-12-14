import { FEATURE_CARDS } from "@/data/landing-data";

export function FeaturesSection() {
  return (
    <section id="recursos" className="w-full bg-[#f4f7f1]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[27px] px-6 py-14 md:px-12 lg:px-24 lg:py-[71px]">
        <div className="flex flex-col gap-[9px]">
          <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
            03 / FUNCIONALIDADES
          </span>
          <h2 className="font-display text-[34px] font-bold leading-[1.12] tracking-[-1.1px] text-[#102821] sm:text-[44px] lg:tracking-[-1.32px]">
            Do planejamento à entrega
          </h2>
          <p className="text-[17px] leading-[1.48] text-[#486157]">
            Quatro recursos para organizar o trabalho do dia a dia.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_CARDS.map((feature) => (
            <article
              key={feature.tag}
              className="flex min-h-[168px] flex-col gap-[10px] rounded-[14px] border border-[#d7e2d9] bg-white p-[20px]"
            >
              <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
                {feature.tag}
              </span>
              <h3 className="font-display text-[21px] font-bold leading-[1.12] text-[#102821]">
                {feature.title}
              </h3>
              <p className="text-[14px] leading-[1.48] text-[#486157]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
