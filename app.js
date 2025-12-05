const QUESTIONS = [
  // 1–10 HTML
  { question: "¿Qué significa HTML?", options: ["Hyperlinks and Text Markup Language", "HyperText Markup Language", "Home Tool Markup Language", "HighText Machine Language"], answer: 1, image: "" },
  { question: "¿Cuál etiqueta define el contenido principal visible de una página?", options: ["<body>", "<main>", "<section>", "<html>"], answer: 0, image: "" },
  { question: "¿Qué etiqueta se usa para insertar una imagen?", options: ["<img>", "<image>", "<pic>", "<media>"], answer: 0, image: "" },
  { question: "¿Cuál atributo de <img> es requerido para accesibilidad?", options: ["src", "alt", "title", "id"], answer: 1, image: "" },
  { question: "¿Qué etiqueta se usa para crear enlaces?", options: ["<link>", "<a>", "<href>", "<nav>"], answer: 1, image: "" },
  { question: "¿Cuál etiqueta define un encabezado?", options: ["<header>", "<h1>", "<title>", "<head>"], answer: 1, image: "" },
  { question: "¿Qué etiqueta se usa para listas ordenadas?", options: ["<ul>", "<ol>", "<li>", "<list>"], answer: 1, image: "" },
  { question: "¿Qué atributo abre un enlace en una nueva pestaña?", options: ["target='_blank'", "new='true'", "window='open'", "link='new'"], answer: 0, image: "" },
  { question: "¿Qué metaetiqueta ayuda al diseño responsivo?", options: ["viewport", "responsive", "device-fit", "mobile"], answer: 0, image: "" },
  { question: "¿Qué etiqueta encapsula todo el contenido HTML?", options: ["<root>", "<html>", "<content>", "<structure>"], answer: 1, image: "" },

  // 11–20 CSS
  { question: "¿Qué significa CSS?", options: ["Coded Style Sheets", "Cascading Style Sheets", "Central Style System", "Creative Style Syntax"], answer: 1, image: "" },
  { question: "¿Qué propiedad cambia el color del texto?", options: ["font-color", "color", "text-style", "foreground"], answer: 1, image: "" },
  { question: "¿Qué unidad es relativa al tamaño de fuente del elemento?", options: ["px", "em", "cm", "%"], answer: 1, image: "" },
  { question: "¿Qué propiedad alinea texto al centro?", options: ["align", "text-align", "center-text", "horizontal-align"], answer: 1, image: "" },
  { question: "¿Cómo referenciar un ID en CSS?", options: [".idName", "#idName", "id:idName", "@idName"], answer: 1, image: "" },
  { question: "¿Qué propiedad controla el espacio externo?", options: ["padding", "margin", "gap", "offset"], answer: 1, image: "" },
  { question: "¿Qué display hace que un elemento sea un contenedor flexible?", options: ["block", "grid", "flex", "inline"], answer: 2, image: "" },
  { question: "¿Qué propiedad cambia la fuente?", options: ["typeface", "font-family", "font-style", "font-weight"], answer: 1, image: "" },
  { question: "¿Qué es una media query?", options: ["Regla para declarar variables", "Regla para estilos responsivos", "Regla para animaciones", "Regla para cargar scripts"], answer: 1, image: "" },
  { question: "¿Qué propiedad establece un fondo?", options: ["background", "wallpaper", "bg-color", "cover"], answer: 0, image: "" },

  // 21–30 JavaScript
  { question: "¿Qué tipo de lenguaje es JavaScript?", options: ["Compilado", "Interpretado", "Maquinario", "Del servidor únicamente"], answer: 1, image: "" },
  { question: "¿Cómo se escribe un comentario de una línea?", options: ["<!-- -->", "/* */", "//", "##"], answer: 2, image: "" },
  { question: "¿Qué método selecciona un elemento por ID?", options: ["getElementById()", "query()", "select('#id')", "findId()"], answer: 0, image: "" },
  { question: "¿Qué es una function en JavaScript?", options: ["Un archivo", "Un contenedor de estilos", "Un bloque de código reutilizable", "Una clase"], answer: 2, image: "" },
  { question: "¿Cuál operador compara valor y tipo?", options: ["==", "=", "<=>", "==="], answer: 3, image: "" },
  { question: "¿Qué método convierte un JSON a objeto?", options: ["JSON.to()", "JSON.parse()", "JSON.convert()", "parseJSON()"], answer: 1, image: "" },
  { question: "¿Qué estructura maneja errores?", options: ["if/else", "try/catch", "loop", "handler"], answer: 1, image: "" },
  { question: "¿Qué palabra clave declara una constante?", options: ["var", "let", "const", "static"], answer: 2, image: "" },
  { question: "¿Qué es el DOM?", options: ["Una base de datos", "Una API para manipular HTML", "Un lenguaje de programación", "Un framework"], answer: 1, image: "" },
  { question: "¿Qué evento se dispara al hacer clic?", options: ["press", "hover", "submit", "click"], answer: 3, image: "" },

  // 31–40 Web / Redes / HTTP
  { question: "¿Qué significa HTTP?", options: ["HyperText Transfer Protocol", "Hyperlink Transport Process", "High Transfer Text Protocol", "Hyper Tool Transfer Program"], answer: 0, image: "" },
  { question: "¿Qué código indica 'Página no encontrada'?", options: ["200", "301", "404", "500"], answer: 2, image: "" },
  { question: "¿Qué protocolo se usa para comunicación segura?", options: ["HTTP", "SSH", "HTTPS", "SSL-only"], answer: 2, image: "" },
  { question: "¿Qué es una API?", options: ["Un archivo de estilos", "Un dispositivo inteligente", "Una forma de comunicar aplicaciones", "Un antivirus"], answer: 2, image: "" },
  { question: "¿Qué tipo de solicitud se usa para obtener datos?", options: ["POST", "GET", "PUT", "PATCH"], answer: 1, image: "" },
  { question: "¿Qué es un servidor?", options: ["Un router", "Un dispositivo que almacena y entrega recursos", "Un lenguaje de programación", "Un framework"], answer: 1, image: "" },
  { question: "¿Qué es un cliente en la web?", options: ["Una base de datos", "El navegador del usuario", "Un servidor paralelo", "Un archivo HTML"], answer: 1, image: "" },
  { question: "¿Qué es AJAX?", options: ["Una base de datos", "Una técnica para actualizar datos sin recargar", "Un lenguaje compilado", "Un framework de CSS"], answer: 1, image: "" },
  { question: "¿Qué es un cookie?", options: ["Archivo ejecutable", "Pequeño dato almacenado por el navegador", "Un virus", "Un framework"], answer: 1, image: "" },
  { question: "¿Qué es JSON?", options: ["Lenguaje de estilos", "Formato de intercambio de datos", "Sistema operativo", "Lenguaje servidor"], answer: 1, image: "" },

  // 41–50 Backend, BD, Seguridad y Frameworks
  { question: "¿Qué lenguaje es común en desarrollo backend?", options: ["HTML", "CSS", "JavaScript/Node.js", "Photoshop"], answer: 2, image: "" },
  { question: "¿Cuál es una base de datos NoSQL?", options: ["MySQL", "PostgreSQL", "MongoDB", "MariaDB"], answer: 2, image: "" },
  { question: "¿Qué significa CRUD?", options: ["Create Read Update Delete", "Code Run Upload Download", "Central Resource User Data", "Custom Render Under Document"], answer: 0, image: "" },
  { question: "¿Qué es un framework frontend?", options: ["Plantilla de Linux", "Herramienta para estructurar proyectos web", "Base de datos gráfica", "Servidor físico"], answer: 1, image: "" },
  { question: "¿Cuál es un framework frontend?", options: ["Laravel", "React", "Django", "Spring"], answer: 1, image: "" },
  { question: "¿Qué es un token?", options: ["Archivo ZIP", "Un valor usado para autenticación", "Un error 500", "Un script CSS"], answer: 1, image: "" },
  { question: "¿Qué es hashing?", options: ["Cifrado reversible", "Proceso para comprimir imágenes", "Función que genera valores irreversibles", "Tipo de promesa en JS"], answer: 2, image: "" },
  { question: "¿Qué es Git?", options: ["Editor de código", "Sistema de control de versiones", "Lenguaje de backend", "Base de datos"], answer: 1, image: "" },
  { question: "¿Qué comando crea un repositorio Git?", options: ["git init", "git start", "git new", "git repo"], answer: 0, image: "" },
  { question: "¿Qué es un endpoint?", options: ["Última línea de código", "URL donde una API recibe solicitudes", "Un archivo CSS", "Un error de servidor"], answer: 1, image: "" }
];


