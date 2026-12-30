/* ============================================================================
   THE SECRET GIFT — Interactive Birthday Surprise
   Clean, modular vanilla JS with a single easy-to-edit CONFIG object.
============================================================================ */

'use strict';

/**
 * ============================================================================
 * PERSONAL CONFIGURATION
 * Edit photos, captions, recipient name, and birthday message here.
 * Place your own photos in assets/photos/photo1.jpg ... photo6.jpg
 * (Optional) Place a song at assets/music/birthday.mp3
 * ============================================================================
 */
const CONFIG = {
  siteTitle: 'The Secret Gift',
  recipientName: 'My Dearest',
  messageHeading: 'To Someone Truly Unforgettable',
  messageParagraphs: [
    'Tonight is a quiet celebration of every smile you have brought into the world, every gentle moment you have made brighter, and every dream still waiting to bloom around you.',
    'May this new year wrap you in soft laughter, warm starlit nights, unexpected magic, and all the love your heart can hold. Never forget how deeply cherished you are.',
  ],
  signature: 'With all my love, always ✨',
  musicPath: 'assets/music/birthday.mp3',

  // Easy-to-edit 6-photo configuration (never hardcoded into animation logic)
  photos: {
    photo1: 'assets/photos/photo1.jpg',
    photo2: 'assets/photos/photo2.jpg',
    photo3: 'assets/photos/photo3.jpg',
    photo4: 'assets/photos/photo4.jpg',
    photo5: 'assets/photos/photo5.jpg',
    photo6: 'assets/photos/photo6.jpg',
  },

  memories: [
    {
      id: 1,
      photoKey: 'photo1',
      title: 'Starlit Beginnings',
      date: 'Secret I',
      caption: 'Under a canopy of tiny golden lights, every ordinary evening felt like a fairytale.',
      symbol: '?',
      theme: 'card-theme-1',
    },
    {
      id: 2,
      photoKey: 'photo2',
      title: 'Petal Drift',
      date: 'Secret II',
      caption: 'Soft blossoms falling through twilight reminded me how effortlessly you bring beauty everywhere.',
      symbol: '✦',
      theme: 'card-theme-2',
    },
    {
      id: 3,
      photoKey: 'photo3',
      title: 'Golden Horizon',
      date: 'Secret III',
      caption: 'Some moments shimmer like blush pink and gold on quiet water—calm, endless, and unforgettable.',
      symbol: '☾',
      theme: 'card-theme-3',
    },
    {
      id: 4,
      photoKey: 'photo4',
      title: 'Midnight Wishes',
      date: 'Secret IV',
      caption: 'If I could bottle the serenity of a crescent moon over lavender fields, I would gift it to you.',
      symbol: '?',
      theme: 'card-theme-4',
    },
    {
      id: 5,
      photoKey: 'photo5',
      title: 'Warmest Moments',
      date: 'Secret V',
      caption: 'Here is to cozy rainy dusks, quiet conversations, and memories that always feel like home.',
      symbol: '♥',
      theme: 'card-theme-5',
    },
    {
      id: 6,
      photoKey: 'photo6',
      title: 'Rising Lanterns',
      date: 'Secret VI',
      caption: 'A hundred glowing wishes rising into the night sky—and every single one is for your happiness.',
      symbol: '✧',
      theme: 'card-theme-6',
    },
  ],
};

// Elegant SVG motifs so each of the six mystery card backs feels like a distinct gift
const CARD_ORNAMENTS = [
  // 1. Celestial Compass
  `<svg class="mystery-ornament-svg" viewBox="0 0 80 80" fill="none" stroke="rgba(244,213,141,0.88)" stroke-width="1.3">
    <circle cx="40" cy="40" r="28" stroke-dasharray="3 3"/>
    <path d="M40 8 L45 35 L72 40 L45 45 L40 72 L35 45 L8 40 L35 35 Z" fill="rgba(244,213,141,0.14)"/>
    <circle cx="40" cy="40" r="6" fill="rgba(255,158,187,0.35)"/>
  </svg>`,
  // 2. Blooming Rose Star
  `<svg class="mystery-ornament-svg" viewBox="0 0 80 80" fill="none" stroke="rgba(255,182,206,0.9)" stroke-width="1.3">
    <path d="M40 12 C56 26 56 54 40 68 C24 54 24 26 40 12 Z" fill="rgba(255,158,187,0.12)"/>
    <path d="M12 40 C26 24 54 24 68 40 C54 56 26 56 12 40 Z" fill="rgba(200,182,255,0.12)"/>
    <circle cx="40" cy="40" r="10" stroke="rgba(244,213,141,0.85)"/>
  </svg>`,
  // 3. Crescent & Stars
  `<svg class="mystery-ornament-svg" viewBox="0 0 80 80" fill="none" stroke="rgba(244,213,141,0.9)" stroke-width="1.4">
    <path d="M48 16 A24 24 0 1 0 48 64 A18 18 0 1 1 48 16 Z" fill="rgba(244,213,141,0.18)"/>
    <circle cx="56" cy="28" r="2.2" fill="#fff3d1"/>
    <circle cx="62" cy="44" r="1.6" fill="#ffd1e0"/>
    <circle cx="50" cy="40" r="1.4" fill="#e2d9ff"/>
  </svg>`,
  // 4. Enchanted Crown Diamond
  `<svg class="mystery-ornament-svg" viewBox="0 0 80 80" fill="none" stroke="rgba(200,182,255,0.92)" stroke-width="1.35">
    <polygon points="40,10 66,40 40,70 14,40" fill="rgba(200,182,255,0.12)"/>
    <polygon points="40,20 56,40 40,60 24,40" stroke="rgba(244,213,141,0.82)"/>
    <circle cx="40" cy="10" r="2.5" fill="#f4d58d"/>
    <circle cx="40" cy="70" r="2.5" fill="#f4d58d"/>
  </svg>`,
  // 5. Secret Heart Frame
  `<svg class="mystery-ornament-svg" viewBox="0 0 80 80" fill="none" stroke="rgba(255,158,187,0.92)" stroke-width="1.4">
    <path d="M40 64 C20 50 12 37 12 26 C12 17 19 11 27 11 C33 11 38 15 40 20 C42 15 47 11 53 11 C61 11 68 17 68 26 C68 37 60 50 40 64 Z" fill="rgba(255,158,187,0.15)"/>
    <path d="M40 53 C28 44 22 35 22 27 C22 22 26 19 30 19 C34 19 38 22 40 26 C42 22 46 19 50 19 C54 19 58 22 58 27 C58 35 52 44 40 53 Z" stroke="rgba(244,213,141,0.75)"/>
  </svg>`,
  // 6. Gilded Lantern Halo
  `<svg class="mystery-ornament-svg" viewBox="0 0 80 80" fill="none" stroke="rgba(244,213,141,0.92)" stroke-width="1.35">
    <circle cx="40" cy="40" r="24" stroke="rgba(244,213,141,0.45)"/>
    <circle cx="40" cy="40" r="15" stroke-dasharray="2 3"/>
    <path d="M40 16 L40 64 M16 40 L64 40 M23 23 L57 57 M57 23 L23 57" stroke="rgba(255,243,209,0.45)"/>
    <circle cx="40" cy="40" r="6" fill="rgba(244,213,141,0.45)"/>
  </svg>`,
];

