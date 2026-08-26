const differentials = [
  ["Tecnologia", "Visão tecnológica aplicada aos desafios reais da empresa."],
  ["Operação", "Entendimento dos processos que acontecem dentro do negócio."],
  ["Dados", "Informações transformadas em indicadores e evidências."],
  ["Estratégia", "Foco em encontrar oportunidades que possam gerar impacto."],
];

export default function Differentials() {
  return (
    <section className="section section-soft">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Por que a Cunha</span>

          <h2 className="section-title">
            Tecnologia sem perder a visão{" "}
            <span className="gold">do negócio.</span>
          </h2>
        </div>

        <div className="differentials-grid">
          {differentials.map(([title, text]) => (
            <div className="differential" key={title}>
              <div className="differential-icon">+</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}