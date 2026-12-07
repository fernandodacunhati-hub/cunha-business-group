"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Activity, ArrowRight, ArrowUpRight, Bot, Check, ChevronRight,
  CircleDot, Code2, Cpu, Database, Globe2, Layers3, Mail, Menu,
  Monitor, Network, Radar, ShieldCheck, Smartphone, Sparkles,
  Workflow, X, Zap, Landmark
} from "lucide-react";

const tools = [
  { id:"01", detail:"Sites institucionais, páginas de campanha, landing pages, catálogos e portais responsivos, com estrutura pensada para apresentar sua marca e facilitar o contato com clientes.", deliver:"Estrutura de páginas · Design responsivo · Formulários de contato · Integração com canais comerciais", forWho:"Empresas, profissionais, lojas e negócios que precisam fortalecer sua presença online.", icon:Globe2, title:"Sites e presença digital", desc:"Presença digital profissional para marcas, empresas, produtos e serviços.", tags:["Sites institucionais","Landing pages","Portais","Catálogos digitais"], examples:["Portal Cunha Business Group","Presença digital Uruguay Nutri"], state:"SERVIÇO DISPONÍVEL", live:true },
  { id:"02", detail:"Aplicações acessadas pelo navegador ou instaladas como PWA, com experiências específicas para clientes, colaboradores e administradores.", deliver:"Área do usuário · Cadastro e autenticação · Painel administrativo · Agendamentos · Gestão de solicitações", forWho:"Negócios que precisam digitalizar serviços, atendimento ou operações internas.", icon:Smartphone, title:"Aplicativos e plataformas", desc:"Aplicações web responsivas para clientes, equipes e operações de negócio.", tags:["Aplicativos web","PWA","Área do cliente","Painéis administrativos"], examples:["Jardim Fácil Floripa","Pintou Trampo — conceito de plataforma"], state:"PROJETOS E PROTÓTIPOS" },
  { id:"03", detail:"Plataformas sob medida para organizar cadastros, clientes, tarefas, processos e informações em um único ambiente, com possibilidade de evolução por módulos.", deliver:"CRM e pipeline · Gestão operacional · Banco de dados · APIs · Relatórios e permissões", forWho:"Empresas que usam planilhas ou processos dispersos e querem centralizar sua operação.", icon:Code2, title:"Sistemas e SaaS sob medida", desc:"Sistemas próprios para organizar processos, integrar dados e simplificar rotinas.", tags:["Sistemas de gestão","CRM","ERP sob medida","APIs e integrações"], examples:["Prospect.AI / Cunha Prospect Pro"], state:"DESENVOLVIMENTO" },
  { id:"09", detail:"Software de inteligência para gestão pública, concebido para reunir informações sobre recursos, receitas, despesas e execução orçamentária em uma visão clara e organizada. O Radar de Gestão Pública de Recursos e Gastos tem como proposta apoiar o acompanhamento, a fiscalização e a tomada de decisão com dados.", deliver:"Painéis de receitas e despesas · Monitoramento de recursos públicos · Indicadores de execução orçamentária · Alertas e acompanhamento · Relatórios gerenciais", forWho:"Prefeituras, secretarias, gestores públicos, equipes de planejamento, controle e acompanhamento de gastos.", icon:Landmark, title:"Softwares — Gestão pública", desc:"Soluções de software para acompanhamento, transparência e inteligência na gestão de recursos públicos.", tags:["Gestão pública","Recursos e gastos","Radar de indicadores","Controle e acompanhamento"], examples:["SEPLAN — Radar de Gestão Pública de Recursos e Gastos"], state:"PROJETO EM DESENVOLVIMENTO" },
  { id:"04", detail:"Assistentes inteligentes para apoiar atendimento, responder dúvidas com contexto, organizar informações e acelerar tarefas de criação e análise.", deliver:"Assistente conversacional · Base de conhecimento · Geração de textos · Classificação de solicitações · Integração com canais", forWho:"Equipes comerciais, atendimento, criadores de conteúdo e operações com tarefas repetitivas.", icon:Bot, title:"Inteligência artificial", desc:"Assistentes e ferramentas inteligentes que ampliam a capacidade de atendimento, criação e análise.", tags:["Agentes de IA","Assistentes virtuais","IA generativa","WhatsApp"], examples:["Cunha Creator AI","Uruguay Nutri AI"], state:"EM EVOLUÇÃO" },
  { id:"05", detail:"Painéis de acompanhamento e ferramentas analíticas que transformam dados disponíveis em indicadores, alertas e informações mais fáceis de interpretar.", deliver:"Dashboards · Indicadores de desempenho · Monitoramento · Análise comparativa · Relatórios", forWho:"Gestores, equipes comerciais e pessoas que precisam acompanhar resultados e cenários.", icon:Radar, title:"Dados e inteligência de mercado", desc:"Dashboards, indicadores, monitoramento e análise para apoiar decisões.", tags:["Dashboards","BI","Alertas","Análise técnica"], examples:["Cunha Trading Intelligence","Inteligência comercial do Prospect.AI"], state:"PROJETOS EM EVOLUÇÃO" },
  { id:"06", detail:"Fluxos que conectam formulários, bancos de dados, sistemas e canais de comunicação para reduzir atividades manuais e manter processos organizados.", deliver:"Integração entre plataformas · Notificações automáticas · Rotinas programadas · Sincronização de dados · Fluxos de aprovação", forWho:"Negócios que repetem tarefas administrativas, comerciais ou de atendimento.", icon:Workflow, title:"Automações e integrações", desc:"Fluxos que conectam ferramentas, reduzem tarefas manuais e dão continuidade aos processos.", tags:["Automação de processos","WhatsApp","Integração de sistemas","Notificações"], examples:["Fluxos de prospecção automatizada","Automação comercial Uruguay Nutri"], state:"PROJETOS E EXPERIMENTOS" },
  { id:"07", detail:"Experiências digitais para apresentar produtos, organizar pedidos e apoiar operações de venda em diferentes canais, incluindo campanhas e live commerce.", deliver:"Catálogo de produtos · Formulário de pedidos · Gestão de ofertas · Fluxo de checkout · Apoio a campanhas", forWho:"Lojas, vendedores, distribuidores e operações de comércio digital.", icon:Monitor, title:"Comércio e operações digitais", desc:"Estruturas digitais para apresentar produtos, receber pedidos e organizar operações comerciais.", tags:["Catálogo digital","Pedidos","Checkout","Live commerce"], examples:["Uruguay Nutri — operação digital","Uruguay Nutri Rifa — protótipo","Super Ofertas Uruguay — operação digital"], state:"PROJETOS E PROTÓTIPOS" },
  { id:"08", detail:"Soluções criativas para planejar e produzir conteúdo digital, roteiros, vídeos e experiências visuais, incluindo experimentação com animação e recursos 3D.", deliver:"Roteiros e sequências de conteúdo · Peças para redes sociais · Vídeos curtos · Conceitos visuais · Protótipos 3D", forWho:"Marcas, criadores, lojas e projetos que precisam comunicar ideias de forma visual.", icon:Sparkles, title:"Audiovisual, conteúdo e 3D", desc:"Ferramentas e experiências para criação de vídeos, conteúdo visual e projetos tridimensionais.", tags:["Vídeos curtos","Roteiros e narração","Animação 3D","Conteúdo para redes"], examples:["DOGLOVER Studio — laboratório audiovisual","Cunha Creator AI — criação de conteúdo"], state:"LABORATÓRIO CRIATIVO" },
];

