// ===== EDIT CLIENT DETAILS HERE =====
var STORY_CONFIG = {
  name: "Shaba",
  age: "20",
  dateText: "July 4 · Her 20th Birthday",
  password: "1012",
  audioFile: "romantic.mp3",
  wishLines: [
    "Happy 20th Birthday, Shaba! ❤️",
    "Welcome to 20! May this new chapter bring you happiness, peace, success and countless reasons to smile.",
    "May Allah bless you, protect you from every hardship and fulfil all your beautiful dreams.",
    "Keep smiling, keep growing and always stay the lovely person you are.",
    "May 20 be full of beautiful little moments, new memories and reasons to smile. Have the loveliest birthday! 🤍"
  ],
  finalHeading: "Stay blessed, Shaba.",
  finalMessage: "May Allah always keep you smiling and make every coming year better than the last. Ameen! 🤍",
  photos: [
    { src: "photo1.jpg", caption: "A little memory ♡" },
    { src: "photo2.jpg", caption: "A beautiful moment ✨" },
    { src: "photo3.jpg", caption: "Keep smiling 🤍" },
    { src: "photo4.jpg", caption: "Another little memory ♡" }
  ]
};
// ====================================

function $(id) {
  return document.getElementById(id);
}

var audioEl = $("bgMusic");
var musicToggleBtn = $("musicToggle");
var musicIcon = $("musicIcon");
var fadeTimer = null;
var giftOpened = false;
var confettiRunning = false;
var currentPhoto = 0;
var photoTimer = null;

// Populate text from STORY_CONFIG
function initStory() {
  document.title = STORY_CONFIG.name + " — Her " + STORY_CONFIG.age + "th Birthday Story";
  $("gateTitle").textContent = "For " + STORY_CONFIG.name;
  $("welcomeDate").textContent = STORY_CONFIG.dateText;
  $("welcomeName").textContent = STORY_CONFIG.name;
  $("welcomeSub").textContent = "Today isn't just another date on the calendar — it's a quiet little celebration of the warmth, grace, and light you bring into this world.";
  $("cakeHeading").textContent = "Make a wish, " + STORY_CONFIG.name + "!";
  $("cakeLabel").textContent = STORY_CONFIG.age + "th Birthday";
  $("wishHeading").textContent = "Dear " + STORY_CONFIG.name + ",";
  $("finalHeading").textContent = STORY_CONFIG.finalHeading;
  $("finalMessage").textContent = STORY_CONFIG.finalMessage;
  $("finalSignoff").textContent = "Happy " + STORY_CONFIG.age + "th Birthday once again!";
  audioEl.setAttribute("src", STORY_CONFIG.audioFile);

  buildWishLines();
  buildPhotoDots();
  buildAmbientLayers();
}

function buildWishLines() {
  var container = $("wishCard");
  container.innerHTML = "";
  for (var i = 0; i < STORY_CONFIG.wishLines.length; i++) {
    var p = document.createElement("p");
    p.className = "wish-line";
    p.textContent = STORY_CONFIG.wishLines[i];
    var enterDelay = 0.45 + i * 1.55;
    p.style.setProperty("--enter-delay", enterDelay.toFixed(2) + "s");
    p.style.setProperty("--float-delay", (enterDelay + 1.55).toFixed(2) + "s");
    container.appendChild(p);
  }
  var wishBtn = $("wishBtn");
  var btnEnter = 0.55 + STORY_CONFIG.wishLines.length * 1.55;
  wishBtn.style.setProperty("--enter-delay", btnEnter.toFixed(2) + "s");
  wishBtn.style.setProperty("--float-delay", (btnEnter + 1.35).toFixed(2) + "s");
}

function buildPhotoDots() {
  var dots = $("photoDots");
  dots.innerHTML = "";
  for (var i = 0; i < STORY_CONFIG.photos.length; i++) {
    var d = document.createElement("span");
    d.className = "photo-dot";
    dots.appendChild(d);
  }
}

