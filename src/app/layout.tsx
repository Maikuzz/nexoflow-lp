import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "NexoFlow — Gestão de tarefas para pequenas empresas",
  description:
    "Reúna tarefas, prazos e responsáveis em um só lugar. Sua equipe sabe o que fazer agora, sem depender de mensagens soltas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white font-sans text-[#102821] selection:bg-[#d9fa79] selection:text-[#102821]">
        {children}
      </body>
    </html>
  );
}
