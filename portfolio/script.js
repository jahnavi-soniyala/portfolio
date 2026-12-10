
// ======================================
// TYPING ANIMATION
// ======================================

const roles = [
    "Full-Stack Software Engineer",
    "React.js Frontend Developer",
    "Java & Spring Boot Developer",
    "Python & Flask Developer",
    "AI & Machine Learning Enthusiast",
    "Generative AI & Agentic AI Explorer"
];

const typingElement = document.getElementById("typing");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, charIndex);

    let delay = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        delay = 1500;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
    }

    setTimeout(typeEffect, delay);
}

if (typingElement) {
    typeEffect();
}


// ======================================
// SCROLL FADE-IN ANIMATION
// ======================================

document.documentElement.classList.add("js-enabled");

const sections = document.querySelectorAll(".fade-in");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    sections.forEach(section => {
        observer.observe(section);
    });

} else {

    sections.forEach(section => {
        section.classList.add("visible");
    });

}
