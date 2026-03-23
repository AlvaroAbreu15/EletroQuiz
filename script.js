/* ===== EletroQuiz – Quiz Logic ===== */

const TIMER_SECONDS = 30;
const QUESTIONS_PER_QUIZ = 10;

const CATEGORY_LABELS = {
  all:        "Todas as categorias",
  supervisao: "Supervisão e Controle",
  protecao:   "Proteção de SEP",
  telecom:    "Telecomunicações"
};

// ── State ──────────────────────────────────────────────────────────────
let state = {
  category:    "all",
  difficulty:  "all",
  timerMode:   "timed",
  questions:   [],
  current:     0,
  score:       0,
  wrong:       0,
  skipped:     0,
  answered:    false,
  timerID:     null,
  timeLeft:    TIMER_SECONDS
};

// ── DOM refs ────────────────────────────────────────────────────────────
const screens = {
  home:   document.getElementById("screen-home"),
  quiz:   document.getElementById("screen-quiz"),
  result: document.getElementById("screen-result")
};

// ── Helpers ─────────────────────────────────────────────────────────────
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function filterQuestions(category, difficulty) {
  let pool = QUESTIONS;
  if (category !== "all")   pool = pool.filter(q => q.category  === category);
  if (difficulty !== "all") pool = pool.filter(q => q.difficulty === difficulty);
  return shuffle(pool).slice(0, QUESTIONS_PER_QUIZ);
}

// ── Timer ────────────────────────────────────────────────────────────────
const ringEl   = document.getElementById("ring-progress");
const countEl  = document.getElementById("timer-count");
const CIRCUMFERENCE = 2 * Math.PI * 15.9; // ≈ 100

function startTimer() {
  if (state.timerMode === "untimed") {
    document.querySelector(".timer-wrap").style.visibility = "hidden";
    return;
  }
  document.querySelector(".timer-wrap").style.visibility = "visible";
  state.timeLeft = TIMER_SECONDS;
  updateRing(TIMER_SECONDS);
  clearInterval(state.timerID);
  state.timerID = setInterval(() => {
    state.timeLeft--;
    updateRing(state.timeLeft);
    if (state.timeLeft <= 0) {
      clearInterval(state.timerID);
      onTimeout();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(state.timerID);
}

function updateRing(seconds) {
  const pct  = seconds / TIMER_SECONDS;
  const dash = CIRCUMFERENCE * pct;
  ringEl.style.strokeDasharray  = `${dash} ${CIRCUMFERENCE}`;
  countEl.textContent = seconds;
  // Color: green → yellow → red
  ringEl.style.stroke =
    seconds > 15 ? "var(--correct)" :
    seconds > 8  ? "var(--primary)" :
                   "var(--wrong)";
}

function onTimeout() {
  if (state.answered) return;
  state.skipped++;
  state.answered = true;
  revealAnswer(null);
}

// ── Quiz flow ────────────────────────────────────────────────────────────
function startQuiz() {
  state.questions = filterQuestions(state.category, state.difficulty);
  if (state.questions.length === 0) {
    alert("Nenhuma pergunta encontrada para essa combinação de categoria e dificuldade.");
    return;
  }
  state.current  = 0;
  state.score    = 0;
  state.wrong    = 0;
  state.skipped  = 0;

  document.getElementById("quiz-category-label").textContent =
    CATEGORY_LABELS[state.category];

  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q   = state.questions[state.current];
  const tot = state.questions.length;

  state.answered = false;

  // Header
  document.getElementById("quiz-progress").textContent =
    `Pergunta ${state.current + 1}/${tot}`;
  document.getElementById("question-number").textContent =
    `${state.current + 1} / ${tot}`;

  // Progress bar
  const pct = (state.current / tot) * 100;
  document.getElementById("progress-bar").style.width = pct + "%";

  // Question text
  document.getElementById("question-text").textContent = q.question;

  // Options
  const wrap = document.getElementById("options-wrap");
  wrap.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `<span class="opt-letter">${letters[idx]}</span><span>${opt}</span>`;
    btn.addEventListener("click", () => onOptionClick(idx));
    wrap.appendChild(btn);
  });

  // Hide explanation & next
  document.getElementById("explanation-box").classList.add("hidden");
  document.getElementById("explanation-text").textContent = "";
  document.getElementById("btn-next").classList.add("hidden");

  startTimer();
}

function onOptionClick(selected) {
  if (state.answered) return;
  state.answered = true;
  stopTimer();
  revealAnswer(selected);
}

function revealAnswer(selected) {
  const q       = state.questions[state.current];
  const correct = q.answer;
  const btns    = document.querySelectorAll(".option-btn");

  btns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correct) {
      btn.classList.add("correct");
    } else if (idx === selected) {
      btn.classList.add("wrong");
    }
  });

  if (selected === null) {
    // timeout – no selection
  } else if (selected === correct) {
    state.score++;
  } else {
    state.wrong++;
  }

  // Show explanation
  document.getElementById("explanation-text").textContent = q.explanation;
  document.getElementById("explanation-box").classList.remove("hidden");
  document.getElementById("btn-next").classList.remove("hidden");
}

