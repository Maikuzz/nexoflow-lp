"use client";

import { PRICING_PLANS, PRICING_ROWS } from "@/data/landing-data";

interface PricingSectionProps {
  onSelectPlan?: (teamSizeOption: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section id="planos" className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[28px] px-6 py-14 md:px-12 lg:px-24 lg:py-[74px]">
        <div className="flex flex-col gap-[9px]">
          <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
            05 / PLANOS
          </span>
          <h2 className="font-display text-[34px] font-bold leading-[1.12] tracking-[-1.1px] text-[#102821] sm:text-[44px] lg:tracking-[-1.32px]">
            Um plano para o tamanho da sua equipe
          </h2>
          <p className="text-[17px] leading-[1.48] text-[#486157]">
            Valores fictícios para ilustrar a comparação. Os preços são mensais, por equipe.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[16px] border border-[#d7e2d9] bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="h-[156px]">
                <th className="w-[266px] px-[22px] py-[10px] align-middle font-semibold">
                  <div className="flex flex-col gap-[6px]">
                    <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#1b654e]">
                      COMPARAR PLANOS
                    </span>
                    <span className="text-[16px] font-semibold leading-[1.48] text-[#102821]">
                      Por equipe / mês
                    </span>
                  </div>
                </th>
                {PRICING_PLANS.map((plan) => (
                  <th
                    key={plan.id}
                    className={`px-[22px] py-[10px] align-middle font-normal ${
                      plan.highlighted ? "bg-[#e3f2e9]" : ""
                    }`}
                  >
                    <div className="flex flex-col gap-[6px]">
                      <span className="font-display text-[20px] font-bold leading-[1.12] text-[#102821]">
                        {plan.name}
                      </span>
                      <span className="font-display text-[40px] font-bold leading-[1.12] tracking-[-1.2px] text-[#102821]">
                        {plan.price}
                      </span>
                      <span className="text-[13px] leading-[1.48] text-[#486157]">
                        {plan.subtitle}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PRICING_ROWS.map((row) => (
                <tr key={row.label} className="h-[48px] border-t border-[#d7e2d9]">
                  <td className="px-[22px] py-[10px] text-[14px] font-semibold leading-[1.48] text-[#102821]">
                    {row.label}
                  </td>
                  {row.values.map((val, idx) => {
                    const isHighlighted = PRICING_PLANS[idx]?.highlighted;
                    return (
                      <td
                        key={`${row.label}-${idx}`}
                        className={`px-[22px] py-[10px] text-[14px] leading-[1.48] text-[#486157] ${
                          isHighlighted ? "bg-[#e3f2e9]" : ""
                        }`}
                      >
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="h-[70px] border-t border-[#d7e2d9]">
                <td className="px-[22px] py-[10px] text-[14px] font-semibold leading-[1.48] text-[#102821]">
                  Quer ver na prática?
                </td>
                {PRICING_PLANS.map((plan) => (
                  <td
                    key={plan.id}
                    className={`px-[22px] py-[10px] ${
                      plan.highlighted ? "bg-[#e3f2e9]" : ""
                    }`}
                  >
                    <a
                      href="#demonstracao"
                      onClick={() => onSelectPlan?.(plan.teamSizeOption)}
                      className={`inline-flex items-center rounded-[7px] px-[13px] py-[9px] text-[13px] font-semibold leading-[1.48] text-[#102821] transition-colors ${
                        plan.highlighted
                          ? "bg-[#d9fa79] hover:bg-[#e4fc9a]"
                          : "border border-[#d7e2d9] bg-white hover:bg-[#f4f7f1]"
                      }`}
                    >
                      Tenho interesse &nbsp;↗
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
