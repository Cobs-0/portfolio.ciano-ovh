const STORAGE_KEY = "portfolio-mode";

const modes = {
  cs: {
    headerTag: "Systems & Software",
    headerSub: "I experiment with CLIs, TUIs, server setups, and games, focusing on fast, lightweight software without unnecessary bloat. Trying out new architectures and building things from scratch keeps the work new & fresh.",
    headerCta: "Check out the builds below or reach out to collaborate.",
    profileTag: "CS / DEV",
    notesTag: "Dates",
    profile: [
      { key: "Focus", val: "Linux, Tooling, Game-dev" },
      { key: "In Progress", val: "Godot 3D immersive sim" },
      { key: "Approach", val: "Lean, Readable tools & Complex game systems" }
    ],
    notes: [
      { title: "Creation of ciano.ovh", date: "03/12/2026" },
      { title: "Casino: The Vision", date: "04/12/2026" },
      { title: "Home server project", date: "05/12/2026" }
    ],
    projects: [
      {
        name: "Casino",
        tagline: "Immersive sim and tycoon game.",
        status: "wip",
        body: "You run a dingy casino in a strange world, Inspired by Arkady and Boris Strugatsky's \"The Doomed City\". This is a 3D game being created in godot game engine. 3D modeling, design, programming and story being undertaken by myself.",
        stack: ["godot", "gdscript", "blender", "gimp"],
        meta: 'Source closed. Blog will post updates.',
        hasImage: true
      },
      {
        name: "MangoWC dotfiles",
        tagline: "Wayland desktop configuration.",
        status: "open",
        body: "Personal Linux desktop using MangoWC on Wayland: Pywall config to change theme with wallpaper. fuzzel tools included inside Scripts/.",
        stack: ["mangoWC", "lua", "shell", "nixOs", "wayland", "waybar", "dunst", "fuzzel", "foot", "nvim", "pywall"],
        meta: '<a href="https://github.com/Cobs-0/Mango-WC-dotfiles" target="_blank" rel="noopener">source ></a>',
        hasImage: true
      },
      {
        name: "Turn Based Pirates",
        tagline: "Turn based pirate game that can be played in browser.",
        status: "open",
        body: "Inspired by Xcom and similar tactics games, this was my first real project using godot and can be played in your browser.",
        stack: ["godot", "gdscript", "aseprite", "gimp"],
        meta: '<span class="meta-links"><a href="https://github.com/Cobs-0/TurnBasedPirates" target="_blank" rel="noopener">source ></a> <a href="https://game.ciano.ovh" target="_blank" rel="noopener">play in browser ></a></span>',
        hasImage: true
      },
      {
        name: "Fish Adventure",
        tagline: "Text based adventure game and engine.",
        status: "open",
        body: "A terminal-based RPG built with Fish shell, featuring ASCII art, skills, quest, dialogue, notes and inventory systems. Was mostly a learning experience for the fish shell and exploring what you could do with it.",
        stack: ["fish", "linux", "gum", "pv"],
        meta: '<a href="https://github.com/Cobs-0/fish-adventure" target="_blank" rel="noopener">source ></a>',
        hasImage: true
      },
      {
        name: "Little Writer TUI",
        tagline: "Incentivise your writing with this terminal buddy.",
        status: "closed",
        body: "Inspired by [Little Writer](https://store.steampowered.com/app/5236990/Little_Writer_Desktop_Companion_Demo/) my goal was to create a lighter TUI version using rust that's available on all platforms. additions include a dynamic weather system and a multiplier which increases the quicker you type",
        stack: ["rust", "json", "ratatui", "crossterm"],
        meta: "Source closed. Blog will post updates.",
        hasImage: true
      }
    ]
  },
  film: {
    headerTag: "Film & Video",
    headerSub: "I work across film, animation, and editing, choosing whichever medium fits the project best. Trying out new ideas and picking up different techniques along the way keeps the process interesting.",
    headerCta: "Browse projects below or get in touch.",
    profileTag: "FILM / VIDEO",
    notesTag: "Dates",
    profile: [
      { key: "Roles", val: "Writer, Director, Post-Production" },
      { key: "Formats", val: "Short films, Edits, VFX, Animations, 3D Models" },
      { key: "Tools", val: "Premiere Pro, After Effects, DaVinci, Blender" }
    ],
    notes: [
      { title: "Ithe, Ithe, Ithe - A Retrospective", date: "01/12/2026" },
      { title: "Relearning Avid", date: "06/12/2026" },
      { title: "Editing The One & Only Billy Shears", date: "10/12/2026" }
    ],
    projects: [
      {
        name: "Ithe, Ithe, Ithe",
        tagline: "Experimental short film.",
        status: "open",
        body: "This film explores the perils of drug abuse through a unique, fractured lens.",
        stack: ["director", "writer", "video editor"],
        meta: '<a href="https://youtu.be/J6VQ9CLsWmA" target="_blank" rel="noopener">watch ></a>',
        hasImage: true
      },
      {
        name: "Fuaim",
        tagline: "Photo-roman short film.",
        status: "open",
        body: "Written and directed by Christopher Hill. Using Adobe Premier Pro I tied together sound and picture to create a cohesive vision within this still image film.",
        stack: ["video editor", "sound designer"],
        meta: '<a href="https://christopherhillfilm.weebly.com/" target="_blank" rel="noopener">watch ></a>',
        hasImage: true
      },
      {
        name: "The One & Only Billy Shears",
        tagline: "An alternate history comedy.",
        status: "open",
        body: "Once again working with Christopher Hill I was in charge of the editing process and VFX.",
        stack: ["video editor", "vfx", "sound designer"],
        meta: '<a href="https://christopherhillfilm.weebly.com/" target="_blank" rel="noopener">watch ></a>',
        hasImage: true
      }
    ]
  }
};

