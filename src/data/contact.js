const phone = 5515997317272;

const defaultMessage =
  "Olá! Gostaria de obter mais informações sobre os imóveis disponíveis.";

export const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(defaultMessage)}`;
