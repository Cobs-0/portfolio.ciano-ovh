const blogData = {
  cs: {
    posts: [
      {
        title: "Creation of ciano.ovh",
        date: "03/12/2026",
        tag: "Html · Css · Javascript · Blender",
        excerpt: "Something I put off for years.",
        body: [
          "As of 03/12/2026 I am rendering both background for Film and Dev modes giving me a chance to write down my thoughts.",
          {
            img: "Blog/RenderingBackground.png",
            alt: "Blender Render of Dev and Film scenes",
            caption: "Blender Render of Dev and Film scenes"
          },
          "A website is always something I wanted but never knew what to put on it, But now I have a deadline for college that requires a portfolio website so while I'm at it, I might as well do it right.",
          "The site is coming together very well and has been more enjoyable than anticipated, JavaScript has been less irritating than I thought despite still having a few gripes and being able to integrate blender renders lets me be creative along with the mode switcher and other features, this project has given me great joy along with the learning process of web-dev."
        ]
      },
      {
        title: "Casino: The Vision",
        date: "04/12/2026",
        tag: "Godot · Blender",
        excerpt: "Inspirations and features for the ongoing Casino project.",
        body: [
          "In the begining, this project started out emulating the beloved gldsrc/source player movement system, including air_acceleration and all that fun stuff to integrate bhopping and other movement tech. The <a href=\"https://github.com/id-Software/Quake\" target=\"_blank\" rel=\"noopener noreferrer\">Quake source code</a> was pivotal for this as I didn't really know where to start. But through reading the source code and emulating as best I could I got a great system down.",
          "So I left the project for a few weeks to play <a href=\"https://mrdrnose.itch.io/votv\" target=\"_blank\" rel=\"noopener noreferrer\">Voices of the Void</a> and was inspired by the event system Votv to create randomness and horror.",
          "The setting is somewhat inspired by Boris & Arkady Strugatski's \"<a href=\"https://en.wikipedia.org/wiki/The_Doomed_City\" target=\"_blank\" rel=\"noopener noreferrer\">The Doomed City</a>\" takes place in a sort of experiment ran by an unknown people.",
          "The tone leans heavy, slightly worn, and atmospheric mixing with the emulated PS1 aesthetic (which could be another blog), combine to make cohesive vibe that suits the dingy casino the game centers around..."
        ]
      },
      {
        title: "Home server project",
        date: "06/12/2026",
        tag: "Docker · Raspberry Pi · Networking",
        excerpt: "The wonderful world of homelabs.",
        body: [
          "I never thought I needed a homeserver, originally I just wanted pi-hole as my DNS but then I made a Jellyfin server, then a local git, then a wireguard setup and continued spiralling down the homelab rabbit hole.",
          {
            img: "Blog/pi.jpg",
            alt: "Unserious homeserver",
            caption: "Unserious homeserver"
          },
          "It all started christmas of 2025 when my brother got me a Raspberry Pi 5...",
          {
            img: "Blog/server.jpg",
            alt: "Serious homeserver",
            caption: "Serious homeserver"
          }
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
        excerpt: "Reviewing my Debut Project.",
        body: [
          "As I look back at my directorial debut short film I see a film with a great concept and grabbing script but there are many aspects I would change if I were to go back in time."
        ]
      },
      {
        title: "Editing The One & Only Billy Shears",
        date: "03/12/2026",
        tag: "Editing · Sound",
        excerpt: "The Good, the Bad & Editing a 17 Minute college short film.",
        body: [
          "",
          ""
        ]
      },
      {
        title: "Relearning Avid",
        date: "06/12/2026",
        tag: "Notes",
        excerpt: "Joining a post-production broadcast studio that uses Avid.",
        body: [
          "Prior to starting my work experience in January I am relearning Avid, an editing program I haven't used since 2021..."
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
const themeToggle = document.getElementById("theme-toggle");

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

  if (counterEl) counterEl.textContent = `${posts.length} posts`;
  if (!selectorEl) return;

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
      const readerPanel = document.getElementById("reader-panel");
      if (readerPanel) {
        readerPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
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

  if (persist) {
    writeSavedMode(normalized);
  }

  if (currentMode !== normalized) {
    currentMode = normalized;
    renderBlog(normalized);
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextMode = currentMode === "film" ? "cs" : "film";
    setMode(nextMode, true);
  });
}

if (btnCs) btnCs.addEventListener("click", () => setMode("cs", true));
if (btnFilm) btnFilm.addEventListener("click", () => setMode("film", true));

window.addEventListener("storage", (e) => {
  if (e.key === STORAGE_KEY && (e.newValue === "cs" || e.newValue === "film")) {
    setMode(e.newValue, false);
  }
});

window.addEventListener("pageshow", () => {
  setMode(readSavedMode(), false);
});

setMode(readSavedMode(), false);
