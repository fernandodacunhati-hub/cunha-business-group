const steps = [
  ["01", "Dados", "Coletamos as informações relevantes da empresa."],
  ["02", "Análise", "Organizamos e analisamos os dados."],
  ["03", "Oportunidades", "Identificamos problemas e possibilidades."],
  ["04", "Decisão", "Apresentamos informações para apoiar decisões."],
  ["05", "Resultado", "Acompanhamos os efeitos das decisões tomadas."],
];

export default function Process() {
  return (
    <section className="section section-soft" id="processo">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Nossa abordagem</span>

          <h2 className="section-title">
            Do dado ao{" "}
            <span className="gold">resultado.</span>
          </h2>
        </div>

        <div className="process">
          {steps.map(([number, title, text]) => (
            <div className="process-step" key={number}>
              <span className="process-number">{number}</span>

              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}