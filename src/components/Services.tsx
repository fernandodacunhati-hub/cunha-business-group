"use client";

import {
  BarChart3,
  BrainCircuit,
  Boxes,
  Factory,
  Network,
  ShoppingCart,
  Workflow,
} from "lucide-react";

const services = [
  {
    icon: BarChart3,
    number: "01",
    title: "Inteligência Empresarial",
    description:
      "Transformamos informações dispersas em uma visão mais clara do negócio, apoiando decisões com dados e evidências.",
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "Análise de Dados",
    description:
      "Identificamos padrões, desvios e oportunidades que podem passar despercebidos na análise tradicional.",
  },
  {
    icon: ShoppingCart,
    number: "03",
    title: "Compras e Fornecedores",
    description:
      "Analisamos compras, condições comerciais e fornecedores para identificar oportunidades de melhoria e negociação.",
  },
  {
    icon: Boxes,
    number: "04",
    title: "Estoque",
    description:
      "Buscamos sinais de excesso, falta, baixa movimentação e outras situações que podem comprometer o capital da empresa.",
  },
  {
    icon: Workflow,
    number: "05",
    title: "Processos",
    description:
      "Mapeamos processos para encontrar gargalos, retrabalho, desperdícios e oportunidades de simplificação.",
  },
  {
    icon: Network,
    number: "06",
    title: "Eficiência Operacional",
    description:
      "Conectamos dados e operação para ajudar a empresa a enxergar onde recursos, tempo e dinheiro podem estar sendo desperdiçados.",
  },
  {
    icon: Factory,
    number: "07",
    title: "Tecnologia e IA",
    description:
      "Utilizamos tecnologia, automação e inteligência artificial como ferramentas para ampliar a capacidade de análise.",
  },
];

export default function Services() {
  return (
    <section id="solucoes" className="services-section">
      <div className="container">
        <div className="services-header">
          <div className="section-label">
            <span />
            O QUE FAZEMOS
          </div>

          <div className="services-heading">
            <h2>
              Inteligência aplicada
              <span> ao negócio.</span>
            </h2>

            <p>
              A Cunha Business Group combina tecnologia, dados, processos e
              experiência operacional para encontrar oportunidades e apoiar
              decisões mais inteligentes.
            </p>
          </div>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-number">
                    {service.number}
                  </span>

                  <div className="service-icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-card-footer">
                  <span>INTELIGÊNCIA EMPRESARIAL</span>
                  <span className="service-arrow">↗</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="services-bottom">
          <span className="services-bottom-line" />

          <p>
            Não oferecemos apenas tecnologia.
            <strong> Entendemos o negócio para aplicar a tecnologia onde ela realmente importa.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}