import { PROBLEM_CARDS } from "@/data/landing-data";

export function ProblemSection() {
  return (
    <section className="w-full bg-[#f4f7f1]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[30px] px-6 py-14 md:px-12 lg:px-24 lg:py-[77px]">
        <div className="flex flex-col gap-[9px]">
          <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
            01 / O PROBLEMA
          </span>
          <h2 className="font-display text-[34px] font-bold leading-[1.08] tracking-[-1.2px] text-[#102821] sm:text-[44px] lg:tracking-[-1.76px]">
            Quando tudo é urgente, o que vem primeiro?
          </h2>
          <p className="text-[17px] leading-[1.48] text-[#486157]">
            Planilhas, mensagens e reuniões não substituem uma visão compartilhada do trabalho.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PROBLEM_CARDS.map((card) => (
            <article
              key={card.index}
              className="flex flex-col gap-[10px] rounded-[14px] border border-[#d7e2d9] bg-white p-[23px]"
            >
              <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
                {card.index}
              </span>
              <h3 className="font-display text-[23px] font-bold leading-[1.08] text-[#102821]">
                {card.title}
              </h3>
              <p className="text-[15px] leading-[1.48] text-[#486157]">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