const pad = n => String(n).padStart(2, "0");
const indexList = document.getElementById("index-list");
const entries = document.getElementById("entries");
const profileLines = document.getElementById("profile-lines");
const notesList = document.getElementById("notes-list");
const btnFilm = document.getElementById("btn-film");
const btnCs = document.getElementById("btn-cs");
const themeToggle = document.getElementById("theme-toggle");

let currentMode = null;

const readSavedMode = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "film" || saved === "cs" ? saved : "cs";
  } catch (_) {
    return "cs";
  }
};

const writeSavedMode = (modeKey) => {
  try {
    localStorage.setItem(STORAGE_KEY, modeKey);
  } catch (_) {}
};

const escapeHtml = (str) =>
  str.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));

function renderRichText(text = "") {
  return escapeHtml(text).replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a class="inline-link" href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );
}

function setActiveIndex(idx) {
  document.querySelectorAll(".index-list li").forEach((el, i) => {
    el.classList.toggle("active", i === idx);
  });
  document.querySelectorAll("article.project").forEach((el, i) => {
    el.classList.toggle("active-card", i === idx);
  });
}

function updateActiveOnScroll() {
  const cards = document.querySelectorAll("article.project");
  if (!cards.length) return;

  const vh = window.innerHeight;
  const maxScroll = document.documentElement.scrollHeight - vh;

  if (window.scrollY <= 10) {
    setActiveIndex(0);
    return;
  }
  if (maxScroll > 0 && window.scrollY >= maxScroll - 4) {
    setActiveIndex(cards.length - 1);
    return;
  }

  const scrollProgress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  const targetY = vh * (0.25 + scrollProgress * 0.5);

  let closestIdx = 0;
  let closestDist = Infinity;

  cards.forEach((card, i) => {
    const rect = card.getBoundingClientRect();
    const cardCenter = rect.top + rect.height / 2;
    const dist = Math.abs(cardCenter - targetY);
    if (dist < closestDist) {
      closestDist = dist;
      closestIdx = i;
    }
  });

  setActiveIndex(closestIdx);
}

window.addEventListener("scroll", updateActiveOnScroll, { passive: true });

