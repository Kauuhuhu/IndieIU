/* =====================================================================
   IndieIU – app.js
   What this file does:
     1. PAGES: one list that describes every page (title, icon, text)
     2. Builds the sidebar from that list
     3. Simple "router": shows the right page + breadcrumb when the URL
        hash changes (#/home, #/study, ...)
     4. Dark / light theme toggle (saved in localStorage)
     5. Search box (press Ctrl+K)
     6. Emergency modal
     7. Home page (greeting, quick access, focus timer, task planner...)
     8. Emergency page (filters, search, call / directions / copy buttons)
     9. Faculty Directory + official links on Study Materials
    10. Timetable (weekly grid, today card, edit mode, export / import)
    11. Attendance (marks per class, subject cards, bunk calculator, history)
    12. Sign in (Firebase Authentication through auth.js)
   To add a new page later: add it to PAGES and to NAV_GROUPS. That's it!
   ===================================================================== */

console.log("App started"); // if you see this in the Console, the script is running

/* ---------- 1. PAGE DATA ---------- */

// Icons are tiny SVG drawings. We only store the "path" part here.
const ICONS = {
  home:       '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  study:      '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
  academics:  '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
  faculty:    '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  attendance: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  outlets:    '<path d="M6 3v8a3 3 0 0 0 3 3v7"/><path d="M9 3v6"/><path d="M3 3v6a3 3 0 0 0 3 3"/><path d="M17 21V3c-2 1-3.5 3.5-3.5 7 0 2 1 3 3.5 3"/>',
  campus:     '<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/><path d="M12 9v.01"/>',
  settings:   '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  calendar:   '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',
  cloud:      '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  megaphone:  '<path d="m3 11 18-5v12L3 14z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  laptop:     '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
  grid:       '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  play:       '<path d="M7 4v16l13-8z"/>',
  pause:      '<path d="M8 5v14M16 5v14"/>',
  reset:      '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  plus:       '<path d="M12 5v14M5 12h14"/>',
  trash:      '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5"/>',
  check:      '<path d="m5 12 5 5 9-10"/>',
  siren:      '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/><path d="M21 12h1M2 12h1M12 2v1M4.9 4.9l.7.7M19.1 4.9l-.7.7"/>',
  copy:       '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
  navigation: '<path d="M3 11 22 2l-9 19-2-8z"/>',
  pin:        '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock:      '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search:     '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  sort:       '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
  mail:       '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  external:   '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  x:          '<path d="M18 6 6 18M6 6l12 12"/>',
  table:      '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
  user:       '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  eye:        '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff:     '<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.7C3.9 8.5 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 4.4-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  logout:     '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  phone:      '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
};

// Helper: turns an icon name into a ready-to-use <svg> string
function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
}

// Every page in the portal. "id" is what appears in the URL (#/id).
// "coming" is the list of features shown on the placeholder page.
const PAGES = {
  home: {
    title: "Home", icon: "home", group: "Workspace",
    blurb: "Your starting point for everything at Indira University.",
    coming: ["Today's snapshot: classes, tasks and attendance", "Quick links to the pages you use most", "Notices and reminders"],
  },
  study: {
    title: "Study Materials", icon: "study", group: "Workspace",
    blurb: "Notes, previous year question papers and official LMS links in one place.",
    coming: ["Notes by subject and semester", "Previous year question papers (PYQs)", "Official LMS links", "Assignment and task planner"],
  },
  academics: {
    title: "Academics", icon: "academics", group: "Workspace",
    blurb: "Your timetable, exam schedule and results.",
    coming: ["Exam schedule", "Results and SGPA / CGPA calculator", "Syllabus by subject"],
  },
  timetable: {
    title: "Timetable", icon: "table", group: "Workspace",
    blurb: "Your weekly class schedule. See today's classes at a glance.",
    coming: ["Weekly class grid", "Today's classes with the current one highlighted", "Edit, export and import your timetable"],
  },
  faculty: {
    title: "Faculty Directory", icon: "faculty", group: "Workspace",
    blurb: "Find your teachers and how to reach them.",
    coming: ["Faculty list by department", "Cabin numbers and email addresses", "Search by name or subject"],
  },
  attendance: {
    title: "Attendance", icon: "attendance", group: "Explore",
    blurb: "Track your attendance and see how many classes you can safely miss.",
    coming: ["Add subjects and mark present / absent", "Attendance percentage per subject", "Bunk calculator: how many classes can I skip?"],
  },
  outlets: {
    title: "Outlets", icon: "outlets", group: "Explore",
    blurb: "Food outlets and shops around campus.",
    coming: ["Canteens, cafés and food stalls", "Timings and menus", "Student ratings"],
  },
  campus: {
    title: "Campus Life", icon: "campus", group: "Explore",
    blurb: "Everything about living near campus, especially for first-years.",
    coming: ["Nearby PGs and hostels with warden contacts", "Clubs and events", "First-year survival guide"],
  },
  tools: {
    title: "All Tools", icon: "grid", group: "Workspace",
    blurb: "Every IndieIU tool in one place.",
    coming: ["Shortcuts to attendance, CGPA and the task planner", "Study timers and helpers", "Handy campus utilities"],
  },
  emergency: {
    title: "Emergency", icon: "siren", group: null,
    blurb: "One-tap help numbers: ambulance, police, fire, hospitals and safety helplines.",
    coming: ["Ambulance, police and fire numbers", "Nearby hospitals and pharmacies", "Women and child safety helplines"],
  },
  signin: {
    title: "Sign in", icon: "user", group: null,
    blurb: "Sign in or create an IndieIU account.",
    coming: ["Sign in with email or Google", "Create an account", "Reset your password"],
  },
  settings: {
    title: "Settings", icon: "settings", group: null,
    blurb: "Make IndieIU work the way you like.",
    coming: ["Theme preferences", "Your branch, semester and section", "Clear saved data"],
  },
};

// Which pages go in which sidebar group, in order
const NAV_GROUPS = [
  { title: "Workspace", items: ["home", "study", "academics", "timetable", "faculty"] },
  { title: "Explore",   items: ["attendance", "outlets", "campus"] },
];

// Used only if data/emergency.js is missing or has a mistake in it. It holds
// just the national numbers, so the
// most important buttons ALWAYS work. The full list lives in data/emergency.js.
const FALLBACK_EMERGENCY = {
  fromFallback: true,
  lastUpdated: null,
  categories: [
    { name: "National Helplines", short: "National" },
    { name: "Hospitals", short: "Hospitals" },
    { name: "Police", short: "Police" },
    { name: "Campus", short: "Campus" },
    { name: "Pharmacy", short: "Pharmacy" },
    { name: "Women and Child Safety", short: "Women and Child" },
  ],
  contacts: [
    { id: "national-112", name: "All-in-one Emergency", category: "National Helplines", phone: "112",  altPhones: [], open24x7: true, note: "Police, fire and ambulance in one number", alsoIn: [], modalOrder: 1 },
    { id: "national-108", name: "Ambulance",            category: "National Helplines", phone: "108",  altPhones: [], open24x7: true, note: "National ambulance service",               alsoIn: ["Hospitals"], modalOrder: 2 },
    { id: "national-100", name: "Police",               category: "National Helplines", phone: "100",  altPhones: [], open24x7: true, note: "National police helpline",                 alsoIn: ["Police"], modalOrder: 3 },
    { id: "national-101", name: "Fire Brigade",         category: "National Helplines", phone: "101",  altPhones: [], open24x7: true, note: "National fire brigade",                    alsoIn: [], modalOrder: 4 },
    { id: "women-1091",   name: "Women Helpline",       category: "Women and Child Safety", phone: "1091", altPhones: [], open24x7: true, note: "National women helpline",              alsoIn: ["National Helplines"], modalOrder: 5 },
    { id: "child-1098",   name: "Childline",            category: "Women and Child Safety", phone: "1098", altPhones: [], open24x7: true, note: "National helpline for children in need of help", alsoIn: ["National Helplines"] },
  ],
};

/* ---------- 2. SIDEBAR ---------- */

const navEl = document.getElementById("nav");

function buildSidebar() {
  let html = "";

  // Top groups: WORKSPACE and EXPLORE
  for (const group of NAV_GROUPS) {
    html += `<div class="nav-group"><div class="nav-title">${group.title}</div>`;
    for (const id of group.items) {
      html += `<a class="nav-link" href="#/${id}" data-page="${id}">${icon(PAGES[id].icon)}<span>${PAGES[id].title}</span></a>`;
    }
    html += `</div>`;
  }

  // Bottom group: Settings (a page) and Emergency (opens the modal)
  html += `
    <div class="nav-group bottom">
      <a class="nav-link" href="#/settings" data-page="settings">${icon("settings")}<span>Settings</span></a>
      <a class="nav-link emergency" href="#/emergency" data-page="emergency">${icon("siren")}<span>Emergency</span></a>
    </div>`;

  navEl.innerHTML = html;
}

/* ---------- 3. ROUTER (shows the right page) ---------- */

const pageEl = document.getElementById("page");
const breadcrumbEl = document.getElementById("breadcrumb");

// Reads the page id from the URL. "#/study" -> "study". Unknown -> "home".
function currentPageId() {
  const id = location.hash.replace("#/", "");
  return PAGES[id] ? id : "home";
}

function renderPage() {
  stopTimetableClock(); // the Timetable page keeps a small clock running; stop it when we change page
  const id = currentPageId();
  const page = PAGES[id];

  // Highlight the active sidebar link
  document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
    const active = link.dataset.page === id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  // Breadcrumb: IndieIU / Workspace / Home
  let crumbs = `<a href="#/home">IndieIU</a>`;
  if (page.group) crumbs += `<span class="sep">/</span><span>${page.group}</span>`;
  crumbs += `<span class="sep">/</span><span class="current">${page.title}</span>`;
  breadcrumbEl.innerHTML = crumbs;

  // Browser tab title
  document.title = `${page.title} – IndieIU`;

  // Page content
  if (id === "home") {
    pageEl.innerHTML = homeHTML();
    initHome();                    // connect the Home page's buttons, timer, tasks...
  } else if (id === "emergency") {
    pageEl.innerHTML = emergencyPageHTML();
    initEmergencyPage();           // load the contacts and connect filters, search, sort
  } else if (id === "signin") {
    pageEl.innerHTML = signinPageHTML();
    initSigninPage();              // connect the form (or the sign-out button)
  } else if (id === "attendance") {
    pageEl.innerHTML = attendancePageHTML();
    initAttendancePage();          // load subjects + timetable + saved marks, then draw
  } else if (id === "timetable") {
    pageEl.innerHTML = timetablePageHTML();
    initTimetablePage();           // load subjects + timetable, then draw it
  } else if (id === "faculty") {
    pageEl.innerHTML = facultyPageHTML(page);
    initFacultyPage();             // search box
  } else if (id === "study") {
    // Study Materials: official links on top, the rest is still "coming soon"
    pageEl.innerHTML = placeholderHTML(page, officialLinksHTML());
  } else {
    pageEl.innerHTML = placeholderHTML(page);
  }
  window.scrollTo(0, 0);
}

// Home page: see section 7 (homeHTML and initHome) further down this file.

// Every other page: title + description + "what's coming" list
function placeholderHTML(page, extra = "") {
  const items = page.coming.map((text) => `<li><span class="dot"></span>${text}</li>`).join("");
  return `
    <div class="page-head">
      <h1>${page.title}</h1>
      <p>${page.blurb}</p>
    </div>
    ${extra}
    <div class="card">
      <span class="badge">Coming soon</span>
      <h3>What will be here</h3>
      <ul class="todo-list" style="margin-top:14px">${items}</ul>
    </div>`;
}

window.addEventListener("hashchange", renderPage);

/* ---------- 4. THEME TOGGLE ---------- */

const root = document.documentElement;

document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  // Save the choice so it is remembered next visit
  try { localStorage.setItem("indieiu-theme", next); } catch (e) {}
});

/* ---------- 5. SEARCH (Ctrl+K) ---------- */

const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");
let focusedResult = -1;

// Find pages whose title / description / feature list contains the text typed
function findPages(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return Object.keys(PAGES).filter((id) => {
    const p = PAGES[id];
    return (p.title + " " + p.blurb + " " + p.coming.join(" ")).toLowerCase().includes(q);
  });
}

function showResults() {
  const ids = findPages(searchInput.value);
  focusedResult = ids.length ? 0 : -1;
  if (!searchInput.value.trim()) return hideResults();

  searchResults.innerHTML = ids.length
    ? ids.map((id, i) => `<li><button type="button" data-id="${id}" class="${i === 0 ? "focused" : ""}">${icon(PAGES[id].icon)}${PAGES[id].title}</button></li>`).join("")
    : `<li class="hint">No pages found. Full search is coming later.</li>`;
  searchResults.hidden = false;
}

function hideResults() {
  searchResults.hidden = true;
  focusedResult = -1;
}

function goToPage(id) {
  location.hash = `#/${id}`;
  searchInput.value = "";
  searchInput.blur();
  hideResults();
}

searchInput.addEventListener("input", showResults);

searchInput.addEventListener("keydown", (e) => {
  const buttons = [...searchResults.querySelectorAll("button")];
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    if (!buttons.length) return;
    focusedResult = (focusedResult + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
    buttons.forEach((b, i) => b.classList.toggle("focused", i === focusedResult));
  } else if (e.key === "Enter" && buttons[focusedResult]) {
    goToPage(buttons[focusedResult].dataset.id);
  } else if (e.key === "Escape") {
    searchInput.value = "";
    hideResults();
    searchInput.blur();
  }
});

// Click a result
searchResults.addEventListener("mousedown", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (btn) goToPage(btn.dataset.id);
});

// Close the dropdown when the box loses focus
searchInput.addEventListener("blur", () => setTimeout(hideResults, 100));

/* ---------- 6. EMERGENCY MODAL ---------- */

const modal = document.getElementById("emergency-modal");
const callList = document.getElementById("call-list");
let lastFocused = null; // remember what was focused so we can return to it

// Gets the contact list from data/emergency.js (loaded by index.html before this
// file). If that file is missing or broken, we use the small fallback list.
// It returns a Promise so the code that calls it does not need to change.
function loadEmergencyData() {
  const data = window.EMERGENCY_DATA;
  if (data && Array.isArray(data.contacts) && data.contacts.length) {
    return Promise.resolve({ ...data, fromFallback: false });
  }
  return Promise.resolve(FALLBACK_EMERGENCY);
}

// "020-67103991" -> "tel:02067103991" (a link that starts a phone call)
function phoneHref(phone) {
  return "tel:" + String(phone).replace(/[^\d+]/g, "");
}

