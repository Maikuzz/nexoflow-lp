import { TESTIMONIALS } from "@/data/landing-data";

export function TestimonialsSection() {
  return (
    <section className="w-full bg-[#f4f7f1]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[26px] px-6 py-14 md:px-12 lg:px-24 lg:py-[72px]">
        <div className="flex flex-col gap-[9px]">
          <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
            06 / EXEMPLOS FICTÍCIOS
          </span>
          <h2 className="font-display text-[34px] font-bold leading-[1.12] tracking-[-1.1px] text-[#102821] sm:text-[44px] lg:tracking-[-1.32px]">
            Como o NexoFlow poderia ajudar na prática
          </h2>
          <p className="text-[17px] leading-[1.48] text-[#486157]">
            Depoimentos escritos para demonstração. Não representam clientes nem resultados reais.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.author}
              className="flex min-h-[191px] flex-col justify-between gap-3 rounded-[14px] border border-[#d7e2d9] bg-white p-6"
            >
              <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
                {item.badge}
              </span>
              <p className="font-display text-[20px] font-bold leading-[1.18] text-[#102821]">
                {item.quote}
              </p>
              <div className="flex flex-col gap-[2px] leading-[1.48]">
                <span className="text-[14px] font-semibold text-[#102821]">
                  {item.author}
                </span>
                <span className="text-[13px] text-[#486157]">{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
