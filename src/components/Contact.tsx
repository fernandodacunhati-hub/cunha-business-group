"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSending(true);
    setSent(false);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      company: formData.get("company"),
      role: formData.get("role"),
      whatsapp: formData.get("whatsapp"),
      email: formData.get("email"),
      segment: formData.get("segment"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Não foi possível enviar a mensagem.");
      }

      setSent(true);
      form.reset();
    } catch {
      setError(
        "Não foi possível enviar sua mensagem agora. Tente novamente ou entre em contato diretamente pelo WhatsApp."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contato" className="contact-section">
      <div className="container">
        <div className="contact-header">
          <div className="section-label">
            <span />
            ENTRE EM CONTATO
          </div>

          <div className="contact-heading">
            <h2>
              Vamos descobrir o que sua empresa
              <span> ainda não está vendo?</span>
            </h2>

            <p>
              Conte um pouco sobre sua empresa e sua operação. A partir dessas
              informações, podemos entender melhor o contexto e avaliar onde
              pode existir uma oportunidade.
            </p>
          </div>
        </div>

        <div className="contact-layout">
          <div className="contact-info">
            <div className="contact-info-card">
              <span className="contact-info-label">
                CUNHA BUSINESS GROUP
              </span>

              <h3>
                Uma conversa pode ser o primeiro passo para enxergar novas
                possibilidades.
              </h3>

              <p>
                Não é necessário saber exatamente qual é o problema. A
                primeira conversa serve justamente para entender o cenário.
              </p>

              <div className="contact-info-items">
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <Mail size={18} strokeWidth={1.5} />
                  </div>

                  <div>
                    <span>E-mail</span>
                    <strong>cunhabusinessgroup@gmail.com</strong>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <MessageCircle size={18} strokeWidth={1.5} />
                  </div>

                  <div>
                    <span>Atendimento</span>
                    <strong>WhatsApp</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-security">
              <ShieldCheck size={19} strokeWidth={1.5} />

              <div>
                <strong>Suas informações são tratadas com responsabilidade.</strong>
                <span>
                  Os dados enviados pelo formulário são utilizados apenas para
                  o contato inicial.
                </span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-header">
                <span>FALE CONOSCO</span>

                <p>
                  Preencha os dados abaixo para iniciar uma conversa.
                </p>
              </div>

              <div className="form-grid">
                <label className="form-field">
                  <span>Nome *</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Seu nome"
                    required
                  />
                </label>

                <label className="form-field">
                  <span>Empresa *</span>
                  <input
                    type="text"
                    name="company"
                    placeholder="Nome da empresa"
                    required
                  />
                </label>

                <label className="form-field">
                  <span>Cargo</span>
                  <input
                    type="text"
                    name="role"
                    placeholder="Seu cargo"
                  />
                </label>

                <label className="form-field">
                  <span>WhatsApp *</span>
                  <input
                    type="tel"
                    name="whatsapp"
                    placeholder="(00) 00000-0000"
                    required
                  />
                </label>

                <label className="form-field">
                  <span>E-mail *</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="seu@email.com"
                    required
                  />
                </label>

                <label className="form-field">
                  <span>Segmento</span>

                  <select name="segment">
                    <option value="">Selecione</option>
                    <option value="Distribuidor">Distribuidor</option>
                    <option value="Atacadista">Atacadista</option>
                    <option value="Varejista">Varejista</option>
                    <option value="Industria">Indústria</option>
                    <option value="Servicos">Serviços</option>
                    <option value="Outro">Outro</option>
                  </select>
                </label>

                <label className="form-field form-field-full">
                  <span>Mensagem *</span>

                  <textarea
                    name="message"
                    placeholder="Conte brevemente o que você gostaria de melhorar ou analisar na sua empresa."
                    rows={5}
                    required
                  />
                </label>
              </div>

              {sent && (
                <div className="form-message form-success">
                  <CheckCircle2 size={18} />

                  <span>
                    Mensagem enviada com sucesso. Entraremos em contato.
                  </span>
                </div>
              )}

              {error && (
                <div className="form-message form-error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary contact-submit"
                disabled={sending}
              >
                {sending ? "Enviando..." : "Enviar mensagem"}

                {!sending && <ArrowRight size={17} />}
              </button>

              <p className="contact-form-note">
                Ao enviar, você concorda em compartilhar essas informações
                para fins de contato comercial.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}