// Fills the pop-up with the 5 most important contacts (the ones that have a "modalOrder")
async function renderModalContacts() {
  const data = await loadEmergencyData();
  const top = data.contacts
    .filter((c) => c.modalOrder)
    .sort((a, b) => a.modalOrder - b.modalOrder)
    .slice(0, 5);

  callList.innerHTML = top.map((c) => {
    const inner = `
      <span class="call-icon">${icon("phone")}</span>
      <span class="call-text">
        <span class="call-name">${escapeHTML(c.name)}</span>
        <span class="call-detail">${escapeHTML(c.note || c.category)}</span>
      </span>
      <span class="call-number">${escapeHTML(c.phone)}</span>`;
    // A placeholder has no real number yet, so it must NOT be a call link
    return c.placeholder
      ? `<div class="call-btn disabled">${inner}</div>`
      : `<a class="call-btn" href="${phoneHref(c.phone)}">${inner}</a>`;
  }).join("");
}

function openModal() {
  lastFocused = document.activeElement;
  modal.hidden = false;
  // "inert" makes everything behind the pop-up unclickable and un-tabbable
  document.querySelector(".app").setAttribute("inert", "");
  document.body.style.overflow = "hidden"; // stop the page scrolling behind it
  document.getElementById("emergency-close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.querySelector(".app").removeAttribute("inert");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus(); // put focus back where it was
}

// FOCUS TRAP: while the pop-up is open, Tab and Shift+Tab loop around inside it
// instead of escaping to the page behind.
function trapFocus(e) {
  if (modal.hidden || e.key !== "Tab") return;
  const items = [...modal.querySelectorAll("a[href], button:not([disabled])")];
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (!modal.contains(document.activeElement)) {
    e.preventDefault(); first.focus();
  } else if (e.shiftKey && document.activeElement === first) {
    e.preventDefault(); last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault(); first.focus();
  }
}
document.addEventListener("keydown", trapFocus);

// The top-bar red button opens the pop-up. (The sidebar Emergency item is now a
// normal link to the full Emergency page, so it needs no code here.)
document.getElementById("emergency-open").addEventListener("click", openModal);
document.getElementById("emergency-close").addEventListener("click", closeModal);
// Click on the dark area outside the box closes it
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
// "View all contacts" goes to the Emergency page, so close the pop-up first
document.getElementById("modal-view-all").addEventListener("click", () => {
  lastFocused = null;                 // don't pull focus back to the old button
  closeModal();
  pageEl.focus({ preventScroll: true }); // move focus to the new page instead
});

/* ---------- Keyboard shortcuts ---------- */
document.addEventListener("keydown", (e) => {
  // Ctrl+K (or Cmd+K on Mac) focuses the search box
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }
  // Esc closes the emergency modal
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

/* ---------- 7. HOME PAGE ---------- */

// Keys we use to save things in the browser (localStorage)
const KEY_NAME = "indieiu-name";
const KEY_NAME_ASKED = "indieiu-name-asked";
const KEY_TASKS = "indieiu-tasks";

// Quick access tiles: label, icon, and which page they open
const QUICK_ACCESS = [
  { label: "PYQs & Notes", icon: "study",      page: "study" },
  { label: "LMS",          icon: "laptop",     page: "study" },
  { label: "CGPA Planner", icon: "calculator", page: "academics" },
  { label: "Attendance",   icon: "attendance", page: "attendance" },
  { label: "Timetable",    icon: "table",      page: "timetable" },
  { label: "Faculty",      icon: "faculty",    page: "faculty" },
  { label: "All Tools",    icon: "grid",       page: "tools" },
];

// Year cards. "tint" is the colour used to tint each card.
const YEARS = [
  { num: "1", label: "1st year", sub: "Semesters 1 and 2", tint: "#3b82f6" },
  { num: "2", label: "2nd year", sub: "Semesters 3 and 4", tint: "#10b981" },
  { num: "3", label: "3rd year", sub: "Semesters 5 and 6", tint: "#f59e0b" },
  { num: "4", label: "4th year", sub: "Semesters 7 and 8", tint: "#a855f7" },
];

/* ----- Small helpers ----- */

// Turns characters like < and > into harmless text. We use it on anything a
// person typed (their name, their tasks) before putting it into the page.
function escapeHTML(text) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(text).replace(/[&<>"']/g, (ch) => map[ch]);
}

// Read from localStorage. If anything goes wrong, return the fallback value.
function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

// Write to localStorage (ignored if the browser blocks it)
function saveValue(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

// A small message that pops up at the bottom of the screen for a few seconds
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => toast.classList.remove("show"), 4000);
}

/* ----- The Home page layout (HTML) ----- */

function homeHTML() {
  const tiles = QUICK_ACCESS.map((t) => `
    <a class="tile" href="#/${t.page}">
      <span class="tile-icon">${icon(t.icon)}</span>
      <span class="tile-label">${t.label}</span>
    </a>`).join("");

  const years = YEARS.map((y) => `
    <a class="year-card" href="#/study" style="--tint:${y.tint}">
      <span class="year-num">${y.num}</span>
      <span class="year-text"><strong>${y.label}</strong><small>${y.sub}</small></span>
    </a>`).join("");

  // The hero, announcement, calendar list and task list start empty here.
  // initHome() fills them in right after this HTML is on the page.
  return `
  <div class="home">

    <!-- 1. Greeting hero -->
    <section class="hero" id="hero"></section>

    <!-- 2. Announcement strip (hidden until data/announcements.json loads) -->
    <div class="announce" id="announce" hidden>
      <span class="announce-icon">${icon("megaphone")}</span>
      <p id="announce-text"></p>
      <a class="btn primary small" id="announce-btn" href="#/home">Learn more</a>
    </div>

    <!-- 3. Quick access -->
    <section>
      <h2 class="section-title">Quick access</h2>
      <div class="tiles">${tiles}</div>
    </section>

    <!-- 4 + 5. Focus timer and year cards, side by side on desktop -->
    <div class="two-col">
      <section>
        <h2 class="section-title">Study space</h2>
        <div class="card timer-card">
          <div class="preset-row" role="group" aria-label="Timer length">
            <button class="preset" type="button" data-minutes="25">25 min</button>
            <button class="preset" type="button" data-minutes="50">50 min</button>
          </div>
          <div class="timer-display" id="timer-display">25:00</div>
          <div class="progress"><div class="progress-bar" id="timer-bar"></div></div>
          <p class="timer-msg" id="timer-msg" role="status"></p>
          <div class="btn-row">
            <button class="btn primary" id="timer-start" type="button">${icon("play")}Start</button>
            <button class="btn" id="timer-pause" type="button">${icon("pause")}Pause</button>
            <button class="btn ghost" id="timer-reset" type="button">${icon("reset")}Reset</button>
          </div>
        </div>
      </section>

      <section>
        <h2 class="section-title">Browse by year</h2>
        <div class="year-grid">${years}</div>
      </section>
    </div>

    <!-- 6. Outlets banner -->
    <a class="banner" href="#/outlets">
      <span class="banner-icon">${icon("outlets")}</span>
      <span class="banner-text">
        <strong>Campus Outlets</strong>
        <small>Explore food and shops</small>
      </span>
      <span class="btn primary">Browse</span>
    </a>

    <!-- 7 + 8. Task planner and campus dates, side by side on desktop -->
    <div class="two-col">
      <section>
        <h2 class="section-title">Task planner</h2>
        <div class="card">
          <form class="task-form" id="task-form">
            <input class="field" id="task-input" type="text" maxlength="120" autocomplete="off"
                   placeholder="Add a task, e.g. Finish physics lab record" aria-label="New task" />
            <button class="btn primary" type="submit">${icon("plus")}Add</button>
          </form>
          <p class="task-count" id="task-count">0 to do</p>
          <ul class="task-list" id="task-list"></ul>
        </div>
      </section>

      <section>
        <h2 class="section-title">Today on campus</h2>
        <div class="card">
          <p class="card-caption">Upcoming academic dates</p>
          <ul class="date-list" id="date-list"><li class="empty">Loading dates…</li></ul>
          <p class="footnote">These are sample dates for now. Official dates will be added later.</p>
        </div>
      </section>
    </div>

  </div>`;
}

// Runs every time the Home page is shown. It connects each section to its code.
function initHome() {
  renderHero();
  loadAnnouncement();
  initTimer();
  initTasks();
  loadCalendar();
}

/* ----- 1. Greeting hero ----- */

let editingName = false; // true while the "what should we call you?" form is open

// Picks the greeting from the real time of day
function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  return "Good evening";
}

function renderHero() {
  const hero = document.getElementById("hero");
  if (!hero) return;

  const name = loadSaved(KEY_NAME, "");           // "" means no name saved
  const asked = loadSaved(KEY_NAME_ASKED, false); // true once they saved or skipped
  const showForm = editingName || (!name && !asked);
  const dateText = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  const nameArea = showForm
    ? `<form class="name-form" id="name-form">
         <label for="name-input">What should we call you?</label>
         <div class="name-row">
           <input class="field" id="name-input" type="text" maxlength="24" autocomplete="given-name"
                  placeholder="Your first name" value="${escapeHTML(name)}" />
           <button class="btn primary small" type="submit">Save</button>
           <button class="btn ghost small" type="button" id="name-skip">Skip</button>
         </div>
       </form>`
    : `<button class="link-btn" type="button" id="name-change">${name ? "Change name" : "Add your name"}</button>`;

  hero.innerHTML = `
    <div class="hero-body">
      <h1>${getGreeting()}, ${escapeHTML(name || "there")}</h1>
      <p class="hero-sub">Here is your day at a glance.</p>
      <div class="chips">
        <span class="chip">${icon("calendar")}${dateText}</span>
        <span class="chip">${icon("cloud")}Weather: coming soon</span>
      </div>
      ${nameArea}
    </div>
    <div class="hero-art" aria-hidden="true">${icon("academics")}</div>`;

  // Connect the name buttons (they were just created, so we do it here)
  const form = document.getElementById("name-form");
  if (form) {
    const input = document.getElementById("name-input");
    if (editingName) input.focus();
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // stop the page from reloading
      saveValue(KEY_NAME, input.value.trim());
      saveValue(KEY_NAME_ASKED, true);
      editingName = false;
      renderHero();
    });
    document.getElementById("name-skip").addEventListener("click", () => {
      saveValue(KEY_NAME_ASKED, true);
      editingName = false;
      renderHero();
    });
  }
  const changeBtn = document.getElementById("name-change");
  if (changeBtn) {
    changeBtn.addEventListener("click", () => { editingName = true; renderHero(); });
  }
}

/* ----- 2. Announcement strip ----- */

let announcementCache = null; // remember it so we only fetch the file once
const FALLBACK_ANNOUNCEMENT = {
  text: "Welcome to IndieIU! New tools are being added step by step.",
  buttonLabel: "See all tools",
  link: "#/tools",
};

async function loadAnnouncement() {
  if (!announcementCache) {
    announcementCache = FALLBACK_ANNOUNCEMENT;
    try {
      const res = await fetch("data/announcements.json");
      if (res.ok) {
        const list = (await res.json()).announcements;
        if (list && list.length) announcementCache = list[0]; // use the first one
      }
    } catch (e) { /* opened as a file: keep the fallback */ }
  }

  const box = document.getElementById("announce");
  if (!box) return; // the person left the Home page while we were loading
  const a = announcementCache;
  const text = document.getElementById("announce-text");
  text.textContent = a.text;   // textContent is safe: it never runs HTML
  text.title = a.text;
  const btn = document.getElementById("announce-btn");
  btn.textContent = a.buttonLabel;
  btn.setAttribute("href", a.link);
  if (/^https?:/.test(a.link)) { btn.target = "_blank"; btn.rel = "noopener"; }
  box.hidden = false;
}

/* ----- 4. Focus timer ----- */

// The timer's state lives out here (not inside the page), so a running
// timer keeps going even if you visit another page and come back.
const timer = {
  duration: 25 * 60,  // chosen length, in seconds
  remaining: 25 * 60, // seconds left
  endTime: 0,         // the clock time when the timer will hit zero
  intervalId: null,
  state: "idle",      // "idle" | "running" | "paused" | "done"
};

const TIMER_MESSAGES = {
  idle: "Pick a length, then press Start.",
  running: "Stay focused. You've got this.",
  paused: "Paused. Press Start to continue.",
  done: "Time's up! Great work. Take a 5-minute break.",
};

// 1500 seconds -> "25:00"
function formatTime(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

// Runs 4 times a second while the timer is running.
// We compare against the real clock instead of subtracting 1 each tick,
// so the timer stays accurate even if the browser slows down background tabs.
function timerTick() {
  timer.remaining = Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000));
  if (timer.remaining === 0) {
    clearInterval(timer.intervalId);
    timer.intervalId = null;
    timer.state = "done";
    showToast("Focus session finished! Take a short break.");
  }
  updateTimerUI();
}

function startTimer() {
  if (timer.state === "running") return;
  if (timer.state === "done") timer.remaining = timer.duration; // start a fresh round
  timer.endTime = Date.now() + timer.remaining * 1000;
  timer.state = "running";
  timer.intervalId = setInterval(timerTick, 250);
  updateTimerUI();
}

function pauseTimer() {
  if (timer.state !== "running") return;
  clearInterval(timer.intervalId);
  timer.intervalId = null;
  timer.remaining = Math.max(0, Math.ceil((timer.endTime - Date.now()) / 1000));
  timer.state = "paused";
  updateTimerUI();
}

function resetTimer() {
  clearInterval(timer.intervalId);
  timer.intervalId = null;
  timer.remaining = timer.duration;
  timer.state = "idle";
  updateTimerUI();
}

function setTimerLength(minutes) {
  timer.duration = minutes * 60;
  resetTimer(); // changing the length always starts over
}

// Copies the timer's state onto the screen
function updateTimerUI() {
  const display = document.getElementById("timer-display");
  if (!display) return; // we're on another page right now
  display.textContent = formatTime(timer.remaining);
  document.getElementById("timer-bar").style.width = `${(1 - timer.remaining / timer.duration) * 100}%`;
  document.getElementById("timer-msg").textContent = TIMER_MESSAGES[timer.state];
  document.getElementById("timer-start").disabled = timer.state === "running";
  document.getElementById("timer-pause").disabled = timer.state !== "running";
  document.querySelectorAll(".preset").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.minutes) * 60 === timer.duration);
  });
}

