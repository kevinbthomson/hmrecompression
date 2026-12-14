const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
const closeButton = document.querySelector(".menu-close");
const backdrop = document.querySelector(".nav-backdrop");
const mobileQuery = window.matchMedia("(max-width: 900px)");

if (toggle && nav && closeButton && backdrop) {
  const setOpen = (open) => {
    const mobile = mobileQuery.matches;
    const isOpen = mobile && open;

    nav.classList.toggle("is-open", isOpen);
    backdrop.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

    if (mobile && !isOpen) nav.setAttribute("inert", "");
    else nav.removeAttribute("inert");

    if (isOpen) closeButton.focus();
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  closeButton.addEventListener("click", () => {
    setOpen(false);
    toggle.focus();
  });

  backdrop.addEventListener("click", () => {
    setOpen(false);
    toggle.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (!nav.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      setOpen(false);
      toggle.focus();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = [...nav.querySelectorAll("a, button")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  mobileQuery.addEventListener("change", () => setOpen(false));
  setOpen(false);
}