// ====== DOM elementos ======
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const quizContainer = document.getElementById("quiz-container");
const startContainer = document.getElementById("start-container");
const resultContainer = document.getElementById("result-container");

const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsList = document.getElementById("options-list");
const scoreText = document.getElementById("score-text");
const historyList = document.getElementById("history-list");
const timerEl = document.getElementById("time-left");

const difficultySelect = document.getElementById("difficulty");
const timerCanvas = document.getElementById("timer-circle");
const timerCtx = timerCanvas.getContext("2d");

// ====== estado ======
let currentQuestion = 0;
let score = 0;
let timer = null;
let timeLeft = 0;
let baseTime = 30;

// ====== util: mezclar preguntas ======
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// ====== audio simple ======
function playSound(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = type === "correct" ? 880 : type === "wrong" ? 220 : 400;
    g.gain.value = 0.06;
    o.connect(g); g.connect(ctx.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    o.stop(ctx.currentTime + 0.26);
  } catch (e) { /* Autoplay blocked or unsupported */ }
}

// ====== temporizador dibujo ======
function drawTimer() {
  const w = timerCanvas.width;
  const h = timerCanvas.height;
  const r = Math.min(w, h) / 2 - 8;
  timerCtx.clearRect(0, 0, w, h);

  // fondo
  timerCtx.beginPath();
  timerCtx.strokeStyle = "rgba(255,255,255,0.12)";
  timerCtx.lineWidth = 8;
  timerCtx.arc(w/2, h/2, r, 0, Math.PI * 2);
  timerCtx.stroke();

  // progreso
  const fraction = Math.max(0, timeLeft / baseTime);
  const start = -Math.PI/2;
  const end = start + fraction * Math.PI * 2;
  timerCtx.beginPath();
  timerCtx.strokeStyle = "#4c6fff";
  timerCtx.lineWidth = 8;
  timerCtx.lineCap = "round";
  timerCtx.arc(w/2, h/2, r, start, end);
  timerCtx.stroke();
}