function initTimer() {
  document.querySelectorAll(".preset").forEach((btn) => {
    btn.addEventListener("click", () => setTimerLength(Number(btn.dataset.minutes)));
  });
  document.getElementById("timer-start").addEventListener("click", startTimer);
  document.getElementById("timer-pause").addEventListener("click", pauseTimer);
  document.getElementById("timer-reset").addEventListener("click", resetTimer);
  updateTimerUI();
}

/* ----- 7. Task planner ----- */

// Each task looks like: { id: 123, text: "Do homework", done: false }
let tasks = loadSaved(KEY_TASKS, []);
if (!Array.isArray(tasks)) tasks = [];

function saveTasks() { saveValue(KEY_TASKS, tasks); }

// Draws the task list and the "N to do" counter
function renderTasks() {
  const list = document.getElementById("task-list");
  if (!list) return;

  const todo = tasks.filter((t) => !t.done).length;
  const done = tasks.length - todo;
  document.getElementById("task-count").textContent = done ? `${todo} to do, ${done} done` : `${todo} to do`;

  if (!tasks.length) {
    list.innerHTML = `<li class="empty">No tasks yet. Add your first one above.</li>`;
    return;
  }
  list.innerHTML = tasks.map((t) => `
    <li class="task ${t.done ? "done" : ""}">
      <label class="task-check">
        <input type="checkbox" data-id="${t.id}" ${t.done ? "checked" : ""} />
        <span class="box">${icon("check")}</span>
        <span class="task-text">${escapeHTML(t.text)}</span>
      </label>
      <button class="icon-btn small" type="button" data-delete="${t.id}" aria-label="Delete task">${icon("trash")}</button>
    </li>`).join("");
}

function initTasks() {
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const list = document.getElementById("task-list");

  // Add a task
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    // id must be unique: current time plus a random number for safety
    tasks.push({ id: Date.now() * 1000 + Math.floor(Math.random() * 1000), text: text, done: false });
    saveTasks();
    input.value = "";
    renderTasks();
  });

  // Tick / untick (one listener for the whole list: event delegation again)
  list.addEventListener("change", (e) => {
    if (!e.target.matches("input[type=checkbox]")) return;
    const task = tasks.find((t) => t.id === Number(e.target.dataset.id));
    if (task) { task.done = e.target.checked; saveTasks(); renderTasks(); }
  });

  // Delete
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-delete]");
    if (!btn) return;
    tasks = tasks.filter((t) => t.id !== Number(btn.dataset.delete));
    saveTasks();
    renderTasks();
  });

  renderTasks();
}

/* ----- 8. Today on campus (upcoming dates) ----- */

let calendarCache = null;

// "2026-12-18" -> a real Date at midnight, local time
function parseDate(text) {
  const [y, m, d] = text.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// Used only if data/calendar.json can't load. Dates are made relative to
// today so the list is never empty while you test.
function fallbackCalendar() {
  const samples = [
    [3, "Mid-semester exams begin", "Exam"],
    [9, "Internal assessment marks out", "Results"],
    [14, "Holiday", "Holiday"],
    [21, "Classes resume after break", "Classes"],
    [30, "Project submission deadline", "Deadline"],
  ];
  return samples.map(([days, title, type]) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { date: iso, title: title, type: type };
  });
}

async function loadCalendar() {
  if (!calendarCache) {
    calendarCache = fallbackCalendar();
    try {
      const res = await fetch("data/calendar.json");
      if (res.ok) calendarCache = (await res.json()).events;
    } catch (e) { /* opened as a file: keep the fallback */ }
  }

  const list = document.getElementById("date-list");
  if (!list) return;

  // Keep only today and later, sort by date, show the nearest 5
  const todayMidnight = new Date();
  todayMidnight.setHours(0, 0, 0, 0);
  const upcoming = calendarCache
    .map((ev) => ({ ...ev, when: parseDate(ev.date) }))
    .filter((ev) => ev.when >= todayMidnight)
    .sort((a, b) => a.when - b.when)
    .slice(0, 5);

  if (!upcoming.length) {
    list.innerHTML = `<li class="empty">No upcoming dates right now.</li>`;
    return;
  }
  list.innerHTML = upcoming.map((ev) => `
    <li class="date-item">
      <span class="date-badge">
        <strong>${ev.when.getDate()}</strong>
        <small>${ev.when.toLocaleDateString("en-IN", { month: "short" })}</small>
      </span>
      <span class="date-text">
        <strong>${escapeHTML(ev.title)}</strong>
        <small>${ev.when.toLocaleDateString("en-IN", { weekday: "long" })}, ${escapeHTML(ev.type)}</small>
      </span>
    </li>`).join("");
}

/* ---------- 8. EMERGENCY PAGE ---------- */

// What the person has chosen on this page: category pill, search text, sort
const emState = { category: "All", query: "", sortByDistance: false };

// Turns "1.2 km" into 1.2 and "800 m" into 0.8. Unknown distances become
// Infinity, which sorts them to the END of the list.
function distanceInKm(text) {
  if (!text) return Infinity;
  const match = String(text).toLowerCase().match(/([\d.]+)\s*(km|m)\b/);
  if (!match) return Infinity;
  const n = parseFloat(match[1]);
  return match[2] === "m" ? n / 1000 : n;
}

// The page layout. NOTE: the red "Call 112" banner is plain HTML on purpose.
// It does not wait for any data, so it is there instantly, even offline.
function emergencyPageHTML() {
  return `
  <div class="em-page">
    <div class="page-head">
      <h1>Emergency contacts</h1>
      <p>Tap Call to ring straight from your phone. Keep this page handy.</p>
    </div>

    <section class="em-alert" aria-label="Emergency number">
      <span class="em-alert-icon">${icon("siren")}</span>
      <div class="em-alert-text">
        <strong>In danger? Call 112 now</strong>
        <small>One number for police, fire and ambulance.</small>
      </div>
      <a class="em-call-big" href="tel:112">${icon("phone")}Call 112</a>
    </section>

    <div id="em-notice"></div>

    <div class="em-controls">
      <div class="em-pills" id="em-pills" role="group" aria-label="Filter by category"></div>
      <div class="em-tools">
        <div class="em-search">
          ${icon("search")}
          <input id="em-search" type="search" placeholder="Search by name…" autocomplete="off" aria-label="Search contacts by name" />
        </div>
        <button class="em-sort" id="em-sort" type="button" aria-pressed="false">${icon("sort")}Sort by distance</button>
      </div>
    </div>

    <p class="em-count" id="em-count" role="status"></p>
    <div class="em-grid" id="em-grid"><p class="empty">Loading contacts…</p></div>

    <footer class="em-foot">
      <p id="em-updated"></p>
      <p>Always verify numbers. This is an unofficial student-run list.</p>
    </footer>
  </div>`;
}

// Loads the data, then connects the pills, search box, sort button and cards
async function initEmergencyPage() {
  const data = await loadEmergencyData();
  const grid = document.getElementById("em-grid");
  if (!grid) return; // the person left this page while the data was loading

  // Start every visit fresh
  emState.category = "All";
  emState.query = "";
  emState.sortByDistance = false;

  // Warn if we are only showing the small built-in list
  if (data.fromFallback) {
    document.getElementById("em-notice").innerHTML = `
      <div class="em-notice">
        <strong>Showing national helplines only.</strong>
        data/emergency.js could not be read. Check that index.html has the line
        &lt;script src="data/emergency.js" defer&gt;&lt;/script&gt; above app.js, and that the file
        has no typo (open the browser Console with F12 to see the error).
      </div>`;
  }

  // "Last updated" note
  const updated = data.lastUpdated
    ? parseDate(data.lastUpdated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : "not available";
  document.getElementById("em-updated").textContent = `Last updated: ${updated}`;

  // Category pills: "All" plus one per category in the JSON file
  const pills = document.getElementById("em-pills");
  pills.innerHTML = [{ name: "All", short: "All" }, ...data.categories].map((cat) => `
    <button class="em-pill ${cat.name === "All" ? "active" : ""}" type="button"
            data-cat="${escapeHTML(cat.name)}" aria-pressed="${cat.name === "All"}">${escapeHTML(cat.short)}</button>`).join("");

  pills.addEventListener("click", (e) => {
    const btn = e.target.closest(".em-pill");
    if (!btn) return;
    emState.category = btn.dataset.cat;
    pills.querySelectorAll(".em-pill").forEach((p) => {
      const on = p === btn;
      p.classList.toggle("active", on);
      p.setAttribute("aria-pressed", String(on));
    });
    renderEmergencyCards(data);
  });

  // Search box (filters as you type)
  document.getElementById("em-search").addEventListener("input", (e) => {
    emState.query = e.target.value;
    renderEmergencyCards(data);
  });

  // Sort toggle
  const sortBtn = document.getElementById("em-sort");
  sortBtn.addEventListener("click", () => {
    emState.sortByDistance = !emState.sortByDistance;
    sortBtn.setAttribute("aria-pressed", String(emState.sortByDistance));
    renderEmergencyCards(data);
  });

  // Copy number buttons (event delegation: one listener for every card)
  grid.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const ok = await copyToClipboard(btn.dataset.copy);
    const label = btn.querySelector("span");
    label.textContent = ok ? "Copied!" : "Copy failed";
    btn.classList.toggle("copied", ok);
    clearTimeout(btn.resetTimer);
    btn.resetTimer = setTimeout(() => {
      label.textContent = "Copy number";
      btn.classList.remove("copied");
    }, 2000);
  });

  renderEmergencyCards(data);
}

// Copies text to the clipboard. Returns true if it worked.
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) { /* not allowed here (e.g. a file:// page): try the old way */ }
  try {
    const box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(box);
    box.select();
    const ok = document.execCommand("copy");
    box.remove();
    return ok;
  } catch (e) {
    return false;
  }
}

// Applies the filter + search + sort, then draws the cards
function renderEmergencyCards(data) {
  const grid = document.getElementById("em-grid");
  if (!grid) return;

  const q = emState.query.trim().toLowerCase();
  let list = data.contacts.filter((c) => {
    // A contact matches a category if it belongs to it OR lists it in "alsoIn"
    const inCategory = emState.category === "All" || c.category === emState.category || (c.alsoIn || []).includes(emState.category);
    const matchesSearch = !q || `${c.name} ${c.address || ""}`.toLowerCase().includes(q);
    return inCategory && matchesSearch;
  });

  const anyDistance = data.contacts.some((c) => c.distance);
  if (emState.sortByDistance) {
    list = [...list].sort((a, b) => {
      const da = distanceInKm(a.distance), db = distanceInKm(b.distance);
      return da === db ? 0 : da < db ? -1 : 1;
    });
  }

  let countText = `Showing ${list.length} contact${list.length === 1 ? "" : "s"}`;
  if (emState.sortByDistance && !anyDistance) {
    countText += ". No distances have been added yet, so the normal order is kept.";
  }
  document.getElementById("em-count").textContent = countText;

  grid.innerHTML = list.length
    ? list.map(contactCardHTML).join("")
    : `<p class="empty">No contacts match. Try another category or clear the search box.</p>`;
}

// The HTML for ONE contact card
function contactCardHTML(c) {
  const name = escapeHTML(c.name);

  const badges = `
    <span class="em-tag">${escapeHTML(c.category)}</span>
    ${c.open24x7 ? `<span class="em-tag green">${icon("clock")}24x7</span>` : ""}
    ${c.placeholder ? `<span class="em-tag amber">Placeholder</span>` : ""}`;

  const where = [
    c.distance ? `<span class="em-where">${icon("pin")}${escapeHTML(c.distance)} away</span>` : "",
    c.address  ? `<span class="em-where">${escapeHTML(c.address)}</span>` : "",
  ].join("");

  // Extra phone numbers become small tap-to-call links
  const alts = (c.altPhones || []).length
    ? `<p class="em-alt">Also call: ${c.altPhones.map((p) => `<a href="${phoneHref(p)}">${escapeHTML(p)}</a>`).join("")}</p>`
    : "";

  const note = c.note ? `<p class="em-note">${escapeHTML(c.note)}</p>` : "";

  // Big call button. Placeholders get a switched-off version so nobody dials 0000000000.
  const callBtn = c.placeholder
    ? `<span class="em-call disabled" aria-disabled="true">${icon("phone")}Number not added yet</span>`
    : `<a class="em-call" href="${phoneHref(c.phone)}" aria-label="Call ${name} on ${escapeHTML(c.phone)}">${icon("phone")}Call ${escapeHTML(c.phone)}</a>`;

  const directions = /^https?:\/\//.test(c.mapLink || "")
    ? `<a class="em-btn" href="${escapeHTML(c.mapLink)}" target="_blank" rel="noopener">${icon("navigation")}Directions</a>`
    : "";
  const copy = c.placeholder
    ? ""
    : `<button class="em-btn" type="button" data-copy="${escapeHTML(c.phone)}">${icon("copy")}<span aria-live="polite">Copy number</span></button>`;

  return `
    <article class="em-card">
      <div>
        <h3>${name}</h3>
        <div class="em-badges">${badges}</div>
      </div>
      ${where ? `<div class="em-wheres">${where}</div>` : ""}
      ${alts}
      ${note}
      <div class="em-actions">
        ${callBtn}
        ${directions || copy ? `<div class="em-secondary">${directions}${copy}</div>` : ""}
      </div>
    </article>`;
}

/* ---------- 9. FACULTY DIRECTORY + OFFICIAL LINKS ---------- */

// Colours for the round initials badges (they repeat if there are more people)
const FACULTY_TINTS = ["#3b82f6", "#10b981", "#f59e0b", "#a855f7", "#ec4899", "#06b6d4"];

