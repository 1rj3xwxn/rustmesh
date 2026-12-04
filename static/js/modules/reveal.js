/**
 * Fades elements in as they scroll into view.
 * Elements opt in with the [data-reveal] attribute.
 */

/**
 * Starts observing all [data-reveal] elements.
 * Without IntersectionObserver support, everything is shown immediately.
 * @returns {void}
 */
export function initReveal() {
  const targets = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}
