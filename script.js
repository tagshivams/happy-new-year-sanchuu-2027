// =================================================================
//  HAPPY NEW YEAR 2027 (DELUXE EDITION) — SANCHITA SHARMA (MOTO/SANCHUU)
// =================================================================

const slides = [
  {
    image: "images/1.jpeg",
    chapter: "Chapter 01 • Noor",
    title: "Chand Se Bhi Zyada Pyaari",
    hinglish:
      "Sanchuu, log naye saal pe aasmaan ke taare dekhte hain… aur main sirf tumhari aankhon mein apni poori duniya dekh leta hoon.",
    english: "You don’t just light up my days; you are the softest magic in my entire universe.",
    btn: "Next Surprise",
    emoji: "✨",
  },
  {
    image: "images/2.jpeg",
    chapter: "Chapter 02 • Meri Moto",
    title: "Cutest Chaos of My Life",
    hinglish:
      "Moto, tumhari masti, tumhara gussa, aur woh 2 second mein phir se muskura dena… sach boloon, meri 2026 ki sabse pyari yaad tum hi ho.",
    english: "Loving you is effortless—like breathing, like smiling at the thought of you.",
    btn: "Ek Aur Wish",
    emoji: "💖",
  },
  {
    image: "images/3.jpeg",
    chapter: "Chapter 03 • Sukoon",
    title: "Mera Sabse Safe Ghar",
    hinglish:
      "Jitna bhi thaka hua din ho, Sanchita, bas tumse ek chhoti si baat ho jaaye to lagta hai saari duniya ki tension pighal gayi.",
    english: "Your voice is my favorite melody, and your arms are my favorite place to rest.",
    btn: "Keep Glowing",
    emoji: "🌙",
  },
  {
    image: "images/4.jpeg",
    chapter: "Chapter 04 • Muskaan",
    title: "Tere Bina Sab Adhoora",
    hinglish:
      "2027 mein dua hai tumhari har khwahish bina ruke poori ho—aur tumhari har jeet pe sabse pehle taali bajane wala main rahoon, Sanchuu.",
    english: "May this year wrap you in warmth, laughter, and everything your sweet heart deserves.",
    btn: "Next Memory",
    emoji: "🌹",
  },
  {
    image: "images/5.jpeg",
    chapter: "Chapter 05 • Forever",
    title: "Har Saal, Sirf Tum",
    hinglish:
      "Moto, calendar ke page zaroor badal jayenge, par mere dil ka wallpaper, mera sukoon aur mera pyaar hamesha sirf tum hi rahogi.",
    english: "Out of a million tomorrows, I will always choose to spend every single one with you.",
    btn: "Dil Ki Baat",
    emoji: "💌",
  },
  {
    image: "images/6.jpeg",
    chapter: "Chapter 06 • Sapne",
    title: "Our 2027 Bucket List",
    hinglish:
      "Is naye saal mein dher saari coffee dates, lambi rides, pagalpan wali selfies aur woh saare sapne poore karne hain jo humne saath dekhe hain.",
    english: "Here’s to wild adventures, quiet moments, and writing our best chapter yet together.",
    btn: "Almost There",
    emoji: "🥂",
  },
  {
    image: "images/7.jpeg",
    chapter: "Chapter 07 • Shukriya",
    title: "Thank You, My Queen",
    hinglish:
      "Sanchita Sharma, shukriya mujhe itna pyaar karne ke liye, mere mood swings jhelne ke liye, aur meri aam si kahaani ko fairy tale banane ke liye.",
    english: "You are my best friend, my greatest blessing, and my favorite forever.",
    btn: "One Last Wish",
    emoji: "💫",
  },
  {
    image: "images/8.jpeg",
    chapter: "Chapter 08 • Always Yours",
    title: "Happy New Year 2027, Jaan",
    hinglish:
      "Aakhri wish bas yahi hai ki zindagi ke har mod par mera haath tumhare haath mein ho. I love you infinitely, meri pyari Moto & Sanchuu.",
    english: "Happy New Year, my love. You are my today and all of my tomorrows.",
    btn: "Grand Finale",
    emoji: "🎆",
  },
];

// DOM
const introScreen = document.getElementById("introScreen");
const storyScreen = document.getElementById("storyScreen");
const finaleScreen = document.getElementById("finaleScreen");