// Check reduced-motion preference once and listen for updates
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================================================
   STATE
============================================================================ */
const state = {
  currentStage: 1,
  envelopeOpened: false,
  revealedIds: new Set(),
  inspectingId: null,
  orbitAngle: 0, // degrees, increases clockwise
  orbitRafId: null,
  lastFrameTime: 0,
  orbitSpeed: prefersReducedMotion ? 1.2 : 3.8, // calm, royal clockwise deg/sec
  completionShown: false,
  candlesLit: 5,
  balloonsBuilt: false,
  soundEnabled: false,
  chimeInterval: null,
  audioCtx: null,
  bgAudioFailed: false,
  autoFireworkTimer: null,
};

/* ============================================================================
   DOM REFERENCES
============================================================================ */
const dom = {
  bgCanvas: document.getElementById('bg-canvas'),
  fxCanvas: document.getElementById('fx-canvas'),
  soundToggle: document.getElementById('sound-toggle'),
  bgAudio: document.getElementById('bg-audio'),

  stages: {
    1: document.getElementById('stage-1'),
    2: document.getElementById('stage-2'),
    3: document.getElementById('stage-3'),
    4: document.getElementById('stage-4'),
  },

  btnUnwrap: document.getElementById('btn-unwrap'),

  envelopeScene: document.querySelector('.envelope-scene'),
  envelopeTrigger: document.getElementById('envelope-trigger'),
  envelopeHint: document.getElementById('envelope-hint'),
  envCardsPeek: document.getElementById('env-cards-peek'),
  burstLayer: document.getElementById('burst-layer'),

  orbitViewport: document.getElementById('orbit-viewport'),
  orbitRing: document.getElementById('orbit-ring'),
  progressText: document.getElementById('progress-text'),
  orbitCaption: document.getElementById('orbit-caption'),
  orbitCompletePanel: document.getElementById('orbit-complete-panel'),
  btnFinalSurprise: document.getElementById('btn-final-surprise'),

  dialog: document.getElementById('card-preview-dialog'),
  previewFlipCard: document.getElementById('preview-flip-card'),
  previewCardFront: document.getElementById('preview-card-front'),
  previewPhoto: document.getElementById('preview-photo'),
  previewDate: document.getElementById('preview-date'),
  previewTitle: document.getElementById('preview-title'),
  previewCaption: document.getElementById('preview-caption'),
  previewClose: document.getElementById('preview-close'),
  previewReturnBtn: document.getElementById('preview-return-btn'),

  balloonsLayer: document.getElementById('balloons-layer'),
  recipientName: document.getElementById('recipient-name'),
  cakeStage: document.querySelector('.cake-stage'),
  candlesRow: document.getElementById('candles-row'),
  cakeHint: document.getElementById('cake-hint'),
  btnWishCandles: document.getElementById('btn-wish-candles'),
  candleBtnLabel: document.getElementById('candle-btn-label'),
  wishStatus: document.getElementById('wish-status'),
  messageHeading: document.getElementById('message-heading'),
  messageBody: document.getElementById('message-body'),
  messageSignature: document.getElementById('message-signature'),
  btnFireworks: document.getElementById('btn-fireworks'),
  btnReplayMemories: document.getElementById('btn-replay-memories'),

  customizeToggle: document.getElementById('customize-toggle'),
  customizeDialog: document.getElementById('customize-dialog'),
  customizeClose: document.getElementById('customize-close'),
  customizeList: document.getElementById('customize-list'),
  customizeStatus: document.getElementById('customize-status'),
  customizeReset: document.getElementById('customize-reset'),
  customizePreview: document.getElementById('customize-preview'),
  customizeSave: document.getElementById('customize-save'),
};

const STORAGE_KEY = 'SECRET_GIFT_CUSTOM_CARDS_V1';
const DEFAULT_MEMORIES = CONFIG.memories.map((m) => ({ ...m }));
let draftMemories = [];
let draggedIndex = null;