// "Dr. Manisha Bharati" -> "MB" (ignores titles like Dr., Prof., Mr., Mrs.)
function initialsOf(name) {
  const words = name.replace(/\b(dr|prof|mr|mrs|ms)\.?\s/gi, "").trim().split(/\s+/);
  const first = words[0] ? words[0][0] : "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

// Reads the list from data/faculty.js (loaded by index.html before this file)
function getFaculty() {
  const data = window.FACULTY_DATA;
  return data && Array.isArray(data.faculty) ? data.faculty : null;
}

function facultyPageHTML(page) {
  return `
  <div class="page-head">
    <h1>${page.title}</h1>
    <p>${page.blurb}</p>
  </div>
  <div class="fac-notice">
    Phone numbers and email addresses are <strong>not added yet</strong>.
    The Call and Email buttons switch on automatically once they are added in <code>data/faculty.js</code>.
  </div>
  <div class="fac-tools">
    <div class="em-search">
      ${icon("search")}
      <input id="fac-search" type="search" placeholder="Search by name or subject…" autocomplete="off" aria-label="Search faculty" />
    </div>
  </div>
  <p class="em-count" id="fac-count" role="status"></p>
  <div class="fac-grid" id="fac-grid"></div>`;
}

function initFacultyPage() {
  const search = document.getElementById("fac-search");
  search.addEventListener("input", () => renderFaculty(search.value));
  renderFaculty("");
}

function renderFaculty(query) {
  const grid = document.getElementById("fac-grid");
  if (!grid) return;
  const all = getFaculty();
  if (!all) {
    grid.innerHTML = `<p class="empty">The faculty list could not be loaded. Check that index.html has the line for data/faculty.js.</p>`;
    return;
  }
  const q = query.trim().toLowerCase();
  const list = all.filter((f) => `${f.name} ${f.role} ${f.subject}`.toLowerCase().includes(q));
  document.getElementById("fac-count").textContent = `Showing ${list.length} of ${all.length} faculty`;

  grid.innerHTML = list.length
    ? list.map((f, i) => facultyCardHTML(f, all.indexOf(f))).join("")
    : `<p class="empty">No faculty match your search.</p>`;
}

function facultyCardHTML(f, index) {
  const tint = FACULTY_TINTS[index % FACULTY_TINTS.length];
  const hasPhone = f.phone && f.phone.trim();
  const hasEmail = f.email && f.email.trim();

  // A real link when the value exists, otherwise a switched-off placeholder button
  const callBtn = hasPhone
    ? `<a class="fac-btn" href="${phoneHref(f.phone)}">${icon("phone")}Call</a>`
    : `<span class="fac-btn disabled" aria-disabled="true">${icon("phone")}Call: not added</span>`;
  const mailBtn = hasEmail
    ? `<a class="fac-btn" href="mailto:${escapeHTML(f.email.trim())}">${icon("mail")}Email</a>`
    : `<span class="fac-btn disabled" aria-disabled="true">${icon("mail")}Email: not added</span>`;

  return `
    <article class="fac-card">
      <div class="fac-top">
        <span class="fac-avatar" style="--tint:${tint}" aria-hidden="true">${escapeHTML(initialsOf(f.name))}</span>
        <div class="fac-info">
          <h3>${escapeHTML(f.name)}</h3>
          ${f.role ? `<span class="em-tag green">${escapeHTML(f.role)}</span>` : ""}
        </div>
      </div>
      ${f.subject ? `<p class="fac-subject">${escapeHTML(f.subject)}</p>` : ""}
      <div class="fac-actions">${callBtn}${mailBtn}</div>
    </article>`;
}

// The "Official university links" block on the Study Materials page
function officialLinksHTML() {
  const data = window.LINKS_DATA;
  const links = data && Array.isArray(data.links) ? data.links : [];
  if (!links.length) return "";
  const cards = links.map((l) => {
    let host = "";
    try { host = new URL(l.url).hostname; } catch (e) {}
    return `
      <a class="link-card" href="${escapeHTML(l.url)}" target="_blank" rel="noopener">
        <span class="card-icon">${icon(ICONS[l.icon] ? l.icon : "external")}</span>
        <span class="link-text">
          <strong>${escapeHTML(l.title)}</strong>
          <small>${escapeHTML(l.description || "")}</small>
          <small class="link-host">${escapeHTML(host)}</small>
        </span>
        <span class="link-ext" aria-hidden="true">${icon("external")}</span>
      </a>`;
  }).join("");
  return `
    <h2 class="section-title">Official university links</h2>
    <div class="link-grid">${cards}</div>
    <div class="spacer"></div>`;
}

/* ---------- 10. TIMETABLE ---------- */

const KEY_TIMETABLE = "indieiu-timetable"; // where the timetable is saved in the browser

// The six school days. "key" is what we store in the data; "label" is what people read.
const DAYS = [
  { key: "Mon", label: "Monday",    short: "Mon" },
  { key: "Tue", label: "Tuesday",   short: "Tue" },
  { key: "Wed", label: "Wednesday", short: "Wed" },
  { key: "Thu", label: "Thursday",  short: "Thu" },
  { key: "Fri", label: "Friday",    short: "Fri" },
  { key: "Sat", label: "Saturday",  short: "Sat" },
];

const TYPE_LABELS = { theory: "Theory", lab: "Lab", activity: "Activity" };

// Used only if data/subjects.json can't be loaded (e.g. a double-clicked file).
// Keep it in sync with the JSON file.
const SUBJECTS_FALLBACK = [
  { id: "applied-math",     name: "Applied Mathematics",                            short: "Applied Mathematics",          type: "theory",   color: "#3b82f6" },
  { id: "physics-emerging", name: "Physics for Emerging Technologies",              short: "Physics (Emerging Tech)",      type: "theory",   color: "#8b5cf6" },
  { id: "dlchb-theory",     name: "Digital Logic and Computer Hardware Basics",     short: "Digital Logic & Hardware",     type: "theory",   color: "#f59e0b" },
  { id: "dlchb-lab",        name: "Digital Logic and Computer Hardware Basics Lab", short: "Digital Logic & Hardware Lab", type: "lab",      color: "#f97316" },
  { id: "pps-theory",       name: "Programming Paradigm and Problem Solving",       short: "Programming (PPS)",            type: "theory",   color: "#10b981" },
  { id: "pps-lab",          name: "Programming Paradigm and Problem Solving Lab",   short: "Programming (PPS) Lab",        type: "lab",      color: "#14b8a6" },
  { id: "dpgai-theory",     name: "Digital Productivity and Generative AI Tools",   short: "Digital Productivity & GenAI", type: "theory",   color: "#ec4899" },
  { id: "dfi-lab",          name: "Digital Fabrication and Innovation Lab",         short: "Digital Fabrication Lab",      type: "lab",      color: "#06b6d4" },
  { id: "prof-comm",        name: "Professional Communication Skills",              short: "Professional Communication",   type: "theory",   color: "#84cc16" },
  { id: "yoga-wellness",    name: "Physical Fitness / Wellness Program (Yoga)",     short: "Yoga / Wellness",              type: "activity", color: "#f43f5e" },
];

// Used only if data/timetable.json can't be loaded. Same placeholder slots, no classes.
const DEFAULT_TIMETABLE = {
  slots: [
    { id: "s1", start: "09:00", end: "10:00" }, { id: "s2", start: "10:00", end: "11:00" },
    { id: "s3", start: "11:00", end: "12:00" }, { id: "s4", start: "12:00", end: "13:00" },
    { id: "s5", start: "13:00", end: "14:00" }, { id: "s6", start: "14:00", end: "15:00" },
    { id: "s7", start: "15:00", end: "16:00" },
  ],
  cells: {},
};

/*
  HOW THE TIMETABLE DATA LOOKS:
  {
    slots: [ { id: "s1", start: "09:00", end: "10:00" }, ... ],     // the rows
    cells: { Mon: { s1: { subjectId, room, teacher, span } } }       // the classes
  }
  "span" is 1 for a normal class, or 2 when the class also uses the NEXT slot
  (a 2-hour lab). The covered slot then has no entry of its own.
*/

// The page's working state lives here
const tt = {
  data: null,      // { slots, cells }
  subjects: [],    // list from subjects.json
  edit: false,     // are we in edit mode?
  mobileDay: 0,    // which day tab is selected in the one-day view
  clockId: null,   // the timer that refreshes the "Today" card
  initToken: 0,    // lets an old, slow page load cancel itself
};

/* ----- Small helpers ----- */

function toMinutes(hhmm) {            // "09:30" -> 570
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}
function fmt12(hhmm) {                // "13:05" -> "1:05 PM"
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}
function fromMinutes(total) {         // 570 -> "09:30"
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}
function fmtHours(minutes) {          // 150 -> "2.5 hrs"
  const h = Math.round(minutes / 6) / 10;
  return `${h} hr${h === 1 ? "" : "s"}`;
}
function safeColor(c) {               // only allow real hex colours into style attributes
  return /^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "#3b82f6";
}
function todayIndex() {               // Monday = 0 ... Saturday = 5, Sunday = 6
  return (new Date().getDay() + 6) % 7;
}
function subjectOrUnknown(id) {
  return tt.subjects.find((s) => s.id === id) || { id, name: "Unknown subject", short: "Unknown subject", type: "theory", color: "#9a9aa5" };
}

/* ----- Loading and saving ----- */

let subjectsCache = null;
async function loadSubjects() {
  if (subjectsCache) return subjectsCache;
  let list = SUBJECTS_FALLBACK;
  try {
    const res = await fetch("data/subjects.json");   // relative path: works on GitHub Pages
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.subjects) && json.subjects.length) list = json.subjects;
    }
  } catch (e) { /* keep the fallback */ }
  subjectsCache = list;
  return list;
}

// Makes a unique id for a new slot, like "k3f9a"
function newSlotId(used) {
  let id;
  do { id = "s" + Math.random().toString(36).slice(2, 7); } while (used.has(id));
  return id;
}

// CLEANS any timetable (saved, default or imported) so the rest of the code can
// trust it: valid times, known subjects, spans that really fit.
// Returns { data, dropped } or null if there is no usable slot at all.
function sanitizeTimetable(raw) {
  if (!raw || !Array.isArray(raw.slots)) return null;
  const timeRe = /^(\d{1,2}):(\d{2})$/;
  const slots = [];
  const used = new Set();
  for (const s of raw.slots.slice(0, 14)) {            // at most 14 slots
    if (!s || typeof s.start !== "string" || typeof s.end !== "string") continue;
    const a = s.start.trim().match(timeRe), b = s.end.trim().match(timeRe);
    if (!a || !b || +a[1] > 23 || +b[1] > 23 || +a[2] > 59 || +b[2] > 59) continue;
    const start = `${a[1].padStart(2, "0")}:${a[2]}`;
    const end = `${b[1].padStart(2, "0")}:${b[2]}`;
    if (toMinutes(end) <= toMinutes(start)) continue;  // end must be after start
    const id = typeof s.id === "string" && s.id && !used.has(s.id) ? s.id.slice(0, 20) : newSlotId(used);
    used.add(id);
    slots.push({ id, start, end });
  }
  if (!slots.length) return null;

  const cells = {};
  let dropped = 0; // how many classes we had to skip
  const rawCells = raw.cells && typeof raw.cells === "object" ? raw.cells : {};
  for (const day of DAYS) {
    const rawDay = rawCells[day.key];
    if (!rawDay || typeof rawDay !== "object") continue;
    let covered = false; // true when the previous slot's class spans into this one
    slots.forEach((slot, i) => {
      const c = rawDay[slot.id];
      if (covered) { covered = false; if (c) dropped++; return; }
      if (!c || typeof c !== "object") return;
      if (!tt.subjects.some((s) => s.id === c.subjectId)) { dropped++; return; } // unknown subject
      let span = c.span === 2 ? 2 : 1;
      const next = slots[i + 1];
      if (span === 2 && (!next || rawDay[next.id])) span = 1; // can't span: no next slot, or it is taken
      cells[day.key] = cells[day.key] || {};
      cells[day.key][slot.id] = {
        subjectId: c.subjectId,
        room: String(c.room || "").slice(0, 20),
        teacher: String(c.teacher || "").slice(0, 40),
        span,
      };
      if (span === 2) covered = true;
    });
  }
  return { data: { slots, cells }, dropped };
}

// Default timetable: data/timetable.json if it exists, otherwise the built-in one
async function fetchDefaultTimetable() {
  try {
    const res = await fetch("data/timetable.json");
    if (res.ok) {
      const clean = sanitizeTimetable(await res.json());
      if (clean) return clean.data;
    }
  } catch (e) { /* use the built-in one */ }
  return sanitizeTimetable(DEFAULT_TIMETABLE).data;
}

// A saved timetable wins. If nothing is saved yet, use the default.
async function loadTimetableData() {
  const saved = sanitizeTimetable(loadSaved(KEY_TIMETABLE, null));
  return saved ? saved.data : await fetchDefaultTimetable();
}

function saveTimetable() {
  saveValue(KEY_TIMETABLE, { slots: tt.data.slots, cells: tt.data.cells });
}

/* ----- Reading the timetable ----- */

function cellAt(dayKey, slotId) {
  return (tt.data.cells[dayKey] || {})[slotId] || null;
}
// Is this slot "used up" by a 2-slot class that started in the slot above it?
function isCovered(dayKey, slotIndex) {
  if (slotIndex === 0) return false;
  const above = cellAt(dayKey, tt.data.slots[slotIndex - 1].id);
  return !!(above && above.span === 2);
}
// All classes of one day, in order. A 2-slot class is ONE item that lasts 2 slots.
function classesForDay(dayKey) {
  const { slots } = tt.data;
  const list = [];
  slots.forEach((slot, i) => {
    const cell = cellAt(dayKey, slot.id);
    if (!cell || isCovered(dayKey, i)) return;
    const span = cell.span === 2 && slots[i + 1] ? 2 : 1;
    let minutes = 0;
    for (let k = i; k < i + span; k++) minutes += toMinutes(slots[k].end) - toMinutes(slots[k].start);
    list.push({ slotIndex: i, slot, span, cell, subject: subjectOrUnknown(cell.subjectId),
                start: slot.start, end: slots[i + span - 1].end, minutes });
  });
  return list;
}
function weekStats() {
  let classes = 0, minutes = 0;
  DAYS.forEach((d) => classesForDay(d.key).forEach((c) => { classes++; minutes += c.minutes; }));
  return { classes, minutes };
}
function metaText(cell) {
  return [cell.room ? `Room ${cell.room}` : "", cell.teacher].filter(Boolean).join(", ");
}

/* ----- The page layout ----- */

function timetablePageHTML() {
  return `
  <div class="tt-page">
    <div class="page-head">
      <h1>Timetable</h1>
      <p>Your weekly classes. Today's schedule is at the top.</p>
    </div>

    <section id="tt-today" aria-label="Today's classes"></section>

    <section class="tt-week">
      <div class="tt-toolbar">
        <h2 class="section-title">This week</h2>
        <div class="tt-actions">
          <button class="btn primary small" id="tt-edit" type="button" aria-pressed="false">Edit timetable</button>
          <button class="btn small" id="tt-share" type="button">Export / Import</button>
          <button class="btn ghost small" id="tt-reset" type="button">Reset to default</button>
        </div>
      </div>
      <p class="tt-hint" id="tt-hint"></p>
      <div class="tt-tabs" id="tt-tabs" role="group" aria-label="Choose a day"></div>
      <div id="tt-board"><p class="empty">Loading timetable…</p></div>
      <button class="btn tt-addslot" id="tt-addslot" type="button" hidden>${icon("plus")}Add time slot</button>
    </section>
  </div>`;
}

