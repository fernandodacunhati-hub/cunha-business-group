import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cunha Business Group | Tecnologia, IA e Desenvolvimento",
  description:
    "Transformamos dados em decisões e decisões em resultados. Inteligência empresarial aplicada a processos, compras, estoque, operações e tecnologia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}