function loadSavedCustomization() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved) || saved.length !== CONFIG.memories.length) return;
    CONFIG.memories = saved.map((item, i) => {
      const base = DEFAULT_MEMORIES.find((d) => d.id === item.id) || DEFAULT_MEMORIES[i];
      return {
        ...base,
        title: typeof item.title === 'string' && item.title.trim() ? item.title.trim() : base.title,
        caption: typeof item.caption === 'string' ? item.caption : base.caption,
        customColor: typeof item.customColor === 'string' ? item.customColor : '',
        customPhoto: typeof item.customPhoto === 'string' ? item.customPhoto : '',
      };
    });
  } catch {
    // Ignore corrupted storage
  }
}

function persistCustomization() {
  try {
    const data = CONFIG.memories.map((m) => ({
      id: m.id,
      title: m.title,
      caption: m.caption,
      customColor: m.customColor || '',
      customPhoto: m.customPhoto || '',
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

/* ============================================================================
   UTILITY HELPERS
============================================================================ */
function resolvePhotoSrc(memory) {
  return memory.customPhoto || CONFIG.photos[memory.photoKey] || '';
}

function buildMysteryCardHTML(memory, index) {
  const customStyle = memory.customColor
    ? `style="background: radial-gradient(circle at 30% 22%, rgba(232,196,111,0.28), transparent 58%), linear-gradient(160deg, ${memory.customColor} 0%, #11050c 100%);"`
    : '';
  return `
    <div class="mystery-face ${memory.theme}" ${customStyle}>
      ${CARD_ORNAMENTS[index % CARD_ORNAMENTS.length]}
      <span class="mystery-symbol" aria-hidden="true">${memory.symbol}</span>
      <span class="mystery-num">0${memory.id}</span>
    </div>
  `;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Dynamically calculates orbit radius and card dimensions so all 6 cards
 * stay cleanly visible on phones, tablets, and desktops with zero overlap.
 */
function updateResponsiveOrbitMetrics() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const root = document.documentElement;

  // Reserve room for top header, progress pill, and 6/6 completion button
  const verticalBudget = Math.max(300, vh - 275);
  let cardW = 88;
  let cardH = 122;
  let radius = 124;

  if (vw >= 900) {
    cardW = 122;
    cardH = 168;
    radius = Math.min(212, (verticalBudget - cardH) / 2);
  } else if (vw >= 540) {
    cardW = 102;
    cardH = 140;
    radius = Math.min(168, (vw - 120) / 2, (verticalBudget - cardH) / 2);
  } else {
    // Mobile: slightly larger, prominent cards without touching header pill or overflowing
    const maxByWidth = (vw - 26 - 86) / 2;
    const maxByHeight = (verticalBudget - 110) / 2;
    radius = Math.max(98, Math.min(136, maxByWidth, maxByHeight));
    cardW = Math.round(Math.max(74, Math.min(90, radius * 0.68)));
    cardH = Math.round(cardW * 1.36);
  }

  root.style.setProperty('--orbit-radius', `${Math.round(Math.max(98, radius))}px`);
  root.style.setProperty('--card-w', `${cardW}px`);
  root.style.setProperty('--card-h', `${cardH}px`);
}

/* ============================================================================
   BACKGROUND STARFIELD & FLOATING PARTICLES CANVAS
============================================================================ */
const starfield = (() => {
  const ctx = dom.bgCanvas.getContext('2d');
  let width = 0;
  let height = 0;
  let stars = [];
  let bokeh = [];
  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    dom.bgCanvas.width = Math.floor(width * dpr);
    dom.bgCanvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const starCount = width < 600 ? 68 : 115;
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.65 + 0.35,
      alpha: Math.random() * 0.65 + 0.2,
      speed: Math.random() * 0.018 + 0.006,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.72 ? '#f4d58d' : Math.random() > 0.4 ? '#ffd1e0' : '#e9e1ff',
    }));

    const bokehCount = width < 600 ? 12 : 20;
    bokeh = Array.from({ length: bokehCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.6 + 1.4,
      vy: -(Math.random() * 0.22 + 0.08),
      vx: (Math.random() - 0.5) * 0.12,
      alpha: Math.random() * 0.42 + 0.16,
      color: Math.random() > 0.5 ? '244, 213, 141' : '255, 158, 187',
    }));
  }

  function render(time) {
    ctx.clearRect(0, 0, width, height);

    for (const s of stars) {
      const twinkle = prefersReducedMotion ? 1 : 0.55 + 0.45 * Math.sin(time * s.speed * 0.06 + s.phase);
      ctx.globalAlpha = s.alpha * twinkle;
      ctx.fillStyle = s.hue;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const b of bokeh) {
      if (!prefersReducedMotion) {
        b.y += b.vy;
        b.x += b.vx;
        if (b.y < -12) {
          b.y = height + 12;
          b.x = Math.random() * width;
        }
        if (b.x < -12) b.x = width + 12;
        if (b.x > width + 12) b.x = -12;
      }

      const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 3.4);
      grad.addColorStop(0, `rgba(${b.color}, ${b.alpha})`);
      grad.addColorStop(1, `rgba(${b.color}, 0)`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 3.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(render);
  }

  function start() {
    resize();
    if (!rafId) rafId = requestAnimationFrame(render);
  }

  return { start, resize };
})();

/* ============================================================================
   FX CANVAS: SPARKLES, CONFETTI & MAGICAL FIREWORKS
============================================================================ */
const fx = (() => {
  const ctx = dom.fxCanvas.getContext('2d');
  let width = 0;
  let height = 0;
  let particles = [];
  let confetti = [];
  let rafId = null;

  const PALETTE = ['#fff3d1', '#f4d58d', '#ff9ebb', '#ffd1e0', '#c8b6ff', '#a78bfa'];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    dom.fxCanvas.width = Math.floor(width * dpr);
    dom.fxCanvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function ensureLoop() {
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);

    // Spark / Firework particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
    }

    // Confetti rectangles
    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i];
      c.vy += c.gravity;
      c.x += c.vx + Math.sin(c.wobble) * 0.6;
      c.y += c.vy;
      c.rot += c.vRot;
      c.wobble += 0.08;
      c.life -= c.decay;

      if (c.life <= 0 || c.y > height + 30) {
        confetti.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.globalAlpha = Math.min(1, c.life * 1.6);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }

    ctx.globalAlpha = 1;

    if (particles.length > 0 || confetti.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function sparkleBurst(x, y, count = 28) {
    if (prefersReducedMotion) count = Math.min(10, count);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed = Math.random() * 5 + 1.8;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3.2 + 1.6,
        color: PALETTE[i % PALETTE.length],
        life: 1,
        decay: Math.random() * 0.018 + 0.014,
        gravity: 0.04,
        drag: 0.96,
      });
    }
    ensureLoop();
  }

  function launchFirework(x, y) {
    const cx = x ?? width * (0.18 + Math.random() * 0.64);
    const cy = y ?? height * (0.14 + Math.random() * 0.34);
    const count = prefersReducedMotion ? 16 : 48;
    const baseColor = PALETTE[Math.floor(Math.random() * PALETTE.length)];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = Math.random() * 4.6 + 1.4;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3.4 + 1.5,
        color: i % 3 === 0 ? '#fff9e6' : baseColor,
        life: 1,
        decay: Math.random() * 0.014 + 0.01,
        gravity: 0.055,
        drag: 0.965,
      });
    }
    ensureLoop();
  }

  function confettiExplosion(originX, originY, count = 90) {
    if (prefersReducedMotion) count = 24;
    const ox = originX ?? width / 2;
    const oy = originY ?? height * 0.38;

    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
      const speed = Math.random() * 9 + 4;
      confetti.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        w: Math.random() * 8 + 5,
        h: Math.random() * 5 + 3,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        wobble: Math.random() * Math.PI * 2,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        gravity: 0.17 + Math.random() * 0.08,
        life: 1,
        decay: Math.random() * 0.004 + 0.0035,
      });
    }
    ensureLoop();
  }

  return { resize, sparkleBurst, launchFirework, confettiExplosion };
})();

