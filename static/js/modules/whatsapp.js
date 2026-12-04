/**
 * WhatsApp contact channel.
 * Any element with [data-whatsapp] becomes a WhatsApp chat link.
 * Optional [data-whatsapp-message] overrides the prefilled message.
 */

/**
 * Builds a wa.me deep link with a prefilled message.
 * @param {string} phone - Phone number in international format, digits only.
 * @param {string} message - Text to prefill in the chat.
 * @returns {string} The WhatsApp chat URL.
 */
export function buildWhatsAppUrl(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Wires every [data-whatsapp] element to open a WhatsApp chat.
 * @param {{ phone: string, defaultMessage: string }} whatsapp - WhatsApp settings.
 * @param {(source: string) => void} onContact - Called on every click, with the element's source label.
 * @returns {void}
 */
export function initWhatsAppLinks(whatsapp, onContact) {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    const message = link.dataset.whatsappMessage || whatsapp.defaultMessage;
    link.href = buildWhatsAppUrl(whatsapp.phone, message);
    link.target = "_blank";
    link.rel = "noopener";
    link.addEventListener("click", () => onContact(link.dataset.whatsapp || "unknown"));
  });
}
