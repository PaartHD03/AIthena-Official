/* ============================================================
   AIthena site content — edit these arrays to update the website.
   Add a project/event/member by copying one object and changing it.
   ============================================================ */
const PROJECTS = [
  {
    number: "01", name: "CampusFlora AI", status: "LIVE PROJECT", featured: true,
    description: "An AI-assisted campus plant discovery experience designed to make green spaces more engaging, accessible, and interactive.",
    tech: ["Python", "Ollama · qwen3.5:4b", "HTML / CSS / JS", "Netlify", "QR Automation"],
    url: "https://campusflora.netlify.app/", linkLabel: "EXPLORE LIVE PROJECT ↗", glyph: "CF"
  },
  {
    number: "02", name: "Project 02", status: "COMING SOON", featured: false,
    description: "A new applied AI experiment is taking shape. Check back as the club turns its next idea into a working build.",
    tech: ["Applied AI", "Research", "2027"], url: "", linkLabel: "IN DEVELOPMENT", glyph: "02"
  },
  {
    number: "03", name: "Project 03", status: "COMING SOON", featured: false,
    description: "A future club build focused on practical problem-solving, creative technology, and measurable impact.",
    tech: ["Innovation", "Business Use Case", "2027"], url: "", linkLabel: "IN DEVELOPMENT", glyph: "03"
  }
];

const EVENTS = [
  {
    date: "23 DEC 2026", type: "CLUB MILESTONE", title: "AIthena Opening Ceremony",
    description: "The official launch of the MBA Applied AI Club at ITM Business School, Kharghar.",
    state: "OPENING CEREMONY", featured: true
  },
  {
    date: "2027", type: "WORKSHOP", title: "Hands-on AI Workshop",
    description: "A practical learning session — details and registration to be announced.",
    state: "COMING SOON"
  },
  {
    date: "2027", type: "BUILD / HACKATHON", title: "AI Build Sprint",
    description: "A collaborative challenge to prototype solutions for real-world problems.",
    state: "COMING SOON"
  },
  {
    date: "2027", type: "SPEAKER SESSION", title: "Industry Perspectives",
    description: "Conversations with practitioners working at the intersection of AI and business.",
    state: "COMING SOON"
  }
];

/* Replace these sample entries with the confirmed committee details.
   Use a full LinkedIn profile URL, or leave linkedin as an empty string. */
const TEAM = [
  { name: "Member Name", role: "Club President", linkedin: "", initials: "MN" },
  { name: "Member Name", role: "Vice President", linkedin: "", initials: "MN" },
  { name: "Member Name", role: "Technical Lead", linkedin: "", initials: "MN" },
  { name: "Member Name", role: "Creative & Media Lead", linkedin: "", initials: "MN" },
  { name: "Member Name", role: "Events & Operations", linkedin: "", initials: "MN" },
  { name: "Member Name", role: "Research & Projects", linkedin: "", initials: "MN" },
  { name: "Member Name", role: "Industry Relations", linkedin: "", initials: "MN" },
  { name: "Member Name", role: "Community & Outreach", linkedin: "", initials: "MN" }
];

const projectGrid = document.querySelector("#projects-grid");
const eventsList = document.querySelector("#events-list");
const teamGrid = document.querySelector("#team-grid");

function renderProjects() {
  projectGrid.innerHTML = PROJECTS.map((project) => `
    <article class="project-card ${project.featured ? "featured" : "coming-card"} reveal">
      <div class="project-top"><span class="project-index">BUILD / ${project.number}</span><span class="project-status">${project.status}</span></div>
      <div class="project-visual"><span class="project-glyph">${project.glyph}</span></div>
      <h3>${project.name}</h3><p>${project.description}</p>
      <div class="tech-list">${project.tech.map(item => `<span>${item}</span>`).join("")}</div>
      ${project.url ? `<a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">${project.linkLabel}</a>` : `<span class="project-link coming-label">${project.linkLabel}</span>`}
    </article>`).join("");
}

function renderEvents() {
  eventsList.innerHTML = EVENTS.map(event => `
    <article class="event-row ${event.featured ? "featured-event" : ""} reveal">
      <div><div class="event-date">${event.date}</div><div class="event-type">${event.type}</div></div>
      <div><h3>${event.title}</h3><p>${event.description}</p></div>
      <div class="event-state">${event.state}</div>
    </article>`).join("");
}

function renderTeam() {
  teamGrid.innerHTML = TEAM.map(member => `
    <article class="team-card reveal">
      <div class="team-avatar">${member.initials || member.name.split(" ").map(part => part[0]).slice(0,2).join("").toUpperCase()}</div>
      <h3>${member.name}</h3><p>${member.role}</p>
      ${member.linkedin ? `<a href="${member.linkedin}" target="_blank" rel="noreferrer">LINKEDIN ↗</a>` : ""}
    </article>`).join("");
}

renderProjects();
renderEvents();
renderTeam();
document.querySelector("#year").textContent = new Date().getFullYear();

/* Navigation on compact screens */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

/* Pointer ambience */
const glow = document.querySelector(".cursor-glow");
if (window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
    glow.style.opacity = "1";
  }, { passive: true });
  document.addEventListener("pointerleave", () => glow.style.opacity = "0");
}

/* Premium motion: GSAP + ScrollTrigger, with a native fallback. */
document.documentElement.classList.add("js-ready");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function nativeReveal() {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}
function startMotion() {
  if (reduceMotion) {
    document.querySelectorAll(".reveal").forEach(el => { el.style.opacity = "1"; el.style.transform = "none"; });
    return;
  }
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(".hero-copy .eyebrow", { opacity: 1, y: 0, duration: .8, ease: "power3.out", delay: .12 });
    gsap.from(".hero-title", { opacity: 0, y: 45, duration: 1.05, ease: "power4.out", delay: .2 });
    gsap.from(".hero-description, .hero-actions, .hero-footnote", { opacity: 0, y: 18, duration: .8, stagger: .12, ease: "power3.out", delay: .55 });
    gsap.from(".hero-art", { opacity: 0, scale: .9, duration: 1.25, ease: "power3.out", delay: .25 });
    gsap.from(".stat", { opacity: 0, y: 20, duration: .7, stagger: .1, ease: "power3.out", delay: .9 });
    gsap.utils.toArray(".reveal").forEach(el => {
      if (el.closest(".hero")) return;
      gsap.fromTo(el, { opacity: 0, y: 28 }, {
        opacity: 1, y: 0, duration: .8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });
    gsap.to(".hero-logo-wrap", { y: -12, rotate: 1.2, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut" });
    gsap.to(".orbit-one", { rotate: 336, duration: 38, repeat: -1, ease: "none" });
    gsap.to(".orbit-two", { rotate: 414, duration: 52, repeat: -1, ease: "none" });
    gsap.to(".orbit-three", { rotate: 372, duration: 70, repeat: -1, ease: "none" });
    document.querySelectorAll(".magnetic").forEach(button => {
      button.addEventListener("pointermove", e => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(button, { x: x * .12, y: y * .18, duration: .35, ease: "power2.out" });
      });
      button.addEventListener("pointerleave", () => gsap.to(button, { x: 0, y: 0, duration: .5, ease: "elastic.out(1,.4)" }));
    });
  } else {
    nativeReveal();
  }
}
if (document.readyState === "complete") startMotion();
else window.addEventListener("load", startMotion, { once: true });