/* ============================================================================
   OPTIONAL AMBIENT SOUND (MP3 + Web Audio Music-Box Fallback)
============================================================================ */
function ensureAudioContext() {
  if (!state.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) state.audioCtx = new AudioCtx();
  }
  if (state.audioCtx && state.audioCtx.state === 'suspended') {
    state.audioCtx.resume().catch(() => {});
  }
}

function playChimeNote(freq, duration = 0.9, gainLevel = 0.05) {
  if (!state.soundEnabled) return;
  try {
    ensureAudioContext();
    if (!state.audioCtx) return;
    const now = state.audioCtx.currentTime;
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  } catch {
    // Audio silently skipped if blocked
  }
}

function startGentleMusicBox() {
  const melody = [523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 739.99, 880.0, 659.25];
  let idx = 0;
  stopGentleMusicBox();
  playChimeNote(melody[idx++ % melody.length], 1.4, 0.045);
  state.chimeInterval = setInterval(() => {
    if (!state.soundEnabled) return;
    playChimeNote(melody[idx++ % melody.length], 1.6, 0.04);
  }, 1150);
}

function stopGentleMusicBox() {
  if (state.chimeInterval) {
    clearInterval(state.chimeInterval);
    state.chimeInterval = null;
  }
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  dom.soundToggle.setAttribute('aria-pressed', String(state.soundEnabled));

  if (state.soundEnabled) {
    if (CONFIG.musicPath && !state.bgAudioFailed) {
      if (!dom.bgAudio.src) dom.bgAudio.src = CONFIG.musicPath;
      dom.bgAudio.volume = 0.45;
      dom.bgAudio.play().catch(() => {
        state.bgAudioFailed = true;
        startGentleMusicBox();
      });
    } else {
      startGentleMusicBox();
    }
  } else {
    dom.bgAudio.pause();
    stopGentleMusicBox();
  }
}

/* ============================================================================
   STAGE NAVIGATION
============================================================================ */
async function goToStage(nextStage) {
  const prevEl = dom.stages[state.currentStage];
  const nextEl = dom.stages[nextStage];
  if (!nextEl || state.currentStage === nextStage) return;

  // Clean up leaving stage timers
  if (state.currentStage === 3) stopOrbitLoop();
  if (state.currentStage === 4) stopAutoFireworks();

  if (prevEl) {
    prevEl.classList.remove('is-active');
    prevEl.classList.add('is-leaving');
    await delay(460);
    prevEl.hidden = true;
    prevEl.classList.remove('is-leaving');
  }

  state.currentStage = nextStage;
  nextEl.hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });

  requestAnimationFrame(() => {
    nextEl.classList.add('is-active');
  });

  if (nextStage === 3) {
    updateResponsiveOrbitMetrics();
    startOrbitLoop();
  } else if (nextStage === 4) {
    enterCelebrationStage();
  }
}

