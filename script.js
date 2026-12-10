// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("show");

    const isOpen = navMenu.classList.contains("show");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a link
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// =========================
// SCROLL EFFECTS
// (active link, header shadow, back to top)
// =========================

const sections = document.querySelectorAll("main section[id]");
const header = document.querySelector(".header");
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    // Active link
    let current = "home";

    sections.forEach(function (section) {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });

    // Header shadow
    header.classList.toggle("scrolled", window.scrollY > 50);

    // Back to top button
    backToTop.classList.toggle("show", window.scrollY > 600);
});

backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


// =========================
// SCROLL REVEAL (STEP 8)
// =========================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-intro, .about-grid, .works-grid, " +
    ".works-note, .gallery-filters, .gallery-grid, .contact-wrapper"
);

revealElements.forEach(el => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));


// =========================
// SKILL BAR ANIMATION
// =========================

const skillBars = document.querySelectorAll(".skill-progress");

const skillObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("animate");
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));


// =========================
// GALLERY FILTER
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(function (item) {
            const match = filter === "all" || item.dataset.category === filter;
            item.classList.toggle("hide", !match);
        });
    });
});


// =========================
// GALLERY VIDEO (hover / tap to play)
// =========================

document.querySelectorAll(".gallery-item video").forEach(function (video) {
    const item = video.parentElement;

    item.addEventListener("mouseenter", () => video.play());
    item.addEventListener("mouseleave", () => video.pause());
    item.addEventListener("click", () => video.paused ? video.play() : video.pause());
});


// =========================
// LIGHTBOX
// =========================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.getElementById("lightbox-close");

document.querySelectorAll(".gallery-item img").forEach(function (img) {
    img.addEventListener("click", function () {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add("open");
    });
});

function closeLightbox() {
    lightbox.classList.remove("open");
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
});


// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

// Tukar kepada email sebenar anda
const myEmail = "taibdanial5516@gmail.com";

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;

    window.location.href =
        "mailto:" + myEmail +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    formStatus.textContent = "Opening your email app... Thank you for reaching out!";
    contactForm.reset();
});


// =========================
// AUTOMATIC COPYRIGHT YEAR
// =========================

document.getElementById("year").textContent = new Date().getFullYear();

console.log("Welcome to Danial Taib's Portfolio!");