async function initTimetablePage() {
  stopTimetableClock();
  tt.edit = false;
  const token = ++tt.initToken;
  tt.subjects = await loadSubjects();
  const data = await loadTimetableData();
  // The person may have left the page (or reopened it) while we were loading
  if (token !== tt.initToken || !document.getElementById("tt-board")) return;
  tt.data = data;
  tt.mobileDay = todayIndex() > 5 ? 0 : todayIndex();

  const board = document.getElementById("tt-board");

  // Tap a cell (edit mode), remove a slot
  board.addEventListener("click", (e) => {
    const removeBtn = e.target.closest("[data-remove-slot]");
    if (removeBtn) return removeSlot(removeBtn.dataset.removeSlot);
    const cell = e.target.closest("button.tt-cell[data-slot]");
    if (cell && tt.edit) openCellDialog(cell.dataset.day, cell.dataset.slot);
  });

  // Change a slot's start / end time
  board.addEventListener("change", (e) => {
    const input = e.target.closest(".tt-time");
    if (!input) return;
    const slot = tt.data.slots.find((s) => s.id === input.dataset.slot);
    if (!slot) return;
    const which = input.dataset.which;      // "start" or "end"
    if (!input.value) { input.value = slot[which]; return; }
    const candidate = { ...slot, [which]: input.value };
    if (toMinutes(candidate.end) <= toMinutes(candidate.start)) {
      showToast("The end time must be after the start time.");
      input.value = slot[which];            // put the old time back
      return;
    }
    slot[which] = input.value;
    saveTimetable();
    renderTimetable();
  });

  // Day tabs (one-day view)
  document.getElementById("tt-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-day-tab]");
    if (!tab) return;
    tt.mobileDay = Number(tab.dataset.dayTab);
    renderTimetable();
  });

  document.getElementById("tt-edit").addEventListener("click", () => {
    tt.edit = !tt.edit;
    renderTimetable();
  });
  document.getElementById("tt-addslot").addEventListener("click", addSlot);
  document.getElementById("tt-share").addEventListener("click", openShareDialog);
  document.getElementById("tt-reset").addEventListener("click", () => {
    confirmDialog({
      title: "Reset to default?",
      message: "This replaces your timetable with the default one. Your own changes will be lost. Tip: use Export first if you want a backup.",
      confirmLabel: "Reset timetable",
      danger: true,
      onConfirm: async () => {
        try { localStorage.removeItem(KEY_TIMETABLE); } catch (e) {}
        tt.data = await fetchDefaultTimetable();
        renderTimetable();
        showToast("Timetable reset to the default.");
      },
    });
  });

  renderTimetable();
  tt.clockId = setInterval(renderTodayCard, 30000); // keep "Now / Next" fresh
}

function stopTimetableClock() {
  if (tt.clockId) { clearInterval(tt.clockId); tt.clockId = null; }
}

// Redraws everything on the page
function renderTimetable() {
  if (!document.getElementById("tt-board") || !tt.data) return;
  const editBtn = document.getElementById("tt-edit");
  editBtn.textContent = tt.edit ? "Done editing" : "Edit timetable";
  editBtn.setAttribute("aria-pressed", String(tt.edit));
  document.getElementById("tt-addslot").hidden = !tt.edit;

  const stats = weekStats();
  document.getElementById("tt-hint").textContent = tt.edit
    ? "Edit mode: tap a cell to add or change a class. Change the slot times directly. Everything saves automatically."
    : stats.classes
      ? `${stats.classes} class${stats.classes === 1 ? "" : "es"} this week, ${fmtHours(stats.minutes)} in total. A 2-slot class counts as 2 slots of time.`
      : "No classes yet. Tap Edit timetable to add some, or Export / Import to load a classmate's.";

  renderTodayCard();
  renderTabs();
  const board = document.getElementById("tt-board");
  board.className = tt.edit ? "editing" : "";
  board.innerHTML = gridHTML() + dayViewHTML();
}

/* ----- Today card ----- */

function renderTodayCard() {
  const el = document.getElementById("tt-today");
  if (!el || !tt.data) return;
  const now = new Date();
  const dayIdx = todayIndex();
  const dateText = now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  let summary = "", status = "", body = "";
  if (dayIdx > 5) {
    body = `<p class="tt-empty">No classes on Sunday. Enjoy your day off!</p>`;
  } else {
    const list = classesForDay(DAYS[dayIdx].key);
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const current = list.findIndex((c) => nowMin >= toMinutes(c.start) && nowMin < toMinutes(c.end));
    const next = current === -1 ? list.findIndex((c) => toMinutes(c.start) > nowMin) : -1;
    const totalMin = list.reduce((sum, c) => sum + c.minutes, 0);
    summary = list.length ? `${list.length} class${list.length === 1 ? "" : "es"}, ${fmtHours(totalMin)}` : "";

    if (!list.length) {
      body = `<p class="tt-empty">${weekStats().classes ? "No classes today." : "Your timetable is empty. Tap Edit timetable below to add your classes."}</p>`;
    } else {
      if (current !== -1) status = `Now: <strong>${escapeHTML(list[current].subject.name)}</strong> until ${fmt12(list[current].end)}`;
      else if (next !== -1) status = `Next: <strong>${escapeHTML(list[next].subject.name)}</strong> at ${fmt12(list[next].start)}`;
      else status = "All done for today.";

      body = `<ul class="tt-classlist">` + list.map((c, i) => {
        const state = i === current ? "now" : i === next ? "next" : nowMin >= toMinutes(c.end) ? "past" : "";
        const meta = metaText(c.cell);
        return `
        <li class="tt-class ${state}" style="--c:${safeColor(c.subject.color)}">
          <div class="tt-class-time"><strong>${fmt12(c.start)}</strong><span>${fmt12(c.end)}</span></div>
          <div class="tt-class-main">
            <strong>${escapeHTML(c.subject.name)}</strong>
            <span class="tt-class-meta">
              <span class="tt-badge">${TYPE_LABELS[c.subject.type] || ""}${c.span === 2 ? ", 2 slots" : ""}</span>
              ${meta ? `<span>${escapeHTML(meta)}</span>` : ""}
            </span>
          </div>
          ${state === "now" || state === "next" ? `<span class="tt-state ${state}">${state === "now" ? "Now" : "Next"}</span>` : ""}
        </li>`;
      }).join("") + `</ul>`;
    }
  }

  el.innerHTML = `
    <div class="card tt-todaycard">
      <div class="tt-today-head">
        <div><h2>Today</h2><p>${dateText}</p></div>
        ${summary ? `<span class="tt-summary">${summary}</span>` : ""}
      </div>
      ${status ? `<p class="tt-status">${status}</p>` : ""}
      ${body}
    </div>`;
}

/* ----- The weekly grid (wide screens) and the one-day view (small screens) ----- */

function renderTabs() {
  const today = todayIndex();
  document.getElementById("tt-tabs").innerHTML = DAYS.map((d, i) => `
    <button class="tt-tab ${i === tt.mobileDay ? "active" : ""} ${i === today ? "is-today" : ""}" type="button"
            data-day-tab="${i}" aria-pressed="${i === tt.mobileDay}" aria-label="${d.label}${i === today ? ", today" : ""}">${d.short}</button>`).join("");
}

// One slot's time: plain text normally, two time boxes + a remove button in edit mode
function slotHeadHTML(slot, wide) {
  if (!tt.edit) {
    return wide
      ? `<strong>${fmt12(slot.start)}</strong><span>${fmt12(slot.end)}</span>`
      : `<span>${fmt12(slot.start)} to ${fmt12(slot.end)}</span>`;
  }
  return `
    <div class="tt-timeedit">
      <input class="tt-time" type="time" value="${slot.start}" data-slot="${slot.id}" data-which="start" aria-label="Start time" />
      <input class="tt-time" type="time" value="${slot.end}" data-slot="${slot.id}" data-which="end" aria-label="End time" />
      <button class="tt-remove" type="button" data-remove-slot="${slot.id}" aria-label="Remove the ${fmt12(slot.start)} slot">${icon("trash")}</button>
    </div>`;
}

// One cell (a class, or an empty space). "full" = show the long subject name.
function cellHTML(dayKey, slot, i, placement, full) {
  const cell = cellAt(dayKey, slot.id);
  const day = DAYS.find((d) => d.key === dayKey);
  if (!cell) {
    return tt.edit
      ? `<button class="tt-cell empty" type="button" data-day="${dayKey}" data-slot="${slot.id}" style="${placement}"
                 aria-label="Add a class: ${day.label}, ${fmt12(slot.start)}">${icon("plus")}<span>Add</span></button>`
      : `<div class="tt-cell empty" style="${placement}">${full ? '<span class="tt-free">Free period</span>' : ""}</div>`;
  }
  const subject = subjectOrUnknown(cell.subjectId);
  const span = cell.span === 2 && tt.data.slots[i + 1] ? 2 : 1;
  const meta = metaText(cell);
  const name = full ? subject.name : (subject.short || subject.name);
  const inner = `
    <span class="tt-name">${escapeHTML(name)}</span>
    <span class="tt-badge">${TYPE_LABELS[subject.type] || ""}${span === 2 ? ", 2 slots" : ""}</span>
    ${meta ? `<span class="tt-sub">${escapeHTML(meta)}</span>` : ""}`;
  const style = `--c:${safeColor(subject.color)};${placement}`;
  return tt.edit
    ? `<button class="tt-cell" type="button" data-day="${dayKey}" data-slot="${slot.id}" style="${style}" title="${escapeHTML(subject.name)}"
               aria-label="Edit ${escapeHTML(subject.name)}, ${day.label}, ${fmt12(slot.start)}">${inner}</button>`
    : `<div class="tt-cell" style="${style}" title="${escapeHTML(subject.name)}">${inner}</div>`;
}

// Wide layout: a CSS grid. Every item is placed in an exact row and column,
// so a 2-slot class can simply stretch over 2 rows.
function gridHTML() {
  const { slots } = tt.data;
  const today = todayIndex();
  let html = `<div class="tt-scroll"><div class="tt-grid">`;
  html += `<div class="tt-corner" style="grid-column:1;grid-row:1"></div>`;
  DAYS.forEach((d, c) => {
    html += `<div class="tt-dayhead ${c === today ? "today" : ""}" style="grid-column:${c + 2};grid-row:1">${d.label}</div>`;
  });
  slots.forEach((slot, r) => {
    html += `<div class="tt-slothead" style="grid-column:1;grid-row:${r + 2}">${slotHeadHTML(slot, true)}</div>`;
    DAYS.forEach((d, c) => {
      if (isCovered(d.key, r)) return; // this spot is taken by the class above
      const cell = cellAt(d.key, slot.id);
      const span = cell && cell.span === 2 && slots[r + 1] ? 2 : 1;
      html += cellHTML(d.key, slot, r, `grid-column:${c + 2};grid-row:${r + 2} / span ${span};`, false);
    });
  });
  return html + `</div></div>`;
}

// Narrow layout: one day at a time
function dayViewHTML() {
  const day = DAYS[tt.mobileDay];
  const { slots } = tt.data;
  let rows = "";
  slots.forEach((slot, i) => {
    const covered = isCovered(day.key, i);
    if (covered && !tt.edit) return; // the class above already shows both slots
    const cell = cellAt(day.key, slot.id);
    let timeHTML;
    if (tt.edit) timeHTML = slotHeadHTML(slot, false);
    else if (cell && cell.span === 2 && slots[i + 1]) timeHTML = `<span>${fmt12(slot.start)} to ${fmt12(slots[i + 1].end)}</span>`;
    else timeHTML = slotHeadHTML(slot, false);
    const body = covered
      ? `<div class="tt-cell empty tt-covered"><span class="tt-free">Part of the 2-slot class above</span></div>`
      : cellHTML(day.key, slot, i, "", true);
    rows += `<div class="tt-row"><div class="tt-rowtime">${timeHTML}</div><div class="tt-rowcell">${body}</div></div>`;
  });
  return `<div class="tt-dayview" aria-label="${day.label}">${rows}</div>`;
}

/* ----- Add / remove slots ----- */

function addSlot() {
  const { slots } = tt.data;
  if (slots.length >= 14) return showToast("That is the most slots you can have (14).");
  const last = slots[slots.length - 1];
  let start = last ? toMinutes(last.end) : 9 * 60;
  start = Math.min(start, 22 * 60 + 30);              // keep the new slot inside the same day
  const end = Math.min(start + 60, 23 * 60 + 59);
  slots.push({ id: newSlotId(new Set(slots.map((s) => s.id))), start: fromMinutes(start), end: fromMinutes(end) });
  saveTimetable();
  renderTimetable();
}

function removeSlot(slotId) {
  const { slots, cells } = tt.data;
  const index = slots.findIndex((s) => s.id === slotId);
  if (index === -1) return;
  if (slots.length <= 1) return showToast("Keep at least one time slot.");

  // How many classes touch this slot? (its own, plus 2-slot classes from above)
  let affected = 0;
  DAYS.forEach((d) => {
    if (cellAt(d.key, slotId) || isCovered(d.key, index)) affected++;
  });

  const doRemove = () => {
    DAYS.forEach((d) => {
      const dayCells = cells[d.key];
      if (!dayCells) return;
      if (isCovered(d.key, index)) dayCells[slots[index - 1].id].span = 1; // shorten the class above
      delete dayCells[slotId];
    });
    slots.splice(index, 1);
    saveTimetable();
    renderTimetable();
  };

  if (!affected) return doRemove();
  confirmDialog({
    title: "Remove this time slot?",
    message: `${affected} class${affected === 1 ? " uses" : "es use"} this slot. Removing it clears ${affected === 1 ? "that class" : "those classes"} (a 2-slot class from the row above becomes a 1-slot class).`,
    confirmLabel: "Remove slot",
    danger: true,
    onConfirm: doRemove,
  });
}

/* ----- Small pop-up dialogs (cell editor, confirm, export / import) ----- */

let activeDialog = null;

// Builds a dialog using the same look as the Emergency pop-up
function openDialog({ title, html, focusSelector }) {
  closeDialog(true);
  const opener = document.activeElement;
  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `
    <div class="modal dialog" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
      <div class="modal-head">
        <div><h2 id="dlg-title">${title}</h2></div>
        <button class="icon-btn" type="button" data-close aria-label="Close">${icon("x")}</button>
      </div>
      ${html}
    </div>`;
  document.body.appendChild(backdrop);
  document.body.style.overflow = "hidden";
  activeDialog = { el: backdrop, opener };
  // Close on the X, any Cancel button, or a click on the dark area
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop || e.target.closest("[data-close]")) closeDialog();
  });
  (backdrop.querySelector(focusSelector || "[data-close]") || backdrop.querySelector("[data-close]")).focus();
  return { el: backdrop, close: closeDialog };
}

