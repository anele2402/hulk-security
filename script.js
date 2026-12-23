(() => {
  "use strict";
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
  }

  const form = document.querySelector("#quote-form");
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const serviceField = form.elements.service;
    const requestedService = params.get("service");
    if (requestedService && serviceField) {
      const option = [...serviceField.options].find(o => o.text.toLowerCase() === requestedService.toLowerCase());
      if (option) serviceField.value = option.value;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const error = document.querySelector("#form-error");
      error.textContent = "";
      if (!form.reportValidity()) return;

      const name = form.elements.name.value.trim();
      const phone = form.elements.phone.value.trim();
      const email = form.elements.email.value.trim();
      const service = form.elements.service.value;
      const location = form.elements.location.value.trim();
      const message = form.elements.message.value.trim();

      // Accept common South African local and +27 phone formats; reject implausible lengths.
      const digits = phone.replace(/\D/g, "");
      const validPhone = /^(0\d{9}|27\d{9})$/.test(digits);
      if (!validPhone) {
        error.textContent = "Please enter a valid South African phone number, for example 082 123 4567.";
        form.elements.phone.focus();
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error.textContent = "Please enter a valid email address.";
        form.elements.email.focus();
        return;
      }

      const lines = [
        "Hello The Hulk Security Services, I would like to request a quotation.",
        "",
        `Full name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email || "Not provided"}`,
        `Service required: ${service}`,
        `Property location: ${location}`,
        `Message: ${message || "Not provided"}`
      ];
      const whatsappUrl = "https://wa.me/27829521178?text=" + encodeURIComponent(lines.join("\n"));
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }
})();
