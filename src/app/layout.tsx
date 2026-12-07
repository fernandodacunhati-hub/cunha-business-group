import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cunha Business Group | Tecnologia, IA e Desenvolvimento",
  description:\n    "Desenvolvimento de sites, aplicativos, sistemas, plataformas, inteligência artificial e automações. Cunha Business Group — tecnologia, dados e inteligência.",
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