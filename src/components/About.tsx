"use client";

import {
  ArrowUpRight,
  Database,
  Layers3,
  ShieldCheck,
} from "lucide-react";

export default function About() {
  return (
    <section id="empresa" className="about-section">
      <div className="container">
        <div className="about-layout">
          <div className="about-heading">
            <div className="section-label">
              <span />
              A EMPRESA
            </div>

            <h2>
              Tecnologia com
              <span> visão de negócio.</span>
            </h2>

            <div className="about-number">
              <strong>CBG</strong>
              <span>CUNHA BUSINESS GROUP</span>
            </div>
          </div>

          <div className="about-content">
            <p className="about-lead">
              A Cunha Business Group nasceu com uma visão simples:
              <strong>
                {" "}
                ajudar empresas a enxergar melhor o próprio negócio.
              </strong>
            </p>

            <p>
              Nossa abordagem conecta tecnologia, dados, processos e operação
              para transformar informações em conhecimento útil para a gestão.
            </p>

            <p>
              Em vez de olhar apenas para sistemas ou indicadores isolados,
              buscamos compreender como as diferentes partes da operação se
              relacionam e onde podem existir oportunidades de melhoria.
            </p>

            <div className="about-pillars">
              <div className="about-pillar">
                <div className="about-pillar-icon">
                  <Database size={20} strokeWidth={1.5} />
                </div>

                <div>
                  <strong>Dados</strong>
                  <span>Informação para decidir</span>
                </div>
              </div>

              <div className="about-pillar">
                <div className="about-pillar-icon">
                  <Layers3 size={20} strokeWidth={1.5} />
                </div>

                <div>
                  <strong>Integração</strong>
                  <span>Visão conectada do negócio</span>
                </div>
              </div>

              <div className="about-pillar">
                <div className="about-pillar-icon">
                  <ShieldCheck size={20} strokeWidth={1.5} />
                </div>

                <div>
                  <strong>Confidencialidade</strong>
                  <span>Informação tratada com responsabilidade</span>
                </div>
              </div>
            </div>

            <div className="about-signature">
              <div>
                <span>PROPÓSITO</span>
                <strong>
                  Transformar dados em decisões e decisões em resultados.
                </strong>
              </div>

              <ArrowUpRight size={20} strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}