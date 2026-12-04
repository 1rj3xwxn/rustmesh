/**
 * Reads site configuration rendered by Zola (config.toml + data/<lang>/site.toml).
 * Settings and copy stay in one place; JS never hard-codes them.
 */

/**
 * Parses the JSON config embedded in <script id="site-config">.
 * @returns {{
 *   brandName: string,
 *   whatsapp: { phone: string, defaultMessage: string },
 *   briefLabels: { greeting: string, name: string, email: string, project_type: string, budget: string, details: string },
 *   tracking: {
 *     googleAdsId: string,
 *     ga4Id: string,
 *     conversionLabels: { whatsappClick: string, leadFormSubmit: string }
 *   }
 * }} Frozen site configuration.
 */
function readSiteConfig() {
  const source = document.getElementById("site-config");
  return Object.freeze(JSON.parse(source ? source.textContent : "{}"));
}

export const siteConfig = readSiteConfig();
