const services = [
  {
    number: "01",
    title: "Inteligência Empresarial",
    text: "Transformamos informações da operação em uma visão mais clara para apoiar decisões.",
  },
  {
    number: "02",
    title: "Análise de Dados",
    text: "Identificamos padrões, desvios e oportunidades que podem passar despercebidos.",
  },
  {
    number: "03",
    title: "Compras e Fornecedores",
    text: "Analisamos compras, preços, fornecedores e oportunidades de negociação.",
  },
  {
    number: "04",
    title: "Estoque",
    text: "Buscamos oportunidades relacionadas a excesso, ruptura, giro e capital parado.",
  },
  {
    number: "05",
    title: "Processos",
    text: "Mapeamos processos para identificar gargalos, retrabalho e ineficiências.",
  },
  {
    number: "06",
    title: "Tecnologia e IA",
    text: "Utilizamos tecnologia e inteligência artificial como ferramentas para ampliar a análise.",
  },
];

export default function Services() {
  return (
    <section className="section" id="solucoes">
      <div className="container">
        <div className="section-header">
          <span className="section-label">O que fazemos</span>

          <h2 className="section-title">
            Inteligência aplicada à{" "}
            <span className="gold">operação.</span>
          </h2>

          <p className="section-description">
            Não somos apenas uma empresa de software. Conectamos tecnologia,
            dados, processos e operação para encontrar oportunidades.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>

              <h3>{service.title}</h3>

              <p>{service.text}</p>

              <div className="service-arrow">↗</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}