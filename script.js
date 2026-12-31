// Mobile Navigation Menu

function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}

// Contact Button Interaction

function contactMessage() {
    const message = document.getElementById("contactMessage");

    message.innerText = "Thanks for your interest! Let's build something amazing. ✨";
}

// Close mobile menu after clicking a link

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navLinks").classList.remove("active");
    });
});

// Reveal sections when scrolling

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".service-card, .about-box").forEach(function(element) {
    element.classList.add("reveal");
    observer.observe(element);
});