function render(modeKey) {
  const mode = modes[modeKey];
  const projects = mode.projects;

  const headerTag = document.getElementById("header-tag");
  const headerSub = document.getElementById("header-sub");
  const headerCta = document.getElementById("header-cta");
  const profileTag = document.getElementById("profile-tag");
  const notesTag = document.getElementById("notes-tag");
  const projectsCount = document.getElementById("projects-count");
  const sidebarNum = document.getElementById("sidebar-num");

  if (headerTag) headerTag.textContent = mode.headerTag;
  if (headerSub) headerSub.textContent = mode.headerSub;
  if (headerCta) headerCta.textContent = mode.headerCta;
  if (profileTag) profileTag.textContent = mode.profileTag;
  if (notesTag) notesTag.textContent = mode.notesTag;
  if (projectsCount) projectsCount.textContent = projects.length + " records";
  if (sidebarNum) sidebarNum.textContent = projects.length;

  if (profileLines) {
    profileLines.innerHTML = mode.profile.map(row => `
      <div class="profile-row">
        <span class="profile-key">${row.key}</span>
        <span class="profile-val">${row.val}</span>
      </div>
    `).join("");
  }

  if (notesList) {
    notesList.innerHTML = mode.notes.map(note => `
      <li class="note-item">
        <span class="note-title">${note.title}</span>
        <span class="note-date">${note.date}</span>
      </li>
    `).join("");
  }

  if (!indexList || !entries) return;

  indexList.innerHTML = "";
  entries.innerHTML = "";

  projects.forEach((p, i) => {
    const li = document.createElement("li");
    if (i === 0) li.classList.add("active");
    li.innerHTML = `
      <div class="index-item-top">
        <span class="idx">${pad(i + 1)}</span>
        <span class="pname">${p.name}</span>
      </div>
      ${p.tagline ? `<span class="ptag">${p.tagline}</span>` : ""}
    `;
    li.addEventListener("click", () => {
      setActiveIndex(i);
      document.getElementById(`proj-${i}`).scrollIntoView({ behavior: "smooth", block: "start" });
    });
    indexList.appendChild(li);

    const statusMap = {
      open: { cls: "open", text: "Open source" },
      closed: { cls: "closed", text: "Closed source" },
      wip: { cls: "wip", text: "W.I.P." }
    };
    const badgeInfo = statusMap[p.status];
    const badgeHtml = (modeKey === "cs" && badgeInfo)
      ? `<span class="badge ${badgeInfo.cls}">${badgeInfo.text}</span>`
      : "";

    const stackLabel = modeKey === "film" ? "Position" : "Stack";
    const validStack = p.stack.filter(s => s.trim() !== "");

    const art = document.createElement("article");
    art.className = "project" + (i === 0 ? " active-card" : "");
    art.id = `proj-${i}`;
    art.dataset.index = i;
    art.innerHTML = `
      <div class="project-head">
        <h3>${p.name}</h3>
        ${badgeHtml}
      </div>
      <div class="project-content">
        <div class="thumb">${p.hasImage
          ? `<img src="img/${p.name}.png" alt="${p.name} still">`
          : `<div class="placeholder">stills: img/${p.name}.png</div>`}
        </div>
        <div class="project-details">
          ${p.tagline ? `<div class="project-tagline">${p.tagline}</div>` : ""}
          ${p.body ? `<div class="project-body">${renderRichText(p.body)}</div>` : ""}
          ${validStack.length ? `
          <div class="stack">
            <span class="stack-label">${stackLabel}</span>
            <ul>${validStack.map(s => `<li>${s}</li>`).join("")}</ul>
          </div>` : ""}
          ${p.meta ? `<div class="meta">${p.meta}</div>` : ""}
        </div>
      </div>
    `;
    entries.appendChild(art);
  });

  updateActiveOnScroll();
}

function setMode(modeKey, shouldRender = true) {
  const normalized = modeKey === "film" ? "film" : "cs";
  const isFilm = normalized === "film";
  const vidDev = document.getElementById("hero-video-dev");
  const vidFilm = document.getElementById("hero-video-film");

  if (vidDev && vidFilm) {
    vidDev.classList.toggle("active", !isFilm);
    vidFilm.classList.toggle("active", isFilm);
  }

  document.body.classList.toggle("light", isFilm);

  if (btnFilm && btnCs) {
    btnFilm.classList.toggle("active", isFilm);
    btnCs.classList.toggle("active", !isFilm);
    btnFilm.setAttribute("aria-selected", String(isFilm));
    btnCs.setAttribute("aria-selected", String(!isFilm));
  }

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isFilm));
    themeToggle.title = isFilm ? "Switch to Dev mode" : "Switch to Film mode";
  }

  writeSavedMode(normalized);

  if (shouldRender && currentMode !== normalized) {
    currentMode = normalized;
    render(normalized);
  } else {
    currentMode = normalized;
  }
}

const blogBox = document.getElementById("blog-box");
if (blogBox) {
  blogBox.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    window.location.href = "/blog";
  });
  blogBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      window.location.href = "/blog";
    }
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextMode = currentMode === "film" ? "cs" : "film";
    setMode(nextMode, true);
  });
}

if (btnFilm) btnFilm.addEventListener("click", () => setMode("film", true));
if (btnCs) btnCs.addEventListener("click", () => setMode("cs", true));

window.addEventListener("storage", (e) => {
  if (e.key === STORAGE_KEY && (e.newValue === "cs" || e.newValue === "film")) {
    setMode(e.newValue, true);
  }
});

window.addEventListener("pageshow", () => {
  const saved = readSavedMode();
  if (saved !== currentMode) {
    setMode(saved, true);
  }
});

setMode(readSavedMode(), true);
