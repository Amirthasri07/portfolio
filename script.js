// document.querySelectorAll('nav a').forEach(link => {
//   link.addEventListener('click', e => {
//     e.preventDefault();
//     document.querySelector(link.getAttribute('href'))
//       .scrollIntoView({ behavior: 'smooth' });
//   });
// });
/* =========================
   SMOOTH SCROLL
========================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* =========================
   ACTIVE NAV LINK ON SCROLL
========================= */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

/* =========================
   STICKY HEADER SHADOW
========================= */
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

/* =========================
   SCROLL REVEAL ANIMATION
========================= */
const revealElements = document.querySelectorAll(
  ".hero-text, .hero-img, .about-img, .about-text, .skill-card, .project-card, .contact-box"
);

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("reveal");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* =========================
   PROJECT CARD HOVER (EXTRA SMOOTH)
========================= */
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-12px)";
    card.style.boxShadow = "0 15px 30px rgba(124,124,255,0.35)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "none";
  });
});

/* =========================
   CONTACT FORM (BASIC)
   (EmailJS READY)
========================= */
// const form = document.querySelector("form");

// if (form) {
//   form.addEventListener("submit", e => {
//     e.preventDefault();

//     const name = form.querySelector('input[type="text"]').value.trim();
//     const email = form.querySelector('input[type="email"]').value.trim();
//     const message = form.querySelector("textarea").value.trim();

//     if (!name || !email || !message) {
//       alert("Please fill all fields");
//       return;
//     }

//     // For now (replace with EmailJS)
//     alert("Message sent successfully!");
//     form.reset();
//   });
// }
/* =========================
   EMAILJS CONTACT FORM
========================= */
const contactForm = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    statusText.textContent = "Sending...";
    statusText.style.color = "#7c7cff";

    emailjs.sendForm(
      "SERVICE_ID",
      "TEMPLATE_ID",
      this
    ).then(() => {
        statusText.textContent = "Message sent successfully ✔";
        statusText.style.color = "lime";
        contactForm.reset();
      },
      () => {
        statusText.textContent = "Failed to send message ❌";
        statusText.style.color = "red";
      }
    );
  });
}
/* =========================
   DARK / LIGHT TOGGLE
========================= */
const toggleBtn = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "🌙";
  }
});
