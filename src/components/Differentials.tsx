"use client";

import {
  BrainCircuit,
  Database,
  Settings2,
  Target,
  Workflow,
  Zap,
} from "lucide-react";

const differentials = [
  {
    icon: Database,
    number: "01",
    title: "Dados",
    description:
      "Organizamos e analisamos informações para transformar dados dispersos em uma visão mais clara do negócio.",
  },
  {
    icon: Workflow,
    number: "02",
    title: "Processos",
    description:
      "Observamos como a operação realmente funciona para identificar gargalos, retrabalho e desperdícios.",
  },
  {
    icon: Settings2,
    number: "03",
    title: "Operação",
    description:
      "Não analisamos o negócio apenas de fora. A abordagem considera a realidade da operação e seus desafios.",
  },
  {
    icon: BrainCircuit,
    number: "04",
    title: "Tecnologia",
    description:
      "Utilizamos sistemas, automação e inteligência artificial quando essas ferramentas realmente agregam valor.",
  },
  {
    icon: Target,
    number: "05",
    title: "Visão estratégica",
    description:
      "O objetivo não é simplesmente produzir informações, mas encontrar o que pode ajudar a empresa a decidir melhor.",
  },
  {
    icon: Zap,
    number: "06",
    title: "Foco em resultado",
    description:
      "As análises devem estar conectadas a oportunidades concretas de melhoria, eficiência e geração de valor.",
  },
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="differentials-section">
      <div className="container">
        <div className="differentials-header">
          <div className="section-label">
            <span />
            POR QUE A CUNHA BUSINESS GROUP
          </div>

          <div className="differentials-heading">
            <h2>
              Tecnologia sozinha
              <span> não resolve o negócio.</span>
            </h2>

            <p>
              O verdadeiro diferencial está em conectar tecnologia,
              operação, processos e dados para compreender o que acontece
              dentro da empresa.
            </p>
          </div>
        </div>

        <div className="differentials-intro">
          <div className="differentials-intro-line" />

          <div>
            <span>TECNOLOGIA + OPERAÇÃO + PROCESSOS + DADOS</span>

            <h3>
              Uma visão integrada para enxergar oportunidades que análises
              isoladas podem deixar passar.
            </h3>
          </div>
        </div>

        <div className="differentials-grid">
          {differentials.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="differential-card"
                key={item.number}
              >
                <div className="differential-card-top">
                  <span className="differential-number">
                    {item.number}
                  </span>

                  <div className="differential-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

        <div className="differentials-conclusion">
          <div className="differentials-conclusion-mark">
            <span />
            <span />
            <span />
          </div>

          <div>
            <span className="differentials-conclusion-label">
              NOSSA ABORDAGEM
            </span>

            <p>
              <strong>
                Entender primeiro. Analisar depois. Decidir com evidências.
              </strong>
            </p>

            <p>
              A tecnologia é uma ferramenta. O objetivo final é ajudar a
              empresa a enxergar melhor o próprio negócio.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}