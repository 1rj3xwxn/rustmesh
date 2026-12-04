/**
 * Project brief form.
 * A static site has no backend, so the brief is turned into a WhatsApp message.
 */

import { buildWhatsAppUrl } from "./whatsapp.js";

/**
 * Turns the form fields into a readable project brief in the page language.
 * @param {FormData} data - Submitted form data.
 * @param {{ greeting: string, name: string, email: string, project_type: string, budget: string, details: string }} labels - Localized field labels.
 * @returns {string} Multi-line message ready to send.
 */
function composeBrief(data, labels) {
  const lines = [
    labels.greeting,
    "",
    `${labels.name}: ${data.get("name")}`,
    `${labels.email}: ${data.get("email")}`,
    `${labels.project_type}: ${data.get("projectType")}`,
    `${labels.budget}: ${data.get("budget")}`,
  ];
  const details = String(data.get("details") || "").trim();
  if (details) lines.push("", `${labels.details}: ${details}`);
  return lines.join("\n");
}

/**
 * Handles the brief form: validates, opens WhatsApp, reports the lead.
 * @param {HTMLFormElement | null} form - The brief form element.
 * @param {{ phone: string, labels: object }} options - WhatsApp number and localized labels.
 * @param {() => void} onSubmit - Called after a valid submission.
 * @returns {void}
 */
export function initLeadForm(form, { phone, labels }, onSubmit) {
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const brief = composeBrief(new FormData(form), labels);
    window.open(buildWhatsAppUrl(phone, brief), "_blank", "noopener");
    onSubmit();
    form.reset();
  });
}
