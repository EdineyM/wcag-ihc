import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WCAG na prática — Acessibilidade Web | Seminário IHC (UDESC)",
  description:
    "Protótipo interativo que demonstra as diretrizes WCAG na prática: contraste, texto alternativo, HTML semântico, foco e navegação por teclado. Seminário de Interação Humano-Computador (IHC0002).",
  authors: [{ name: "Seminário IHC0002 — UDESC" }],
  keywords: ["WCAG", "acessibilidade", "IHC", "a11y", "UDESC", "web"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
