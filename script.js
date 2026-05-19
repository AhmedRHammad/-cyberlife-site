/* ============================================
   CYBERLIFE — interactive behaviors
   ============================================ */

(() => {

  // ===== BOOT SEQUENCE =====
  const boot = document.getElementById("boot");
  const log  = document.getElementById("boot-log");
  const bar  = document.getElementById("boot-bar");

  const bootMessages = [
    { text: "[ 0.000 ] CyberLife OS v4.7 booting...",                    color: "" },
    { text: "[ 0.142 ] HEMS power core...........",                      color: "" },
    { text: "[ 0.318 ] HEMS power core........... ONLINE",               color: "ok",   replace: true },
    { text: "[ 0.456 ] GUARDIAN protocol layer 01 ARMED",                color: "" },
    { text: "[ 0.512 ] GUARDIAN protocol layer 02 ARMED",                color: "" },
    { text: "[ 0.604 ] GUARDIAN protocol layer 03 ARMED",                color: "" },
    { text: "[ 0.701 ] GUARDIAN protocol layer 04 ARMED",                color: "" },
    { text: "[ 0.789 ] GUARDIAN protocol layer 05 ARMED",                color: "" },
    { text: "[ 0.892 ] Motor controllers calibrating...",                color: "" },
    { text: "[ 1.034 ] Motor controllers calibrating... DONE",           color: "ok",   replace: true },
    { text: "[ 1.158 ] Photovoltaic array nominal",                      color: "" },
    { text: "[ 1.221 ] Telemetry uplink: AIR-GAPPED",                    color: "warn" },
    { text: "[ 1.398 ] HANDOFF -> user interface",                       color: "ok"   },
  ];

  let bootIndex = 0;
  let bootLines = [];
  const totalBootTime = 1700;
  const startTime = Date.now();

  function bootStep() {
    if (bootIndex >= bootMessages.length) {
      bar.style.width = "100%";
      setTimeout(() => boot.classList.add("boot--done"), 300);
      return;
    }
    const msg = bootMessages[bootIndex];
    if (msg.replace && bootLines.length) bootLines.pop();
    const cls = msg.color ? ` class="${msg.color}"` : "";
    bootLines.push(`<span${cls}>${msg.text}</span>`);
    if (bootLines.length > 8) bootLines.shift();
    log.innerHTML = bootLines.join("\n");

    const pct = ((Date.now() - startTime) / totalBootTime) * 100;
    bar.style.width = Math.min(95, pct) + "%";

    bootIndex++;
    setTimeout(bootStep, 90 + Math.random() * 80);
  }
  bootStep();

  // ===== NAV SCROLL STATE =====
  const nav = document.getElementById("nav");
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add("nav--scrolled");
    else nav.classList.remove("nav--scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ===== SCROLL REVEAL =====
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        // counter animation if this element has data-target
        const counter = e.target.querySelector("#big-stat");
        if (counter && !counter.dataset.done) {
          counter.dataset.done = "1";
          animateCounter(counter, parseInt(counter.dataset.target, 10), 2200);
        }
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // ===== COUNTER =====
  function animateCounter(el, target, duration) {
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      // ease-out-cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const v = Math.floor(eased * target);
      el.textContent = v.toLocaleString();
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(tick);
  }

  // ===== 3D TILT on unit cards =====
  const tiltEls = document.querySelectorAll("[data-tilt]");
  tiltEls.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top)  / rect.height;
      const rotY = (x - 0.5) *  10;
      const rotX = (0.5 - y) *  10;
      card.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(0)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1200px) rotateX(0) rotateY(0)";
    });
  });

  // ===== TERMINAL TYPING =====
  const termEl = document.getElementById("terminal-text");
  const termPhrases = [
    "deploy --unit haul-1 --site brooklyn-yard --shift 24h",
    "status --all-units --guardian active",
    "request --pilot --industry hazmat-response",
    "telemetry --realtime --output console",
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let typing = true;

  function typeLoop() {
    const phrase = termPhrases[phraseIdx];
    if (typing) {
      charIdx++;
      termEl.textContent = " " + phrase.slice(0, charIdx);
      if (charIdx >= phrase.length) {
        typing = false;
        setTimeout(typeLoop, 2200);
        return;
      }
      setTimeout(typeLoop, 45 + Math.random() * 60);
    } else {
      charIdx--;
      termEl.textContent = " " + phrase.slice(0, charIdx);
      if (charIdx <= 0) {
        typing = true;
        phraseIdx = (phraseIdx + 1) % termPhrases.length;
        setTimeout(typeLoop, 400);
        return;
      }
      setTimeout(typeLoop, 22);
    }
  }
  // start after boot
  setTimeout(typeLoop, 2400);

  // ===== HUD live values =====
  // tick the percentage in the top-right hud occasionally for life
  const hudUnit = document.querySelector(".hud--tr .hud__value");
  if (hudUnit) {
    setInterval(() => {
      const pct = 84 + Math.floor(Math.random() * 5);
      const filled = Math.round(pct / 12);
      const bars = "▮".repeat(filled) + "▯".repeat(8 - filled);
      hudUnit.textContent = `${bars} ${pct}%`;
    }, 3000);
  }
})();
