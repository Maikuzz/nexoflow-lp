import { SOLUTION_STEPS } from "@/data/landing-data";

export function SolutionSection() {
  return (
    <section id="solucao" className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[50px] px-6 py-14 md:px-12 lg:flex-row lg:px-24 lg:py-[72px]">
        <div className="flex flex-1 flex-col gap-[14px]">
          <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
            02 / A SOLUÇÃO
          </span>
          <h2 className="font-display text-[34px] font-bold leading-[1.12] tracking-[-1.1px] text-[#102821] sm:text-[46px] lg:tracking-[-1.38px]">
            Um só lugar para decidir, distribuir e acompanhar.
          </h2>
          <p className="text-[17px] leading-[1.48] text-[#486157]">
            No NexoFlow, cada tarefa tem um responsável, um prazo e um status. A equipe acompanha o que mudou sem depender de reuniões de atualização.
          </p>
        </div>

        <div className="flex w-full flex-col gap-[10px] rounded-[18px] bg-[#e3f2e9] p-[22px] lg:w-[600px] lg:shrink-0">
          {SOLUTION_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex items-center gap-[13px] rounded-[10px] bg-white px-[14px] py-[13px]"
            >
              <div className="flex size-[44px] shrink-0 items-center justify-center rounded-[8px] bg-[#d9fa79] font-display text-[16px] font-bold leading-[1.12] text-[#102821]">
                {item.step}
              </div>
              <div className="flex flex-1 flex-col gap-[2px]">
                <h3 className="font-display text-[18px] font-bold leading-[1.12] text-[#102821]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.48] text-[#486157]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
