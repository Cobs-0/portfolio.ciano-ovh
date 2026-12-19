const STORAGE_KEY = "portfolio-mode";
const FORM_ENDPOINT = "https://api.ciano.ovh/api/contact";

const btnCs = document.getElementById("btn-cs");
const btnFilm = document.getElementById("btn-film");
const themeToggle = document.getElementById("theme-toggle");
const form = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("form-status");
const topicInput = document.getElementById("topic");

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

function setMode(modeKey, persist = true) {
  const normalized = modeKey === "film" ? "film" : "cs";
  const isFilm = normalized === "film";
  currentMode = normalized;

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

  if (topicInput && !topicInput.dataset.userEdited) {
    topicInput.placeholder = isFilm
      ? "Film / Editing / Sound"
      : "Systems / Tooling / Game Dev";
  }

  if (persist) {
    writeSavedMode(normalized);
  }
}

if (topicInput) {
  topicInput.addEventListener("input", () => {
    topicInput.dataset.userEdited = "true";
  });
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

function setStatus(msg, isError = false) {
  statusEl.textContent = msg;
  statusEl.classList.toggle("error", isError);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const honeypot = document.getElementById("website").value.trim();
  if (honeypot) {
    form.reset();
    setStatus("Message sent.");
    return;
  }

  const name = document.getElementById("sender-name").value.trim();
  const email = document.getElementById("sender-email").value.trim();
  const topic = topicInput.value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    setStatus("Please fill in your name, email, and message.", true);
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setStatus("Please enter a valid email address.", true);
    return;
  }

  submitBtn.disabled = true;
  setStatus("Sending...");

  const mode = readSavedMode();
  const payload = {
    name,
    email,
    topic,
    message,
    mode
  };

  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    form.reset();
    delete topicInput.dataset.userEdited;
    setMode(readSavedMode(), false);
    setStatus("Message sent. Thanks for reaching out.");
  } catch (_) {
    setStatus("Couldn't send your message right now — you can also email cianob7@gmail.com directly.", true);
  } finally {
    submitBtn.disabled = false;
  }
});
