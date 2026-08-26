export default function WhatsAppButton() {
  const phone = "5553999298916";

  return (
    <a
      href={`https://wa.me/${phone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp"
      aria-label="Falar pelo WhatsApp"
    >
      <span>WhatsApp</span>
    </a>
  );
}