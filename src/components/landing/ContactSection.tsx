"use client";

import { useState } from "react";
import { TEAM_SIZE_OPTIONS } from "@/data/landing-data";

interface ContactSectionProps {
  teamSize: string;
  onTeamSizeChange: (value: string) => void;
}

export function ContactSection({
  teamSize,
  onTeamSizeChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !company.trim()) return;
    setSubmitted(true);
  }

  return (
    <section id="demonstracao" className="w-full bg-[#102821]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 px-6 py-14 md:px-12 lg:flex-row lg:gap-[58px] lg:px-24 lg:py-[79px]">
        <div className="flex flex-1 flex-col gap-[17px]">
          <span className="text-[11px] font-semibold leading-[1.48] tracking-[1.1px] text-[#d9fa79]">
            08 / SOLICITAR DEMONSTRAÇÃO
          </span>
          <h2 className="font-display text-[36px] font-bold leading-[1.12] tracking-[-1.2px] text-white sm:text-[46px] lg:text-[54px] lg:tracking-[-1.62px]">
            Veja como o NexoFlow se encaixa na sua rotina.
          </h2>
          <p className="text-[17px] leading-[1.48] text-[#c0d6c8] sm:text-[18px]">
            Conte um pouco sobre sua empresa. Assim, a demonstração pode focar nas tarefas e nos prazos que sua equipe gerencia todos os dias.
          </p>
        </div>

        <div className="w-full rounded-[16px] bg-white p-6 sm:p-[28px] lg:w-[624px] lg:shrink-0">
          {submitted ? (
            <div className="flex flex-col gap-4 py-6">
              <span className="inline-flex w-fit rounded-[6px] bg-[#e3f2e9] px-2.5 py-1 text-[11px] font-semibold tracking-[1px] text-[#1b654e]">
                SOLICITAÇÃO REGISTRADA
              </span>
              <h3 className="font-display text-[27px] font-bold leading-[1.12] text-[#102821]">
                Recebemos seu interesse, {name}.
              </h3>
              <p className="text-[14px] leading-[1.48] text-[#486157]">
                Em um ambiente de produção, enviaríamos uma confirmação para{" "}
                <strong className="font-semibold text-[#102821]">{email}</strong>{" "}
                sobre a empresa{" "}
                <strong className="font-semibold text-[#102821]">{company}</strong>
                {teamSize ? ` (${teamSize})` : ""}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setCompany("");
                  onTeamSizeChange("");
                }}
                className="w-fit rounded-[8px] border border-[#d7e2d9] bg-[#f4f7f1] px-4 py-2 text-[13px] font-semibold text-[#102821] hover:bg-[#e3f2e9]"
              >
                Enviar outra solicitação
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-[17px]">
              <div className="flex flex-col gap-[3px]">
                <h3 className="font-display text-[27px] font-bold leading-[1.12] text-[#102821]">
                  Solicitar demonstração
                </h3>
                <p className="text-[13px] leading-[1.48] text-[#486157]">
                  * Campos obrigatórios
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-[5px]">
                  <label
                    htmlFor="contact-name"
                    className="text-[13px] font-semibold leading-[1.48] text-[#102821]"
                  >
                    Nome *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full rounded-[7px] border border-[#d7e2d9] bg-[#f4f7f1] px-3 py-[11px] text-[13px] leading-[1.48] text-[#102821] placeholder:text-[#486157] focus:border-[#1b654e] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-[5px]">
                  <label
                    htmlFor="contact-email"
                    className="text-[13px] font-semibold leading-[1.48] text-[#102821]"
                  >
                    E-mail de trabalho *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@empresa.com.br"
                    className="w-full rounded-[7px] border border-[#d7e2d9] bg-[#f4f7f1] px-3 py-[11px] text-[13px] leading-[1.48] text-[#102821] placeholder:text-[#486157] focus:border-[#1b654e] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-[5px]">
                  <label
                    htmlFor="contact-company"
                    className="text-[13px] font-semibold leading-[1.48] text-[#102821]"
                  >
                    Empresa *
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nome da empresa"
                    className="w-full rounded-[7px] border border-[#d7e2d9] bg-[#f4f7f1] px-3 py-[11px] text-[13px] leading-[1.48] text-[#102821] placeholder:text-[#486157] focus:border-[#1b654e] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-[5px]">
                  <label
                    htmlFor="contact-team-size"
                    className="text-[13px] font-semibold leading-[1.48] text-[#102821]"
                  >
                    Tamanho da equipe
                  </label>
                  <select
                    id="contact-team-size"
                    value={teamSize}
                    onChange={(e) => onTeamSizeChange(e.target.value)}
                    className="w-full rounded-[7px] border border-[#d7e2d9] bg-[#f4f7f1] px-3 py-[11px] text-[13px] leading-[1.48] text-[#102821] focus:border-[#1b654e] focus:bg-white focus:outline-none"
                  >
                    <option value="">Selecione uma faixa</option>
                    {TEAM_SIZE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-[7px]">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center rounded-[8px] bg-[#d9fa79] px-[14px] py-3 text-[14px] font-semibold leading-[1.48] text-[#102821] transition-colors hover:bg-[#e4fc9a] active:scale-[0.99]"
                >
                  Quero uma demonstração &nbsp;↗
                </button>
                <p className="text-[12px] leading-[1.48] text-[#486157]">
                  Usaremos seu e-mail para responder a esta solicitação.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