function closeDialog(silent) {
  if (!activeDialog) return;
  const { el, opener } = activeDialog;
  el.remove();
  activeDialog = null;
  document.body.style.overflow = "";
  if (silent) return;
  if (opener && document.body.contains(opener)) opener.focus();
  else pageEl.focus({ preventScroll: true });
}

// Escape closes the dialog, and Tab stays inside it (focus trap)
document.addEventListener("keydown", (e) => {
  if (!activeDialog) return;
  if (e.key === "Escape") { closeDialog(); return; }
  if (e.key !== "Tab") return;
  const items = [...activeDialog.el.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled])")];
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if (!activeDialog.el.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

function confirmDialog({ title, message, confirmLabel, danger, onConfirm }) {
  const dlg = openDialog({
    title,
    html: `
      <p class="dlg-text">${message}</p>
      <div class="dlg-actions">
        <button class="btn ${danger ? "danger" : "primary"}" type="button" id="dlg-yes">${confirmLabel}</button>
        <button class="btn" type="button" id="dlg-no" data-close>Cancel</button>
      </div>`,
    focusSelector: "#dlg-no", // the safe choice is focused first
  });
  dlg.el.querySelector("#dlg-yes").addEventListener("click", () => { closeDialog(true); onConfirm(); });
}

// The dialog that opens when you tap a cell in edit mode
function openCellDialog(dayKey, slotId) {
  const { slots } = tt.data;
  const index = slots.findIndex((s) => s.id === slotId);
  const slot = slots[index];
  const day = DAYS.find((d) => d.key === dayKey);
  const existing = cellAt(dayKey, slotId);
  const next = slots[index + 1];
  const canSpan = !!next && !cellAt(dayKey, next.id); // the next slot must exist and be free

  const options = tt.subjects.map((s) =>
    `<option value="${escapeHTML(s.id)}" ${existing && existing.subjectId === s.id ? "selected" : ""}>${escapeHTML(s.name)} (${TYPE_LABELS[s.type] || s.type})</option>`).join("");
  const teachers = ((window.FACULTY_DATA && window.FACULTY_DATA.faculty) || [])
    .map((f) => `<option value="${escapeHTML(f.name)}"></option>`).join("");
  const spanNote = canSpan ? "" : !next
    ? "This is the last slot, so a 2-slot class is not possible."
    : "The next slot already has a class. Clear it first to make this a 2-slot class.";

  const dlg = openDialog({
    title: `${day.label}, ${fmt12(slot.start)} to ${fmt12(slot.end)}`,
    focusSelector: "#dlg-subject",
    html: `
      <div class="dlg-form">
        <label>Subject
          <select class="field" id="dlg-subject"><option value="">Choose a subject…</option>${options}</select>
        </label>
        <p class="dlg-hint" id="dlg-hint"></p>
        <div class="dlg-row">
          <label>Room (optional)<input class="field" id="dlg-room" type="text" maxlength="20" value="${escapeHTML(existing ? existing.room : "")}" /></label>
          <label>Teacher (optional)<input class="field" id="dlg-teacher" type="text" maxlength="40" list="dlg-teachers" value="${escapeHTML(existing ? existing.teacher : "")}" /></label>
        </div>
        <datalist id="dlg-teachers">${teachers}</datalist>
        <label class="dlg-check">
          <input type="checkbox" id="dlg-span" ${existing && existing.span === 2 ? "checked" : ""} ${canSpan ? "" : "disabled"} />
          <span>Takes 2 slots (for example a 2-hour lab)</span>
        </label>
        <p class="dlg-hint">${spanNote}</p>
        <p class="dlg-error" id="dlg-error" role="alert"></p>
      </div>
      <div class="dlg-actions">
        <button class="btn primary" type="button" id="dlg-save">Save</button>
        ${existing ? `<button class="btn danger" type="button" id="dlg-clear">Clear cell</button>` : ""}
        <button class="btn" type="button" data-close>Cancel</button>
      </div>`,
  });

  const el = dlg.el;
  const select = el.querySelector("#dlg-subject");
  const hint = el.querySelector("#dlg-hint");
  const errorBox = el.querySelector("#dlg-error");

  // Show the subject's type under the dropdown
  function updateHint() {
    const subject = tt.subjects.find((s) => s.id === select.value);
    hint.textContent = subject
      ? `${TYPE_LABELS[subject.type] || subject.type}${subject.type === "lab" ? ". Labs often take 2 slots." : ""}`
      : "";
  }
  select.addEventListener("change", updateHint);
  updateHint();

  el.querySelector("#dlg-save").addEventListener("click", () => {
    if (!select.value) { errorBox.textContent = "Choose a subject, or use Clear cell."; select.focus(); return; }
    const spanBox = el.querySelector("#dlg-span");
    tt.data.cells[dayKey] = tt.data.cells[dayKey] || {};
    tt.data.cells[dayKey][slotId] = {
      subjectId: select.value,
      room: el.querySelector("#dlg-room").value.trim(),
      teacher: el.querySelector("#dlg-teacher").value.trim(),
      span: spanBox.checked && canSpan ? 2 : 1,
    };
    saveTimetable();
    closeDialog();
    renderTimetable();
  });

  const clearBtn = el.querySelector("#dlg-clear");
  if (clearBtn) clearBtn.addEventListener("click", () => {
    delete tt.data.cells[dayKey][slotId];
    saveTimetable();
    closeDialog();
    renderTimetable();
  });
}

/* ----- Export / Import ----- */

function openShareDialog() {
  const dlg = openDialog({
    title: "Export / Import",
    focusSelector: "#dlg-export",
    html: `
      <div class="dlg-block">
        <h3>Export</h3>
        <p>Download your timetable as a small file you can send to classmates.</p>
        <button class="btn primary" type="button" id="dlg-export">${icon("copy")}Download timetable</button>
      </div>
      <div class="dlg-block">
        <h3>Import</h3>
        <p>Choose a timetable file from a classmate. It replaces your current timetable.</p>
        <input class="dlg-file" type="file" id="dlg-file" accept=".json,application/json" aria-label="Choose a timetable file" />
        <p class="dlg-error" id="dlg-error" role="alert"></p>
        <div id="dlg-confirm"></div>
      </div>`,
  });
  const el = dlg.el;
  el.querySelector("#dlg-export").addEventListener("click", exportTimetable);

  el.querySelector("#dlg-file").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    const errorBox = el.querySelector("#dlg-error");
    const confirmBox = el.querySelector("#dlg-confirm");
    errorBox.textContent = "";
    confirmBox.innerHTML = "";
    if (!file) return;
    if (file.size > 200000) { errorBox.textContent = "That file is too big to be a timetable."; return; }

    const reader = new FileReader();
    reader.onload = () => {
      let result = null;
      try { result = sanitizeTimetable(JSON.parse(reader.result)); } catch (err) { result = null; }
      if (!result) { errorBox.textContent = "This file is not a valid IndieIU timetable."; return; }
      const count = Object.values(result.data.cells).reduce((n, day) => n + Object.keys(day).length, 0);
      confirmBox.innerHTML = `
        <p class="dlg-text">Found <strong>${count} class${count === 1 ? "" : "es"}</strong> in <strong>${result.data.slots.length} slots</strong>.
        ${result.dropped ? `${result.dropped} could not be used (unknown subject or clash) and will be skipped.` : ""}
        Replace your timetable with it?</p>
        <div class="dlg-actions">
          <button class="btn primary" type="button" id="dlg-replace">Replace my timetable</button>
          <button class="btn" type="button" data-close>Cancel</button>
        </div>`;
      confirmBox.querySelector("#dlg-replace").addEventListener("click", () => {
        tt.data = result.data;
        saveTimetable();
        closeDialog();
        renderTimetable();
        showToast("Timetable imported.");
      });
    };
    reader.onerror = () => { errorBox.textContent = "Could not read that file."; };
    reader.readAsText(file);
  });
}

// Saves the timetable as a .json file download
function exportTimetable() {
  const payload = {
    app: "IndieIU", type: "timetable", version: 1,
    exportedAt: new Date().toISOString(),
    slots: tt.data.slots, cells: tt.data.cells,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "indieiu-timetable.json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Timetable downloaded.");
}

/* ---------- 11. ATTENDANCE ---------- */

/*
  THE BUNK FORMULAS
  -----------------
  a = classes attended so far        t = classes held so far (cancelled ones are NOT counted)
  P = target in whole percent (60 to 90)

  Current percentage:           a / t * 100

  Reached the target?           a / t >= P / 100   <=>   100*a >= P*t     (integers only, no rounding errors)

  1) HOW MANY CAN I STILL MISS?  (only when at or above target)
     If I miss x more classes, I have a out of (t + x). I need:
         a / (t + x) >= P / 100
         100*a >= P*(t + x)
         x <= (100*a - P*t) / P
     So the answer is the biggest whole number:    x = floor( (100*a - P*t) / P )

  2) HOW MANY MUST I ATTEND IN A ROW?  (only when below target)
     If I attend y more classes in a row, I have (a + y) out of (t + y). I need:
         (a + y) / (t + y) >= P / 100
         100*(a + y) >= P*(t + y)
         y * (100 - P) >= P*t - 100*a
     So the answer is the smallest whole number:   y = ceil( (P*t - 100*a) / (100 - P) )
     (P is at most 90, so 100 - P is never zero.)

  Worked example: a = 15, t = 20, P = 75.  100*15 = 1500 >= 75*20 = 1500, so we are at target.
     x = floor((1500 - 1500) / 75) = 0  ->  we cannot miss any class.
  Another: a = 14, t = 20, P = 75.  1400 < 1500, below target.
     y = ceil((1500 - 1400) / 25) = 4   ->  attend the next 4 classes (18 / 24 = 75%).

  A lab that takes 2 slots counts as 2 classes (it adds 2 to t, and 2 to a if present).
*/

const KEY_ATTENDANCE = "indieiu-attendance"; // where everything is saved in the browser
const ATT_LABELS = { present: "Present", absent: "Absent", cancelled: "No class" };

// The page's working state
const att = {
  data: null,        // { records, holidays, adjust, target }  (see attLoad below)
  subjects: [],      // from data/subjects.json
  pastDate: "",      // the date chosen in "Mark a past day"
  showAllHistory: false,
  initToken: 0,      // lets an old, slow page load cancel itself
};

/*
  HOW THE SAVED DATA LOOKS:
  records:  { "2026-12-18|s2": { subjectId, status, span, start } }
            The key is DATE + SLOT, so marking the same class twice just replaces
            the old mark. It can never be counted twice.
            status = "present" | "absent" | "cancelled"; span = 1 or 2 (2-slot lab).
  holidays: { "2026-12-25": true }                 a whole day with no classes
  adjust:   { subjectId: { present: 0, absent: 0 } }   manual corrections (+1 / -1 buttons)
  target:   75
*/

/* ----- Loading, cleaning and saving ----- */

function attLoad() {
  const fresh = { records: {}, holidays: {}, adjust: {}, target: 75 };
  const raw = loadSaved(KEY_ATTENDANCE, null);
  if (!raw || typeof raw !== "object") return fresh;
  const dateRe = /^\d{4}-\d{2}-\d{2}$/;

  if (raw.records && typeof raw.records === "object") {
    for (const [key, r] of Object.entries(raw.records)) {
      if (!r || !dateRe.test(key.split("|")[0]) || typeof r.subjectId !== "string") continue;
      if (!["present", "absent", "cancelled"].includes(r.status)) continue;
      fresh.records[key] = { subjectId: r.subjectId, status: r.status, span: r.span === 2 ? 2 : 1,
                             start: typeof r.start === "string" ? r.start : "00:00" };
    }
  }
  if (raw.holidays && typeof raw.holidays === "object") {
    for (const date of Object.keys(raw.holidays)) if (dateRe.test(date) && raw.holidays[date]) fresh.holidays[date] = true;
  }
  if (raw.adjust && typeof raw.adjust === "object") {
    for (const [id, a] of Object.entries(raw.adjust)) {
      if (a && typeof a === "object") fresh.adjust[id] = { present: parseInt(a.present, 10) || 0, absent: parseInt(a.absent, 10) || 0 };
    }
  }
  const target = parseInt(raw.target, 10);
  fresh.target = target >= 60 && target <= 90 ? target : 75;
  return fresh;
}

function attSave() { saveValue(KEY_ATTENDANCE, att.data); }

/* ----- Counting ----- */

// Works out attended / total for every subject
function attStats() {
  const stats = {};
  att.subjects.forEach((s) => { stats[s.id] = { attended: 0, total: 0 }; });

  for (const [key, r] of Object.entries(att.data.records)) {
    const date = key.split("|")[0];
    if (att.data.holidays[date]) continue;      // a holiday counts nothing
    if (r.status === "cancelled") continue;     // cancelled classes are NEVER counted
    const s = stats[r.subjectId];
    if (!s) continue;                           // a subject that no longer exists
    const weight = r.span === 2 ? 2 : 1;        // a 2-slot lab counts as 2 classes
    s.total += weight;
    if (r.status === "present") s.attended += weight;
  }

  // Manual corrections: "present" adds to attended AND total, "absent" adds to total only
  att.subjects.forEach((subject) => {
    const adj = att.data.adjust[subject.id];
    const s = stats[subject.id];
    if (adj) { s.attended += adj.present; s.total += adj.present + adj.absent; }
    s.attended = Math.max(0, s.attended);
    s.total = Math.max(s.attended, s.total);
  });
  return stats;
}

// "ok" (at or above target), "warn" (within 10 points below), "bad" (lower), "none" (no classes yet)
// Integer maths: a/t >= P/100  is the same as  100*a >= P*t
function attStatusOf(a, t, P) {
  if (t === 0) return "none";
  if (100 * a >= P * t) return "ok";
  if (100 * a >= (P - 10) * t) return "warn";
  return "bad";
}

function attPct(a, t) {   // 15, 20 -> "75%"   17, 23 -> "73.9%"   0, 0 -> "–"
  return t ? `${Math.round((a / t) * 1000) / 10}%` : "–";
}

// The "smart message": see THE BUNK FORMULAS above
function attMessage(a, t, P) {
  if (t === 0) return "Mark your first class to see tips.";
  if (100 * a >= P * t) {
    const x = Math.floor((100 * a - P * t) / P);
    if (x <= 0) return "You are right at your target. Missing the next class would drop you below it.";
    return `You can miss <strong>${x}</strong> more class${x === 1 ? "" : "es"} and stay at target`;
  }
  const y = Math.ceil((P * t - 100 * a) / (100 - P));
  return y === 1
    ? "Attend the next <strong>1</strong> class to reach target"
    : `Attend the next <strong>${y}</strong> classes in a row to reach target`;
}

