console.log("✅ script loaded");

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const navbar = document.querySelector(".navbar");

//Toggle mobile menu
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active");
});

//Close menu when clicking new link (mobile)
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
  });
});

// Navbar background on scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Active link Highlight on scroll
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 80;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Hero Slider
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      if (i === index) slide.classList.add("active");
    });
  }

  // Initial slide
  showSlide(currentSlide);

  // Auto change every 3 seconds
  setInterval(() => {
    currentSlide++;
    if (currentSlide >= slides.length) currentSlide = 0;
    showSlide(currentSlide);
  }, 3000);
});

// Animate skill bars only once when visible
const progressBars = document.querySelectorAll(".progress");
let skillsAnimated = false;
function animateProgress() {
  progressBars.forEach((bar) => {
    const finalWidth = bar.getAttribute("data-width");
    bar.style.width = finalWidth;
  });
}

window.addEventListener("scroll", () => {
  const skillsSection = document.querySelector(".skills");
  const sectionTop = skillsSection.getBoundingClientRect().top;
  const triggerPoint = window.innerHeight - 150;

  if (!skillsAnimated && sectionTop < triggerPoint) {
    skillsAnimated = true;
    animateProgress();
  }
});

// Blog Section Scroll Animation
const blogCards = document.querySelectorAll(".blog-card");

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;
  blogCards.forEach((card) => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < triggerBottom) {
      card.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Freelance Section Scroll Animation
const statCards = document.querySelectorAll(".stat-card");
const freelanceContent = document.querySelector(".freelance-content");

function showFreelanceOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  statCards.forEach((card, index) => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < triggerBottom) {
      setTimeout(() => card.classList.add("show"), index * 150);
    }
  });

  const contentTop = freelanceContent.getBoundingClientRect().top;
  if (contentTop < triggerBottom) {
    setTimeout(() => freelanceContent.classList.add("show"), 600);
  }
}

window.addEventListener("scroll", showFreelanceOnScroll);
showFreelanceOnScroll();
