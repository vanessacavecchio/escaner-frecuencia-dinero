/* ═══════════════════════════════════════════════════════════
   ESCÁNER DE FRECUENCIA FINANCIERA™ 2026
   script.js — Cinematic Interactive Experience
   ═══════════════════════════════════════════════════════════ */

'use strict';

// ── CONFIG ──────────────────────────────────────────────────
const REDIRECT_URL = 'https://academia.mundophi.com/frecuencia-dinero-premium';

// Frequency types
const FREQ = {
  S: 'supervivencia',
  M: 'merecimiento',
  F: 'fragmentada',
  H: 'heredado'
};

// Questions & answers with weighted type scores
const QUESTIONS = [
  {
    prefix: 'Pregunta 01',
    text: 'Cuando piensas en dinero… ¿qué emoción aparece primero?',
    answers: [
      { text: 'ansiedad',    type: FREQ.S },
      { text: 'miedo',       type: FREQ.S },
      { text: 'cansancio',   type: FREQ.F },
      { text: 'culpa',       type: FREQ.M },
      { text: 'frustración', type: FREQ.F },
    ]
  },
  {
    prefix: 'Pregunta 02',
    text: 'Si mañana recibieras una gran cantidad de dinero…',
    answers: [
      { text: 'sentiría miedo de perderlo',   type: FREQ.S },
      { text: 'sentiría presión',              type: FREQ.F },
      { text: 'no sabría qué hacer',           type: FREQ.M },
      { text: 'pensaría que no durará',        type: FREQ.S },
      { text: 'sentiría que no lo merezco',   type: FREQ.M },
    ]
  },
  {
    prefix: 'Pregunta 03',
    text: '¿Cuál de estas frases describe mejor tu realidad?',
    answers: [
      { text: '"Trabajo mucho y sigo igual."',                         type: FREQ.S },
      { text: '"Siempre aparece un problema."',                        type: FREQ.S },
      { text: '"Nunca logro avanzar del todo."',                       type: FREQ.F },
      { text: '"Siento agotamiento constante."',                       type: FREQ.F },
      { text: '"No importa cuánto haga… nunca parece suficiente."',   type: FREQ.M },
    ]
  },
  {
    prefix: 'Pregunta 04',
    text: 'En tu infancia el dinero era…',
    answers: [
      { text: 'motivo de estrés',         type: FREQ.S },
      { text: 'algo escaso',              type: FREQ.H },
      { text: 'fuente de peleas',         type: FREQ.H },
      { text: 'símbolo de sacrificio',    type: FREQ.H },
      { text: 'algo difícil de conseguir',type: FREQ.H },
    ]
  },
  {
    prefix: 'Pregunta 05',
    text: 'Cuando ves a alguien prosperar…',
    answers: [
      { text: 'me comparo',                     type: FREQ.F },
      { text: 'siento frustración',             type: FREQ.S },
      { text: 'siento distancia',               type: FREQ.M },
      { text: 'pienso que tuvo suerte',         type: FREQ.H },
      { text: 'siento que yo no puedo lograrlo',type: FREQ.M },
    ]
  },
  {
    prefix: 'Pregunta 06',
    text: '¿Qué sientes que más te está frenando hoy?',
    answers: [
      { text: 'miedo',               type: FREQ.S },
      { text: 'agotamiento mental',  type: FREQ.F },
      { text: 'inseguridad',         type: FREQ.M },
      { text: 'bloqueo emocional',   type: FREQ.M },
      { text: 'sensación de estar atrapada', type: FREQ.S },
    ]
  },
  {
    prefix: 'Pregunta 07',
    text: '¿Hace cuánto no sientes verdadera tranquilidad financiera?',
    answers: [
      { text: 'meses',                          type: FREQ.F },
      { text: 'años',                           type: FREQ.S },
      { text: 'casi nunca',                     type: FREQ.S },
      { text: 'no lo recuerdo',                 type: FREQ.H },
      { text: 'jamás la he sentido realmente',  type: FREQ.H },
    ]
  }
];

