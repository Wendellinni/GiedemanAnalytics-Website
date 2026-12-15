/*
 * Shared site script: builds the top ribbon (navigation bar) on every page.
 *
 * To add a project, add one entry to PROJECTS below and create its page in /projects.
 * The Projects dropdown is generated from this list, so it only lives in one place.
 */
const PROJECTS = [
  {
    title: "Soccer Transfer ROI",
    numeral: "I",
    subtitle: "Return on investment of soccer transfers",
    page: "projects/soccer-transfer-roi.html",
  },
];

(function buildHeader() {
  const root = document.body.dataset.root || "";
  const header = document.getElementById("site-header");
  if (!header) return;

  const projectLinks = PROJECTS.map(
    (p) => `<li><a href="${root}${p.page}"><span class="numeral">${p.numeral}</span>${p.title}</a></li>`
  ).join("");

  header.innerHTML = `
    <nav class="ribbon" aria-label="Main">
      <a class="brand" href="${root}index.html"><img src="${root}assets/img/laurel.svg" alt="">Sam Giedeman</a>
      <ul class="nav-links">
        <li><a href="${root}index.html">Home</a></li>
        <li class="dropdown">
          <button class="dropdown-toggle" aria-expanded="false" aria-haspopup="true">
            Projects <span class="caret" aria-hidden="true">▾</span>
          </button>
          <ul class="dropdown-menu">${projectLinks}</ul>
        </li>
        <li><a href="${root}contact.html">Contact</a></li>
      </ul>
    </nav>`;

  const toggle = header.querySelector(".dropdown-toggle");
  const dropdown = header.querySelector(".dropdown");
  const setOpen = (open) => {
    dropdown.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setOpen(!dropdown.classList.contains("open"));
  });
  document.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  // Highlight the link for the page we're on.
  const here = location.pathname.split("/").pop() || "index.html";
  header.querySelectorAll("a").forEach((a) => {
    if (a.getAttribute("href").split("/").pop() === here && !a.classList.contains("brand")) {
      a.classList.add("active");
      if (a.closest(".dropdown-menu")) toggle.classList.add("active");
    }
  });
})();

// Fill the project list on the home page, if there is one.
(function buildProjectCards() {
  const list = document.getElementById("project-cards");
  if (!list) return;
  const root = document.body.dataset.root || "";
  list.innerHTML = PROJECTS.map(
    (p) => `
      <a class="card tablet" href="${root}${p.page}">
        <span class="card-numeral">Project ${p.numeral}</span>
        <h3>${p.title}</h3>
        <p>${p.subtitle}</p>
      </a>`
  ).join("");
})();

// Write-up drop-downs: contents links open their section; expand / collapse all buttons.
(function docSections() {
  const sections = document.querySelectorAll("details.doc-section");
  if (!sections.length) return;
  const openFromHash = () => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && target.tagName === "DETAILS") {
      target.open = true;
      target.scrollIntoView();
    }
  };
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
  document.querySelectorAll("[data-expand]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const open = btn.dataset.expand === "all";
      sections.forEach((d) => (d.open = open));
    })
  );
})();
