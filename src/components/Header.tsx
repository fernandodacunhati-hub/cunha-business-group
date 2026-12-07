"use client";

import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-container">

        <Link
          href="#inicio"
          className="logo-link"
          aria-label="Cunha Business Group"
        >
          <Image
            src="/logo/logo-cunha-business-group.png"
            alt="Cunha Business Group"
            width={280}
            height={95}
            priority
            className="logo"
          />
        </Link>

        <nav className="navigation">
          <Link href="#inicio">Início</Link>
          <Link href="#solucoes">Serviços</Link>
          <Link href="#ferramentas">Ferramentas</Link>
          <Link href="#processo">Como funciona</Link>
          <Link href="#empresa">A empresa</Link>

          <Link href="#contato" className="nav-cta">
            Fale conosco
          </Link>
        </nav>

      </div>
    </header>
  );
}