// Result definitions
const RESULTS = {
  [FREQ.S]: {
    tag: 'Frecuencia Detectada',
    title: 'Frecuencia de\nSupervivencia',
    color: '#F59E0B',
    message: `Tu sistema nervioso lleva demasiado tiempo sobreviviendo.\nTu cuerpo aprendió tensión antes que tranquilidad.\nY aunque intentas avanzar…\nuna parte de ti sigue esperando el próximo problema.`,
    freq: 147.3
  },
  [FREQ.M]: {
    tag: 'Frecuencia Detectada',
    title: 'Bloqueo de\nMerecimiento',
    color: '#C9A84C',
    message: `No es falta de capacidad.\nEs una programación profunda que te hizo sentir\nque recibir demasiado podía ser peligroso.\nTe acostumbraste a minimizarte.`,
    freq: 213.8
  },
  [FREQ.F]: {
    tag: 'Frecuencia Detectada',
    title: 'Frecuencia Mental\nFragmentada',
    color: '#10B981',
    message: `Tu energía está dividida.\nTu mente vive en alerta constante.\nPiensas demasiado. Sostienes demasiado.\nY tu frecuencia nunca logra estabilizarse.`,
    freq: 189.6
  },
  [FREQ.H]: {
    tag: 'Frecuencia Detectada',
    title: 'Código de Escasez\nHeredado',
    color: '#A78BFA',
    message: `Gran parte de lo que hoy sientes…\nni siquiera comenzó contigo.\nCreciste absorbiendo miedo, limitación y tensión\nalrededor del dinero.\nY sin darte cuenta…\nconvertiste eso en tu normalidad.`,
    freq: 94.1
  }
};

// ── STATE ────────────────────────────────────────────────────
let currentQuestion = 0;
let scores = { [FREQ.S]: 0, [FREQ.M]: 0, [FREQ.F]: 0, [FREQ.H]: 0 };
let isTransitioning = false;

// ── DOM REFS ─────────────────────────────────────────────────
const screens = {
  intro:   document.getElementById('screen-intro'),
  quiz:    document.getElementById('screen-quiz'),
  scanner: document.getElementById('screen-scanner'),
  result:  document.getElementById('screen-result'),
};

// ── PARTICLE SYSTEM ──────────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.3,
      dx: (Math.random() - 0.5) * 0.18,
      dy: (Math.random() - 0.5) * 0.12,
      alpha: Math.random() * 0.5 + 0.1,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.015 + 0.005,
      hue: Math.random() > 0.6 ? 'gold' : (Math.random() > 0.5 ? 'emerald' : 'white')
    };
  }

  for (let i = 0; i < 80; i++) particles.push(createParticle());

  function tick() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.dx; p.y += p.dy;
      p.pulse += p.pulseSpeed;
      const a = p.alpha * (0.6 + 0.4 * Math.sin(p.pulse));

      if (p.x < -5) p.x = W + 5;
      if (p.x > W + 5) p.x = -5;
      if (p.y < -5) p.y = H + 5;
      if (p.y > H + 5) p.y = -5;

      let color;
      if (p.hue === 'gold') color = `rgba(201,168,76,${a})`;
      else if (p.hue === 'emerald') color = `rgba(16,185,129,${a})`;
      else color = `rgba(255,255,255,${a * 0.3})`;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }
  tick();
})();