/* ----- Dates and the timetable ----- */

function attToday() {   // today as "YYYY-MM-DD"
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function attDateLabel(dateStr, short) {
  const d = parseDate(dateStr);
  const opts = short ? { weekday: "short", day: "numeric", month: "short" } : { weekday: "long", day: "numeric", month: "long" };
  if (d.getFullYear() !== new Date().getFullYear()) opts.year = "numeric";
  return d.toLocaleDateString("en-IN", opts);
}
// The classes the timetable has on that date's weekday (null on a Sunday).
// This reuses classesForDay() from the Timetable page.
function attClassesOn(dateStr) {
  const idx = (parseDate(dateStr).getDay() + 6) % 7;
  return idx > 5 ? null : classesForDay(DAYS[idx].key);
}
// The saved mark for one class on one date ("" if not marked)
function attStatusFor(dateStr, block) {
  const rec = att.data.records[`${dateStr}|${block.slot.id}`];
  return rec && rec.subjectId === block.subject.id ? rec.status : "";
}

/* ----- The page layout ----- */

function attendancePageHTML() {
  return `
  <div class="att-page">
    <div class="page-head">
      <h1>Attendance</h1>
      <p>Mark your classes and see how many you can still miss. Your data is stored only on this device.</p>
    </div>

    <section aria-labelledby="att-today-title">
      <h2 class="section-title" id="att-today-title">Today's classes</h2>
      <div id="att-today"><p class="empty">Loading…</p></div>
    </section>

    <section aria-labelledby="att-past-title">
      <h2 class="section-title" id="att-past-title">Mark a past day</h2>
      <div class="card att-pastcard">
        <label class="att-datelabel" for="att-date">Pick a date to fill in classes you forgot to mark
          <input class="field" id="att-date" type="date" max="${attToday()}" />
        </label>
        <div id="att-past"></div>
      </div>
    </section>

    <section aria-labelledby="att-sum-title">
      <h2 class="section-title" id="att-sum-title">Your attendance</h2>
      <div class="card att-overall">
        <div id="att-overall"></div>
        <div class="att-target">
          <label for="att-target">Attendance target: <strong id="att-target-val">75%</strong></label>
          <input id="att-target" type="range" min="60" max="90" step="1" value="75" />
          <div class="att-target-scale" aria-hidden="true"><span>60%</span><span>75%</span><span>90%</span></div>
        </div>
      </div>
      <div class="att-grid" id="att-subjects"></div>
    </section>

    <section aria-labelledby="att-hist-title">
      <h2 class="section-title" id="att-hist-title">History</h2>
      <div class="card" id="att-history"></div>
    </section>

    <footer class="att-foot">
      <p>Your data is stored only on this device. Clearing your browser data will erase it.</p>
      <button class="btn danger" id="att-reset" type="button">Reset all</button>
    </footer>
  </div>`;
}

async function initAttendancePage() {
  const token = ++att.initToken;
  att.subjects = await loadSubjects();
  const timetable = await loadTimetableData();
  if (token !== att.initToken || !document.getElementById("att-today")) return; // left the page
  // classesForDay() (from the Timetable code) reads the shared "tt" object, so we fill it in
  tt.subjects = att.subjects;
  tt.data = timetable;
  att.data = attLoad();
  att.pastDate = "";
  att.showAllHistory = false;

  const root = document.querySelector(".att-page");

  // ONE click listener for every button on the page (event delegation)
  root.addEventListener("click", (e) => {
    const mark = e.target.closest("[data-mark]");
    if (mark) return attMark(mark.dataset.date, mark.dataset.slot, mark.dataset.mark);
    const clear = e.target.closest("[data-clear]");
    if (clear) return attClear(`${clear.dataset.date}|${clear.dataset.slot}`);
    const holiday = e.target.closest("[data-holiday]");
    if (holiday) return attToggleHoliday(holiday.dataset.holiday);
    const adjust = e.target.closest("[data-adjust]");
    if (adjust) return attAdjust(adjust.dataset.subject, adjust.dataset.adjust, Number(adjust.dataset.delta));
    const undo = e.target.closest("[data-undo]");
    if (undo) return attClear(undo.dataset.undo);
    const undoHoliday = e.target.closest("[data-undo-holiday]");
    if (undoHoliday) return attToggleHoliday(undoHoliday.dataset.undoHoliday);
    if (e.target.closest("#att-more")) { att.showAllHistory = !att.showAllHistory; return attRenderHistory(); }
  });

  // Date picker for past days
  document.getElementById("att-date").addEventListener("change", (e) => {
    att.pastDate = e.target.value;
    attRenderPast();
  });

  // Target slider: update the numbers while you drag
  const slider = document.getElementById("att-target");
  slider.value = att.data.target;
  document.getElementById("att-target-val").textContent = `${att.data.target}%`;
  slider.addEventListener("input", () => {
    att.data.target = Number(slider.value);
    document.getElementById("att-target-val").textContent = `${att.data.target}%`;
    attSave();
    attRenderSummary();
    attRenderSubjects();
  });

  // Reset all (asks first)
  document.getElementById("att-reset").addEventListener("click", () => {
    confirmDialog({
      title: "Reset all attendance?",
      message: `This clears every marked class, holiday and manual correction on this device. Your target stays at ${att.data.target}%. This cannot be undone.`,
      confirmLabel: "Reset all",
      danger: true,
      onConfirm: () => {
        att.data = { records: {}, holidays: {}, adjust: {}, target: att.data.target };
        attSave();
        attRenderAll();
        showToast("Attendance reset.");
      },
    });
  });

  attRenderAll();
}

function attRenderAll() {
  if (!document.getElementById("att-today") || !att.data) return;
  attRenderToday();
  attRenderPast();
  attRenderSummary();
  attRenderSubjects();
  attRenderHistory();
}

/* ----- Actions (each one saves, then redraws) ----- */

// Mark one class. The key is date + slot, so marking again simply REPLACES the old mark.
function attMark(dateStr, slotId, status) {
  const blocks = attClassesOn(dateStr) || [];
  const block = blocks.find((b) => b.slot.id === slotId);
  if (!block) return;
  att.data.records[`${dateStr}|${slotId}`] = { subjectId: block.subject.id, status, span: block.span, start: block.start };
  attSave();
  attRenderAll();
}

function attClear(key) {
  delete att.data.records[key];
  attSave();
  attRenderAll();
}

function attToggleHoliday(dateStr) {
  if (att.data.holidays[dateStr]) delete att.data.holidays[dateStr];
  else att.data.holidays[dateStr] = true;
  attSave();
  attRenderAll();
}

// The +1 / -1 correction buttons. kind is "present" or "absent".
function attAdjust(subjectId, kind, delta) {
  const adj = att.data.adjust[subjectId] || (att.data.adjust[subjectId] = { present: 0, absent: 0 });
  adj[kind] += delta;
  attSave();
  attRenderSummary();
  attRenderSubjects();
}

/* ----- Drawing: day panels (today + past day) ----- */

function attDayPanelHTML(dateStr) {
  const label = attDateLabel(dateStr);
  const blocks = attClassesOn(dateStr);
  if (blocks === null) return `<div class="card att-panel"><h3>${label}</h3><p class="att-note">This is a Sunday, so there are no classes.</p></div>`;

  const holiday = !!att.data.holidays[dateStr];
  const marked = blocks.filter((b) => attStatusFor(dateStr, b)).length;
  const holidayBtn = `<button class="btn small ${holiday ? "" : "ghost"}" type="button" data-holiday="${dateStr}">${holiday ? "Remove holiday" : "Mark whole day as holiday"}</button>`;

  let body;
  if (holiday) {
    body = `<p class="att-note att-holiday">Holiday: no classes are counted for this day.</p>`;
  } else if (!blocks.length) {
    body = `<p class="att-note">Your timetable has no classes on this weekday yet. Add them on the <a href="#/timetable">Timetable page</a>.</p>`;
  } else {
    body = `<ul class="att-classes">${blocks.map((b) => attClassHTML(dateStr, b)).join("")}</ul>`;
  }
  return `
    <div class="card att-panel">
      <div class="att-panel-head">
        <div><h3>${label}</h3>${!holiday && blocks.length ? `<p class="att-sub">${marked} of ${blocks.length} marked</p>` : ""}</div>
        ${holidayBtn}
      </div>
      ${body}
    </div>`;
}

function attClassHTML(dateStr, b) {
  const status = attStatusFor(dateStr, b);
  const buttons = ["present", "absent", "cancelled"].map((s) => `
    <button class="att-btn ${s} ${status === s ? "active" : ""}" type="button" aria-pressed="${status === s}"
            data-mark="${s}" data-date="${dateStr}" data-slot="${b.slot.id}"
            aria-label="${ATT_LABELS[s]}: ${escapeHTML(b.subject.name)}">${ATT_LABELS[s]}</button>`).join("");
  return `
    <li class="att-class" style="--c:${safeColor(b.subject.color)}">
      <div class="att-class-info">
        <span class="att-class-time">${fmt12(b.start)} to ${fmt12(b.end)}</span>
        <strong class="att-class-name">${escapeHTML(b.subject.name)}</strong>
        <span class="att-class-meta">
          <span class="tt-badge">${TYPE_LABELS[b.subject.type] || ""}${b.span === 2 ? ", 2 slots: counts as 2 classes" : ""}</span>
          ${status ? `<span class="att-chip ${status}">${status === "cancelled" ? "No class: not counted" : ATT_LABELS[status]}</span>
                      <button class="att-clear" type="button" data-clear data-date="${dateStr}" data-slot="${b.slot.id}">Clear</button>` : ""}
        </span>
      </div>
      <div class="att-btns" role="group" aria-label="Mark ${escapeHTML(b.subject.name)}">${buttons}</div>
    </li>`;
}

function attRenderToday() {
  const el = document.getElementById("att-today");
  if (el) el.innerHTML = attDayPanelHTML(attToday());
}

function attRenderPast() {
  const el = document.getElementById("att-past");
  if (!el) return;
  const date = att.pastDate;
  if (!date) { el.innerHTML = `<p class="att-note">Choose a date above and that weekday's classes will appear here.</p>`; return; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(parseDate(date)) || date > attToday()) {
    el.innerHTML = `<p class="att-note">Pick a date up to today.</p>`;
    return;
  }
  el.innerHTML = attDayPanelHTML(date);
}

/* ----- Drawing: summary and subject cards ----- */

const ATT_STATUS_TEXT = { ok: "On track", warn: "Close to target", bad: "Below target", none: "No classes yet" };

// A progress bar in the status colour, with a thin tick at the target
function attBarHTML(a, t, P, status) {
  const width = t ? Math.min(100, (a / t) * 100) : 0;
  return `<div class="att-bar" role="img" aria-label="${attPct(a, t)} attended, target ${P}%">
            <div class="att-fill ${status}" style="width:${width}%"></div>
            <span class="att-tick" style="left:${P}%" title="Target ${P}%"></span>
          </div>`;
}

function attRenderSummary() {
  const el = document.getElementById("att-overall");
  if (!el) return;
  const stats = attStats();
  const P = att.data.target;
  let a = 0, t = 0;
  att.subjects.forEach((s) => { a += stats[s.id].attended; t += stats[s.id].total; });
  const status = attStatusOf(a, t, P);
  el.innerHTML = `
    <div class="att-overall-top">
      <div class="att-big ${status}">${attPct(a, t)}</div>
      <div class="att-overall-text">
        <strong>${a} attended of ${t} held</strong>
        <span>Overall, across all subjects. Target ${P}%.</span>
      </div>
      <span class="att-pill ${status}">${ATT_STATUS_TEXT[status]}</span>
    </div>
    ${attBarHTML(a, t, P, status)}
    <p class="att-msg">${attMessage(a, t, P)}</p>`;
}

function attRenderSubjects() {
  const el = document.getElementById("att-subjects");
  if (!el) return;
  const stats = attStats();
  const P = att.data.target;
  el.innerHTML = att.subjects.map((s) => {
    const { attended: a, total: t } = stats[s.id];
    const status = attStatusOf(a, t, P);
    const missed = t - a;
    const step = (kind, label, value) => `
      <div class="att-step">
        <span>${label} <strong>${value}</strong></span>
        <div class="att-step-btns">
          <button class="att-stepbtn" type="button" data-adjust="${kind}" data-delta="-1" data-subject="${escapeHTML(s.id)}"
                  ${value <= 0 ? "disabled" : ""} aria-label="Remove one ${label.toLowerCase()} class from ${escapeHTML(s.name)}">−1</button>
          <button class="att-stepbtn" type="button" data-adjust="${kind}" data-delta="1" data-subject="${escapeHTML(s.id)}"
                  aria-label="Add one ${label.toLowerCase()} class to ${escapeHTML(s.name)}">+1</button>
        </div>
      </div>`;
    return `
      <article class="att-card" style="--c:${safeColor(s.color)}">
        <div class="att-card-head">
          <span class="att-dot" aria-hidden="true"></span>
          <div class="att-card-title">
            <h3>${escapeHTML(s.name)}</h3>
            <span class="em-tag">${TYPE_LABELS[s.type] || s.type}</span>
          </div>
          <div class="att-pct ${status}">${attPct(a, t)}</div>
        </div>
        <p class="att-nums"><strong>${a}</strong> / ${t} classes attended</p>
        ${attBarHTML(a, t, P, status)}
        <p class="att-msg">${attMessage(a, t, P)}</p>
        <div class="att-adjust">
          <span class="att-adjust-title">Correct manually</span>
          ${step("present", "Attended", a)}
          ${step("absent", "Missed", missed)}
        </div>
      </article>`;
  }).join("");
}

/* ----- Drawing: history ----- */

function attRenderHistory() {
  const el = document.getElementById("att-history");
  if (!el) return;

  // Every mark and every holiday, newest date first
  const entries = [];
  for (const [key, r] of Object.entries(att.data.records)) entries.push({ kind: "mark", key, date: key.split("|")[0], ...r });
  for (const date of Object.keys(att.data.holidays)) entries.push({ kind: "holiday", date });
  entries.sort((x, y) => (x.date === y.date ? (x.start || "").localeCompare(y.start || "") : x.date < y.date ? 1 : -1));

  if (!entries.length) {
    el.innerHTML = `<p class="empty">Nothing marked yet. Your marks will be listed here, and you can undo any of them.</p>`;
    return;
  }
  const LIMIT = 30;
  const shown = att.showAllHistory ? entries : entries.slice(0, LIMIT);

  let html = "", currentDate = "";
  shown.forEach((en) => {
    if (en.date !== currentDate) {
      if (currentDate) html += `</ul>`;
      currentDate = en.date;
      html += `<h3 class="att-hist-date">${attDateLabel(en.date, true)}</h3><ul class="att-hist-list">`;
    }
    if (en.kind === "holiday") {
      html += `<li class="att-hist-item"><span class="att-hist-main"><strong>Holiday</strong><small>Whole day, no classes counted</small></span>
               <button class="btn small" type="button" data-undo-holiday="${en.date}">Undo</button></li>`;
    } else {
      const subject = att.subjects.find((s) => s.id === en.subjectId);
      const ignored = att.data.holidays[en.date] ? " (not counted: holiday)" : "";
      html += `<li class="att-hist-item">
        <span class="att-hist-main"><strong>${escapeHTML(subject ? subject.name : "Unknown subject")}</strong>
          <small>${fmt12(en.start)}${en.span === 2 ? ", 2 classes" : ""}${ignored}</small></span>
        <span class="att-chip ${en.status}">${ATT_LABELS[en.status]}</span>
        <button class="btn small" type="button" data-undo="${escapeHTML(en.key)}">Undo</button></li>`;
    }
  });
  html += `</ul>`;
  if (entries.length > LIMIT) {
    html += `<button class="btn small att-more" id="att-more" type="button">${att.showAllHistory ? "Show fewer" : `Show all ${entries.length}`}</button>`;
  }
  el.innerHTML = html;
}

/* ---------- 12. SIGN IN (Firebase Authentication) ---------- */

/*
  HOW THE PIECES FIT TOGETHER
  - auth.js (a separate file) is the only code that talks to Firebase. It creates
    window.IndieAuth and fires an "indieauth" event whenever the sign-in state changes.
  - THIS section only draws the screens and calls IndieAuth. It never touches Firebase directly.
  - Signing in is OPTIONAL. Attendance, timetable and the rest still work without an account.
*/

let authTimedOut = false;       // true if auth.js never started (see the timer below)
let authPageStatus = "";        // which version of the Sign in page is on screen

// If auth.js has not created window.IndieAuth after 6 seconds, assume it could not load
// (for example the site was opened by double-clicking, or the network is down).
setTimeout(() => {
  if (!window.IndieAuth) { authTimedOut = true; authChanged(); }
}, 6000);

// One word that describes where we are:
// "loading", "unavailable", "unconfigured", "signedout" or "signedin"
function authStatus() {
  const a = window.IndieAuth;
  if (!a) return authTimedOut ? "unavailable" : "loading";
  if (!a.configured) return "unconfigured";
  if (a.error) return "unavailable";
  if (!a.ready) return "loading";
  return a.user ? "signedin" : "signedout";
}

// Plain-English messages for Firebase's error codes
const AUTH_ERRORS = {
  "auth/invalid-email": "That email address does not look right.",
  "auth/missing-password": "Enter your password.",
  "auth/invalid-credential": "Wrong email or password.",
  "auth/wrong-password": "Wrong email or password.",
  "auth/user-not-found": "Wrong email or password.",
  "auth/email-already-in-use": "An account with this email already exists. Try signing in instead.",
  "auth/weak-password": "Choose a stronger password (at least 6 characters).",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  "auth/network-request-failed": "No internet connection. Check your network and try again.",
  "auth/popup-closed-by-user": "The Google window was closed before sign-in finished.",
  "auth/cancelled-popup-request": "The Google window was closed before sign-in finished.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
  "auth/unauthorized-domain": "This website address is not allowed in your Firebase project yet. Add it under Authentication, Settings, Authorized domains.",
  "auth/operation-not-allowed": "This sign-in method is not turned on in Firebase yet. Turn it on under Authentication, Sign-in method.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/invalid-api-key": "The settings in firebase-config.js look wrong. Check the apiKey.",
  "auth/unavailable": "Sign-in could not load. Check your internet connection and reload the page.",
};
function authErrorText(err) {
  console.error("Sign-in error:", err);
  return AUTH_ERRORS[err && err.code] || "Something went wrong. Please try again.";
}

function authInitial(user) {   // first letter of the name (or email), capitalised
  return ((user.name || user.email || "?").trim()[0] || "?").toUpperCase();
}

/* ----- The Sign in button in the top bar ----- */

function renderAuthButton() {
  const btn = document.getElementById("auth-btn");
  if (!btn) return;
  const user = authStatus() === "signedin" ? window.IndieAuth.user : null;
  if (user) {
    const label = user.name || user.email || "Account";
    btn.className = "auth-btn signed-in";
    btn.innerHTML = `<span class="auth-initial" aria-hidden="true">${escapeHTML(authInitial(user))}</span><span class="label">${escapeHTML(label.split(/[\s@]/)[0])}</span>`;
    btn.setAttribute("aria-label", `Your account: ${label}`);
  } else {
    btn.className = "auth-btn";
    btn.innerHTML = `${icon("user")}<span class="label">Sign in</span>`;
    btn.setAttribute("aria-label", "Sign in");
  }
}

// Runs whenever auth.js says "something changed"
function authChanged() {
  renderAuthButton();
  if (currentPageId() !== "signin") return;
  const status = authStatus();
  // Redraw the page, but NOT while someone is typing in the sign-in form (status unchanged)
  if (status !== authPageStatus || status === "signedin") {
    pageEl.innerHTML = signinPageHTML();
    initSigninPage();
  }
}
window.addEventListener("indieauth", authChanged);

/* ----- The page layout ----- */

const GOOGLE_G = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.5 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.6V6.7H1.4a12 12 0 0 0 0 10.8l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.7l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"/></svg>`;

function signinPageHTML() {
  const status = authStatus();
  authPageStatus = status;
  const wrap = (inner) => `<div class="auth-page"><div class="card auth-card">${inner}</div></div>`;

  if (status === "loading") {
    return wrap(`<h1>Sign in</h1><p class="auth-sub">Checking your sign-in status…</p>`);
  }
  if (status === "unavailable") {
    return wrap(`<h1>Sign-in is not available</h1>
      <p class="auth-sub">The sign-in service could not load. Check your internet connection, and open the site from its web address (GitHub Pages or Live Server) instead of double-clicking the file. The rest of IndieIU works without it.</p>
      <a class="btn" href="#/home">Back to Home</a>`);
  }
  if (status === "unconfigured") {
    return wrap(`<h1>Sign-in is not connected yet</h1>
      <p class="auth-sub">This site needs your Firebase project settings. To connect it:</p>
      <ol class="auth-steps">
        <li>Create a project at <strong>console.firebase.google.com</strong> and add a Web app.</li>
        <li>Copy the settings into <code>firebase-config.js</code>.</li>
        <li>In Authentication, turn on <strong>Email/Password</strong> and <strong>Google</strong>.</li>
        <li>In Authentication, Settings, Authorized domains, add your website address.</li>
      </ol>`);
  }
  if (status === "signedin") {
    const u = window.IndieAuth.user;
    return wrap(`
      <div class="auth-avatar" aria-hidden="true">${escapeHTML(authInitial(u))}</div>
      <h1>Hi, ${escapeHTML(u.name || "there")}</h1>
      <p class="auth-sub">${escapeHTML(u.email)}</p>
      ${u.verified
        ? `<p class="auth-badge ok">Email verified</p>`
        : `<p class="auth-badge warn">Email not verified</p>
           <button class="link-btn" type="button" id="auth-resend">Resend verification email</button>`}
      <p class="auth-msg" id="auth-msg" role="status" aria-live="polite"></p>
      <p class="auth-foot">Your attendance and timetable are still stored only on this device.</p>
      <div class="auth-actions">
        <a class="btn primary" href="#/home">Go to Home</a>
        <button class="btn" type="button" id="auth-signout">${icon("logout")}Sign out</button>
      </div>`);
  }
  // signed out: the form
  return wrap(`
    <h1 id="auth-title">Welcome back</h1>
    <p class="auth-sub" id="auth-sub">Sign in to your IndieIU account.</p>
    <div class="auth-tabs" role="group" aria-label="Sign in or create account">
      <button class="auth-tab active" type="button" data-mode="signin" aria-pressed="true">Sign in</button>
      <button class="auth-tab" type="button" data-mode="signup" aria-pressed="false">Create account</button>
    </div>
    <button class="auth-google" type="button" id="auth-google">${GOOGLE_G}<span>Continue with Google</span></button>
    <div class="auth-or"><span>or use your email</span></div>
    <form id="auth-form" novalidate>
      <label class="auth-field" id="auth-name-field" hidden>Your name (optional)
        <input class="field" id="auth-name" type="text" maxlength="40" autocomplete="name" />
      </label>
      <label class="auth-field">Email
        <input class="field" id="auth-email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" />
      </label>
      <label class="auth-field">Password
        <span class="auth-pw">
          <input class="field" id="auth-password" type="password" autocomplete="current-password" />
          <button class="auth-eye" type="button" id="auth-eye" aria-label="Show password" aria-pressed="false">${icon("eye")}</button>
        </span>
      </label>
      <p class="auth-hint" id="auth-pwhint" hidden>Use at least 6 characters.</p>
      <div class="auth-row"><button class="link-btn" type="button" id="auth-forgot">Forgot password?</button></div>
      <p class="auth-msg" id="auth-msg" role="alert" aria-live="polite"></p>
      <button class="btn primary auth-submit" id="auth-submit" type="submit">Sign in</button>
    </form>
    <p class="auth-foot">Signing in is optional. Your attendance and timetable are still stored only on this device.</p>`);
}

function initSigninPage() {
  const status = authStatus();

  // ----- Signed in: Sign out and Resend buttons -----
  if (status === "signedin") {
    const msg = document.getElementById("auth-msg");
    document.getElementById("auth-signout").addEventListener("click", async () => {
      try { await window.IndieAuth.signOut(); showToast("You are signed out."); }
      catch (err) { msg.className = "auth-msg error"; msg.textContent = authErrorText(err); }
    });
    const resend = document.getElementById("auth-resend");
    if (resend) resend.addEventListener("click", async () => {
      try {
        await window.IndieAuth.resendVerification();
        msg.className = "auth-msg ok";
        msg.textContent = "Verification email sent. Check your inbox (and spam folder).";
      } catch (err) { msg.className = "auth-msg error"; msg.textContent = authErrorText(err); }
    });
    return;
  }
  if (status !== "signedout") return; // loading / unavailable / unconfigured have nothing to wire up

  // ----- Signed out: the form -----
  let mode = "signin";                        // "signin" or "signup"
  const $ = (id) => document.getElementById(id);
  const msg = $("auth-msg");
  const say = (text, kind) => { msg.textContent = text; msg.className = `auth-msg ${kind || ""}`; };

  // Switch between "Sign in" and "Create account"
  function applyMode() {
    const signup = mode === "signup";
    $("auth-title").textContent = signup ? "Create your account" : "Welcome back";
    $("auth-sub").textContent = signup ? "It only takes a minute." : "Sign in to your IndieIU account.";
    $("auth-name-field").hidden = !signup;
    $("auth-pwhint").hidden = !signup;
    $("auth-forgot").parentElement.hidden = signup;
    $("auth-password").autocomplete = signup ? "new-password" : "current-password";
    $("auth-submit").textContent = signup ? "Create account" : "Sign in";
    document.querySelectorAll(".auth-tab").forEach((tab) => {
      const on = tab.dataset.mode === mode;
      tab.classList.toggle("active", on);
      tab.setAttribute("aria-pressed", String(on));
    });
    say("");
  }
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => { mode = tab.dataset.mode; applyMode(); });
  });

  // While waiting for Firebase, switch the buttons off so nothing is sent twice
  function setBusy(busy, label) {
    const submit = $("auth-submit");
    if (!submit) return;                      // the page was replaced (we signed in)
    submit.disabled = busy;
    $("auth-google").disabled = busy;
    submit.textContent = busy ? label : (mode === "signup" ? "Create account" : "Sign in");
  }

  // After a successful sign-in, go Home
  function done(text) { showToast(text); location.hash = "#/home"; }

  // Show / hide password
  $("auth-eye").addEventListener("click", () => {
    const input = $("auth-password");
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    $("auth-eye").setAttribute("aria-pressed", String(show));
    $("auth-eye").setAttribute("aria-label", show ? "Hide password" : "Show password");
    $("auth-eye").innerHTML = icon(show ? "eyeoff" : "eye");
  });

  // Email + password
  $("auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("auth-email").value.trim();
    const password = $("auth-password").value;
    if (!email) { say("Enter your email address.", "error"); $("auth-email").focus(); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { say("That email address does not look right.", "error"); $("auth-email").focus(); return; }
    if (!password) { say("Enter your password.", "error"); $("auth-password").focus(); return; }
    if (mode === "signup" && password.length < 6) { say("Choose a password with at least 6 characters.", "error"); $("auth-password").focus(); return; }

    say("");
    setBusy(true, mode === "signup" ? "Creating account…" : "Signing in…");
    try {
      if (mode === "signup") {
        await window.IndieAuth.signUpEmail($("auth-name").value.trim(), email, password);
        done("Account created. We sent you a verification email.");
      } else {
        await window.IndieAuth.signInEmail(email, password);
        done("You are signed in.");
      }
    } catch (err) {
      if ($("auth-msg")) say(authErrorText(err), "error");
    } finally {
      setBusy(false);
    }
  });

  // Google
  $("auth-google").addEventListener("click", async () => {
    say("");
    setBusy(true, mode === "signup" ? "Creating account…" : "Signing in…");
    try {
      await window.IndieAuth.signInGoogle();
      done("You are signed in.");
    } catch (err) {
      if ($("auth-msg")) say(authErrorText(err), "error");
    } finally {
      setBusy(false);
    }
  });

  // Forgot password
  $("auth-forgot").addEventListener("click", async () => {
    const email = $("auth-email").value.trim();
    if (!email) { say("Type your email above first, then tap Forgot password.", "error"); $("auth-email").focus(); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { say("That email address does not look right.", "error"); return; }
    try {
      await window.IndieAuth.resetPassword(email);
      say("If an account exists for that email, a reset link is on its way. Check your inbox and spam folder.", "ok");
    } catch (err) {
      say(authErrorText(err), "error");
    }
  });

  applyMode();
}

/* ---------- START THE APP ---------- */
buildSidebar();
renderPage();
renderAuthButton();
renderModalContacts();
