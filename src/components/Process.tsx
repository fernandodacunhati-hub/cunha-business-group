"use client";

import {
  BarChart3,
  CheckCircle2,
  Database,
  Lightbulb,
  Search,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Database,
    title: "Dados",
    description:
      "Reunimos as informações disponíveis na empresa e organizamos os dados necessários para a análise.",
  },
  {
    number: "02",
    icon: Search,
    title: "Análise",
    description:
      "Investigamos os dados para identificar padrões, desvios, gargalos e comportamentos relevantes.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Oportunidades",
    description:
      "Transformamos os achados da análise em oportunidades que merecem atenção da gestão.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Decisão",
    description:
      "Apresentamos informações claras para que a empresa possa avaliar as alternativas e decidir.",
  },
  {
    number: "05",
    icon: CheckCircle2,
    title: "Resultado",
    description:
      "Acompanhamos os indicadores definidos para entender o impacto das decisões tomadas.",
  },
];

export default function Process() {
  return (
    <section id="processo" className="process-section">
      <div className="container">
        <div className="process-header">
          <div className="section-label">
            <span />
            COMO FUNCIONA
          </div>

          <div className="process-heading">
            <h2>
              Do dado ao
              <span> resultado.</span>
            </h2>

            <p>
              Um processo estruturado para transformar informações da
              operação em conhecimento útil para a tomada de decisão.
            </p>
          </div>
        </div>

        <div className="process-flow">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div className="process-step-wrapper" key={step.number}>
                <article className="process-step">
                  <div className="process-step-top">
                    <span className="process-number">
                      {step.number}
                    </span>

                    <div className="process-icon">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </article>

                {index < steps.length - 1 && (
                  <div className="process-connector">
                    <span />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="process-bottom">
          <div className="process-bottom-label">
            <span />
            VISÃO DA CUNHA BUSINESS GROUP
          </div>

          <p>
            <strong>
              Dados não servem apenas para gerar relatórios.
            </strong>{" "}
            Eles devem ajudar a empresa a enxergar melhor, decidir melhor e
            agir melhor.
          </p>
        </div>
      </div>
    </section>
  );
}