/**
 * Entry point: connects configuration, UI modules and analytics.
 */

import { siteConfig } from "./config.js";
import { initAnalytics, trackConversion, trackEvent } from "./modules/analytics.js";
import { initWhatsAppLinks } from "./modules/whatsapp.js";
import { initLeadForm } from "./modules/lead-form.js";
import { initNavigation } from "./modules/navigation.js";
import { initReveal } from "./modules/reveal.js";

const { whatsapp, briefLabels, tracking } = siteConfig;

/**
 * Records a WhatsApp click as a lead.
 * @param {string} source - Where on the page the click came from, e.g. "hero".
 * @returns {void}
 */
function reportWhatsAppLead(source) {
  trackEvent("whatsapp_click", { source });
  trackConversion(tracking.googleAdsId, tracking.conversionLabels.whatsappClick);
}

/**
 * Records a submitted project brief as a lead.
 * @returns {void}
 */
function reportFormLead() {
  trackEvent("generate_lead", { source: "brief_form" });
  trackConversion(tracking.googleAdsId, tracking.conversionLabels.leadFormSubmit);
}

/**
 * Writes the current year into every [data-current-year] element.
 * @returns {void}
 */
function renderCurrentYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-current-year]").forEach((el) => (el.textContent = year));
}

initAnalytics(tracking);
initWhatsAppLinks(whatsapp, reportWhatsAppLead);
initLeadForm(document.querySelector("#brief-form"), { phone: whatsapp.phone, labels: briefLabels }, reportFormLead);
initNavigation();
initReveal();
renderCurrentYear();
