// ==========================================
// Typing Text Animation for Hero Section
// ==========================================
const roles = [
    "Python Developer",
    "AI & Data Science Student",
    "Data Analyst",
    "Machine Learning Enthusiast"
];

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;
const typingText = document.getElementById("typing-text");

function typeRole() {
    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, characterIndex - 1);
        characterIndex--;
    } else {
        typingText.textContent = currentRole.substring(0, characterIndex + 1);
        characterIndex++;
    }

    let typingSpeed = isDeleting ? 40 : 90;

    if (!isDeleting && characterIndex === currentRole.length) {
        typingSpeed = 1800; // Pause when word is completely typed
        isDeleting = true;
    } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400; // Pause before typing next word
    }

    setTimeout(typeRole, typingSpeed);
}

// Start typing effect on load
document.addEventListener("DOMContentLoaded", () => {
    typeRole();
    initMobileNav();
    initScrollSpy();
    initScrollReveal();
    initBackToTop();
    initContactForm();
});

// ==========================================
// Mobile Navigation Toggle
// ==========================================
function initMobileNav() {
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");

    if (!mobileMenuBtn || !navLinks) return;

    mobileMenuBtn.addEventListener("click", () => {
        mobileMenuBtn.classList.toggle("active");
        navLinks.classList.toggle("open");
    });

    // Close mobile menu when a nav link is clicked
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenuBtn.classList.remove("active");
            navLinks.classList.remove("open");
        });
    });
}

// ==========================================
// Scroll Spy - Highlight Active Nav Link
// ==========================================
function initScrollSpy() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute("id");

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    });
}

// ==========================================
// Scroll Reveal Animation (Intersection Observer)
// ==========================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add("active"));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                obs.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
}

// ==========================================
// Back to Top Button
// ==========================================
function initBackToTop() {
    const backToTopBtn = document.getElementById("back-to-top");
    if (!backToTopBtn) return;

    window.addEventListener("scroll", () => {
        if (window.pageYOffset > 400) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ==========================================
// Contact Form Feedback Handler
// ==========================================
function initContactForm() {
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (!contactForm) return;

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            if (formStatus) {
                formStatus.textContent = "Please fill in all required fields.";
                formStatus.className = "form-status error";
            }
            return;
        }

        // Generate mailto link for direct sending
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        window.location.href = `mailto:naveenkarthick130@gmail.com?subject=${subject}&body=${body}`;

        if (formStatus) {
            formStatus.textContent = "Opening your email client... Thank you for reaching out!";
            formStatus.className = "form-status success";
        }
        contactForm.reset();
    });
}
