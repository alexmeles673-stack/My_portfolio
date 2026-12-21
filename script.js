const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");
const progressBar = document.getElementById("progressBar");
const backToTop = document.getElementById("backToTop");
const toast = document.getElementById("toast");

const avatarContainer = document.getElementById("avatarContainer");
const profilePhoto = document.getElementById("profilePhoto");

const PROJECT_DETAILS = {
  calendar: {
    category: "Web Application",
    title: "Ethiopian Calendar",
    image: "assets/calendar.png",
    desc: "Interactive Ethiopian calendar web app deployed on GitHub Pages with clean month navigation and date views.",
    stack: ["HTML/CSS/JS", "GitHub Pages", "Calendar Logic"],
    liveUrl: "https://alexmeles673-stack.github.io/ethiopian-calendar/"
  },
  calculator: {
    category: "Desktop / Utility",
    title: "Scientific Calculator",
    image: "assets/calculator.png",
    desc: "Calculator supporting standard operations, scientific functions, keyboard/button input, and error validation.",
    stack: ["Expression Parsing", "Validation", "GUI"]
  },
  salon: {
    category: "Management System",
    title: "Beauty Women Salon System",
    image: "assets/salon.png",
    desc: "Application for managing salon appointments, customer profiles, service pricing, and daily logs.",
    stack: ["CRUD", "Scheduling", "Records"]
  },
  market: {
    category: "Information System",
    title: "Local Market Information System",
    image: "assets/market.png",
    desc: "Structured database-backed system for tracking local vendors, products, and price updates.",
    stack: ["Relational Model", "Queries", "Reporting"]
  },
  ludo: {
    category: "Interactive Game",
    title: "Ludo Game",
    image: "assets/ludo.png",
    desc: "Board game implementing dice randomness, turn sequencing, piece movement rules, and win logic.",
    stack: ["OOP", "Game Loop", "Rule Engine"]
  }
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Theme management (Light default, Advanced Dark on toggle)
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("alex_theme", theme);
  themeBtn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}

applyTheme(localStorage.getItem("alex_theme") || "light");

themeBtn.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// Profile photo loading + fallback
function setAvatarPhoto(src) {
  if (!src) {
    profilePhoto.removeAttribute("src");
    avatarContainer.classList.remove("has-photo");
    return;
  }
  profilePhoto.src = src;
  if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
    avatarContainer.classList.add("has-photo");
  }
}

profilePhoto.addEventListener("load", () => {
  avatarContainer.classList.add("has-photo");
});

profilePhoto.addEventListener("error", () => {
  avatarContainer.classList.remove("has-photo");
});

setAvatarPhoto("assets/alex.jpg");

// Mobile menu
burgerBtn.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  burgerBtn.setAttribute("aria-expanded", String(open));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});

// Clipboard helpers
async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied`);
  } catch {
    showToast(text);
  }
}

document.getElementById("copyTelegramBtn").addEventListener("click", () => {
  copyText("@alexismeles", "Telegram");
});

document.getElementById("copyPhoneBtn").addEventListener("click", () => {
  copyText("0925882774", "WhatsApp");
});

document.getElementById("printCvBtn").addEventListener("click", () => {
  window.print();
});

// Project filter + search
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectSearch = document.getElementById("projectSearch");
const emptyProjects = document.getElementById("emptyProjects");
const projectCountStat = document.getElementById("projectCountStat");

let activeFilter = "all";

function applyProjectFilters() {
  const term = (projectSearch.value || "").trim().toLowerCase();
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const matchesCat = activeFilter === "all" || card.dataset.category === activeFilter;
    const haystack = `${card.textContent} ${card.dataset.search || ""}`.toLowerCase();
    const matchesQuery = !term || haystack.includes(term);
    const show = matchesCat && matchesQuery;
    card.classList.toggle("hidden", !show);
    if (show) visibleCount += 1;
  });

  emptyProjects.hidden = visibleCount > 0;
  if (projectCountStat) projectCountStat.textContent = String(projectCards.length);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    applyProjectFilters();
  });
});

projectSearch.addEventListener("input", applyProjectFilters);
applyProjectFilters();

// Project modal with photo and optional live demo link
const modal = document.getElementById("projectModal");
const modalPreview = document.getElementById("modalPreview");
const modalImg = document.getElementById("modalImg");
const closeModalBtn = document.getElementById("closeModal");
let lastFocusedCard = null;

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    const info = PROJECT_DETAILS[card.dataset.project];
    if (!info) return;
    lastFocusedCard = card;

    document.getElementById("modalCategory").textContent = info.category;
    document.getElementById("modalTitle").textContent = info.title;
    document.getElementById("modalDesc").textContent = info.desc;

    modalPreview.classList.remove("has-img");
    modalImg.onload = () => modalPreview.classList.add("has-img");
    modalImg.onerror = () => modalPreview.classList.remove("has-img");
    modalImg.alt = `${info.title} preview`;
    modalImg.src = info.image || "";

    const meta = document.getElementById("modalMeta");
    meta.innerHTML = info.stack.map((item) => `<span class="tag">${item}</span>`).join("");

    const existingLink = modal.querySelector(".modal-live-link");
    if (existingLink) existingLink.remove();
    if (info.liveUrl) {
      const linkEl = document.createElement("a");
      linkEl.className = "btn btn-primary modal-live-link";
      linkEl.href = info.liveUrl;
      linkEl.target = "_blank";
      linkEl.rel = "noopener noreferrer";
      linkEl.textContent = "Open Live Demo ↗";
      linkEl.style.marginTop = "1rem";
      meta.insertAdjacentElement("afterend", linkEl);
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    closeModalBtn.focus();
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (lastFocusedCard) lastFocusedCard.focus();
}

closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// Quick Telegram message composer
document.getElementById("quickMsgForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const msg = document.getElementById("senderMsg").value.trim();
  const text = encodeURIComponent(`Hi Alex, I'm ${name}. ${msg}`);
  window.open(`https://t.me/alexismeles?text=${text}`, "_blank", "noopener,noreferrer");
});

// Scroll progress, active nav & back-to-top
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-menu a[data-nav]");

function onScroll() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  backToTop.classList.toggle("show", window.scrollY > 420);

  let current = "";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 140) {
      current = sec.id;
    }
  });
  navLinks.forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === current);
  });
}

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reveal on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
