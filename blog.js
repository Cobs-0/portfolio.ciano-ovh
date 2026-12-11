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
        title: "Relearning Avid",
        date: "06/12/2026",
        tag: "Notes",
        excerpt: "Joining a post-production broadcast studio that uses Avid.",
        body: [
          "Prior to starting my work experience in January I am relearning Avid, an editing program I haven't used since 2021..."
        ]
      },
      {
        title: "Editing The One & Only Billy Shears",
        date: "10/12/2026",
        tag: "Editing · Sound · VFX",
        excerpt: "The Good, the Bad & Editing a 17 Minute college short film.",
        body: [
          `<strong>Introduction</strong><br>Christopher Hill’s “The One and Only Billy Shears”. A short film inspired by the “Paul is dead” theory, follows Billy Shears as he joins the Beatles after the supposed death Paul McCartney in 1966. The film takes a twist halfway through as Billy investigates Paul’s death, only to discover Paul is alive.`,
          `My initial goal after reading the script was to keep the editing pacey, allowing the comedy of the film to shine without being hard to follow. As well as being the sole editor I also created all the VFX, including an explosion, muzzle flashes and bullet wounds. All of this was achieved exclusively using Premier Pro.`,
          `<strong>Production</strong><br>During production I made sure Chris and the crew kept post production in mind, recording on site audio and leaving scenes with room before and after the action when needed for sufficient “handles”. This was vital in post-production as it gave me flexibility to adjust my splices, whether for comedic effect, smooth transitions or VFX without running out of frames. Getting on site audio was important for smoothing transitions and maintaining consistency. Reminding the crew of these techniques sped up my post production workflow and allowed me to cut through a lot of frustration while editing.`,
          `<strong>Editing</strong><br>Going from raw footage to final product is an iterative process that involves a lot of steps that is sometimes overlooked in the editing process. I started by throwing down the clips in order using raw camera audio to get a feel for what sort of flow I was going for creating a very, very rough cut. An example of an idea gleaned from this process was the audio fade to yoko screaming which helped hide the awkward cut from the Eric Clapton fight to her “performance”.`,
          `It is important not to feel discouraged by the first cut as it is always a bit messy and instead see where it needs improvement and what stands by itself. At this point I set up the real sequence where I first synced all the clips I needed with the audio recording, this was simple enough considering it was a single camera setup throughout the production. Then using the draft sequence as a guideline placed the clips on the timeline one by one making sure each scene flowed smoothly leaving gaps in the timeline where VFX or titles would be added.`,
          `After setting up the timeline it was time to add the titles laid out by the initial script. For the titles I chose Courier as the font giving a typewriter feel that I thought fit with 60s “Beatles “ aesthetic which Chris agreed with. The titles screens were laid out cleanly, fading each line slowly to make it easy to read, as walls of text can be imposing. The intro title screen sequence was then copied for the rest of the title screens creating consistency.`,
          `The timestamps and character introductions, both of which use the same simple layout of place/name above a line and time/description underneath. This was a choice again serving consistency by using the same layout and font.`,
          `<strong>Visual Effects</strong><br>After completing a rough edit I tackled the VFX. Due to the time limit and other projects I was involved with as well as the film’s comedic themes I decided I would use premade greenscreen effects and do it all in Premier Pro. Starting with the explosion effect, it involved an ultra key for the explosion with a feather effect on the edges, achieved with a copied layer with heavy gaussian blur underneath. To add to the effect I used a slight directional blur and orange color grade. The mask on the door was necessary to emulate reality and was easily done as the scene was shot on a tripod allowing me to add the camera shake in post.`,
          `I then started on the laptop scene which required a frame hold and mask with zoom. This transitions to the John Lennon murder scene which involved a muzzle flash and bullet impact “squibs” both of which were downloaded greenscreens. Once again it involves ultra keys, blurs and masks. The muzzle flash was very time consuming as I had to mask every frame of the scene following the muzzle of the gun. Timing the muzzle flash with the squibs and gunshot audio was also a difficult process requiring a lot of fine tuning, but nesting the effect in its own sequence made the process a lot easier.`,
          `Other effects include the “thriller” reference finale, the found footage camera being knocked over and switched on again, as well as the Paul shooting scene which if I were to go back would make easier to see as the lighting of the shot was not the best.`,
          `<strong>Collaboration</strong><br>Editing is a collaborative process, each time I finished a draft I would send it to Chris for him to evaluate and see if it fit his vision for the film.`,
          `Sometimes while editing you miss certain things without realising and it’s important to have other eyes check for mistakes. This project went through a few iterations before coming to be the final cut, involving tightening sections, extending scenes and adjusting audio/music cues. The initial edit didn’t have any music and I asked Chris what he wanted and he provided a list of what he wanted, this is the reason for the copyrighted soundtrack which adds a lot to the final product but a copyright free soundtrack is in the works.`,
          `<strong>Conclusion</strong><br>As of the 10th of December I am happy with how the edit turned out. The film follows my initial goal of preserving the comedy with pacey editing without sacrificing legibility. If I had more time I would have loved to try clean up the VFX a bit more or create them from scratch using After Effects or Blender as well as cut together a royalty free version. The final product though is something me and the crew are proud of and glad to be a part of.`
        ]
      },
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
