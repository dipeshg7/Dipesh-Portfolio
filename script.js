/* =========================================
   DIPESH G - PORTFOLIO JAVASCRIPT
   ========================================= */


/* ---------- MOBILE NAVIGATION ---------- */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


/* Close mobile menu after clicking a link */

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


/* ---------- TYPING ANIMATION ---------- */

const typingText = document.getElementById("typingText");

const roles = [
    "Aspiring Software Developer",
    "AI & ML Enthusiast",
    "Web Development Enthusiast",
    "Computer Science Graduate"
];

let roleIndex = 0;
let characterIndex = 0;

let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (deleting) {

        characterIndex--;

    } else {

        characterIndex++;

    }

    typingText.textContent =
        currentRole.substring(0, characterIndex);

    let delay = deleting ? 40 : 85;

    if (!deleting && characterIndex === currentRole.length) {

        deleting = true;

        delay = 1500;

    } else if (deleting && characterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        delay = 350;

    }

    setTimeout(typeEffect, delay);

}

if (typingText) {
    typeEffect();
}


/* ---------- SCROLL REVEAL ANIMATIONS ---------- */

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".about-main, " +
    ".info-card, " +
    ".timeline-item, " +
    ".experience-card, " +
    ".skill-card, " +
    ".project-card, " +
    ".publication-card, " +
    ".cert-card, " +
    ".contact-item, " +
    ".contact-message"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


/* ---------- ACTIVE NAVIGATION ---------- */

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) {
                return;
            }

            const currentId = entry.target.id;

            navItems.forEach((link) => {

                link.classList.toggle(     
                    "active",
                    link.getAttribute("href") === `#${currentId}`
                );

            });

        });

    },           

    {
        rootMargin: "-35% 0px -55% 0px"
    }

);

sections.forEach((section) => {
    sectionObserver.observe(section);
});


/* ---------- BACK TO TOP ---------- */

const backToTop = document.getElementById("backToTop");      

window.addEventListener("scroll", () => {

    if (window.scrollY > 450) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ---------- FOOTER YEAR ---------- */

document.getElementById("year").textContent =
    new Date().getFullYear();