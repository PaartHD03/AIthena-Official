/* =========================================================
   AIthena — Editable Data Architecture
   Update content below without touching index.html.
   ========================================================= */

const PROJECTS = [
  {
    title: "CampusFlora AI",
    status: "Live",
    featured: true,
    description:
      "AI-cataloged campus biodiversity platform for ITM Kharghar. Uses an offline local vision pipeline to generate structured botanical profiles and printable QR tags backed by a zero-latency static web app.",
    tags: ["Python", "Ollama qwen3.5:4b", "HTML/CSS/JavaScript", "Netlify", "QR Automation"],
    link: "https://campusflora.netlify.app/",
    linkLabel: "Launch Live Demo"
  },
  {
    title: "Upcoming Build 02",
    status: "Coming Soon",
    featured: false,
    description:
      "Next Applied AI initiative from the MBA Applied AI 2026–2028 cohort. Details will be published upon launch.",
    tags: ["Applied AI", "2027 Roadmap"],
    link: null,
    linkLabel: ""
  }
];

const EVENTS = [
  {
    date: "23 December 2026",
    title: "AIthena Opening Ceremony",
    location: "ITM Business School, Kharghar",
    description:
      "Official launch of AIthena — the student-led MBA Applied AI Club by the 2026–2028 batch."
  }
];

const OPENING_PHOTOS = [
  {
    src: "img/op1.heic",
    alt: "AIthena committee and students holding the club banner at ITM Kharghar Opening Ceremony",
    title: "The Founding Cohort",
    caption: "AIthena Opening Ceremony · 23 December 2026 · ITM Kharghar",
    featured: true
  },
  {
    src: "img/op2.heic",
    alt: "Faculty and MBA Applied AI students gathered in the ITM Kharghar courtyard",
    title: "Faculty & Batch Together",
    caption: "ITM Business School courtyard · Kharghar, Navi Mumbai",
    featured: false
  },
  {
    src: "img/op3.jpg",
    alt: "Unveiling the AIthena club banner during the opening ceremony",
    title: "The Official Unveiling",
    caption: "Unveiling AIthena · The AI Club",
    featured: false
  }
];

const TEAM = [
  {
    name: "Update Member Name",
    role: "Committee Role",
    linkedin: "https://www.linkedin.com/company/aithena-itm"
  },
  {
    name: "Update Member Name",
    role: "Committee Role",
    linkedin: "https://www.linkedin.com/company/aithena-itm"
  },
  {
    name: "Update Member Name",
    role: "Committee Role",
    linkedin: "https://www.linkedin.com/company/aithena-itm"
  }
];

function renderProjects() {
  const container = document.getElementById("projects-grid");
  if (!container) return;
  container.innerHTML = PROJECTS.map((p) => {
    const tags = p.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    const statusClass = p.status === "Live" ? "project-status" : "project-status soon";
    const action = p.link
      ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary magnetic" data-magnetic>${p.linkLabel}</a>`
      : "";
    return `
      <article class="glass-card project-card stagger-card ${p.featured ? "featured" : ""}">
        <span class="${statusClass}">${p.status}</span>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="tag-list">${tags}</div>
        ${action}
      </article>
    `;
  }).join("");
}

function renderEvents() {
  const container = document.getElementById("events-timeline");
  if (!container) return;
  container.innerHTML = EVENTS.map((e) => `
    <article class="glass-card event-card stagger-card">
      <div class="event-date">${e.date}</div>
      <div>
        <h3>${e.title}</h3>
        <div class="event-meta">${e.location}</div>
        <p>${e.description}</p>
      </div>
    </article>
  `).join("");
}

function renderGallery() {
  const container = document.getElementById("opening-gallery");
  if (!container) return;
  container.innerHTML = OPENING_PHOTOS.map((photo, idx) => `
    <figure class="gallery-item stagger-card ${photo.featured ? "featured" : ""}" data-index="${idx}" tabindex="0" role="button" aria-label="View ${photo.title}">
      <img src="${photo.src}" alt="${photo.alt}" loading="lazy" />
      <figcaption class="gallery-caption">
        ${photo.title}
        <span>${photo.caption}</span>
      </figcaption>
    </figure>
  `).join("");
}

function renderTeam() {
  const container = document.getElementById("team-grid");
  if (!container) return;
  container.innerHTML = TEAM.map((m) => `
    <article class="glass-card team-card stagger-card">
      <h3>${m.name}</h3>
      <div class="team-role">${m.role}</div>
      <a class="team-link" href="${m.linkedin}" target="_blank" rel="noopener noreferrer">
        LinkedIn &rarr;
      </a>
    </article>
  `).join("");
}

function initNav() {
  const toggle = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  if (!lightbox) return;
  let current = 0;

  function show(index) {
    current = (index + OPENING_PHOTOS.length) % OPENING_PHOTOS.length;
    const item = OPENING_PHOTOS[current];
    img.src = item.src;
    img.alt = item.alt;
    caption.textContent = `${item.title} — ${item.caption}`;
    lightbox.hidden = false;
  }

  function hide() { lightbox.hidden = true; }

  document.querySelectorAll(".gallery-item").forEach((el) => {
    el.addEventListener("click", () => show(Number(el.dataset.index)));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(Number(el.dataset.index)); }
    });
  });

  closeBtn.addEventListener("click", hide);
  prevBtn.addEventListener("click", () => show(current - 1));
  nextBtn.addEventListener("click", () => show(current + 1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) hide(); });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") hide();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
}

function initMotion() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || typeof gsap === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".hero-reveal", { y: 28, opacity: 0, duration: 0.85, stagger: 0.1, ease: "power3.out", clearProps: "transform" });
  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.from(el, { y: 26, opacity: 0, duration: 0.75, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
  });
  gsap.utils.toArray(".stagger-card").forEach((card, i) => {
    gsap.from(card, { y: 24, opacity: 0, duration: 0.65, delay: (i % 4) * 0.06, ease: "power2.out", scrollTrigger: { trigger: card, start: "top 88%", once: true } });
  });
  document.querySelectorAll("[data-magnetic]").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
      gsap.to(btn, { x, y, duration: 0.25, ease: "power2.out" });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.4, ease: "elastic.out(1, 0.5)" });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderEvents();
  renderGallery();
  renderTeam();
  initNav();
  initLightbox();
  initMotion();
});
