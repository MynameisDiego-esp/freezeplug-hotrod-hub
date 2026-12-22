// Datos de la marca y de contacto en un solo lugar.
// Cambia aquí el dominio, correo, teléfono o WhatsApp y se actualiza todo el sitio.
// El dominio (SITE.url) se usa en canonical, Open Graph y sitemap.xml.

export const SITE = {
  name: "PROKAR",
  legalName: "PROKAR – Tapones Monobloque",
  url: "https://prokar.mx", // TODO: confirmar dominio final en Hostinger
  slogan: "Tapones de congelación monobloque para motores de alto rendimiento",
};

export const CONTACT = {
  // TODO: confirmar el correo correcto (antes había 3 distintos en el sitio)
  email: "prokarplugs@gmail.com",
  // TODO: poner número real. Formato internacional sin "+", espacios ni guiones. Ej: 5215512345678
  whatsapp: "",
  // TODO: teléfono visible en el sitio. Vacío = no se muestra.
  phoneDisplay: "",
  // TODO: dirección o ciudad. Vacío = no se muestra.
  address: "",
  whatsappMessage: "¡Hola! Me interesan los tapones de congelación de PROKAR.",
};

export const whatsappUrl = (message: string = CONTACT.whatsappMessage) =>
  CONTACT.whatsapp
    ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`
    : null;

export const mailtoUrl = (subject: string, body: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
