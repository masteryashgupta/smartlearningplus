const SUBJECTS = [
  {
    code: "CS601",
    name: "Compiler Design",
    category: "core",
    credits: 4,
    desc: "Lexical analysis, parsing, syntax-directed translation, and code generation."
  },
  {
    code: "CS602",
    name: "Computer Networks",
    category: "core",
    credits: 4,
    desc: "TCP/IP stack, routing algorithms, congestion control, and network security."
  },
  {
    code: "CS603",
    name: "Machine Learning",
    category: "core",
    credits: 4,
    desc: "Supervised & unsupervised learning, neural networks, and model evaluation."
  },
  {
    code: "CS604",
    name: "Cloud & Distributed Systems",
    category: "elective",
    credits: 3,
    desc: "Consensus protocols, microservices, containers, and scalable architectures."
  },
  {
    code: "CS605",
    name: "Compiler & Networks Lab",
    category: "lab",
    credits: 2,
    desc: "Hands-on Lex/Yacc parsers, socket programming, and packet analysis."
  },
  {
    code: "CS606",
    name: "Mini Project — Sem 06",
    category: "lab",
    credits: 2,
    desc: "End-to-end team engineering sprint with architecture docs and demo."
  }
];

// Live Clock
const liveClock = document.getElementById("liveClock");
function updateClock() {
  const now = new Date();
  liveClock.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}
updateClock();
setInterval(updateClock, 1000);

// Subjects Rendering & Filtering
const subjectsGrid = document.getElementById("subjectsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const subjectCount = document.getElementById("subjectCount");

function renderSubjects(filter = "all") {
  const filtered =
    filter === "all"
      ? SUBJECTS
      : SUBJECTS.filter((sub) => sub.category === filter);

  subjectCount.textContent = SUBJECTS.length;
  subjectsGrid.innerHTML = filtered
    .map(
      (sub) => `
      <article class="subject-card">
        <div>
          <div class="subject-top">
            <span class="subject-code">${sub.code}</span>
            <span class="subject-tag">${sub.category}</span>
          </div>
          <h3 class="subject-name">${sub.name}</h3>
          <p class="subject-desc">${sub.desc}</p>
        </div>
        <div class="subject-footer">
          <span>${sub.credits} Credits</span>
          <span>Sem 06</span>
        </div>
      </article>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderSubjects(btn.dataset.filter);
  });
});

renderSubjects();

// Focus Timer
const FOCUS_SECONDS = 25 * 60;
let remainingSeconds = FOCUS_SECONDS;
let timerInterval = null;

const timerDisplay = document.getElementById("timerDisplay");
const timerToggle = document.getElementById("timerToggle");
const timerReset = document.getElementById("timerReset");
const quickFocusBtn = document.getElementById("quickFocusBtn");
const sessionsDoneEl = document.getElementById("sessionsDone");

let sessionsDone = Number(localStorage.getItem("sl_sessions_done") || 0);
sessionsDoneEl.textContent = sessionsDone;

function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function renderTimer() {
  timerDisplay.textContent = formatTime(remainingSeconds);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerToggle.textContent = "Start";
}

function startTimer() {
  if (timerInterval) return;
  timerToggle.textContent = "Pause";
  timerInterval = setInterval(() => {
    remainingSeconds -= 1;
    renderTimer();

    if (remainingSeconds <= 0) {
      stopTimer();
      remainingSeconds = FOCUS_SECONDS;
      renderTimer();
      sessionsDone += 1;
      localStorage.setItem("sl_sessions_done", String(sessionsDone));
      sessionsDoneEl.textContent = sessionsDone;
    }
  }, 1000);
}

timerToggle.addEventListener("click", () => {
  if (timerInterval) {
    stopTimer();
  } else {
    startTimer();
  }
});

timerReset.addEventListener("click", () => {
  stopTimer();
  remainingSeconds = FOCUS_SECONDS;
  renderTimer();
});

quickFocusBtn.addEventListener("click", () => {
  startTimer();
  timerDisplay.scrollIntoView({ behavior: "smooth", block: "center" });
});

renderTimer();

// Scratchpad
const scratchpad = document.getElementById("scratchpad");
const saveStatus = document.getElementById("saveStatus");
const clearNotesBtn = document.getElementById("clearNotesBtn");
const noteButtons = document.querySelectorAll("[data-note]");

const STORAGE_KEY = "sl_sem6_scratchpad";
scratchpad.value = localStorage.getItem(STORAGE_KEY) || "";

scratchpad.addEventListener("input", () => {
  localStorage.setItem(STORAGE_KEY, scratchpad.value);
  saveStatus.textContent = "Saved locally";
});

noteButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const snippet = btn.dataset.note;
    scratchpad.value = scratchpad.value
      ? `${scratchpad.value}\n• ${snippet}`
      : `• ${snippet}`;
    localStorage.setItem(STORAGE_KEY, scratchpad.value);
    saveStatus.textContent = "Updated";
    scratchpad.focus();
  });
});

clearNotesBtn.addEventListener("click", () => {
  scratchpad.value = "";
  localStorage.removeItem(STORAGE_KEY);
  saveStatus.textContent = "Cleared";
});
