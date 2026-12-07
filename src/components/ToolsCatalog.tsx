"use client";

import {
  AppWindow,
  Bot,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Clapperboard,
  Code2,
  Database,
  Globe2,
  Layers3,
  Workflow,
} from "lucide-react";

const toolGroups = [
  {
    number: "01",
    icon: Globe2,
    title: "Sites e presença digital",
    description: "Experiências digitais para apresentar marcas, serviços, produtos e negócios com clareza e foco em conversão.",
    capabilities: ["Sites institucionais", "Landing pages", "Catálogos digitais", "Portais e páginas comerciais"],
    examples: ["Cunha Business Group — portal institucional", "Uruguay Nutri — presença digital e vendas"],
    status: "Serviço disponível",
    tone: "available",
  },
  {
    number: "02",
    icon: AppWindow,
    title: "Aplicativos e plataformas web",
    description: "Aplicações responsivas para clientes, equipes e operações, com áreas de acesso e fluxos próprios.",
    capabilities: ["Aplicativos web e PWA", "Portais de clientes", "Painéis administrativos", "Agendamentos e assinaturas"],
    examples: ["Jardim Fácil Floripa — gestão de clientes e jardineiros", "Pintou Trampo — conceito de plataforma de oportunidades"],
    status: "Projetos e protótipos",
    tone: "prototype",
  },
  {
    number: "03",
    icon: Code2,
    title: "Sistemas sob medida e SaaS",
    description: "Sistemas desenvolvidos para resolver processos específicos, integrar informações e apoiar a operação diária.",
    capabilities: ["Sistemas de gestão", "CRM e pipelines", "Controle operacional", "Integrações e APIs"],
    examples: ["Prospect.AI / Cunha Prospect Pro — prospecção e CRM", "SEPLAN Inteligente — análise de licenças e captação de recursos"],
    status: "Desenvolvimento e protótipos",
    tone: "prototype",
  },
  {
    number: "04",
    icon: Bot,
    title: "Inteligência artificial e automações",
    description: "Ferramentas que usam IA para acelerar tarefas, organizar atendimento, produzir conteúdo e apoiar decisões.",
    capabilities: ["Assistentes de IA", "Automação de WhatsApp", "Geração de conteúdo", "Fluxos inteligentes"],
    examples: ["Cunha Creator AI — planejamento de conteúdo com IA", "Uruguay Nutri AI — vendedor virtual em desenvolvimento", "Automação de prospecção — conceitos e integrações"],
    status: "Em evolução",
    tone: "prototype",
  },
  {
    number: "05",
    icon: ChartNoAxesCombined,
    title: "Dados, BI e inteligência de mercado",
    description: "Painéis, indicadores e análises que ajudam a compreender cenários, acompanhar resultados e identificar oportunidades.",
    capabilities: ["Dashboards e indicadores", "Análise de dados", "Inteligência comercial", "Monitoramento e alertas"],
    examples: ["Cunha Trading Intelligence — análise de mercado e paper trading", "Prospect.AI — análise e qualificação de oportunidades", "Radar de gestão — conceitos de monitoramento"],
    status: "Ferramentas em evolução",
    tone: "prototype",
  },
  {
    number: "06",
    icon: BriefcaseBusiness,
    title: "Comércio digital e operações",
    description: "Soluções para estruturar vendas, pedidos, pagamentos, campanhas e rotinas comerciais em canais digitais.",
    capabilities: ["Catálogos e campanhas", "Fluxos de pedidos", "Integração de pagamentos", "Operação de vendas digitais"],
    examples: ["Uruguay Nutri — operação digital", "Uruguay Nutri Rifa — protótipo com checkout e pagamentos", "Super Ofertas Uruguay — apoio à operação de live commerce"],
    status: "Projetos e experimentos",
    tone: "prototype",
  },
  {
    number: "07",
    icon: Clapperboard,
    title: "Produção audiovisual, 3D e conteúdo",
    description: "Experimentos e ferramentas para transformar ideias em peças visuais, vídeos e conteúdo para redes sociais.",
    capabilities: ["Vídeos para redes sociais", "Animação 3D", "Roteiros e narração", "Conteúdo de marca"],
    examples: ["DOGLOVER Studio — animação 3D e renderização de vídeo", "Cunha Creator AI — roteiros e direção de conteúdo"],
    status: "Laboratório criativo",
    tone: "prototype",
  },
  {
    number: "08",
    icon: Database,
    title: "Tecnologia para gestão pública",
    description: "Projetos digitais e inteligência aplicada a informações, processos e acompanhamento da administração pública.",
    capabilities: ["Análise de processos", "Painéis de acompanhamento", "Captação e monitoramento", "Organização de dados públicos"],
    examples: ["SEPLAN Inteligente — projeto para planejamento municipal", "Alerta Fronteira — projeto digital experimental"],
    status: "Projetos experimentais",
    tone: "prototype",
  },
];

export default function ToolsCatalog() {
  return (
    <section className="tools-section" id="ferramentas">
      <div className="container">
        <div className="tools-heading">
          <div>
            <span className="tools-eyebrow">NOSSO ECOSSISTEMA DE DESENVOLVIMENTO</span>
            <h2>Ferramentas para transformar <span>ideias em soluções.</span></h2>
          </div>
          <p>Não organizamos nosso trabalho por uma lista fechada de produtos. Reunimos nossas competências por ferramentas e tecnologias — e mostramos projetos reais, protótipos e experimentos que demonstram o que podemos construir.</p>
        </div>

        <div className="tools-grid">
          {toolGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article className="tool-card" key={group.number}>
                <div className="tool-card-top">
                  <span className="tool-number">{group.number}</span>
                  <span className={`tool-status ${group.tone}`}>{group.status}</span>
                </div>
                <div className="tool-icon"><Icon size={23} strokeWidth={1.6} /></div>
                <h3>{group.title}</h3>
                <p className="tool-description">{group.description}</p>
                <div className="tool-capabilities">
                  {group.capabilities.map((item) => <span key={item}>{item}</span>)}
                </div>
                <div className="tool-examples">
                  <span className="tool-examples-label">EXEMPLOS NO ECOSSISTEMA</span>
                  <ul>{group.examples.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="tools-footnote">
          <Layers3 size={18} />
          <p><strong>Transparência sobre o estágio de cada iniciativa.</strong> Os exemplos incluem produtos em desenvolvimento, protótipos e experimentos. A presença no catálogo não significa que todos estejam disponíveis para contratação ou uso público neste momento.</p>
        </div>
      </div>
    </section>
  );
}
