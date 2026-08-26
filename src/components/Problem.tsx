const problems = [
  "Compras acima do necessário",
  "Estoque parado ou mal dimensionado",
  "Processos que consomem tempo e dinheiro",
  "Informações espalhadas em diferentes sistemas",
  "Fornecedores sem análise estratégica",
  "Decisões tomadas sem dados suficientes",
];

export default function Problem() {
  return (
    <section className="section section-soft">
      <div className="container">
        <div className="section-header">
          <span className="section-label">O problema</span>

          <h2 className="section-title">
            Sua empresa pode estar perdendo dinheiro{" "}
            <span className="gold">sem perceber.</span>
          </h2>

          <p className="section-description">
            Muitas oportunidades não aparecem diretamente no faturamento.
            Elas estão escondidas nos processos, compras, estoque,
            fornecedores e decisões do dia a dia.
          </p>
        </div>

        <div className="problem-grid">
          {problems.map((problem, index) => (
            <div className="problem-card" key={problem}>
              <span>0{index + 1}</span>
              <p>{problem}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}