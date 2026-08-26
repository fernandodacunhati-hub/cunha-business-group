"use client";

import { FormEvent } from "react";

export default function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    alert(
      "Obrigado pelo contato. Em breve entraremos em contato com você."
    );
  }

  return (
    <section className="section section-soft" id="contato">
      <div className="container contact-grid">
        <div>
          <span className="section-label">Contato</span>

          <h2 className="section-title">
            Vamos conversar sobre o{" "}
            <span className="gold">seu negócio?</span>
          </h2>

          <p className="section-description">
            Conte um pouco sobre sua empresa e o que você gostaria de
            melhorar.
          </p>

          <div className="contact-info">
            <div>
              <strong>CUNHA BUSINESS GROUP</strong>
              <span>Inteligência Empresarial</span>
            </div>

            <div>
              <strong>Atendimento</strong>
              <span>Brasil e Uruguai</span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input placeholder="Nome" required />
            <input placeholder="Empresa" required />
          </div>

          <div className="form-row">
            <input placeholder="Cargo" />
            <input placeholder="WhatsApp" required />
          </div>

          <input
            type="email"
            placeholder="E-mail"
            required
          />

          <select defaultValue="">
            <option value="" disabled>
              Segmento da empresa
            </option>
            <option>Comércio</option>
            <option>Indústria</option>
            <option>Distribuição</option>
            <option>Atacado</option>
            <option>Varejo</option>
            <option>Outro</option>
          </select>

          <textarea
            placeholder="Como podemos ajudar?"
            rows={6}
          />

          <button type="submit" className="btn btn-primary">
            Enviar mensagem
          </button>
        </form>
      </div>
    </section>
  );
}