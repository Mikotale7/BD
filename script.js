
// ==========================================
// BIRTHDAY WEBSITE — COMPLETE SCRIPT
// ==========================================

// Birthday sprinkles
const canvas = document.getElementById('sprinkles');
const ctx = canvas.getContext('2d');

let flakes = [];
let raf = 0;
let w = 0;
let h = 0;
let dpr = 1;

const palette = ['#d6b778', '#f0eadf', '#aab8d0', '#d98d83'];

function makeFlake(initial = false) {
  return {
    x: Math.random() * innerWidth,
    y: initial ? Math.random() * innerHeight : -16,
    size: 2 + Math.random() * 3,
    speed: .45 + Math.random() * 1.15,
    drift: -.35 + Math.random() * .7,
    rot: Math.random() * 6.28,
    spin: -.025 + Math.random() * .05,
    color: palette[Math.floor(Math.random() * palette.length)],
    dash: Math.random() > .45
  };
}

function resize() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  w = innerWidth;
  h = innerHeight;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  flakes = Array.from(
    { length: Math.min(52, Math.floor(w / 8)) },
    () => makeFlake(true)
  );
}

function draw() {
  ctx.clearRect(0, 0, w, h);

  for (const f of flakes) {
    f.y += f.speed;
    f.x += f.drift;
    f.rot += f.spin;

    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    ctx.fillStyle = f.color;
    ctx.globalAlpha = .72;

    if (f.dash) {
      ctx.fillRect(-f.size * 1.3, -1, f.size * 2.6, 2);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, f.size * .6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();

    if (f.y > h + 20 || f.x < -20 || f.x > w + 20) {
      Object.assign(f, makeFlake());
    }
  }

  raf = requestAnimationFrame(draw);
}

resize();
draw();

addEventListener('resize', resize, { passive: true });

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    cancelAnimationFrame(raf);
  } else {
    draw();
  }
});


// ==========================================
// SMOOTH NAVIGATION
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'start'
      });
    }
  });
});


// ==========================================
// MEMORY TREE SCROLL ANIMATIONS
// ==========================================

const treeCards = [
  ...document.querySelectorAll('.tree-memory')
];

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: .08,
    rootMargin: '0px 0px -5% 0px'
  });

  treeCards.forEach((card, i) => {
    card.style.transitionDelay = `${(i % 2) * 100}ms`;
    observer.observe(card);
  });
} else {
  treeCards.forEach(card => card.classList.add('is-visible'));
}


// ==========================================
// PHOTO LIGHTBOX
// ==========================================

const cards = [...document.querySelectorAll('.tree-memory')];

const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImage');
const lbCaption = document.getElementById('lightboxCaption');

let active = 0;

function showPhoto(i) {
  active = (i + cards.length) % cards.length;

  const c = cards[active];
  const img = c.querySelector('img');

  lbImg.src = c.dataset.full;
  lbImg.alt = img.alt;
  lbCaption.textContent = c.dataset.caption;

  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closePhoto() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

cards.forEach((c, i) => {
  c.addEventListener('click', () => showPhoto(i));
});

document.querySelector('.lightbox-close')
  .addEventListener('click', closePhoto);

document.querySelector('.lightbox-prev')
  .addEventListener('click', () => showPhoto(active - 1));

document.querySelector('.lightbox-next')
  .addEventListener('click', () => showPhoto(active + 1));

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closePhoto();
});


// ==========================================
// BIRTHDAY CAT COUNCIL
// ==========================================

const verdicts = [
  "The cats have decided: main character energy. Unfortunately. 😼",
  "One cat fainted. Another said 'bro really posted this?' 😹",
  "Fit check: approved. Personality check: still under review. 🐈",
  "The council requests snacks before releasing its full report.",
  "Breaking news: local man causes three cats to become haters.",
  "They said you're iconic. Then they knocked a glass off the table.",
  "Verdict: 10/10 birthday legend. 0/10 at keeping cats off the table."
];

document.getElementById('catVerdict').addEventListener('click', () => {
  document.getElementById('catVerdictText').textContent =
    verdicts[Math.floor(Math.random() * verdicts.length)];
});


// ==========================================
// SPECIAL BIRTHDAY GIFT
// ==========================================

const openGift = document.getElementById('openGift');
const giftReveal = document.getElementById('giftReveal');
const tapGift = document.getElementById('tapGift');
const tapInstruction = document.getElementById('tapInstruction');

const specialPhotoCard = document.getElementById('specialPhotoCard');
const secondSpecial = document.getElementById('secondSpecial');

const audio = document.getElementById('prankAudio');
const replay = document.getElementById('replayAudio');
const audioNote = document.getElementById('audioNote');

let tapStage = 0;


// Open the first gift
openGift.addEventListener('click', () => {
  giftReveal.classList.add('is-open');
  giftReveal.setAttribute('aria-hidden', 'false');

  openGift.disabled = true;
  openGift.classList.add('opened');

  giftReveal.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
});


// Three-stage prank
tapGift.addEventListener('click', () => {

  tapStage++;

  // Grow the first childhood photo
  specialPhotoCard.classList.remove(
    'tap-stage-1',
    'tap-stage-2',
    'tap-stage-3'
  );

  specialPhotoCard.classList.add(
    `tap-stage-${Math.min(tapStage, 3)}`
  );


  // FIRST TAP
  if (tapStage === 1) {

    tapInstruction.textContent = 'TAP IT! 👆';
    tapGift.textContent = 'I TOLD YOU TO TAP IT 😭';

  }

  // SECOND TAP
  else if (tapStage === 2) {

    tapInstruction.textContent = 'I TOLD YOU TO TAP IT!! 😭';
    tapGift.textContent = 'ONE MORE TAP. DO IT.';

  }

  // THIRD TAP — FINAL PRANK
  else if (tapStage === 3) {

    tapInstruction.textContent =
      'WHAT ARE YOU DOING? CRACK THE SCREEN!!! 😂💥';

    tapGift.textContent = 'CRACK ITTT 💥';

    secondSpecial.classList.add('is-open');
    secondSpecial.setAttribute('aria-hidden', 'false');

    // Audio starts only after the final tap
    startPrankAudio();

    replay.hidden = false;

    tapGift.disabled = true;

    secondSpecial.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }

});


// ==========================================
// PRANK AUDIO
// ==========================================

function startPrankAudio() {

  audio.currentTime = 0;

  audio.play()
    .then(() => {
      audioNote.textContent = '🎶 Sound on. You asked for this.';
    })
    .catch(() => {
      audioNote.textContent =
        'Your browser blocked playback. Tap "Replay the surprise audio" to start it.';

      replay.hidden = false;
    });
}


// Replay audio manually
replay.addEventListener('click', startPrankAudio);
