"use client";

import {
  Boxes,
  Building2,
  Factory,
  ShoppingBag,
  Store,
  Truck,
} from "lucide-react";

const industries = [
  {
    icon: Truck,
    number: "01",
    title: "Distribuidores",
    description:
      "Operações com grande volume de produtos, compras, estoque e movimentação.",
  },
  {
    icon: Boxes,
    number: "02",
    title: "Atacadistas",
    description:
      "Empresas que precisam acompanhar margem, giro, compras, estoque e fornecedores.",
  },
  {
    icon: Store,
    number: "03",
    title: "Varejistas",
    description:
      "Negócios que buscam maior controle sobre operação, estoque, compras e resultados.",
  },
  {
    icon: Factory,
    number: "04",
    title: "Indústrias",
    description:
      "Operações onde processos, custos, recursos e dados precisam estar conectados.",
  },
  {
    icon: ShoppingBag,
    number: "05",
    title: "Empresas com estoque",
    description:
      "Organizações onde capital, produtos e recursos ficam diretamente ligados à operação.",
  },
  {
    icon: Building2,
    number: "06",
    title: "Operações complexas",
    description:
      "Empresas que possuem múltiplos processos, unidades, fornecedores ou fontes de informação.",
  },
];

export default function Industries() {
  return (
    <section id="segmentos" className="industries-section">
      <div className="container">
        <div className="industries-header">
          <div className="section-label">
            <span />
            PARA QUEM
          </div>

          <div className="industries-heading">
            <h2>
              Inteligência para
              <span> diferentes operações.</span>
            </h2>

            <p>
              Nossa abordagem pode ser aplicada a diferentes modelos de
              negócio, principalmente onde existem dados, processos, compras,
              estoque e decisões operacionais relevantes.
            </p>
          </div>
        </div>

        <div className="industries-grid">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <article
                className="industry-card"
                key={industry.number}
              >
                <div className="industry-card-top">
                  <span className="industry-number">
                    {industry.number}
                  </span>

                  <div className="industry-icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                </div>

                <h3>{industry.title}</h3>

                <p>{industry.description}</p>

                <div className="industry-card-line" />
              </article>
            );
          })}
        </div>

        <div className="industries-note">
          <div className="industries-note-mark">
            <span />
            <span />
            <span />
          </div>

          <div>
            <strong>
              O setor pode mudar. A lógica permanece.
            </strong>

            <p>
              Onde existirem dados, processos e decisões, existe espaço para
              encontrar oportunidades de melhoria.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}