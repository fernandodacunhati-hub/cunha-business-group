"use client";

import Link from "next/link";
import { ArrowRight, Search, Sparkles } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="final-cta-section">
      <div className="container">
        <div className="final-cta">
          <div className="final-cta-glow" />

          <div className="final-cta-content">
            <div className="section-label">
              <span />
              O PRÓXIMO PASSO
            </div>

            <div className="final-cta-icon">
              <Sparkles size={20} strokeWidth={1.5} />
            </div>

            <h2>
              Talvez exista uma oportunidade
              <span> que sua empresa ainda não está vendo.</span>
            </h2>

            <p>
              Converse com a Cunha Business Group e descubra como dados,
              processos e tecnologia podem ajudar sua empresa a enxergar
              melhor suas oportunidades.
            </p>

            <div className="final-cta-actions">
              <Link
                href="#contato"
                className="btn btn-primary final-cta-button"
              >
                Falar com a Cunha Business Group
                <ArrowRight size={17} />
              </Link>

              <Link
                href="#processo"
                className="final-cta-secondary"
              >
                <Search size={16} />
                Entender nossa abordagem
              </Link>
            </div>
          </div>

          <div className="final-cta-bottom">
            <span>CBG</span>

            <div className="final-cta-bottom-line" />

            <span>
              DADOS → ANÁLISE → OPORTUNIDADES → DECISÕES → RESULTADOS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}