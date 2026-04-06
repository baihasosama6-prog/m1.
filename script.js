const menuButton = document.querySelector("[data-menu-button]");
const mobilePanel = document.querySelector("[data-mobile-panel]");
const mobileOverlay = document.querySelector("[data-mobile-overlay]");
const mobileLinks = document.querySelectorAll("[data-mobile-link]");
const yearNode = document.querySelector("[data-year]");
const contactForm = document.querySelector("#contact-form");

function closeMenu() {
  mobilePanel?.classList.remove("is-open");
  mobileOverlay?.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

function openMenu() {
  mobilePanel?.classList.add("is-open");
  mobileOverlay?.classList.add("is-open");
  menuButton?.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

menuButton?.addEventListener("click", () => {
  const isOpen = mobilePanel?.classList.contains("is-open");
  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
});

mobileOverlay?.addEventListener("click", closeMenu);
mobileLinks.forEach((link) => link.addEventListener("click", closeMenu));

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    window.alert("شكراً لتواصلك معنا. سنرد عليك قريباً.");
    contactForm.reset();
  });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
