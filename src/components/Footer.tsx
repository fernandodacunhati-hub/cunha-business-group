"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="#inicio" className="footer-logo">
              <Image
                src="/logo/logo-cunha-business-group.png"
                alt="Cunha Business Group"
                width={230}
                height={78}
              />
            </Link>

            <p>
              Inteligência empresarial conectando dados, tecnologia,
              processos e operação para apoiar decisões melhores.
            </p>

            <div className="footer-tagline">
              <span />
              Transformamos dados em decisões e decisões em resultados.
            </div>
          </div>

          <div className="footer-column">
            <span className="footer-column-title">NAVEGAÇÃO</span>

            <Link href="#inicio">Início</Link>
            <Link href="#solucoes">Soluções</Link>
            <Link href="#processo">Como funciona</Link>
            <Link href="#empresa">A empresa</Link>
            <Link href="#contato">Contato</Link>
          </div>

          <div className="footer-column">
            <span className="footer-column-title">ÁREAS</span>

            <Link href="#solucoes">Inteligência Empresarial</Link>
            <Link href="#solucoes">Análise de Dados</Link>
            <Link href="#solucoes">Processos</Link>
            <Link href="#solucoes">Estoque</Link>
            <Link href="#solucoes">Tecnologia e IA</Link>
          </div>

          <div className="footer-column footer-contact">
            <span className="footer-column-title">CONTATO</span>

            <a href="mailto:cunhabusinessgroup@gmail.com">
              <Mail size={16} />
              cunhabusinessgroup@gmail.com
            </a>

            <Link href="#contato">
              <MessageCircle size={16} />
              Fale conosco
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Cunha Business Group. Todos os
            direitos reservados.
          </span>

          <span>
            Tecnologia • Dados • Processos • Inteligência Empresarial
          </span>
        </div>
      </div>
    </footer>
  );
}