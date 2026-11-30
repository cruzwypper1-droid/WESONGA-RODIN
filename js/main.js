// GreenHarvest Initiative - small interactions shared by all pages.

// Mobile navigation: open and close the menu when the button is pressed.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const menuIsOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", menuIsOpen);
    menuButton.textContent = menuIsOpen ? "✕" : "☰";
  });
}

// Keep the copyright year current without editing every page each January.
const yearElement = document.querySelector("#year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// These demo forms show a friendly message, but do not send or save information.
// Connect the form to a backend or form service when you are ready to receive entries.
const demoForms = document.querySelectorAll("[data-demo-form]");

demoForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const feedback = form.querySelector(".form-feedback");
    if (feedback) {
      feedback.textContent =
        "Thank you! This demo form is working on the page, but it is not connected to receive submissions yet.";
    }

    form.reset();
  });
});