const startBtn = document.getElementById("startBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const homeBtn = document.getElementById("homeBtn");
const replayBtn = document.getElementById("replayBtn");
const fireworksBtn = document.getElementById("fireworksBtn");
const lanternBtn = document.getElementById("lanternBtn");
const lanternCounter = document.getElementById("lanternCounter");
const musicBtn = document.getElementById("musicBtn");
const waBtn = document.getElementById("waBtn");

const segmentsWrap = document.getElementById("segments");
const stepText = document.getElementById("stepText");
const tiltCard = document.getElementById("tiltCard");
const photoWrap = document.getElementById("photoWrap");
const slideImg = document.getElementById("slideImg");
const chapterTag = document.getElementById("chapterTag");
const slideTitle = document.getElementById("slideTitle");
const slideHinglish = document.getElementById("slideHinglish");
const slideEnglish = document.getElementById("slideEnglish");
const nextLabel = document.getElementById("nextLabel");
const nextEmoji = document.getElementById("nextEmoji");
const likeBtn = document.getElementById("likeBtn");
const likeCount = document.getElementById("likeCount");
const polaroidGrid = document.getElementById("polaroidGrid");

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const closeLightbox = document.getElementById("closeLightbox");

const cdHours = document.getElementById("cdHours");
const cdMins = document.getElementById("cdMins");
const cdSecs = document.getElementById("cdSecs");
const countdownLabel = document.getElementById("countdownLabel");
const countdownBox = document.getElementById("countdownBox");

let currentIndex = 0;
let isSwitching = false;
let typeTimer = null;
let likes = new Array(slides.length).fill(0);
let wishesReleased = 0;

// Preload photos
slides.forEach((s) => {
  const img = new Image();
  img.src = s.image;
});

// WhatsApp Reply Link
waBtn.href = `https://wa.me/?text=${encodeURIComponent(
  "OMG! Thank you itne magical New Year 2027 surprise ke liye 💖✨ — Tumhari Sanchuu"
)}`;

// Build 8 story progress segments
slides.forEach(() => {
  const seg = document.createElement("div");
  seg.className = "seg";
  seg.innerHTML = `<div class="seg-fill"></div>`;
  segmentsWrap.appendChild(seg);
});

// Build Polaroid grid on finale
const rotations = [-4, 3, -2, 4, 3, -3, 2, -4];
slides.forEach((slide, i) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "p-thumb";
  btn.style.setProperty("--rot", `${rotations[i]}deg`);
  btn.innerHTML = `<img src="${slide.image}" alt="${slide.title}" loading="lazy" />`;
  btn.addEventListener("click", () => {
    currentIndex = i;
    showScreen(storyScreen);
    renderSlide(i);
    launchFireworks(2);
  });
  polaroidGrid.appendChild(btn);
});