/* ============================================================================
   STAGE 02 — THE MYSTERIOUS ENVELOPE
============================================================================ */
function setupEnvelopePeekCards() {
  dom.envCardsPeek.innerHTML = '';
  const rotations = [-10, -6, -2, 2, 6, 10];
  rotations.forEach((r) => {
    const div = document.createElement('div');
    div.className = 'peek-card';
    div.style.setProperty('--r', `${r}deg`);
    dom.envCardsPeek.appendChild(div);
  });
}

async function handleEnvelopeOpen() {
  if (state.envelopeOpened) return;
  state.envelopeOpened = true;
  dom.envelopeTrigger.disabled = true;
  dom.envelopeHint.textContent = 'The secret unfolds…';

  // Soft chime on seal break
  playChimeNote(783.99, 1.0, 0.06);

  const sealRect = dom.envelopeTrigger.getBoundingClientRect();
  const cx = sealRect.left + sealRect.width / 2;
  const cy = sealRect.top + sealRect.height / 2;

  // 1. Break the heart wax seal
  dom.envelopeScene.classList.add('is-cracking');
  fx.sparkleBurst(cx, cy, 34);
  await delay(420);

  // 2 & 3. Open the 3D flap & shine magical light from inside
  dom.envelopeScene.classList.add('is-opening');
  playChimeNote(1046.5, 1.3, 0.05);
  await delay(640);

  // 4 & 5. Launch all 6 mystery cards simultaneously along unique trajectories
  dom.burstLayer.innerHTML = '';
  const radius = Math.min(155, window.innerWidth * 0.34);
  const burstCards = CONFIG.memories.map((memory, idx) => {
    const card = document.createElement('div');
    card.className = 'burst-card';
    card.innerHTML = buildMysteryCardHTML(memory, idx);

    const angleDeg = idx * 60 - 90;
    const angleRad = (angleDeg * Math.PI) / 180;
    const tx = Math.cos(angleRad) * radius;
    const ty = Math.sin(angleRad) * (radius * 0.88) - 18;
    const rot = (idx % 2 === 0 ? -1 : 1) * (8 + idx * 3);

    card.style.setProperty('--tx', `${Math.round(tx)}px`);
    card.style.setProperty('--ty', `${Math.round(ty)}px`);
    card.style.setProperty('--rot', `${rot}deg`);
    dom.burstLayer.appendChild(card);
    return card;
  });

  // Trigger simultaneous fly-out on next frame
  requestAnimationFrame(() => {
    burstCards.forEach((card, idx) => {
      setTimeout(() => {
        card.classList.add('is-launched');
      }, idx * 45);
    });
  });

  fx.sparkleBurst(cx, cy - 30, 42);
  await delay(1350);

  // 6 & 7. Smooth fade-out & transition to Stage 03 Orbit
  dom.envelopeScene.classList.add('is-fading');
  await goToStage(3);
}

/* ============================================================================
   STAGE 03 — SIX MYSTERY CARDS (CIRCULAR CLOCKWISE ORBIT)
============================================================================ */
function buildOrbitCards() {
  dom.orbitRing.innerHTML = '';

  CONFIG.memories.forEach((memory, index) => {
    const slotAngle = index * 60; // Equal 60° spacing around the 360° circle

    const slot = document.createElement('div');
    slot.className = 'orbit-slot';
    slot.dataset.memoryId = String(memory.id);
    slot.style.setProperty('--slot-angle', `${slotAngle}deg`);

    // Counter-rotating wrapper ensures every card face stays upright
    const upright = document.createElement('div');
    upright.className = 'card-upright';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mystery-card-btn';
    btn.dataset.memoryId = String(memory.id);
    // Individual slow 3D float/tilt timing & alternating directions
    const dir = index % 2 === 0 ? 1 : -1;
    btn.style.setProperty('--card-dur', `${(7.5 + (index % 3) * 1.9).toFixed(1)}s`);
    btn.style.setProperty('--card-delay', `${(-index * 1.3).toFixed(1)}s`);
    btn.style.setProperty('--tilt-a', `${dir * (7 + (index % 3) * 2)}deg`);
    btn.style.setProperty('--tilt-b', `${-dir * (7 + ((index + 1) % 3) * 2)}deg`);
    if (state.revealedIds.has(memory.id)) {
      markCardRevealedUI(memory, slot, btn);
    } else {
      btn.setAttribute('aria-label', `Reveal mystery memory ${memory.id}`);
      btn.innerHTML = buildMysteryCardHTML(memory, index);
    }

    btn.addEventListener('click', () => openMemoryCard(memory, index, slot, btn));

    upright.appendChild(btn);
    slot.appendChild(upright);
    dom.orbitRing.appendChild(slot);
  });
}

function startOrbitLoop() {
  if (state.orbitRafId) return;
  state.lastFrameTime = performance.now();

  const step = (now) => {
    const dt = Math.min((now - state.lastFrameTime) / 1000, 0.1);
    state.lastFrameTime = now;

    // Continuous CLOCKWISE rotation of the parent orbit container
    state.orbitAngle = (state.orbitAngle + state.orbitSpeed * dt) % 360;
    dom.orbitRing.style.setProperty('--orbit-angle', `${state.orbitAngle.toFixed(3)}deg`);

    state.orbitRafId = requestAnimationFrame(step);
  };

  state.orbitRafId = requestAnimationFrame(step);
}

function stopOrbitLoop() {
  if (state.orbitRafId) {
    cancelAnimationFrame(state.orbitRafId);
    state.orbitRafId = null;
  }
}

