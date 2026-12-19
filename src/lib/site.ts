// Contact details and the site address come from public/content.json ("site").
import content from "../../public/content.json";

export const site = content.site;

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
