import {
  AlertTriangle,
  BarChart3,
  Boxes,
  Clock3,
  Database,
  TrendingDown,
} from "lucide-react";

const problems = [
  {
    number: "01",
    icon: Database,
    title: "Dados espalhados",
    description:
      "Informações importantes estão distribuídas entre sistemas, planilhas e diferentes áreas da empresa.",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Falta de visão",
    description:
      "A gestão possui dados, mas nem sempre consegue transformar essas informações em uma visão clara do negócio.",
  },
  {
    number: "03",
    icon: TrendingDown,
    title: "Oportunidades perdidas",
    description:
      "Problemas de margem, estoque, compras e operação podem permanecer escondidos por muito tempo.",
  },
  {
    number: "04",
    icon: Boxes,
    title: "Processos ineficientes",
    description:
      "Operações manuais e processos pouco estruturados consomem tempo e aumentam os custos.",
  },
  {
    number: "05",
    icon: Clock3,
    title: "Decisões demoradas",
    description:
      "Quando a informação chega tarde, a empresa reage aos problemas em vez de antecipá-los.",
  },
  {
    number: "06",
    icon: AlertTriangle,
    title: "Gestão no escuro",
    description:
      "Sem indicadores confiáveis, decisões importantes acabam dependendo mais de percepção do que de evidências.",
  },
];

export default function Problem() {
  return (
    <section className="section section-soft" id="problemas">
      <div className="container">

        <div className="section-header">
          <span className="section-label">
            O desafio
          </span>

          <h2 className="section-title">
            Muitas empresas possuem dados.
            <br />
            <span className="gold">
              Poucas conseguem transformá-los em inteligência.
            </span>
          </h2>

          <p className="section-description">
            O problema nem sempre está na falta de informação.
            Muitas vezes está na dificuldade de organizar, analisar
            e utilizar essas informações para tomar decisões melhores.
          </p>
        </div>

        <div className="problem-grid">
          {problems.map((problem) => {
            const Icon = problem.icon;

            return (
              <article className="problem-card" key={problem.number}>

                <div className="problem-card-top">
                  <span className="problem-number">
                    {problem.number}
                  </span>

                  <div className="problem-icon">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>
                </div>

                <h3>{problem.title}</h3>

                <p>{problem.description}</p>

                <div className="problem-card-line" />

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}