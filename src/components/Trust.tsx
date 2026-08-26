"use client";

import {
  Eye,
  LockKeyhole,
  Scale,
  ShieldCheck,
} from "lucide-react";

const principles = [
  {
    icon: Eye,
    title: "Transparência",
    description:
      "Informações apresentadas de forma clara, objetiva e compreensível para a gestão.",
  },
  {
    icon: ShieldCheck,
    title: "Responsabilidade",
    description:
      "Análises devem respeitar a realidade da empresa e estar fundamentadas nas informações disponíveis.",
  },
  {
    icon: LockKeyhole,
    title: "Confidencialidade",
    description:
      "Informações empresariais são tratadas com responsabilidade e respeito à confidencialidade.",
  },
  {
    icon: Scale,
    title: "Imparcialidade",
    description:
      "O objetivo é identificar fatos e oportunidades, permitindo que a empresa tome suas próprias decisões.",
  },
];

export default function Trust() {
  return (
    <section id="confianca" className="trust-section">
      <div className="container">
        <div className="trust-header">
          <div className="section-label">
            <span />
            NOSSA FORMA DE TRABALHAR
          </div>

          <div className="trust-heading">
            <h2>
              Informação exige
              <span> responsabilidade.</span>
            </h2>

            <p>
              Trabalhamos com uma abordagem baseada em dados, transparência e
              respeito à realidade de cada empresa.
            </p>
          </div>
        </div>

        <div className="trust-main">
          <div className="trust-statement">
            <span className="trust-statement-label">
              PRINCÍPIO CUNHA BUSINESS GROUP
            </span>

            <h3>
              Encontrar oportunidades é importante.
              <span> Apresentá-las com clareza é essencial.</span>
            </h3>

            <p>
              A análise não substitui a gestão. Ela fornece informações para
              que os responsáveis pelo negócio possam avaliar cenários e tomar
              decisões com maior segurança.
            </p>

            <div className="trust-line">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="trust-grid">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <article
                  className="trust-card"
                  key={principle.title}
                >
                  <div className="trust-card-icon">
                    <Icon size={21} strokeWidth={1.5} />
                  </div>

                  <h3>{principle.title}</h3>

                  <p>{principle.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="trust-footer">
          <span>CBG</span>

          <p>
            Tecnologia, dados e inteligência empresarial utilizados com um
            único propósito:
            <strong> apoiar decisões melhores.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}