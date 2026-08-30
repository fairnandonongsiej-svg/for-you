(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     EDIT ZONE — pull in names from the config div if you want
     to use them anywhere dynamically later.
  --------------------------------------------------------- */
  var config = document.getElementById("content-config");
  var HER_NAME = config ? config.dataset.herName : "";
  var YOUR_NAME = config ? config.dataset.yourName : "";

  /* ---------------------------------------------------------
     PROGRESS INDICATOR (01 / 06)
  --------------------------------------------------------- */
  var pages = Array.prototype.slice.call(document.querySelectorAll(".page"));
  var progressEl = document.getElementById("progress-current");

  function updateProgress() {
    var mid = window.scrollY + window.innerHeight / 2;
    var current = 1;
    pages.forEach(function (p) {
      if (p.offsetTop <= mid) current = parseInt(p.dataset.page, 10);
    });
    progressEl.textContent = String(current).padStart(2, "0");
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  /* ---------------------------------------------------------
     PAGE 01 -> 02 transition (fade/slide)
  --------------------------------------------------------- */
  var startBtn = document.getElementById("start-btn");
  var page1 = document.getElementById("page-1");
  var page2 = document.getElementById("page-2");

  startBtn.addEventListener("click", function () {
    page2.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  });

  /* ---------------------------------------------------------
     SCROLL REVEAL — generic
  --------------------------------------------------------- */
  var revealTargets = document.querySelectorAll(
    ".reveal, .reveal-photo, .love-fade, .love-slide, .love-scale, .love-handwrite"
  );

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
  );
  revealTargets.forEach(function (el) { io.observe(el); });

  // stagger the four "love" lines a touch when their section appears
  var loveItems = document.querySelectorAll(".love-item > *");
  var loveDelayIndex = 0;
  document.querySelectorAll(".love-fade, .love-slide, .love-scale, .love-handwrite").forEach(function (el, i) {
    el.style.transitionDelay = (i * 0.12) + "s";
  });

  /* ---------------------------------------------------------
     PAGE 03 — SCRAPBOOK: tap/click to toggle enlarge (mobile)
  --------------------------------------------------------- */
  var scrapPhotos = document.querySelectorAll(".scrap-photo");
  scrapPhotos.forEach(function (btn) {
    var tilt = btn.dataset.tilt || 0;
    btn.style.setProperty("--r", tilt);
    btn.addEventListener("click", function () {
      var alreadyActive = btn.classList.contains("is-active");
      scrapPhotos.forEach(function (b) { b.classList.remove("is-active"); });
      if (!alreadyActive) btn.classList.add("is-active");
    });
  });

  /* ---------------------------------------------------------
     PAGE 05 — ENVELOPE OPEN
  --------------------------------------------------------- */
  var envelope = document.getElementById("envelope");
  var afterOpen = document.getElementById("after-open");
  var envelopeParticles = document.getElementById("envelope-particles");
  var continueBtn = document.getElementById("continue-btn");
  var page6 = document.getElementById("page-6");
  var envelopeOpened = false;

  function spawnParticles(container, count) {
    if (prefersReduced) return;
    for (var i = 0; i < count; i++) {
      (function (i) {
        var span = document.createElement("span");
        span.className = "p";
        span.textContent = i % 2 === 0 ? "♡" : "✦";
        var dx = (Math.random() - 0.5) * 160;
        span.style.setProperty("--dx", dx + "px");
        span.style.left = (45 + Math.random() * 10) + "%";
        span.style.animationDelay = (Math.random() * 0.4) + "s";
        container.appendChild(span);
        requestAnimationFrame(function () { span.classList.add("go"); });
        setTimeout(function () { span.remove(); }, 3000);
      })(i);
    }
  }

  envelope.addEventListener("click", function () {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelope.classList.add("is-open");
    spawnParticles(envelopeParticles, 14);
    setTimeout(function () {
      afterOpen.classList.add("is-visible");
    }, 900);
  });

  continueBtn.addEventListener("click", function () {
    page6.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  });

  /* ---------------------------------------------------------
     PAGE 06 — final letter reveal + hidden message
  --------------------------------------------------------- */
  var finalReveal = document.getElementById("final-reveal");
  var finalIo = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) finalReveal.classList.add("is-visible");
      });
    },
    { threshold: 0.3 }
  );
  finalIo.observe(finalReveal);

  var hiddenBtn = document.getElementById("hidden-btn");
  var hiddenMessage = document.getElementById("hidden-message");
  var finalParticles = document.getElementById("final-particles");
  var hiddenOpened = false;

  hiddenBtn.addEventListener("click", function () {
    hiddenOpened = !hiddenOpened;
    hiddenMessage.classList.toggle("is-open", hiddenOpened);
    hiddenBtn.textContent = hiddenOpened ? "close" : "One last thing…";
    if (hiddenOpened) spawnParticles(finalParticles, 10);
  });

  /* ---------------------------------------------------------
     MUSIC CONTROL — never autoplay
  --------------------------------------------------------- */
  var music = document.getElementById("bg-music");
  var musicBtn = document.getElementById("music-toggle");
  var iconPlay = document.getElementById("icon-play");
  var iconPause = document.getElementById("icon-pause");
  var playing = false;

  musicBtn.addEventListener("click", function () {
    if (!playing) {
      music.play().then(function () {
        playing = true;
        iconPlay.hidden = true;
        iconPause.hidden = false;
        musicBtn.setAttribute("aria-label", "Pause music");
      }).catch(function () { /* ignore autoplay restrictions */ });
    } else {
      music.pause();
      playing = false;
      iconPlay.hidden = false;
      iconPause.hidden = true;
      musicBtn.setAttribute("aria-label", "Play music");
    }
  });
})();
