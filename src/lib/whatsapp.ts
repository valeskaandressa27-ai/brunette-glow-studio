export const WHATSAPP_NUMBER = "5561983505056";
export const WHATSAPP_MESSAGE = "Oi, vim pelo site e gostaria de agendar um horário";

export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;