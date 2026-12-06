/**
 * Header behaviour: elevated style on scroll and the mobile menu toggle.
 */

/**
 * Adds a shadow to the header once the page is scrolled.
 * @param {HTMLElement | null} header - The site header.
 * @returns {void}
 */
function elevateOnScroll(header) {
  if (!header) return;
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/**
 * Opens/closes the mobile menu and closes it after a link is chosen.
 * @param {HTMLButtonElement | null} toggle - The hamburger button.
 * @param {HTMLElement | null} menu - The navigation menu.
 * @returns {void}
 */
function setupMobileMenu(toggle, menu) {
  if (!toggle || !menu) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
}

/**
 * Closes the language menu when the visitor clicks outside it.
 * @param {HTMLDetailsElement | null} menu - The language dropdown.
 * @returns {void}
 */
function setupLanguageMenu(menu) {
  if (!menu) return;
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) menu.removeAttribute("open");
  });
}

/**
 * Initialises all header behaviour.
 * @returns {void}
 */
export function initNavigation() {
  elevateOnScroll(document.querySelector(".site-header"));
  setupMobileMenu(document.querySelector(".nav-toggle"), document.querySelector(".nav"));
  setupLanguageMenu(document.querySelector(".lang-menu"));
}