function buildAmbientLayers() {
  var bokehLayer = $("bokehLayer");
  var orbColors = ["#d995b8", "#bda2e8", "#ebd098", "#8d4375"];
  for (var b = 0; b < 6; b++) {
    var orb = document.createElement("span");
    orb.className = "bokeh-orb";
    var size = Math.round(Math.random() * 140 + 120);
    orb.style.width = size + "px";
    orb.style.height = size + "px";
    orb.style.left = Math.round(Math.random() * 90) + "%";
    orb.style.top = Math.round(Math.random() * 90) + "%";
    orb.style.background = orbColors[b % orbColors.length];
    orb.style.animationDuration = (Math.random() * 10 + 12) + "s";
    orb.style.animationDelay = (-Math.random() * 6) + "s";
    bokehLayer.appendChild(orb);
  }

  var stars = $("stars");
  for (var i = 0; i < 48; i++) {
    var s = document.createElement("span");
    s.className = "star";
    s.textContent = i % 4 === 0 ? "✧" : "✦";
    s.style.left = (Math.random() * 100) + "%";
    s.style.top = (Math.random() * 100) + "%";
    s.style.fontSize = (Math.random() * 9 + 4) + "px";
    s.style.animationDelay = (Math.random() * 3.5) + "s";
    s.style.animationDuration = (Math.random() * 2.5 + 2.5) + "s";
    stars.appendChild(s);
  }
}

// Smooth Audio Fade-In & Toggle
function fadeInAudio(targetVol, durationMs) {
  clearInterval(fadeTimer);
  audioEl.volume = 0.02;
  var steps = 25;
  var stepTime = durationMs / steps;
  var increment = (targetVol - audioEl.volume) / steps;
  fadeTimer = setInterval(function () {
    var nextVol = audioEl.volume + increment;
    if (nextVol >= targetVol) {
      audioEl.volume = targetVol;
      clearInterval(fadeTimer);
    } else {
      audioEl.volume = nextVol;
    }
  }, stepTime);
}

function setMusicUI(playing) {
  musicToggleBtn.classList.add("visible");
  if (playing) {
    musicIcon.textContent = "🔊";
    musicToggleBtn.classList.add("playing");
  } else {
    musicIcon.textContent = "🔇";
    musicToggleBtn.classList.remove("playing");
  }
}

function startMusic() {
  var playPromise = audioEl.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise.then(function () {
      setMusicUI(true);
      fadeInAudio(0.75, 2200);
    }).catch(function () {
      setMusicUI(false);
    });
  } else {
    setMusicUI(true);
    fadeInAudio(0.75, 2200);
  }
}

function toggleMusic() {
  if (audioEl.paused) {
    var p = audioEl.play();
    if (p && typeof p.then === "function") {
      p.then(function () {
        setMusicUI(true);
        fadeInAudio(0.75, 800);
      }).catch(function () {
        setMusicUI(false);
      });
    } else {
      setMusicUI(true);
    }
  } else {
    clearInterval(fadeTimer);
    audioEl.pause();
    setMusicUI(false);
  }
}

// Password Gate
function unlock() {
  var input = $("passwordInput");
  if (input.value.trim() === STORY_CONFIG.password) {
    $("error").textContent = "";
    startMusic();
    showScreen("welcome");
  } else {
    $("error").textContent = "Oops! That's not the right password. Try again ♡";
    input.classList.remove("shake");
    void input.offsetWidth;
    input.classList.add("shake");
    input.select();
  }
}

$("passwordInput").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    unlock();
  }
});

// Screen Navigation (Smooth soft exit + slow cinematic enter)
var isTransitioning = false;
function prepareScreen(id, target) {
  if (id === "wish") {
    var items = target.querySelectorAll(".wish-line, #wishBtn");
    for (var j = 0; j < items.length; j++) {
      items[j].style.animation = "none";
      void items[j].offsetWidth;
      items[j].style.animation = "";
    }
  }
  if (id === "cake") {
    $("cakeScene").classList.remove("blown");
    $("cakeButton").disabled = false;
    $("cakeHint").textContent = "TAP THE CAKE TO BLOW THE CANDLES ✨";
    $("cakeMessage").textContent = "Close your eyes and make a little wish. 🤍";
  }
  if (id === "gift") {
    giftOpened = false;
    $("giftBox").classList.remove("opening");
    $("giftBtn").disabled = false;
    $("giftHint").textContent = "TAP THE GIFT TO OPEN IT ✨";
  }
  if (id === "gallery") {
    currentPhoto = 0;
    renderPhoto(true);
  }
}

function showScreen(id) {
  var target = $(id);
  if (!target || isTransitioning) {
    return;
  }
  var current = document.querySelector(".screen.active");
  if (current === target) {
    return;
  }
  isTransitioning = true;

  function enterNext() {
    var screens = document.querySelectorAll(".screen");
    for (var i = 0; i < screens.length; i++) {
      screens[i].classList.remove("active");
      screens[i].classList.remove("leaving");
    }
    prepareScreen(id, target);
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(function () {
      isTransitioning = false;
    }, 350);
  }

  if (current) {
    current.classList.remove("active");
    current.classList.add("leaving");
    setTimeout(enterNext, 600);
  } else {
    enterNext();
  }
}

