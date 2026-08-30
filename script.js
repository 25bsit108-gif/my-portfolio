// Mobile menu
const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("show");
});

// Dark mode
const darkModeButton = document.getElementById("darkMode");

darkModeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

// Contact form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    formMessage.textContent =
        "Thank you! Your message has been submitted.";

    contactForm.reset();
});