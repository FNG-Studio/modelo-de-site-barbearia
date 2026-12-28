// =================================
// VÉRTICE BARBER STUDIO
// FUNCIONALIDADES
// =================================

// MENU MOBILE

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// FECHAR MENU AO CLICAR EM UM LINK

const links = document.querySelectorAll(".nav-links a");

links.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// ATUALIZAR ANO AUTOMATICAMENTE

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();

// ANIMAÇÕES AO ROLAR A PÁGINA

const elements = document.querySelectorAll(
    ".about-text, .about-image, .service-card, .section-heading, .gallery-grid img, .experience-item"
);

elements.forEach((element) => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

elements.forEach((element) => {
    observer.observe(element);
});