// Wall Street Decoded — small site behaviors
document.documentElement.classList.add("js");

// Mobile nav
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");
if (nav && toggle) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

// Lightbox for result images
const box = document.createElement("div");
box.className = "lightbox";
box.innerHTML = '<button class="lightbox__close" aria-label="Close">&times;</button><img alt="">';
document.body.appendChild(box);
const boxImg = box.querySelector("img");
document.querySelectorAll("[data-zoom]").forEach((el) => {
  el.addEventListener("click", () => {
    const img = el.querySelector("img");
    boxImg.src = el.getAttribute("data-zoom") || img.currentSrc || img.src;
    boxImg.alt = img.alt;
    box.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});
const closeBox = () => { box.classList.remove("open"); document.body.style.overflow = ""; boxImg.src = ""; };
box.addEventListener("click", closeBox);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeBox(); });

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
