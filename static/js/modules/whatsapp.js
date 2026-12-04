/**
 * WhatsApp contact channel.
 * Any element with [data-whatsapp] becomes a WhatsApp chat link.
 * Optional [data-whatsapp-message] overrides the prefilled message.
 * Every link that opens WhatsApp is reported, including plain wa.me links written in page content.
 */

const WHATSAPP_LINK_SELECTOR = 'a[href*="wa.me/"], a[href*="api.whatsapp.com/"], a[href^="whatsapp:"]';
const MIDDLE_MOUSE_BUTTON = 1;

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
 * Finds the WhatsApp link a click landed on, if any.
 * @param {MouseEvent} event - A click or auxclick event.
 * @returns {HTMLAnchorElement | null} The clicked WhatsApp link, or null.
 */
function findClickedWhatsAppLink(event) {
  return event.target instanceof Element ? event.target.closest(WHATSAPP_LINK_SELECTOR) : null;
}

/**
 * Reports every opening of a WhatsApp link: normal click, Enter key, Ctrl/Cmd-click and middle click.
 * @param {(source: string) => void} onContact - Called with the link's source label ("inline" for plain links).
 * @returns {void}
 */
function reportWhatsAppOpens(onContact) {
  const report = (event) => {
    const link = findClickedWhatsAppLink(event);
    if (link) onContact(link.dataset.whatsapp || "inline");
  };

  document.addEventListener("click", report);
  document.addEventListener("auxclick", (event) => {
    if (event.button === MIDDLE_MOUSE_BUTTON) report(event);
  });
}

/**
 * Wires every [data-whatsapp] element to open a WhatsApp chat, and reports all WhatsApp link opens.
 * @param {{ phone: string, defaultMessage: string }} whatsapp - WhatsApp settings.
 * @param {(source: string) => void} onContact - Called on every WhatsApp link open, with the element's source label.
 * @returns {void}
 */
export function initWhatsAppLinks(whatsapp, onContact) {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    const message = link.dataset.whatsappMessage || whatsapp.defaultMessage;
    link.href = buildWhatsAppUrl(whatsapp.phone, message);
    link.target = "_blank";
    link.rel = "noopener";
  });

  reportWhatsAppOpens(onContact);
}
