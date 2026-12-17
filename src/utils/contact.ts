export const WHATSAPP_NUMBER = "94741940325";
export const PHONE_NUMBER = "+94741940325";
export const PHONE_DISPLAY = "074 194 0325";

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const telLink = () => `tel:${PHONE_NUMBER}`;