// Live Countdown to Jan 1, 2027 (switches smoothly to Celebration mode once 2027 arrives)
function updateCountdown() {
  const now = new Date();
  const target = new Date("2027-01-01T00:00:00");
  const diff = target - now;

  if (diff <= 0) {
    countdownLabel.textContent = "IT'S OFFICIALLY 2027 ✨";
    countdownBox.innerHTML = `<div style="font-weight:700;color:#ffd97d;letter-spacing:1px;font-size:13.5px;">🥂 Cheers to Our New Year 2027! 🥂</div>`;
    return;
  }

  const hrs = Math.floor(diff / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  cdHours.textContent = String(hrs).padStart(2, "0");
  cdMins.textContent = String(mins).padStart(2, "0");
  cdSecs.textContent = String(secs).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Screen Switch
function showScreen(target) {
  [introScreen, storyScreen, finaleScreen].forEach((s) => s.classList.remove("active"));
  target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Typewriter Quote Reveal
function typeQuote(text, onDone) {
  if (typeTimer) clearInterval(typeTimer);
  slideHinglish.textContent = "";
  slideHinglish.classList.add("typing-cursor");
  let i = 0;
  typeTimer = setInterval(() => {
    slideHinglish.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(typeTimer);
      slideHinglish.classList.remove("typing-cursor");
      if (onDone) onDone();
    }
  }, 20);
}

// Update Segments
function updateSegments(index) {
  const all = segmentsWrap.querySelectorAll(".seg");
  all.forEach((seg, i) => {
    seg.classList.toggle("done", i < index);
    seg.classList.toggle("active", i === index);
  });
}

// Render Slide
function renderSlide(index) {
  const s = slides[index];
  slideImg.src = s.image;
  slideImg.alt = `${s.title} - Sanchita Sharma`;
  chapterTag.textContent = s.chapter;
  slideTitle.textContent = s.title;
  slideEnglish.textContent = `“${s.english}”`;
  slideEnglish.classList.remove("show");
  nextLabel.textContent = s.btn;
  nextEmoji.textContent = s.emoji;
  likeCount.textContent = likes[index];
  stepText.textContent = `Chapter ${index + 1} of ${slides.length}`;
  prevBtn.textContent = index === 0 ? "← Cover" : "← Back";

  updateSegments(index);
  typeQuote(s.hinglish, () => {
    slideEnglish.classList.add("show");
  });
}

function goSlide(nextIdx, dir = "next") {
  if (isSwitching) return;
  isSwitching = true;

  tiltCard.classList.add(dir === "prev" ? "out-prev" : "out-next");
  setTimeout(() => {
    tiltCard.classList.remove("out-prev", "out-next");
    if (nextIdx < 0) {
      showScreen(introScreen);
      isSwitching = false;
      return;
    }
    if (nextIdx >= slides.length) {
      showScreen(finaleScreen);
      launchFireworks(6);
      spawnLantern(window.innerWidth * 0.3);
      spawnLantern(window.innerWidth * 0.7);
      isSwitching = false;
      return;
    }
    currentIndex = nextIdx;
    renderSlide(currentIndex);
    launchHeartShower(window.innerWidth / 2, window.innerHeight * 0.42, 12);
    if (nextIdx === slides.length - 1) launchFireworks(3);
    isSwitching = false;
  }, 240);
}

// Controls
startBtn.addEventListener("click", () => {
  currentIndex = 0;
  showScreen(storyScreen);
  renderSlide(0);
  launchFireworks(5);
  launchConfetti(55);
  launchHeartShower(window.innerWidth / 2, window.innerHeight * 0.5, 16);
  if (!musicPlaying) startMusic();
});

nextBtn.addEventListener("click", () => goSlide(currentIndex + 1, "next"));
prevBtn.addEventListener("click", () => goSlide(currentIndex - 1, "prev"));
homeBtn.addEventListener("click", () => {
  showScreen(introScreen);
  launchFireworks(2);
});

replayBtn.addEventListener("click", () => {
  currentIndex = 0;
  showScreen(storyScreen);
  renderSlide(0);
  launchFireworks(3);
});

fireworksBtn.addEventListener("click", () => {
  launchFireworks(7);
  launchConfetti(45);
});

lanternBtn.addEventListener("click", () => {
  wishesReleased++;
  const x = window.innerWidth * (0.2 + Math.random() * 0.6);
  spawnLantern(x);
  launchFireworks(2);
  lanternCounter.textContent =
    wishesReleased === 1
      ? "1 glowing wish sent to the 2027 sky 🏮✨"
      : `${wishesReleased} glowing wishes floating in the 2027 sky 🏮✨`;
});

// Heart Like Reaction on Photo
likeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  likes[currentIndex]++;
  likeCount.textContent = likes[currentIndex];
  likeBtn.classList.remove("popped");
  void likeBtn.offsetWidth;
  likeBtn.classList.add("popped");
  const rect = likeBtn.getBoundingClientRect();
  launchHeartShower(rect.left + rect.width / 2, rect.top, 9);
});