function markCardRevealedUI(memory, slot, btn) {
  btn.classList.add('is-revealed');
  btn.setAttribute('aria-label', `View revealed memory: ${memory.title}`);

  const src = resolvePhotoSrc(memory);
  btn.innerHTML = `
    <div class="revealed-mini-thumb">
      <img src="${src}" alt="${memory.title}" loading="lazy" decoding="async" />
      <span class="revealed-badge" aria-hidden="true">✓</span>
      <span class="revealed-mini-label">${memory.title}</span>
    </div>
  `;
  slot.classList.add('is-revealed');
}

function updateProgressUI() {
  const count = state.revealedIds.size;
  dom.progressText.textContent = `Memories Revealed: ${count}/6`;

  if (count === CONFIG.memories.length && !state.completionShown) {
    state.completionShown = true;
    dom.orbitCaption.textContent = 'All six secrets now shine around the envelope.';
    dom.orbitCompletePanel.hidden = false;

    const rect = dom.orbitViewport.getBoundingClientRect();
    fx.confettiExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2, 110);
    fx.launchFirework(window.innerWidth * 0.3, window.innerHeight * 0.25);
    fx.launchFirework(window.innerWidth * 0.7, window.innerHeight * 0.25);
    playChimeNote(1046.5, 1.8, 0.06);
  }
}

function openMemoryCard(memory, index, slot, btn) {
  if (state.inspectingId !== null) return;
  state.inspectingId = memory.id;

  // Pause ONLY this card visually inside its slot while the rest continue rotating clockwise
  slot.classList.add('is-inspecting');

  // Populate the 3D flip preview card
  dom.previewCardFront.innerHTML = buildMysteryCardHTML(memory, index);
  dom.previewPhoto.src = resolvePhotoSrc(memory);
  dom.previewPhoto.alt = `${memory.title} — ${memory.caption}`;
  dom.previewDate.textContent = memory.date;
  dom.previewTitle.textContent = memory.title;
  dom.previewCaption.textContent = memory.caption;

  const alreadyRevealed = state.revealedIds.has(memory.id);
  dom.previewFlipCard.classList.remove('is-entering', 'is-flipped');

  // Show accessible native dialog
  if (typeof dom.dialog.showModal === 'function') {
    dom.dialog.showModal();
  } else {
    dom.dialog.setAttribute('open', 'open');
  }

  // Trigger smooth foreground arrival and 3D flip reveal
  requestAnimationFrame(() => {
    dom.previewFlipCard.classList.add('is-entering');
    setTimeout(() => {
      dom.previewFlipCard.classList.add('is-flipped');
      playChimeNote(659.25 + index * 55, 1.1, 0.05);
      fx.sparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 24);
    }, alreadyRevealed ? 80 : 280);
  });

  // Mark card as REVEALED
  if (!alreadyRevealed) {
    state.revealedIds.add(memory.id);
    markCardRevealedUI(memory, slot, btn);
  }
}

function closeMemoryPreview() {
  if (state.inspectingId === null) return;
  const activeId = state.inspectingId;
  state.inspectingId = null;

  dom.previewFlipCard.classList.remove('is-flipped', 'is-entering');

  if (dom.dialog.open) {
    dom.dialog.close();
  } else {
    dom.dialog.removeAttribute('open');
  }

  // Return the card smoothly to its orbital slot
  const slot = dom.orbitRing.querySelector(`.orbit-slot[data-memory-id="${activeId}"]`);
  if (slot) {
    slot.classList.remove('is-inspecting');
  }

  updateProgressUI();
}

/* ============================================================================
   STAGE 04 — THE FINAL CELEBRATION
============================================================================ */
function populatePersonalizedMessage() {
  dom.recipientName.textContent = CONFIG.recipientName;
  dom.messageHeading.textContent = CONFIG.messageHeading;
  dom.messageSignature.textContent = CONFIG.signature;
  dom.messageBody.innerHTML = '';

  CONFIG.messageParagraphs.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    dom.messageBody.appendChild(p);
  });
}

function buildBalloons() {
  if (state.balloonsBuilt) return;
  state.balloonsBuilt = true;
  dom.balloonsLayer.innerHTML = '';

  const themes = [
    { color: '#c8b6ff', dark: '#6d4db8', glow: 'rgba(200,182,255,0.45)' },
    { color: '#ff9ebb', dark: '#b5456d', glow: 'rgba(255,158,187,0.45)' },
    { color: '#f4d58d', dark: '#b58435', glow: 'rgba(244,213,141,0.45)' },
    { color: '#ffd1e0', dark: '#a95b7a', glow: 'rgba(255,209,224,0.4)' },
  ];

  const count = window.innerWidth < 600 ? 10 : 14;
  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = 'balloon';
    const t = themes[i % themes.length];
    const size = 34 + Math.random() * 22;
    b.style.left = `${(i / count) * 96 + Math.random() * 5}%`;
    b.style.setProperty('--b-size', `${Math.round(size)}px`);
    b.style.setProperty('--b-color', t.color);
    b.style.setProperty('--b-dark', t.dark);
    b.style.setProperty('--b-glow', t.glow);
    b.style.setProperty('--b-dur', `${12 + Math.random() * 10}s`);
    b.style.setProperty('--b-delay', `${-Math.random() * 12}s`);
    dom.balloonsLayer.appendChild(b);
  }
}

