export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-grid" />

      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-label">
            CUNHA BUSINESS GROUP
          </span>

          <h1>
            Transformamos dados em{" "}
            <span>decisões</span> e decisões em{" "}
            <span>resultados.</span>
          </h1>

          <p>
            Inteligência empresarial para identificar desperdícios,
            ineficiências e oportunidades que podem estar escondidas
            dentro da sua operação.
          </p>

          <div className="hero-actions">
            <a href="#contato" className="btn btn-primary">
              Fale conosco
            </a>

            <a href="#solucoes" className="btn btn-outline">
              Conheça nossa abordagem
            </a>
          </div>

          <div className="hero-bottom">
            <span>Dados</span>
            <i>→</i>
            <span>Análise</span>
            <i>→</i>
            <span>Oportunidades</span>
            <i>→</i>
            <span>Resultados</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="data-card main-card">
            <div className="card-top">
              <span>INTELLIGENCE</span>
              <span className="status">● ACTIVE</span>
            </div>

            <div className="chart">
              <div className="chart-line line-1" />
              <div className="chart-line line-2" />
              <div className="chart-line line-3" />
              <div className="chart-line line-4" />
            </div>

            <div className="metric">
              <small>OPPORTUNITY INDEX</small>
              <strong>ANALYSE</strong>
            </div>
          </div>

          <div className="floating-card floating-one">
            <strong>DATA</strong>
            <span>Informação</span>
          </div>

          <div className="floating-card floating-two">
            <strong>RESULT</strong>
            <span>Decisão</span>
          </div>
        </div>
      </div>
    </section>
  );
}