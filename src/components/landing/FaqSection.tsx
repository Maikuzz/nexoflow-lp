import { FAQ_ITEMS } from "@/data/landing-data";

export function FaqSection() {
  return (
    <section id="faq" className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-10 px-6 py-14 md:px-12 lg:flex-row lg:gap-16 lg:px-24 lg:py-[72px]">
        <div className="flex w-full flex-col gap-[9px] lg:w-[376px] lg:shrink-0">
          <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
            07 / FAQ
          </span>
          <h2 className="font-display text-[34px] font-bold leading-[1.12] tracking-[-1.1px] text-[#102821] sm:text-[44px] lg:tracking-[-1.32px]">
            Perguntas frequentes
          </h2>
          <p className="text-[17px] leading-[1.48] text-[#486157]">
            O que vale saber antes de pedir uma demonstração.
          </p>
        </div>

        <div className="flex w-full flex-1 flex-col border-t border-[#d7e2d9]">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.question}
              className="flex flex-col gap-[5px] border-b border-[#d7e2d9] py-[15px]"
            >
              <h3 className="font-display text-[19px] font-bold leading-[1.12] text-[#102821]">
                {item.question}
              </h3>
              <p className="text-[15px] leading-[1.48] text-[#486157]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