function buildCandles() {
  dom.candlesRow.innerHTML = '';
  state.candlesLit = 5;
  dom.cakeStage.classList.remove('all-blown');
  dom.candleBtnLabel.textContent = 'Make a Wish & Blow Out Candles';
  dom.wishStatus.textContent = '';

  for (let i = 0; i < 5; i++) {
    const candle = document.createElement('button');
    candle.type = 'button';
    candle.className = 'candle';
    candle.setAttribute('aria-label', `Extinguish candle ${i + 1}`);
    candle.innerHTML = `
      <span class="candle-flame" aria-hidden="true"></span>
      <span class="candle-smoke" aria-hidden="true"></span>
    `;
    candle.addEventListener('click', () => extinguishCandle(candle));
    dom.candlesRow.appendChild(candle);
  }
}

function extinguishCandle(candleEl) {
  if (candleEl.classList.contains('is-out')) return;
  candleEl.classList.add('is-out');
  candleEl.setAttribute('aria-label', 'Candle extinguished');
  state.candlesLit = Math.max(0, state.candlesLit - 1);

  const rect = candleEl.getBoundingClientRect();
  fx.sparkleBurst(rect.left + rect.width / 2, rect.top, 14);
  playChimeNote(587.33 + (5 - state.candlesLit) * 80, 0.8, 0.04);

  if (state.candlesLit === 0) {
    onAllCandlesExtinguished();
  }
}

function extinguishAllCandlesOrRelight() {
  if (state.candlesLit === 0) {
    // Relight candles so they can wish again!
    buildCandles();
    return;
  }

  const candles = Array.from(dom.candlesRow.querySelectorAll('.candle:not(.is-out)'));
  candles.forEach((c, idx) => {
    setTimeout(() => extinguishCandle(c), idx * 140);
  });
}

function onAllCandlesExtinguished() {
  dom.cakeStage.classList.add('all-blown');
  dom.wishStatus.textContent = 'Your wish is on its way to the stars ✨';
  dom.candleBtnLabel.textContent = 'Light the Candles Again';

  fx.confettiExplosion(window.innerWidth / 2, window.innerHeight * 0.34, 140);
  fx.launchFirework(window.innerWidth * 0.25, window.innerHeight * 0.22);
  setTimeout(() => fx.launchFirework(window.innerWidth * 0.75, window.innerHeight * 0.2), 260);
  setTimeout(() => fx.launchFirework(window.innerWidth * 0.5, window.innerHeight * 0.16), 540);
  playChimeNote(1046.5, 2.0, 0.06);
}

function startAutoFireworks() {
  stopAutoFireworks();
  if (prefersReducedMotion) return;

  state.autoFireworkTimer = setInterval(() => {
    if (state.currentStage === 4 && !document.hidden) {
      fx.launchFirework();
    }
  }, 2400);
}

function stopAutoFireworks() {
  if (state.autoFireworkTimer) {
    clearInterval(state.autoFireworkTimer);
    state.autoFireworkTimer = null;
  }
}

function enterCelebrationStage() {
  populatePersonalizedMessage();
  buildBalloons();
  buildCandles();

  fx.confettiExplosion(window.innerWidth / 2, window.innerHeight * 0.28, 120);
  setTimeout(() => fx.launchFirework(window.innerWidth * 0.26, window.innerHeight * 0.24), 220);
  setTimeout(() => fx.launchFirework(window.innerWidth * 0.74, window.innerHeight * 0.22), 520);
  startAutoFireworks();
}

/* ============================================================================
   EVENT BINDINGS & INITIALIZATION
============================================================================ */
function bindEvents() {
  dom.soundToggle.addEventListener('click', toggleSound);

  // Stage 01 -> Stage 02
  dom.btnUnwrap.addEventListener('click', () => {
    const rect = dom.btnUnwrap.getBoundingClientRect();
    fx.sparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    playChimeNote(659.25, 0.9, 0.05);
    goToStage(2);
  });

  // Stage 02 Envelope Tap
  dom.envelopeTrigger.addEventListener('click', handleEnvelopeOpen);

  // Stage 03 -> Stage 04
  dom.btnFinalSurprise.addEventListener('click', () => {
    playChimeNote(987.77, 1.4, 0.06);
    goToStage(4);
  });

  // Dialog close interactions (button, return button, backdrop click, Escape)
  dom.previewClose.addEventListener('click', closeMemoryPreview);
  dom.previewReturnBtn.addEventListener('click', closeMemoryPreview);
  dom.dialog.addEventListener('click', (e) => {
    if (e.target === dom.dialog) {
      closeMemoryPreview();
    }
  });
  dom.dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeMemoryPreview();
  });

  // Stage 04 controls
  dom.btnWishCandles.addEventListener('click', extinguishAllCandlesOrRelight);
  dom.btnFireworks.addEventListener('click', () => {
    fx.launchFirework();
    setTimeout(() => fx.launchFirework(), 220);
    fx.confettiExplosion(window.innerWidth / 2, window.innerHeight * 0.3, 85);
  });
  dom.btnReplayMemories.addEventListener('click', () => goToStage(3));

  // Responsive resize handling
  let resizeRaf = null;
  window.addEventListener('resize', () => {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = null;
      starfield.resize();
      fx.resize();
      updateResponsiveOrbitMetrics();
    });
  });

  // Cleanly pause RAF timing jump on tab switch
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      state.lastFrameTime = performance.now();
    }
  });
}

