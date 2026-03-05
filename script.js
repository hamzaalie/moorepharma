// Mobile Navigation Toggle
document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector("#main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            const isOpen = mainNav.classList.toggle("open");
            menuToggle.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        // Close menu when clicking a nav link (mobile)
        const navLinks = mainNav.querySelectorAll(".nav-link");
        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                if (window.innerWidth <= 768) {
                    mainNav.classList.remove("open");
                    menuToggle.classList.remove("active");
                    menuToggle.setAttribute("aria-expanded", "false");
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener("click", function (e) {
            if (
                window.innerWidth <= 768 &&
                mainNav.classList.contains("open") &&
                !mainNav.contains(e.target) &&
                !menuToggle.contains(e.target)
            ) {
                mainNav.classList.remove("open");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }
});