// ====== inicio temporizador ======
function startTimer() {
  if (timer) clearInterval(timer);
  drawTimer();
  timer = setInterval(() => {
    timeLeft--;
    if (timeLeft < 0) timeLeft = 0;
    timerEl.textContent = timeLeft;
    drawTimer();
    if (timeLeft <= 0) {
      clearInterval(timer);
      timer = null;
      handleTimeUp();
    }
  }, 1000);
}

// manejar cuando se acaba el tiempo
function handleTimeUp() {
  // marcar respuesta incorrecta (no se suma)
  lockOptions();
  // mostrar la respuesta correcta
  const correctIndex = QUESTIONS[currentQuestion].answer;
  const items = optionsList.querySelectorAll("li");
  if (items[correctIndex]) items[correctIndex].classList.add("correct");
  playSound("wrong");
  nextBtn.disabled = false;
}

// ====== cargar pregunta ======
function loadQuestion() {
  // seguridad: si llegamos al final
  if (currentQuestion >= QUESTIONS.length) return showResults();

  const q = QUESTIONS[currentQuestion];
  questionText.textContent = q.question;
  if (q.image && q.image.trim() !== "") {
    questionImage.src = q.image;
    questionImage.classList.remove("hidden");
  } else {
    questionImage.classList.add("hidden");
  }

  // opciones
  optionsList.innerHTML = "";
  q.options.forEach((opt, i) => {
    const li = document.createElement("li");
    li.textContent = opt;
    li.tabIndex = 0;
    li.addEventListener("click", () => selectAnswer(i, q.answer, li));
    li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") selectAnswer(i, q.answer, li); });
    optionsList.appendChild(li);
  });

  // tiempo según dificultad
  const difficulty = difficultySelect ? difficultySelect.value : "easy";
  baseTime = (difficulty === "easy") ? 30 : (difficulty === "medium") ? 20 : 12;
  timeLeft = baseTime;
  timerEl.textContent = timeLeft;

  // progreso visual
  const progressEl = document.getElementById("progress");
  if (progressEl) progressEl.style.width = `${Math.round((currentQuestion / QUESTIONS.length) * 100)}%`;

  nextBtn.disabled = true;

  startTimer();
}

