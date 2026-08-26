"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phone = "5553999298916";

  const message = encodeURIComponent(
    "Olá, gostaria de conhecer melhor a Cunha Business Group."
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
      aria-label="Falar com a Cunha Business Group pelo WhatsApp"
    >
      <MessageCircle size={23} strokeWidth={1.8} />

      <span>Fale conosco</span>
    </a>
  );
}