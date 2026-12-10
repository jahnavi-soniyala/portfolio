// Typing effect

const roles = [
const roles = [
    "Full Stack Software Engineer",
    "Java & Spring Boot Developer",
    "React.js Frontend Developer",
    "Python & Flask Developer",
    "AI & Machine Learning Enthusiast",
    "Generative AI & Agentic AI Explorer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        typingElement.textContent =
            currentRole.substring(0, charIndex--);
    } else {
        typingElement.textContent =
            currentRole.substring(0, charIndex++);
    }

    let delay = deleting ? 50 : 100;

    if (!deleting && charIndex > currentRole.length) {
        deleting = true;
        delay = 1200;
    }

    if (deleting && charIndex < 0) {
        deleting = false;
        charIndex = 0;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
    }

    setTimeout(typeEffect, delay);
}

document.addEventListener("DOMContentLoaded", typeEffect);


// Fade-in animation
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".fade-in").forEach(section => {
    observer.observe(section);
});

const text = "Java Developer | Backend Developer | AI & Cloud Enthusiast";
let index = 0;
function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}
window.onload = typeEffect;
// Add animation when project cards appear
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".project-card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    setTimeout(() => {
      card.style.transition = "all 0.6s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 300);
  });
});

// Fade-in on scroll
const faders = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.8;
  faders.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('visible');
    }
  });
});