function nextQuestion() {
  state.current++;
  if (state.current >= state.questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

// ── Result ────────────────────────────────────────────────────────────────
function showResult() {
  const tot = state.questions.length;

  document.getElementById("progress-bar").style.width = "100%";

  document.getElementById("score-value").textContent = state.score;
  document.getElementById("score-max").textContent   = `/${tot}`;
  document.getElementById("stat-correct").textContent = state.score;
  document.getElementById("stat-wrong").textContent   = state.wrong;
  document.getElementById("stat-skipped").textContent = state.skipped;

  const pct = (state.score / tot) * 100;
  let emoji, title, msg;

  if (pct === 100) {
    emoji = "🏆"; title = "Perfeito!";
    msg   = "Excelente! Você acertou todas as perguntas. Domínio completo do assunto!";
  } else if (pct >= 80) {
    emoji = "🥇"; title = "Ótimo resultado!";
    msg   = "Muito bem! Seu conhecimento está acima da média. Continue estudando para atingir a perfeição.";
  } else if (pct >= 60) {
    emoji = "📚"; title = "Bom desempenho!";
    msg   = "Você passou no quiz! Ainda há pontos a reforçar — revise os temas das perguntas erradas.";
  } else if (pct >= 40) {
    emoji = "🔧"; title = "Você está evoluindo!";
    msg   = "Bom começo! Cada tentativa te deixa mais perto do domínio do assunto. Continue assim!";
  } else {
    emoji = "📖"; title = "Todo expert já foi iniciante!";
    msg   = "Não se preocupe — o aprendizado é um processo. Revise o material com calma e tente novamente. Você consegue!";
  }

  document.getElementById("result-emoji").textContent = emoji;
  document.getElementById("result-title").textContent = title;
  document.getElementById("result-msg").textContent   = msg;

  showScreen("result");
}

// ── Event Listeners ───────────────────────────────────────────────────────

// Category buttons
document.querySelectorAll(".category-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.category = btn.dataset.category;
    startQuiz();
  });
});

// Difficulty buttons
document.querySelectorAll(".diff-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".diff-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.difficulty = btn.dataset.diff;
  });
});

// Next button
document.getElementById("btn-next").addEventListener("click", nextQuestion);

// Restart (same settings)
document.getElementById("btn-restart").addEventListener("click", startQuiz);

// Home button (result screen) + topbar home
document.getElementById("btn-home").addEventListener("click", () => showScreen("home"));
document.getElementById("topbar-home").addEventListener("click", () => { stopTimer(); showScreen("home"); });

// Timer mode buttons
document.querySelectorAll(".timer-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".timer-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.timerMode = btn.dataset.timer;
  });
});
