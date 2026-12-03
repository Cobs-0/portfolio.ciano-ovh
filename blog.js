const blogData = {
  cs: {
    posts: [
    { 
      title: "Creation of ciano.ovh",
      date: "03/12/2026",
      tag: "Html · Css · Javascript · Blender",
      excerpt: "Something I put off for years.",
      body: [
        "As of 03/12/2026 I am rendering both background for Film and Dev modes giving me chance to write down my thoughts.",
        { 
          img: "Blog/RenderingBackground.png", 
          alt: "Blender Render of Dev and Film scenes",
          caption: "Blender Render of Dev and Film scenes" 
        },
        "A website is always something I wanted but never knew what to put on it or whether I even had the ability to make an engaging page.",
        "The site is coming together very well and has been more enjoyable than anticipated, html, css and js have been more enjoyable than I thought despite still having a few gripes. Being able to integrate blender renders and in general be creative with the mode switcher and other features has given me great joy along with the learning process of web-dev."
      ]
    },
      {
        title: "Casino: 3D layout & mood studies",
        date: "WIP",
        tag: "Godot · Blender",
        excerpt: "Blocking out the dingy casino space and testing lighting mood inspired by The Doomed City.",
        body: [
          "Starting a 3D immersive sim and tycoon project means getting the room proportions and sightlines right before writing complex simulation logic. I've been roughing out modular geometry in Blender and importing test scenes into Godot to see how shadows and cramped corridors feel.",
          "The tone leans heavy, slightly worn, and atmospheric rather than bright or clinical—more on gameplay systems and economy tuning as the layout settles."
        ]
      },
      {
        title: "Fish Adventure: RPG mechanics in the shell",
        date: "Open",
        tag: "Fish · Linux · gum",
        excerpt: "What happens when you push a terminal RPG—inventory, quests, dialogue, and ASCII—into Fish shell.",
        body: [
          "Fish Adventure started as a way to really learn the Fish shell and see how far interactive terminal state could go with lightweight helpers like gum and pv.",
          "Structuring quests, notes, skills, and dialogue in plain text and scripts kept everything transparent and easy to tweak while I learned the quirks of the shell."
        ]
      },
      {
        title: "MangoWC + Pywall wallpaper theming",
        date: "Dotfiles",
        tag: "Wayland · NixOS",
        excerpt: "Keeping Wayland desktop styling cohesive when switching wallpapers and launcher scripts.",
        body: [
          "Pairing MangoWC with Pywall and small fuzzel scripts under Scripts/ lets the desktop palette track the wallpaper without heavyweight desktop environments.",
          "Keeping configs modular makes it easier to iterate on Waybar, Dunst, and Foot together across NixOS rebuilds."
        ]
      }
    ]
  },
  film: {
    posts: [
      {
        title: "Ithe, Ithe, Ithe - A Retrospective",
        date: "01/12/2026",
        tag: "Directing · Editing",
        excerpt: "Reviewing my Debut Project",
        body: [
          "As I look back at my directorial debut short film I see a film with a great concept and grabbing script but there are many aspects I would change if I were to go back in time."
        ]
      },
      {
        title: "Fuaim: editing still frames with sound",
        date: "Photo-roman",
        tag: "Edit · Sound",
        excerpt: "Tying together sound design and still imagery in Premiere Pro for Christopher Hill's photo-roman.",
        body: [
          "Working on a photo-roman short means motion has to come from camera movement, cuts, and sound rather than continuous live-action video.",
          "Layering room tone, effects, and audio cues in Premiere Pro helped lock the still frames into a single cohesive arc."
        ]
      },
      {
        title: "Visual experiments & screen notes",
        date: "Archive",
        tag: "Notes",
        excerpt: "Small observations on frame composition, sound texture, and upcoming ideas.",
        body: [
          "A running place to collect rough ideas, test cuts, and notes on framing and audio before they turn into full pieces."
        ]
      }
    ]
  }
};

const STORAGE_KEY = "portfolio-mode";
const pad = n => String(n).padStart(2, "0");
const selectorEl = document.getElementById("post-selector");
const counterEl = document.getElementById("post-counter");
const readerTitle = document.getElementById("reader-title");
const readerMeta = document.getElementById("reader-meta");
const readerTag = document.getElementById("reader-tag");
const readerSummary = document.getElementById("reader-summary");
const readerBody = document.getElementById("reader-body");
const btnCs = document.getElementById("btn-cs");
const btnFilm = document.getElementById("btn-film");

let currentMode = null;

function readSavedMode() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "film" || val === "cs" ? val : "cs";
  } catch (_) {
    return "cs";
  }
}

function writeSavedMode(modeKey) {
  try {
    localStorage.setItem(STORAGE_KEY, modeKey);
  } catch (_) {}
}

function renderReader(post, index) {
  readerMeta.textContent = `Entry ${pad(index + 1)} · ${post.date}`;
  readerTitle.textContent = post.title;
  readerTag.textContent = post.tag;
  readerSummary.textContent = post.excerpt;
  readerBody.innerHTML = post.body.map(block => {
    if (typeof block === "string") {
      return `<p>${block}</p>`;
    }
    if (block && block.img) {
      return `
        <figure class="post-figure">
          <img src="${block.img}" alt="${block.alt || ""}" loading="lazy">
          ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ""}
        </figure>
      `;
    }
    return "";
  }).join("");

  document.querySelectorAll(".post-tile").forEach((tile, i) => {
    const isSelected = i === index;
    tile.classList.toggle("selected", isSelected);
    tile.setAttribute("aria-pressed", String(isSelected));
  });
}

function renderBlog(modeKey) {
  const section = blogData[modeKey];
  const posts = section.posts;

  counterEl.textContent = `${posts.length} posts`;
  selectorEl.innerHTML = "";

  posts.forEach((post, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "post-tile" + (i === 0 ? " selected" : "");
    btn.setAttribute("aria-pressed", String(i === 0));
    btn.innerHTML = `
      <div>
        <div class="post-tile-top">
          <span class="post-tile-num">${pad(i + 1)}</span>
          <span>${post.date}</span>
        </div>
        <div class="post-tile-title" style="margin-top: 10px;">${post.title}</div>
        <p class="post-tile-excerpt" style="margin-top: 8px;">${post.excerpt}</p>
      </div>
      <div class="post-tile-foot">${post.tag} →</div>
    `;
    btn.addEventListener("click", () => {
      renderReader(post, i);
      document.getElementById("reader-panel").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    selectorEl.appendChild(btn);
  });

  if (posts.length) {
    renderReader(posts[0], 0);
  }
}

function setMode(modeKey, persist = true) {
  const normalized = modeKey === "film" ? "film" : "cs";
  const isFilm = normalized === "film";

  document.body.classList.toggle("light", isFilm);
  btnFilm.classList.toggle("active", isFilm);
  btnCs.classList.toggle("active", !isFilm);
  btnFilm.setAttribute("aria-selected", String(isFilm));
  btnCs.setAttribute("aria-selected", String(!isFilm));

  if (persist) {
    writeSavedMode(normalized);
  }

  if (currentMode !== normalized) {
    currentMode = normalized;
    renderBlog(normalized);
  }
}

btnCs.addEventListener("click", () => setMode("cs", true));
btnFilm.addEventListener("click", () => setMode("film", true));

window.addEventListener("storage", (e) => {
  if (e.key === STORAGE_KEY && (e.newValue === "cs" || e.newValue === "film")) {
    setMode(e.newValue, false);
  }
});

window.addEventListener("pageshow", () => {
  setMode(readSavedMode(), false);
});

setMode(readSavedMode(), false);