/* ============================================================================
   DISCREET CARD CUSTOMIZATION (localStorage, Drag-and-Drop, Image Upload)
============================================================================ */
function compressImageToDataUrl(file, maxSize = 640, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function renderCustomizeList() {
  dom.customizeList.innerHTML = '';
  draftMemories.forEach((m, idx) => {
    const row = document.createElement('div');
    row.className = 'custom-card-row';
    row.draggable = true;
    row.dataset.index = String(idx);

    row.addEventListener('dragstart', () => {
      draggedIndex = idx;
      row.classList.add('is-dragging');
    });
    row.addEventListener('dragend', () => {
      row.classList.remove('is-dragging');
      draggedIndex = null;
    });
    row.addEventListener('dragover', (e) => {
      e.preventDefault();
      row.classList.add('is-drag-over');
    });
    row.addEventListener('dragleave', () => row.classList.remove('is-drag-over'));
    row.addEventListener('drop', (e) => {
      e.preventDefault();
      row.classList.remove('is-drag-over');
      if (draggedIndex === null || draggedIndex === idx) return;
      const [moved] = draftMemories.splice(draggedIndex, 1);
      draftMemories.splice(idx, 0, moved);
      renderCustomizeList();
    });

    const colorVal = m.customColor || '#421226';
    const photoSrc = resolvePhotoSrc(m);

    row.innerHTML = `
      <div class="custom-row-top">
        <span class="drag-handle" title="Drag to reorder" aria-hidden="true">⋮⋮</span>
        <span class="custom-row-label">Card ${idx + 1} (${m.date})</span>
        <div class="custom-move-btns">
          <button type="button" class="mini-move-btn" data-dir="-1" aria-label="Move card up" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="mini-move-btn" data-dir="1" aria-label="Move card down" ${idx === draftMemories.length - 1 ? 'disabled' : ''}>↓</button>
        </div>
      </div>
      <div class="custom-row-grid">
        <label class="custom-thumb-upload" title="Upload image">
          <img src="${photoSrc}" alt="Card ${idx + 1} preview" />
          <span>Photo</span>
          <input type="file" accept="image/*" class="custom-file-input" />
        </label>
        <div class="custom-fields">
          <div class="custom-title-color">
            <input type="text" class="custom-input custom-title-input" maxlength="40" value="${m.title.replace(/"/g, '&quot;')}" placeholder="Card title" aria-label="Card title" />
            <input type="color" class="custom-color-input" value="${colorVal}" title="Card colour" aria-label="Card colour" />
          </div>
          <textarea class="custom-input custom-msg-input" rows="2" maxlength="180" placeholder="Hidden message" aria-label="Hidden message">${m.caption}</textarea>
        </div>
      </div>
    `;

    row.querySelectorAll('.mini-move-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = Number(btn.dataset.dir);
        const target = idx + dir;
        if (target < 0 || target >= draftMemories.length) return;
        const [moved] = draftMemories.splice(idx, 1);
        draftMemories.splice(target, 0, moved);
        renderCustomizeList();
      });
    });

    row.querySelector('.custom-title-input').addEventListener('input', (e) => {
      draftMemories[idx].title = e.target.value;
    });
    row.querySelector('.custom-msg-input').addEventListener('input', (e) => {
      draftMemories[idx].caption = e.target.value;
    });
    row.querySelector('.custom-color-input').addEventListener('input', (e) => {
      draftMemories[idx].customColor = e.target.value;
    });
    row.querySelector('.custom-file-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageToDataUrl(file);
        draftMemories[idx].customPhoto = dataUrl;
        row.querySelector('.custom-thumb-upload img').src = dataUrl;
        dom.customizeStatus.textContent = 'Photo ready — click Save Changes to keep it.';
      } catch {
        dom.customizeStatus.textContent = 'Could not read that image. Try a smaller photo.';
      }
    });

    dom.customizeList.appendChild(row);
  });
}

function openCustomizeDialog() {
  draftMemories = CONFIG.memories.map((m) => ({ ...m }));
  dom.customizeStatus.textContent = '';
  renderCustomizeList();
  if (typeof dom.customizeDialog.showModal === 'function') {
    dom.customizeDialog.showModal();
  } else {
    dom.customizeDialog.setAttribute('open', 'open');
  }
}

function closeCustomizeDialog() {
  if (dom.customizeDialog.open) dom.customizeDialog.close();
  else dom.customizeDialog.removeAttribute('open');
}

function applyDraft(shouldPersist) {
  CONFIG.memories = draftMemories.map((m, i) => ({
    ...m,
    title: (m.title || '').trim() || DEFAULT_MEMORIES[i].title,
  }));
  buildOrbitCards();
  if (shouldPersist) {
    const ok = persistCustomization();
    dom.customizeStatus.textContent = ok
      ? 'Saved! Your custom cards will persist after refresh.'
      : 'Applied for this session (storage quota reached — try smaller photos).';
  } else {
    dom.customizeStatus.textContent = 'Preview updated — click Save Changes to keep it.';
  }
}

function initCustomizeControls() {
  dom.customizeToggle.addEventListener('click', openCustomizeDialog);
  dom.customizeClose.addEventListener('click', closeCustomizeDialog);
  dom.customizeDialog.addEventListener('click', (e) => {
    if (e.target === dom.customizeDialog) closeCustomizeDialog();
  });
  dom.customizePreview.addEventListener('click', () => applyDraft(false));
  dom.customizeSave.addEventListener('click', () => applyDraft(true));
  dom.customizeReset.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    CONFIG.memories = DEFAULT_MEMORIES.map((m) => ({ ...m }));
    draftMemories = CONFIG.memories.map((m) => ({ ...m }));
    renderCustomizeList();
    buildOrbitCards();
    dom.customizeStatus.textContent = 'Reset to default cards.';
  });
}

function init() {
  document.title = CONFIG.siteTitle;
  loadSavedCustomization();
  updateResponsiveOrbitMetrics();
  starfield.start();
  fx.resize();
  setupEnvelopePeekCards();
  buildOrbitCards();
  bindEvents();
  initCustomizeControls();
}

init();
