// Replace with your real contact details.
export const site = {
  name: "Bhatkanti Adventures",
  whatsapp: "910000000000", // country code + number, digits only
  email: "hello@example.com",
  instagram: "https://instagram.com/bhatkanti_adventures",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
