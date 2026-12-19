const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -32px 0px" });

  document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    mainNav.classList.remove("is-open");
  }
});

const arrivalInput = document.querySelector("#arrival");
const departureInput = document.querySelector("#departure");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
arrivalInput.min = localToday;
departureInput.min = localToday;

arrivalInput.addEventListener("change", () => {
  departureInput.min = arrivalInput.value || localToday;
  if (departureInput.value && departureInput.value <= arrivalInput.value) {
    departureInput.value = "";
  }
});

document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const error = document.querySelector("#form-error");
  const arrival = arrivalInput.value;
  const departure = departureInput.value;

  if (departure <= arrival) {
    error.hidden = false;
    departureInput.focus();
    return;
  }

  error.hidden = true;
  const guests = document.querySelector("#guests").value;
  const message = `Hola, quiero consultar disponibilidad en Antemavida. Llegada: ${arrival}. Salida: ${departure}. Personas: ${guests}. ¿Qué opciones y tarifas tienen?`;
  window.open(`https://wa.me/56928200533?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
