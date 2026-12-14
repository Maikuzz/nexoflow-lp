export function Footer() {
  return (
    <footer className="w-full bg-[#102821]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[17px] px-6 py-[22px] md:px-12 lg:px-24">
        <div className="h-px w-full bg-[#1c3b30]" />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display text-[23px] font-bold leading-[1.12] text-white">
            NexoFlow
          </span>
          <span className="text-[13px] leading-[1.48] text-[#c0d6c8]">
            Projeto conceitual · Produto fictício
          </span>
        </div>
      </div>
    </footer>
  );
}
