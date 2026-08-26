export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <strong>CUNHA BUSINESS GROUP</strong>
          <span>Inteligência Empresarial</span>
        </div>

        <p>
          Transformamos dados em decisões e decisões em resultados.
        </p>

        <span className="copyright">
          © {new Date().getFullYear()} Cunha Business Group. Todos os
          direitos reservados.
        </span>
      </div>
    </footer>
  );
}