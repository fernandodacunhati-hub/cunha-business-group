"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Database,
  TrendingUp,
} from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="hero">

      <div className="hero-grid" />

      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="container hero-container">

        <div className="hero-content">

          <div className="hero-label">
            <span className="hero-label-line" />
            INTELIGÊNCIA EMPRESARIAL
          </div>

          <h1>
            Transformamos{" "}
            <span>dados</span>{" "}
            em decisões.
          </h1>

          <p className="hero-subtitle">
            E decisões em resultados.
          </p>

          <p className="hero-description">
            A Cunha Business Group conecta dados, processos,
            tecnologia e operação para revelar oportunidades
            que podem passar despercebidas pela gestão.
          </p>

          <div className="hero-actions">

            <Link
              href="#contato"
              className="btn btn-primary hero-main-button"
            >
              Descubra oportunidades
              <ArrowRight size={17} />
            </Link>

            <Link
              href="#processo"
              className="btn btn-secondary"
            >
              Como trabalhamos
            </Link>

          </div>

          <div className="hero-note">
            <span />
            Tecnologia aplicada à realidade do negócio.
          </div>

        </div>

        <div className="hero-visual">

          <div className="data-panel">

            <div className="data-panel-header">

              <div>
                <span className="data-label">
                  VISÃO EMPRESARIAL
                </span>

                <strong>
                  Oportunidades identificadas
                </strong>
              </div>

              <div className="data-status">
                <span />
                ANÁLISE
              </div>

            </div>

            <div className="data-chart">

              <div className="chart-lines">
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="chart-bars">
                <div style={{ height: "38%" }} />
                <div style={{ height: "55%" }} />
                <div style={{ height: "47%" }} />
                <div style={{ height: "72%" }} />
                <div style={{ height: "64%" }} />
                <div style={{ height: "88%" }} />
                <div style={{ height: "78%" }} />
              </div>

              <div className="chart-line-path">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

            </div>

            <div className="data-metrics">

              <div className="metric">

                <div className="metric-icon">
                  <Database size={16} />
                </div>

                <div>
                  <span>Dados</span>
                  <strong>Estruturados</strong>
                </div>

              </div>

              <div className="metric">

                <div className="metric-icon">
                  <BarChart3 size={16} />
                </div>

                <div>
                  <span>Análise</span>
                  <strong>Inteligente</strong>
                </div>

              </div>

              <div className="metric">

                <div className="metric-icon">
                  <TrendingUp size={16} />
                </div>

                <div>
                  <span>Resultado</span>
                  <strong>Mensurável</strong>
                </div>

              </div>

            </div>

          </div>

          <div className="floating-card floating-card-top">
            <span>01</span>
            Dados
          </div>

          <div className="floating-card floating-card-bottom">
            <span>05</span>
            Resultado
          </div>

        </div>

      </div>

      <div className="hero-bottom">

        <div className="container hero-bottom-container">

          <span>
            TECNOLOGIA
          </span>

          <span>
            PROCESSOS
          </span>

          <span>
            DADOS
          </span>

          <span>
            OPERAÇÃO
          </span>

          <span>
            INTELIGÊNCIA
          </span>

        </div>

      </div>

    </section>
  );
}