// ====== seleccionar respuesta ======
function selectAnswer(index, correctIndex, element) {
  if (timer) { clearInterval(timer); timer = null; }
  // deshabilitar opciones inmediatamente
  lockOptions();

  // marcar selección
  if (index === correctIndex) {
    score++;
    element.classList.add("correct");
    playSound("correct");
  } else {
    element.classList.add("wrong");
    // marcar la correcta también
    const items = optionsList.querySelectorAll("li");
    if (items[correctIndex]) items[correctIndex].classList.add("correct");
    playSound("wrong");
  }

  nextBtn.disabled = false;
}

// ====== bloquear opciones (hacer no clicables) ======
function lockOptions() {
  const items = optionsList.querySelectorAll("li");
  items.forEach(li => {
    li.onclick = null;
    li.style.pointerEvents = "none";
  });
}

// ====== finalizar quiz ======
function showResults() {
  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  scoreText.textContent = `Tu puntaje: ${score}/${QUESTIONS.length}`;

  try { confetti(); } catch (e) { /* no confetti */ }

  saveHistory();
}

// ====== historial con localStorage ======
function saveHistory() {
  try {
    const key = "quizHistory_v1";
    const history = JSON.parse(localStorage.getItem(key) || "[]");
    history.unshift({
      date: new Date().toISOString(),
      score,
      total: QUESTIONS.length,
      difficulty: difficultySelect ? difficultySelect.value : "easy"
    });
    localStorage.setItem(key, JSON.stringify(history.slice(0, 10)));
    loadHistory();
  } catch (e) { console.warn("No se pudo guardar historial", e); }
}

function loadHistory() {
  const key = "quizHistory_v1";
  const history = JSON.parse(localStorage.getItem(key) || "[]");
  historyList.innerHTML = "";
  if (!history.length) {
    historyList.innerHTML = "<li style='color:rgba(255,255,255,0.6)'>No hay historial aún.</li>";
    return;
  }
  history.forEach(h => {
    const li = document.createElement("li");
    const d = new Date(h.date);
    li.innerHTML = `<strong>${h.score}/${h.total}</strong> — ${h.difficulty} — <small style="color:rgba(255,255,255,0.6)">${d.toLocaleString()}</small>`;
    historyList.appendChild(li);
  });
}

// ====== eventos botones ======
startBtn.addEventListener("click", () => {
  // mezclar preguntas cada intento para variar
  shuffle(QUESTIONS);
  currentQuestion = 0;
  score = 0;
  quizContainer.classList.remove("hidden");
  startContainer.classList.add("hidden");
  resultContainer.classList.add("hidden");
  loadHistory();
  loadQuestion();
});

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion >= QUESTIONS.length) {
    showResults();
  } else {
    loadQuestion();
  }
});

restartBtn.addEventListener("click", () => {
  // reiniciar a pantalla de inicio
  if (timer) { clearInterval(timer); timer = null; }
  quizContainer.classList.add("hidden");
  resultContainer.classList.add("hidden");
  startContainer.classList.remove("hidden");
});

// Cargar historial al inicio
loadHistory();

// Asegúrate de que el canvas tenga dimensiones reales (mejor visual)
(function ensureCanvasSize(){
  const el = timerCanvas;
  if (el) {
    // definir tamaño alto y ancho acorde al CSS o por defecto 120
    if (!el.width) el.width = 120;
    if (!el.height) el.height = 120;
  }
})();
