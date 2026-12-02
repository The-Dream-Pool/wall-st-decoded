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

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Headline word-by-word reveal
document.querySelectorAll("[data-split]").forEach((h) => {
  if (reduced) return;
  let i = 0;
  const wrap = (node) => {
    const w = document.createElement("span");
    w.className = "word";
    w.style.animationDelay = (0.15 + i++ * 0.07) + "s";
    return w;
  };
  [...h.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
        const w = wrap(); w.textContent = part; frag.appendChild(w);
      });
      h.replaceChild(frag, n);
    } else if (n.nodeType === 1) {
      const w = wrap(); h.replaceChild(w, n); w.appendChild(n);
    }
  });
});

// Count-up stats
const counters = document.querySelectorAll("[data-count]");
const runCount = (el) => {
  const end = +el.dataset.count, suffix = el.dataset.suffix || "", dur = 1600, t0 = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(end * e).toLocaleString() + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
if (reduced || !("IntersectionObserver" in window)) {
  counters.forEach((el) => { el.textContent = (+el.dataset.count).toLocaleString() + (el.dataset.suffix || ""); });
} else {
  const co = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); } }), { threshold: 0.6 });
  counters.forEach((el) => co.observe(el));
}

// Cursor spotlight on feature cards
document.querySelectorAll(".feature").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
});

// Scroll progress bar
const bar = document.createElement("div");
bar.className = "progress";
document.body.appendChild(bar);
const onScroll = () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")";
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();