const stats = [
  { value:"09", label:"frentes de desenvolvimento" },
  { value:"WEB + AI", label:"tecnologias conectadas" },
  { value:"END-TO-END", label:"da ideia à aplicação" },
];

const capabilities = [
  { icon:Layers3, title:"Arquitetura de soluções", text:"Estruturação de produtos digitais, módulos e fluxos de negócio." },
  { icon:Cpu, title:"Tecnologia aplicada", text:"Escolha de ferramentas conforme o problema e a realidade do projeto." },
  { icon:Database, title:"Dados conectados", text:"Informações organizadas para gerar visão, controle e inteligência." },
  { icon:ShieldCheck, title:"Evolução contínua", text:"Soluções preparadas para receber melhorias e novas funcionalidades." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Todas");
  const filters = ["Todas","Web e aplicativos","Sistemas e SaaS","Softwares","IA e automação","Dados e BI","Conteúdo digital"];
  const categories: Record<string,string[]> = {
    "Web e aplicativos":["01","02"],
    "Sistemas e SaaS":["03"],
    "Softwares":["09"],
    "IA e automação":["04","06"],
    "Dados e BI":["05"],
    "Conteúdo digital":["07","08"],
  };
  const visibleTools = tools.filter((tool) => activeFilter === "Todas" || categories[activeFilter]?.includes(tool.id));

  return (
    <main id="inicio" className="cbg-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <div className="topbar-inner">
          <a href="#inicio" className="brand" aria-label="Cunha Business Group — início">
            <Image src="/logo/logo-cunha-business-group.png" alt="Cunha Business Group" width={390} height={160} priority />
          </a>
          <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
            <a href="#ferramentas" onClick={()=>setMenuOpen(false)}>Ferramentas</a>
            <a href="#metodo" onClick={()=>setMenuOpen(false)}>Como trabalhamos</a>
            <a href="#empresa" onClick={()=>setMenuOpen(false)}>A empresa</a>
            <a className="nav-contact" href="#contato" onClick={()=>setMenuOpen(false)}>Fale conosco <ArrowUpRight size={15}/></a>
          </nav>
          <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-grid-lines" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot"/> TECNOLOGIA · DADOS · INTELIGÊNCIA</div>
            <h1>Ideias inteligentes.<br/><span>Soluções que evoluem.</span></h1>
            <p className="hero-description">Desenvolvemos sites, aplicativos, sistemas e ferramentas com inteligência artificial para transformar desafios reais em soluções digitais.</p>
            <div className="hero-actions">
              <a href="#ferramentas" className="button-primary">Explorar ferramentas <ArrowRight size={17}/></a>
              <a href="#contato" className="button-quiet">Falar sobre um projeto <ArrowUpRight size={16}/></a>
            </div>
            <div className="hero-proof"><span><Check size={14}/> Desenvolvimento sob medida</span><span><Check size={14}/> Projetos próprios e experimentais</span></div>
          </div>

          <div className="console-wrap">
            <div className="console-top"><div className="console-brand"><span className="console-mark"><Activity size={16}/></span><div><strong>CBG / INTELLIGENCE HUB</strong><small>ECOSSISTEMA DE TECNOLOGIA</small></div></div><span className="console-live"><i/> SISTEMA ONLINE</span></div>
            <div className="console-main">
              <div className="console-heading"><span>VISÃO GERAL</span><span>PLATAFORMA 01.0</span></div>
              <div className="console-title">Digital Solutions Matrix</div>
              <div className="console-subtitle">Tecnologias conectadas em um único ecossistema</div>
              <div className="matrix-visual">
                <div className="matrix-ring ring-a"/><div className="matrix-ring ring-b"/><div className="matrix-ring ring-c"/>
                <div className="matrix-core"><span>CBG</span><small>CORE</small></div>
                <div className="matrix-node node-web"><Globe2 size={17}/><span>WEB</span></div>
                <div className="matrix-node node-ai"><Bot size={17}/><span>AI</span></div>
                <div className="matrix-node node-data"><Database size={17}/><span>DATA</span></div>
                <div className="matrix-node node-app"><Smartphone size={17}/><span>APPS</span></div>
                <div className="matrix-node node-flow"><Workflow size={17}/><span>FLOW</span></div>
              </div>
              <div className="console-bottom"><div><small>ÁREAS DE ATUAÇÃO</small><strong>08 <em>frentes</em></strong></div><div><small>FOCO</small><strong>BUILD <em>+ evolve</em></strong></div><div><small>ABORDAGEM</small><strong>DATA <em>driven</em></strong></div></div>
            </div>
            <div className="console-foot"><span><CircleDot size={11}/> MONITORAMENTO DO ECOSSISTEMA</span><span>CBG TECHNOLOGY GROUP</span></div>
          </div>
        </div>
        <div className="hero-ticker"><div className="container ticker-inner"><span>DESENVOLVIMENTO DIGITAL</span><i/><span>INTELIGÊNCIA ARTIFICIAL</span><i/><span>AUTOMAÇÃO</span><i/><span>PLATAFORMAS</span><i/><span>INOVAÇÃO CONTÍNUA</span></div></div>
      </section>

      <section className="stats-strip"><div className="container stats-grid">{stats.map((stat)=><div className="stat-cell" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></section>

      <section className="tools-section" id="ferramentas">
        <div className="container">
          <div className="section-heading-row"><div><div className="eyebrow"><span className="eyebrow-line"/> NOSSO ECOSSISTEMA</div><h2>Ferramentas para criar<br/><span>o próximo passo.</span></h2></div><p>Organizamos nossa atuação por ferramentas e especialidades — não por uma lista fechada de produtos. Cada frente reúne tecnologias, serviços e projetos que mostram o que podemos desenvolver.</p></div>
          <div className="filter-row" aria-label="Filtrar ferramentas">{filters.map((filter)=><button key={filter} className={activeFilter===filter?"filter-chip active":"filter-chip"} onClick={()=>setActiveFilter(filter)}>{filter}</button>)}</div>
          <div className="tools-grid">{visibleTools.map((tool)=><article className="tool-card" key={tool.id}>
            <div className="tool-card-head"><span className="tool-id">TOOL / {tool.id}</span><span className={tool.live?"status-pill status-live":"status-pill"}><i/>{tool.state}</span></div>
            <div className="tool-icon"><tool.icon size={23} strokeWidth={1.55}/></div>
            <h3>{tool.title}</h3><p className="tool-description">{tool.desc}</p>
            <div className="tool-tags">{tool.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
            <div className="tool-detail-block"><div className="detail-label">O QUE PODEMOS DESENVOLVER</div><p>{tool.detail}</p></div><div className="tool-deliverables"><div className="detail-label">POSSÍVEIS ENTREGAS</div><p>{tool.deliver}</p></div><div className="tool-audience"><strong>INDICADO PARA</strong><span>{tool.forWho}</span></div><div className="tool-examples"><div className="example-label">PROJETOS E APLICAÇÕES</div>{tool.examples.map(example=><div className="example-row" key={example}><ArrowUpRight size={13}/><span>{example}</span></div>)}</div>
            <a className="tool-cta" href="#contato">Solicitar uma solução nesta área <ChevronRight size={15}/></a>
          </article>)}</div>
          <div className="catalog-note"><ShieldCheck size={18}/><p><strong>Catálogo transparente:</strong> os exemplos incluem soluções desenvolvidas, projetos em andamento, protótipos e experimentos. Cada iniciativa é identificada conforme seu estágio; nem todas estão disponíveis como produto pronto.</p></div>
        </div>
      </section>

      <section className="capabilities-section" id="metodo"><div className="container"><div className="eyebrow"><span className="eyebrow-line"/> NOSSA ABORDAGEM</div><div className="capabilities-heading"><h2>Tecnologia com visão<br/><span>de negócio.</span></h2><p>Mais do que escrever código, buscamos compreender o objetivo, desenhar a solução certa e construir uma experiência que possa evoluir junto com a operação.</p></div><div className="capability-grid">{capabilities.map((item,index)=><article className="capability" key={item.title}><div className="capability-top"><item.icon size={22}/><span>0{index+1}</span></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>

      <section className="about-section" id="empresa"><div className="container about-layout"><div><div className="eyebrow"><span className="eyebrow-line"/> QUEM SOMOS</div><h2>CUNHA BUSINESS<br/><span>GROUP.</span></h2></div><div className="about-copy"><p className="about-lead">Um núcleo de desenvolvimento e inovação que conecta tecnologia, dados, processos e inteligência.</p><p>Criamos soluções digitais próprias e sob medida, explorando diferentes tecnologias para atender necessidades de empresas, empreendedores e operações. Nosso ecossistema reúne aplicações reais, produtos em evolução e laboratórios experimentais.</p><div className="about-signature"><Network size={18}/><span>Transformamos dados em decisões e decisões em resultados.</span></div></div></div></section>

      <section className="contact-section" id="contato"><div className="container contact-panel"><div className="contact-orbit"><div/><div/><div/><Zap size={32}/></div><div className="contact-content"><div className="eyebrow"><span className="eyebrow-line"/> VAMOS CONSTRUIR?</div><h2>Seu próximo projeto<br/><span>começa com uma conversa.</span></h2><p>Conte o que você precisa desenvolver. Vamos entender o desafio e avaliar a melhor solução tecnológica.</p><a className="button-primary" href="mailto:cunhabusinessgroup@gmail.com?subject=Projeto%20-%20Cunha%20Business%20Group">Falar com a equipe <Mail size={17}/></a><div className="contact-email"><Mail size={15}/> cunhabusinessgroup@gmail.com</div></div></div></section>

      <footer className="site-footer"><div className="container footer-inner"><div className="footer-brand"><Image src="/logo/logo-cunha-business-group.png" alt="Cunha Business Group" width={260} height={108}/><span>TECHNOLOGY · DATA · INTELLIGENCE</span></div><div className="footer-links"><a href="#ferramentas">Ferramentas</a><a href="#metodo">Como trabalhamos</a><a href="#empresa">A empresa</a><a href="#contato">Contato</a></div><div className="footer-copy">© {new Date().getFullYear()} CUNHA BUSINESS GROUP<br/>Todos os direitos reservados.</div></div></footer>
    </main>
  );
}
