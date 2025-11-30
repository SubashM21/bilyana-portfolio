const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links li");

// Toggle Menu on Click
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    hamburger.classList.toggle("active"); // This triggers the "X" animation
});

// Close Menu when a link is clicked (Good for UX)
links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.classList.remove("active");
    });
});

// Fade-in Animation for Pages
document.addEventListener("DOMContentLoaded", () => {
    document.body.style.opacity = "1";
});