// ── FREQUENCY WAVE DRAWING ───────────────────────────────────
function drawFreqWave(canvas, color = '#C9A84C', ampMult = 1, phase = 0) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const lines = [
    { amp: 18 * ampMult, freq: 0.04, speed: 0.8, alpha: 0.7 },
    { amp: 10 * ampMult, freq: 0.08, speed: 1.4, alpha: 0.45 },
    { amp: 6  * ampMult, freq: 0.12, speed: 2.0, alpha: 0.25 },
  ];

  lines.forEach(l => {
    ctx.beginPath();
    for (let x = 0; x <= W; x++) {
      const y = H / 2 + Math.sin(x * l.freq + phase * l.speed) * l.amp;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = color.replace(')', `,${l.alpha})`).replace('rgb(', 'rgba(');
    if (color.includes('#')) {
      const r = parseInt(color.slice(1,3),16),
            g = parseInt(color.slice(3,5),16),
            b = parseInt(color.slice(5,7),16);
      ctx.strokeStyle = `rgba(${r},${g},${b},${l.alpha})`;
    }
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
}

// ── MINI FREQ BADGE ──────────────────────────────────────────
let miniFreqPhase = 0, miniFreqRAF = null;
function startMiniFreq(color) {
  const canvas = document.getElementById('mini-freq-canvas');
  if (!canvas) return;
  function draw() {
    miniFreqPhase += 0.04;
    drawFreqWave(canvas, color, 0.9, miniFreqPhase);
    miniFreqRAF = requestAnimationFrame(draw);
  }
  draw();
}

// ── SCANNER CANVAS ANIMATION ─────────────────────────────────
let scanPhase = 0, scanRAF = null;
function startScanner() {
  const canvas = document.getElementById('scanner-canvas');
  if (!canvas) return;
  canvas.width  = canvas.offsetWidth || 480;
  canvas.height = 200;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  function drawScan() {
    ctx.clearRect(0, 0, W, H);
    scanPhase += 0.05;

    // Background grid
    ctx.strokeStyle = 'rgba(201,168,76,0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 24) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Multiple freq waves
    const waves = [
      { color: '#C9A84C', amp: 28, freq: 0.03, alpha: 0.8 },
      { color: '#10B981', amp: 18, freq: 0.055, alpha: 0.5 },
      { color: '#F0D080', amp: 12, freq: 0.09, alpha: 0.35 },
      { color: '#C9A84C', amp: 8,  freq: 0.14, alpha: 0.2  },
    ];

    waves.forEach((w, i) => {
      ctx.beginPath();
      for (let x = 0; x <= W; x++) {
        const y = H / 2
          + Math.sin(x * w.freq + scanPhase * (1 + i * 0.3)) * w.amp
          + Math.sin(x * w.freq * 2 + scanPhase * 0.5) * (w.amp * 0.3);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      const r = parseInt(w.color.slice(1,3),16),
            g = parseInt(w.color.slice(3,5),16),
            b = parseInt(w.color.slice(5,7),16);
      ctx.strokeStyle = `rgba(${r},${g},${b},${w.alpha})`;
      ctx.lineWidth = i === 0 ? 2 : 1.5;
      ctx.stroke();
    });

    // Scanning line (vertical sweep)
    const sweepX = ((scanPhase * 20) % W);
    const grad = ctx.createLinearGradient(sweepX - 40, 0, sweepX + 4, 0);
    grad.addColorStop(0, 'rgba(201,168,76,0)');
    grad.addColorStop(1, 'rgba(201,168,76,0.25)');
    ctx.fillStyle = grad;
    ctx.fillRect(sweepX - 40, 0, 44, H);

    // Glow dots on centerline
    for (let x = 0; x < W; x += W / 8) {
      const y = H / 2 + Math.sin(x * 0.03 + scanPhase) * 28;
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,168,76,${0.4 + 0.4 * Math.sin(scanPhase + x)})`;
      ctx.fill();
    }

    scanRAF = requestAnimationFrame(drawScan);
  }
  drawScan();
}

function stopScanner() {
  if (scanRAF) { cancelAnimationFrame(scanRAF); scanRAF = null; }
}

// ── SCREEN TRANSITIONS ───────────────────────────────────────
function showScreen(name) {
  Object.entries(screens).forEach(([k, el]) => {
    if (k === name) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

// ── INTRO SEQUENCE ───────────────────────────────────────────
function runIntro() {
  showScreen('intro');

  const year     = document.getElementById('intro-year');
  const line1    = document.getElementById('intro-line-1');
  const line2    = document.getElementById('intro-line-2');
  const sub      = document.getElementById('intro-sub');
  const btn      = document.getElementById('btn-start');
  const credits  = document.querySelector('.intro-credits');

  const timeline = [
    { el: year,    delay: 400  },
    { el: line1,   delay: 1100 },
    { el: line2,   delay: 2600 },
    { el: sub,     delay: 4200 },
    { el: btn,     delay: 5200 },
    { el: credits, delay: 6000 },
  ];

  timeline.forEach(({ el, delay }) => {
    setTimeout(() => el.classList.add('visible'), delay);
  });

  btn.addEventListener('click', startQuiz, { once: true });
}

// ── QUIZ ─────────────────────────────────────────────────────
function startQuiz() {
  showScreen('quiz');
  currentQuestion = 0;
  scores = { [FREQ.S]: 0, [FREQ.M]: 0, [FREQ.F]: 0, [FREQ.H]: 0 };
  setTimeout(() => renderQuestion(0), 200);
}

function updateProgress(qIndex) {
  const bar   = document.getElementById('quiz-progress-bar');
  const label = document.getElementById('q-num');
  const pct   = ((qIndex) / QUESTIONS.length) * 100;
  bar.style.setProperty('--progress', pct + '%');
  label.textContent = String(qIndex + 1).padStart(2, '0');
}

function renderQuestion(index) {
  if (isTransitioning) return;
  const q = QUESTIONS[index];
  updateProgress(index);

  const prefix   = document.getElementById('q-prefix');
  const qText    = document.getElementById('q-text');
  const answerEl = document.getElementById('answers-list');

  // Reset visibility
  prefix.classList.remove('visible');
  qText.classList.remove('visible');
  answerEl.innerHTML = '';

  // Set content
  prefix.textContent = q.prefix;
  qText.textContent  = q.text;

  // Build answers
  q.answers.forEach((a, i) => {
    const item = document.createElement('div');
    item.className = 'answer-item';
    item.innerHTML = `
      <div class="answer-dot"></div>
      <div class="answer-text">${a.text}</div>
    `;
    item.addEventListener('click', () => selectAnswer(item, a.type, index), { once: true });
    answerEl.appendChild(item);

    // Staggered entrance
    setTimeout(() => item.classList.add('visible'), 300 + i * 80);
  });

  // Reveal question text
  requestAnimationFrame(() => {
    setTimeout(() => prefix.classList.add('visible'), 80);
    setTimeout(() => qText.classList.add('visible'), 150);
  });
}

function selectAnswer(el, type, qIndex) {
  if (isTransitioning) return;
  isTransitioning = true;

  // Score
  scores[type]++;

  // Visual feedback
  el.classList.add('selected');
  const shimmer = document.createElement('div');
  shimmer.className = 'shimmer';
  el.appendChild(shimmer);

  setTimeout(() => {
    const area = document.getElementById('quiz-area');
    area.style.opacity = '0';
    area.style.transition = 'opacity 0.4s ease';

    setTimeout(() => {
      area.style.opacity = '1';
      if (qIndex + 1 < QUESTIONS.length) {
        currentQuestion++;
        isTransitioning = false;
        renderQuestion(currentQuestion);
      } else {
        isTransitioning = false;
        runScanner();
      }
    }, 450);
  }, 380);
}

// ── SCANNER SEQUENCE ─────────────────────────────────────────
function runScanner() {
  showScreen('scanner');
  startScanner();

  setTimeout(() => {
    document.getElementById('scanner-bar').style.width = '100%';
  }, 100);

  // Cycle scanner label text
  const labels = [
    'Analizando tu frecuencia…',
    'Procesando patrones emocionales…',
    'Identificando bloqueos…',
    'Calibrando resultado…',
  ];
  let li = 0;
  const labelEl = document.getElementById('scanner-label');
  const labelInt = setInterval(() => {
    li++;
    if (li < labels.length) {
      labelEl.style.opacity = '0';
      setTimeout(() => {
        labelEl.textContent = labels[li];
        labelEl.style.opacity = '1';
      }, 300);
    }
  }, 950);

  setTimeout(() => {
    clearInterval(labelInt);
    stopScanner();
    showResult();
  }, 4200);
}

// ── RESULT ───────────────────────────────────────────────────
function computeResult() {
  let top = FREQ.S, topScore = 0;
  Object.entries(scores).forEach(([type, score]) => {
    if (score > topScore) { topScore = score; top = type; }
  });
  return RESULTS[top];
}

function showResult() {
  const result = computeResult();
  showScreen('result');

  // Set content
  document.getElementById('result-tag').textContent   = result.tag;
  document.getElementById('result-title').textContent = result.title;
  document.getElementById('result-message').innerHTML =
    result.message.split('\n').map(l => l ? `<span>${l}</span><br>` : '<br>').join('');

  // Reveal elements with stagger
  const reveals = [
    { id: 'result-tag',       delay: 300  },
    { id: 'result-title',     delay: 600  },
    { id: 'result-freq-badge',delay: 900  },
    { id: 'result-message',   delay: 1200 },
    { id: 'result-divider',   delay: 1800 },
  ];

  reveals.forEach(({ id, delay }) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.classList.add('visible');
    }, delay);
  });

  // Epilogue lines
  setTimeout(() => document.getElementById('ep1').classList.add('visible'), 2200);
  setTimeout(() => document.getElementById('ep2').classList.add('visible'), 3000);
  setTimeout(() => document.getElementById('ep3').classList.add('visible'), 3800);
  setTimeout(() => document.getElementById('result-cta-wrap').classList.add('visible'), 4600);

  // Start mini freq animation
  setTimeout(() => startMiniFreq(result.color), 900);
}

// ── BOOT ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Prevent scroll bounce on iOS
  document.body.addEventListener('touchmove', e => {
    if (!e.target.closest('#screen-result')) e.preventDefault();
  }, { passive: false });

  runIntro();
});
