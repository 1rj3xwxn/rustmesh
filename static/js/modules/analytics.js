/**
 * Analytics adapter.
 * Wraps Google tag (gtag.js) so the rest of the site never talks to Google directly.
 * Swapping to another provider only requires changing this file.
 */

let isEnabled = false;

/**
 * Loads gtag.js and configures Google Ads / GA4 if any ID is provided.
 * @param {{ googleAdsId: string, ga4Id: string }} tracking - Tracking IDs from site config.
 * @returns {void}
 */
export function initAnalytics(tracking) {
  const tagIds = [tracking.googleAdsId, tracking.ga4Id].filter(Boolean);
  if (tagIds.length === 0) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${tagIds[0]}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  tagIds.forEach((id) => window.gtag("config", id));

  isEnabled = true;
}

/**
 * Sends a named event (shows up in GA4 and can be imported into Google Ads).
 * @param {string} eventName - Event name, e.g. "whatsapp_click".
 * @param {Record<string, string>} [params] - Extra event parameters.
 * @returns {void}
 */
export function trackEvent(eventName, params = {}) {
  if (!isEnabled) return;
  window.gtag("event", eventName, params);
}

/**
 * Reports a Google Ads conversion.
 * @param {string} googleAdsId - Google Ads tag ID, e.g. "AW-123456789".
 * @param {string} label - Conversion label for the specific goal.
 * @returns {void}
 */
export function trackConversion(googleAdsId, label) {
  if (!isEnabled || !googleAdsId || !label) return;
  window.gtag("event", "conversion", { send_to: `${googleAdsId}/${label}` });
}