// 3D Tilt Effect on Card (desktop mouse + gentle touch feel)
tiltCard.addEventListener("mousemove", (e) => {
  const r = tiltCard.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  tiltCard.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 6}deg)`;
});
tiltCard.addEventListener("mouseleave", () => {
  tiltCard.style.transform = "";
});

// Mobile Swipe
let sx = 0;
storyScreen.addEventListener("touchstart", (e) => { sx = e.changedTouches[0].screenX; }, { passive: true });
storyScreen.addEventListener("touchend", (e) => {
  const dx = sx - e.changedTouches[0].screenX;
  if (Math.abs(dx) > 55) goSlide(currentIndex + (dx > 0 ? 1 : -1), dx > 0 ? "next" : "prev");
}, { passive: true });

// Keyboard Nav
document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("open") && e.key === "Escape") return closeLB();
  if (!storyScreen.classList.contains("active")) return;
  if (e.key === "ArrowRight") goSlide(currentIndex + 1, "next");
  if (e.key === "ArrowLeft") goSlide(currentIndex - 1, "prev");
});

// Lightbox
function openLB() {
  const s = slides[currentIndex];
  lbImg.src = s.image;
  lbCaption.textContent = s.title;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}
function closeLB() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
photoWrap.addEventListener("click", openLB);
closeLightbox.addEventListener("click", closeLB);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLB(); });

// Tap anywhere for sparkle pop
document.addEventListener("click", (e) => {
  if (e.target.closest("button") || e.target.closest("a") || e.target.closest(".photo-wrap")) return;
  createBurst(e.clientX, e.clientY, 18);
  launchHeartShower(e.clientX, e.clientY, 3);
});

// =================================================================
//  WARM ROMANTIC MUSIC BOX (Web Audio API)
// =================================================================
let audioCtx = null;
let musicTimer = null;
let musicPlaying = false;
let stepIdx = 0;

const notes = [
  523.25, 659.25, 783.99, 987.77,
  880.00, 783.99, 659.25, 587.33,
  523.25, 659.25, 783.99, 1046.50,
  987.77, 880.00, 783.99, 659.25,
];

function playTone(freq, vol = 0.04, dur = 1.35) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.045);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

function startMusic() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    if (musicTimer) clearInterval(musicTimer);
    musicPlaying = true;
    musicBtn.classList.add("playing");

    const tick = () => {
      const f = notes[stepIdx % notes.length];
      playTone(f, 0.042, 1.3);
      if (stepIdx % 4 === 0) playTone(f / 2, 0.025, 1.8); // soft bass warmth
      stepIdx++;
    };
    tick();
    musicTimer = setInterval(tick, 620);
  } catch {}
}

function stopMusic() {
  musicPlaying = false;
  if (musicTimer) clearInterval(musicTimer);
  musicBtn.classList.remove("playing");
}

musicBtn.addEventListener("click", () => {
  if (musicPlaying) stopMusic();
  else startMusic();
});

// =================================================================
//  CANVAS FX: STARS, SHOOTING STARS, PETALS, CONFETTI, LANTERNS & FIREWORKS
// =================================================================
const canvas = document.getElementById("fxCanvas");
const ctx = canvas.getContext("2d");

let W = (canvas.width = window.innerWidth);
let H = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
});

// Twinkling Stars
const stars = Array.from({ length: 85 }, () => ({
  x: Math.random() * W,
  y: Math.random() * H,
  r: Math.random() * 1.7 + 0.35,
  phase: Math.random() * Math.PI * 2,
  speed: Math.random() * 0.02 + 0.008,
}));

// Floating Rose Petals & Gold Dust
const petals = Array.from({ length: 18 }, () => ({
  x: Math.random() * W,
  y: Math.random() * H,
  vx: Math.random() * 0.6 - 0.3,
  vy: Math.random() * 0.7 + 0.35,
  size: Math.random() * 5 + 4,
  rot: Math.random() * Math.PI * 2,
  vrot: (Math.random() - 0.5) * 0.03,
  color: Math.random() > 0.35 ? "rgba(255, 133, 179, 0.55)" : "rgba(255, 217, 125, 0.45)",
}));

const meteors = [];
const sparks = [];
const lanterns = [];
const colors = ["#ffd97d", "#fff1c1", "#ff85b3", "#ff4d8d", "#c77dff", "#ffffff"];

function spawnMeteor() {
  meteors.push({
    x: Math.random() * W * 0.9,
    y: -20,
    vx: 6 + Math.random() * 4,
    vy: 4 + Math.random() * 3,
    len: 70 + Math.random() * 55,
    alpha: 1,
  });
}

function createBurst(x, y, count = 34) {
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
    const sp = Math.random() * 4.2 + 1.5;
    sparks.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      alpha: 1,
      decay: 0.012 + Math.random() * 0.014,
      size: 1.4 + Math.random() * 2.4,
      color: colors[Math.floor(Math.random() * colors.length)],
      gravity: 0.055,
      type: "dot",
    });
  }
}

function launchFireworks(count = 3) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      createBurst(W * (0.14 + Math.random() * 0.72), H * (0.1 + Math.random() * 0.36), 36);
    }, i * 240);
  }
}

function launchConfetti(count = 40) {
  for (let i = 0; i < count; i++) {
    sparks.push({
      x: W * Math.random(),
      y: -10,
      vx: (Math.random() - 0.5) * 3.5,
      vy: 2 + Math.random() * 3.2,
      alpha: 1,
      decay: 0.004 + Math.random() * 0.004,
      size: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      gravity: 0.03,
      rot: Math.random() * Math.PI,
      type: "confetti",
    });
  }
}

function launchHeartShower(x, y, count = 10) {
  for (let i = 0; i < count; i++) {
    sparks.push({
      x: x + (Math.random() - 0.5) * 70,
      y: y + (Math.random() - 0.5) * 20,
      vx: (Math.random() - 0.5) * 2,
      vy: -(1.6 + Math.random() * 2.2),
      alpha: 1,
      decay: 0.012 + Math.random() * 0.009,
      size: 12 + Math.random() * 10,
      color: Math.random() > 0.4 ? "#ff6fa5" : "#ffd97d",
      gravity: -0.01,
      type: "heart",
    });
  }
}

function spawnLantern(x) {
  lanterns.push({
    x,
    y: H + 30,
    vx: (Math.random() - 0.5) * 0.7,
    vy: -(1.1 + Math.random() * 0.7),
    size: 18 + Math.random() * 8,
    sway: Math.random() * Math.PI * 2,
    alpha: 0.95,
  });
}

function frame() {
  ctx.clearRect(0, 0, W, H);

  // Stars
  stars.forEach((s) => {
    s.phase += s.speed;
    const o = 0.25 + Math.abs(Math.sin(s.phase)) * 0.75;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 244, 214, ${o.toFixed(2)})`;
    ctx.fill();
  });

  // Rose petals
  petals.forEach((p) => {
    p.x += p.vx + Math.sin(p.y * 0.01) * 0.35;
    p.y += p.vy;
    p.rot += p.vrot;
    if (p.y > H + 12) { p.y = -12; p.x = Math.random() * W; }
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Shooting stars
  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i];
    m.x += m.vx;
    m.y += m.vy;
    m.alpha -= 0.018;
    if (m.alpha <= 0) { meteors.splice(i, 1); continue; }
    const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.len, m.y - m.len * 0.65);
    grad.addColorStop(0, `rgba(255, 240, 190, ${m.alpha})`);
    grad.addColorStop(1, "rgba(255, 240, 190, 0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(m.x - m.len, m.y - m.len * 0.65);
    ctx.stroke();
  }

  // Sky lanterns
  for (let i = lanterns.length - 1; i >= 0; i--) {
    const l = lanterns[i];
    l.sway += 0.025;
    l.x += l.vx + Math.sin(l.sway) * 0.45;
    l.y += l.vy;
    if (l.y < -50) { lanterns.splice(i, 1); continue; }

    ctx.save();
    ctx.translate(l.x, l.y);
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, l.size * 2.2);
    glow.addColorStop(0, "rgba(255, 210, 110, 0.7)");
    glow.addColorStop(1, "rgba(255, 130, 70, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, l.size * 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 200, 95, 0.92)";
    ctx.beginPath();
    ctx.roundRect(-l.size * 0.48, -l.size * 0.6, l.size * 0.96, l.size * 1.15, 6);
    ctx.fill();
    ctx.restore();
  }

  // Sparks, hearts, confetti
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.alpha -= p.decay;
    if (p.alpha <= 0) { sparks.splice(i, 1); continue; }
    ctx.save();
    ctx.globalAlpha = p.alpha;
    if (p.type === "heart") {
      ctx.font = `${p.size}px serif`;
      ctx.fillStyle = p.color;
      ctx.fillText("❤", p.x, p.y);
    } else if (p.type === "confetti") {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot + p.y * 0.05);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    ctx.restore();
  }

  requestAnimationFrame(frame);
}
frame();

// Periodic ambient magic
setTimeout(() => launchFireworks(3), 500);
setInterval(() => {
  if (Math.random() > 0.35) spawnMeteor();
}, 3200);
setInterval(() => {
  if (introScreen.classList.contains("active") || finaleScreen.classList.contains("active")) {
    launchFireworks(1);
  }
}, 2800);
