export const WHATSAPP_NUMBER = "5511999999999"; // placeholder — update with real number
export const WHATSAPP_MESSAGE = "Oi, vim pelo site e gostaria de agendar um horário";

export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;