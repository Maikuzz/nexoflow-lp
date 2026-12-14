import { HERO_PREVIEW_TASKS } from "@/data/landing-data";

const badgeStyles = {
  mint: "bg-[#e3f2e9] text-[#1b654e]",
  offwhite: "bg-[#f4f7f1] text-[#486157]",
  lime: "bg-[#d9fa79] text-[#102821]",
} as const;

export function HeroSection() {
  return (
    <section className="w-full bg-[#102821]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-12 px-6 py-14 md:px-12 lg:flex-row lg:px-24 lg:py-[83px]">
        <div className="flex flex-1 flex-col items-start gap-[21px]">
          <span className="inline-flex items-center rounded-[5px] bg-[#1c3b30] px-[10px] py-[6px] text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#d9fa79]">
            GESTÃO DE TAREFAS PARA PEQUENAS EMPRESAS
          </span>

          <h1 className="font-display text-[40px] font-bold leading-[1.08] tracking-[-1.6px] text-white sm:text-[54px] lg:text-[66px] lg:tracking-[-2.64px]">
            Menos tarefas perdidas. Mais trabalho entregue.
          </h1>

          <p className="max-w-[560px] text-[17px] leading-[1.48] text-[#c0d6c8] sm:text-[19px]">
            Reúna tarefas, prazos e responsáveis em um só lugar. Sua equipe sabe o que fazer agora, sem depender de mensagens soltas.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#demonstracao"
              className="inline-flex items-center rounded-[8px] bg-[#d9fa79] px-[18px] py-[12px] text-[14px] font-semibold leading-[1.48] text-[#102821] transition-transform hover:bg-[#e4fc9a] active:scale-[0.98]"
            >
              Quero uma demonstração &nbsp;↗
            </a>
            <a
              href="#solucao"
              className="inline-flex items-center rounded-[8px] bg-[#1c3b30] px-[18px] py-[12px] text-[14px] font-semibold leading-[1.48] text-white transition-colors hover:bg-[#244c3e]"
            >
              Ver como funciona &nbsp;↓
            </a>
          </div>
        </div>

        <div className="w-full rounded-[22px] bg-[#d9fa79] p-5 sm:p-6 lg:w-[624px] lg:shrink-0">
          <div className="mb-4 flex items-center justify-between text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#102821]">
            <span>NEXOFLOW / VISÃO DO PRODUTO</span>
            <span>01 — 03</span>
          </div>

          <div className="flex flex-col gap-[14px] rounded-[12px] bg-white px-5 py-[19px]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-col gap-[3px]">
                <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
                  VISÃO DA EQUIPE
                </span>
                <h2 className="font-display text-[24px] font-bold leading-[1.08] text-[#102821] sm:text-[27px]">
                  Meu trabalho
                </h2>
              </div>

              <a
                href="#quadro-demo"
                className="inline-flex items-center rounded-[8px] bg-[#e3f2e9] px-[18px] py-[12px] text-[14px] font-semibold leading-[1.48] text-[#1b654e] transition-colors hover:bg-[#d3eadc]"
              >
                + Nova tarefa
              </a>
            </div>

            <div className="h-px w-full bg-[#d7e2d9]" />

            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col gap-1 rounded-[8px] bg-[#f4f7f1] px-[11px] py-[10px]">
                <span className="text-[11px] font-semibold leading-[1.48] tracking-[0.8px] text-[#486157]">
                  Em aberto
                </span>
                <span className="font-display text-[25px] font-bold leading-[1.08] text-[#102821]">
                  12
                </span>
              </div>
              <div className="flex flex-col gap-1 rounded-[8px] bg-[#f4f7f1] px-[11px] py-[10px]">
                <span className="text-[11px] font-semibold leading-[1.48] tracking-[0.8px] text-[#486157]">
                  Em andamento
                </span>
                <span className="font-display text-[25px] font-bold leading-[1.08] text-[#102821]">
                  08
                </span>
              </div>
              <div className="flex flex-col gap-1 rounded-[8px] bg-[#f4f7f1] px-[11px] py-[10px]">
                <span className="text-[11px] font-semibold leading-[1.48] tracking-[0.8px] text-[#486157]">
                  Concluídas
                </span>
                <span className="font-display text-[25px] font-bold leading-[1.08] text-[#102821]">
                  24
                </span>
              </div>
            </div>

            <div className="flex flex-col">
              {HERO_PREVIEW_TASKS.map((task) => (
                <div
                  key={task.title}
                  className="flex items-center justify-between gap-2 py-[7px]"
                >
                  <span className="text-[13px] font-semibold leading-[1.48] text-[#102821]">
                    {task.title}
                  </span>
                  <span
                    className={`shrink-0 rounded-[6px] px-2 py-1 text-[11px] font-semibold leading-[1.48] tracking-[0.8px] ${badgeStyles[task.tone]}`}
                  >
                    {task.statusLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
