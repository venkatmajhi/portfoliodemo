/* =====================================
   DARK / LIGHT THEME
===================================== */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme

document.documentElement.setAttribute(
    "data-theme",
    savedTheme === "dark" ? "dark" : "light"
);


// Update theme icon

function updateThemeIcon() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Initial theme setup

updateThemeIcon();


// Theme toggle event

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";


    document.documentElement.setAttribute(
        "data-theme",
        newTheme
    );


    // Remember selected theme

    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeIcon();

});



/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navItems = document.querySelectorAll(".nav-links a");


// Toggle navigation

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active");

    const isExpanded =
        menuToggle.classList.contains("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isExpanded)
    );

    menuToggle.setAttribute(
        "aria-label",
        isExpanded
            ? "Close navigation menu"
            : "Open navigation menu"
    );

});


// Close navigation after clicking a link

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        closeMobileMenu();

    });

});


// Close menu function

function closeMobileMenu() {

    navLinks.classList.remove("active");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

}


// Close menu with Escape

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeMobileMenu();

    }

});



/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// Respect reduced motion preference

if (prefersReducedMotion.matches) {

    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

} else {

    const observerOptions = {

        threshold: 0.12,

        rootMargin: "0px 0px -40px 0px"

    };


    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        observerOptions

    );


    // Observe elements

    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

}



/* =====================================
   CLOSE MENU ON WINDOW RESIZE
===================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 700) {

        closeMobileMenu();

    }

});