// Gift Box Opening
function openGift() {
  if (giftOpened) {
    return;
  }
  giftOpened = true;
  $("giftBtn").disabled = true;
  $("giftBox").classList.add("opening");
  $("giftHint").textContent = "A WISH AWAITS… ✨";
  launchConfetti(90, 1400, false);
  setTimeout(function () {
    showScreen("cake");
  }, 850);
}

// Cake Blow-Out & Confetti
function celebrateCake() {
  if (confettiRunning) {
    return;
  }
  confettiRunning = true;
  $("cakeButton").disabled = true;
  $("cakeScene").classList.add("blown");
  $("cakeHint").textContent = "CANDLES BLOWN ✨";
  $("cakeMessage").textContent = "May all your beautiful wishes come true! 🎉";
  launchConfetti(210, 3400, true);
}

function launchConfetti(count, durationMs, advanceToWish) {
  var canvas = $("confettiCanvas");
  var ctx = canvas.getContext("2d");
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = window.innerWidth;
  var height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  var colors = ["#f5d0e1", "#ebd098", "#cdb2ee", "#fff9fc", "#e08fb4", "#f8e9c4"];
  var pieces = [];
  for (var i = 0; i < count; i++) {
    pieces.push({
      x: Math.random() * width,
      y: advanceToWish ? -Math.random() * height * 0.8 : height * 0.48,
      vx: (Math.random() - 0.5) * (advanceToWish ? 3.2 : 9),
      vy: advanceToWish ? Math.random() * 3.8 + 2.2 : -(Math.random() * 8 + 4),
      size: Math.random() * 7 + 4,
      rotation: Math.random() * 360,
      spin: Math.random() * 8 - 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      gravity: advanceToWish ? 0.03 : 0.18
    });
  }

  var start = null;
  function animate(time) {
    if (!start) {
      start = time;
    }
    var elapsed = time - start;
    ctx.clearRect(0, 0, width, height);

    for (var j = 0; j < pieces.length; j++) {
      var p = pieces[j];
      p.vy += p.gravity;
      p.x += p.vx + Math.sin(elapsed * 0.004 + j) * 0.35;
      p.y += p.vy;
      p.rotation += p.spin;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.globalAlpha = Math.max(0, 1 - Math.max(0, elapsed - durationMs + 700) / 700);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.62);
      ctx.restore();
    }

    if (elapsed < durationMs) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, width, height);
      if (advanceToWish) {
        confettiRunning = false;
        showScreen("wish");
      }
    }
  }
  requestAnimationFrame(animate);
}

// Polaroid Gallery & Swipe
$("galleryImage").addEventListener("error", function () {
  $("galleryImage").classList.add("missing");
  $("photoPlaceholder").classList.add("visible");
});

$("galleryImage").addEventListener("load", function () {
  $("galleryImage").classList.remove("missing");
  $("photoPlaceholder").classList.remove("visible");
});

function renderPhoto(instant) {
  var frame = $("photoFrame");
  var img = $("galleryImage");
  var placeholder = $("photoPlaceholder");
  clearTimeout(photoTimer);

  function apply() {
    var p = STORY_CONFIG.photos[currentPhoto];
    img.classList.remove("missing");
    placeholder.classList.remove("visible");
    img.src = p.src;
    $("photoCaption").textContent = p.caption;
    var numStr = String(currentPhoto + 1);
    if (numStr.length < 2) { numStr = "0" + numStr; }
    var totalStr = String(STORY_CONFIG.photos.length);
    if (totalStr.length < 2) { totalStr = "0" + totalStr; }
    $("photoCounter").textContent = numStr + " / " + totalStr;

    var dots = document.querySelectorAll(".photo-dot");
    for (var i = 0; i < dots.length; i++) {
      dots[i].classList.toggle("active", i === currentPhoto);
    }
    frame.classList.remove("changing");
  }

  if (instant) {
    apply();
    return;
  }
  frame.classList.add("changing");
  photoTimer = setTimeout(apply, 260);
}

function changePhoto(dir) {
  var total = STORY_CONFIG.photos.length;
  currentPhoto = (currentPhoto + dir + total) % total;
  renderPhoto(false);
}

var touchX = null;
$("photoStage").addEventListener("touchstart", function (e) {
  touchX = e.touches[0].clientX;
}, { passive: true });

$("photoStage").addEventListener("touchend", function (e) {
  if (touchX === null) {
    return;
  }
  var dx = e.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 40) {
    changePhoto(dx < 0 ? 1 : -1);
  }
}, { passive: true });

function replayStory() {
  confettiRunning = false;
  giftOpened = false;
  showScreen("welcome");
}

// Start
initStory();
