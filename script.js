const modes = {
  cs: {
    headerTag: "Systems & Software",
    headerSub: "linux, tooling and game dev.",
    projects: [
      {
        name: "MangoWC dotfiles",
        tagline: "Wayland desktop configuration",
        status: "open",
        body: "Personal Linux desktop using MangoWC on Wayland: Pywall config to change theme with wallpaper. fuzzel tools included inside Scripts/.",
        stack: ["mangoWC", "lua", "shell", "nixOs", "wayland", "waybar", "dunst", "fuzzel", "foot", "nvim", "pywall"],
        meta: '<a href="https://github.com/Cobs-0/Mango-WC-dotfiles" target="_blank" rel="noopener">source ></a>',
        hasImage: true
      },
      {
        name: "Fish Adventure",
        tagline: "Text based adventure game and engine",
        status: "open",
        body: "A terminal-based RPG built with Fish shell, featuring ASCII art, skills, quest, dialogue, notes and inventory systems. Was mostly a learning experience for the fish shell and exploring what you could do with it.",
        stack: ["fish", "linux", "gum", "pv"],
        meta: '<a href="https://github.com/Cobs-0/fish-adventure" target="_blank" rel="noopener">source ></a>',
        hasImage: true
      },
      {
        name: "Turn Based Pirates",
        tagline: "Turn based pirate game that can be played in browser",
        status: "open",
        body: "Inspired by Xcom and similar tactics games, this was my first real project using godot and can be played in your browser.",
        stack: ["godot", "gdscript", "aseprite", "gimp"],
        meta: '<span class="meta-links"><a href="https://github.com/Cobs-0/fish-adventure" target="_blank" rel="noopener">source ></a> <a href="https://game.ciano.ovh" target="_blank" rel="noopener">play in browser ></a></span>',
        hasImage: true
      },
      {
        name: "Casino",
        tagline: "Immersive sim and tycoon game.",
        status: "wip",
        body: "You run a dingy casino in a strange world, Inspired by Arkady and Boris Strugatsky's \"The Doomed City\". This is a 3D game being created in godot game engine. 3D modeling, design, programming and story being undertaken by myself.",
        stack: ["godot", "gdscript", "blender", "gimp"],
        meta: 'Source closed. Blog will post updates.',
        hasImage: true
      }
    ]
  },
  film: {
    headerTag: "Film & Video",
    headerSub: "writing, directing and editing.",
    projects: [
      {
        name: "Ithe, Ithe, Ithe",
        tagline: "Experimental short film.",
        status: "open",
        body: "This film explores the perils of drug abuse through it's unique visual language.",
        stack: ["director", "writer", "video editor"],
        meta: '<a href="https://youtu.be/J6VQ9CLsWmA" target="_blank" rel="noopener">watch ></a>',
        hasImage: true
      },
      {
        name: "Fuaim",
        tagline: "Photo-roman short film.",
        status: "open",
        body: "Written and directed by Christopher Hill. Using adobe premier pro I tied together sound and picture to create a cohesive vision within this still image film.",
        stack: ["video editor", "sound designer"],
        meta: '<a href="https://christopherhillfilm.weebly.com/" target="_blank" rel="noopener">watch ></a>',
        hasImage: true
      },
      {
        name: "Shite",
        tagline: "",
        status: "closed",
        body: "",
        stack: [],
        meta: 'Ahahahah',
        hasImage: false
      }
    ]
  }
};

const pad = n => String(n).padStart(2, "0");
const indexList = document.getElementById("index-list");
const entries = document.getElementById("entries");
const btnFilm = document.getElementById("btn-film");
const btnCs = document.getElementById("btn-cs");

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

  document.getElementById("header-tag").textContent = mode.headerTag;
  document.getElementById("header-sub").textContent = mode.headerSub;
  document.getElementById("projects-count").textContent = projects.length + " records";
  document.getElementById("sidebar-num").textContent = projects.length;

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
          ${p.body ? `<div class="project-body">${p.body}</div>` : ""}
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

function setMode(modeKey) {
  const light = modeKey === "film";
  document.body.classList.toggle("light", light);
  btnFilm.classList.toggle("active", light);
  btnCs.classList.toggle("active", !light);
  localStorage.setItem("portfolio-mode", modeKey);
  render(modeKey);
}

btnFilm.addEventListener("click", () => setMode("film"));
btnCs.addEventListener("click", () => setMode("cs"));

setMode(localStorage.getItem("portfolio-mode") || "cs");
