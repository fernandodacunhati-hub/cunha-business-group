const industries = [
  "Distribuidores",
  "Atacadistas",
  "Varejistas",
  "Indústrias",
  "Empresas com estoque",
  "Operações complexas",
];

export default function Industries() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Para quem</span>

          <h2 className="section-title">
            Empresas que querem{" "}
            <span className="gold">decidir melhor.</span>
          </h2>
        </div>

        <div className="industries-grid">
          {industries.map((industry) => (
            <div className="industry" key={industry}>
              <span>◆</span>
              {industry}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}