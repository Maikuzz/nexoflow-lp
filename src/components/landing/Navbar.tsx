"use client";

import { useState } from "react";
import { NAV_LINKS } from "@/data/landing-data";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#102821]/95 backdrop-blur-sm border-b border-[#1c3b30]/60">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-4 md:px-12 lg:px-24">
        <a
          href="#"
          className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9fa79] rounded-md"
        >
          <span className="flex size-8 items-center justify-center rounded-[8px] bg-[#d9fa79] font-display text-[21px] font-bold leading-[1.08] text-[#102821]">
            N
          </span>
          <span className="font-display text-[25px] font-bold leading-[1.08] text-white">
            NexoFlow
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-[30px] text-[14px] font-semibold leading-[1.48] text-[#c0d6c8] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#demonstracao"
            className="inline-flex items-center rounded-[8px] bg-[#d9fa79] px-[18px] py-[12px] text-[14px] font-semibold leading-[1.48] text-[#102821] transition-transform hover:bg-[#e4fc9a] active:scale-[0.98]"
          >
            Quero uma demonstração &nbsp;↗
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-[8px] bg-[#1c3b30] px-3 py-2 text-[13px] font-semibold text-white md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? "Fechar" : "Menu"}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#1c3b30] bg-[#102821] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-[15px] font-semibold text-[#c0d6c8]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#demonstracao"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-[8px] bg-[#d9fa79] px-[18px] py-[12px] text-[14px] font-semibold text-[#102821]"
            >
              Quero uma demonstração &nbsp;↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
