/**
 * animation.js
 * Controls the full washing-machine animation sequence.
 * Cloud Dhobi – Feedback App
 *
 * Sequence:
 *  Phase 1 (0–1.5s)   → Slow spin, water fills, "Loading…"
 *  Phase 2 (1.5–2.8s)  → Full-speed spin, shake, steam, "Full Speed!"
 *  Phase 3 (2.8–4.5s)  → Sustained max spin, "Maximum Wash Cycle!"
 *  Phase 4 (4.5–6.0s)  → Slow down, drain water, "Draining…"
 *  Phase 5 (6.0–6.4s)  → Drum stops, timer stops, "Opening Door…"
 *  Phase 6 (6.4s)      → Door swings open
 *  Phase 7 (7.2s)      → T-shirt emerges
 *  Phase 8 (9.0s)      → Navigate to Thank You page
 */

function runWashAnimation() {
  /* ── DOM refs ── */
  var drum      = document.getElementById('wmDrum');
  var knob      = document.getElementById('knob');
  var water     = document.getElementById('wmWater');
  var timerEl   = document.getElementById('timerDisp');
  var statusEl  = document.getElementById('statusBar');
  var progress  = document.getElementById('progressFill');
  var wmOuter   = document.getElementById('wmOuter');
  var ring      = document.getElementById('portholeRing');
  var tshirt    = document.getElementById('tshirtWrap');
  var steams    = [
    document.getElementById('st1'),
    document.getElementById('st2'),
    document.getElementById('st3')
  ];

  /* ── State ── */
  var seconds     = 0;
  var timerHandle = null;

  /* ── Helpers ── */
  function setStatus(msg) { statusEl.textContent = msg; }

  function setProgress(pct) { progress.style.width = pct + '%'; }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function startTimer() {
    timerHandle = setInterval(function () {
      seconds++;
      timerEl.textContent = pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
    }, 1000);
  }

  function stopTimer() { clearInterval(timerHandle); }

  function setDrumSpeed(cls) {
    drum.classList.remove('spin-slow', 'spin-fast', 'spin-stop');
    if (cls) drum.classList.add(cls);
  }

  function setSteam(on) {
    steams.forEach(function (s) {
      s.classList.toggle('active', on);
    });
  }

  /* ══════════════════════════════════════════════
     PHASE 1 – Loading (0 ms)
  ══════════════════════════════════════════════ */
  setStatus('💧 Loading your laundry…');
  setProgress(5);
  startTimer();
  knob.classList.add('spinning');
  setDrumSpeed('spin-slow');
  water.classList.add('fill');

  /* ══════════════════════════════════════════════
     PHASE 2 – Full-Speed Spin (1 500 ms)
  ══════════════════════════════════════════════ */
  setTimeout(function () {
    setStatus('⚡ FULL SPEED — Spinning hard!');
    setProgress(35);
    setDrumSpeed('spin-fast');
    wmOuter.classList.add('shake');
    setSteam(true);
  }, 1500);

  /* ══════════════════════════════════════════════
     PHASE 3 – Sustained Max (2 800 ms)
  ══════════════════════════════════════════════ */
  setTimeout(function () {
    setStatus('🌀 Maximum wash cycle — full power!');
    setProgress(60);
  }, 2800);

  /* ══════════════════════════════════════════════
     PHASE 4 – Slow Down & Drain (4 500 ms)
  ══════════════════════════════════════════════ */
  setTimeout(function () {
    setStatus('✅ Wash done! Draining water…');
    setProgress(78);
    setDrumSpeed('spin-slow');
    wmOuter.classList.remove('shake');
    setSteam(false);
    water.classList.remove('fill');
    water.classList.add('drain');
  }, 4500);

  /* ══════════════════════════════════════════════
     PHASE 5 – Stop & Open Announcement (6 000 ms)
  ══════════════════════════════════════════════ */
  setTimeout(function () {
    setStatus('🚪 Opening the door for you…');
    setProgress(88);
    setDrumSpeed(null);  // stop drum
    stopTimer();
    knob.classList.remove('spinning');
  }, 3000);

  /* ══════════════════════════════════════════════
     PHASE 6 – Door Swings Open (6 400 ms)
  ══════════════════════════════════════════════ */
  /*setTimeout(function () {
    ring.classList.add('door-open');
  }, 6400);

  /* ══════════════════════════════════════════════
     PHASE 7 – T-Shirt Emerges (7 200 ms)
  ══════════════════════════════════════════════ */
  setTimeout(function () {
    setStatus('👕 Your fresh clean clothes are here!');
    setProgress(100);
    tshirt.classList.add('emerge');
  }, 3500);

  /* ══════════════════════════════════════════════
     PHASE 8 – Thank You Page (9 000 ms)
  ══════════════════════════════════════════════ */
  setTimeout(function () {
    buildThankYou();
    showPage('page3');
    resetMachine();
  }, 3500);
}

/* ── Build thank-you card content ── */
function buildThankYou() {
  var filled = '★'.repeat(rating);
  var empty  = '☆'.repeat(5 - rating);
  document.getElementById('tyStars').textContent = filled + empty;

  var personalMessages = {
    1: 'We are really sorry about your experience. We\'ll fix this immediately! 🙏',
    2: 'We\'re sorry we fell short. Your feedback helps us improve! 💪',
    3: 'Thanks! We\'ll work harder to exceed your expectations next time. 😊',
    4: 'So glad you had a great experience with us! We\'ll keep it up! 😄',
    5: 'WOW — you just made our whole team\'s day! ⭐ Thank you SO much!'
  };
  document.getElementById('tyPersonal').textContent = personalMessages[rating] || '';
}

/* ── Reset machine state for next run ── */
function resetMachine() {
  var drum   = document.getElementById('wmDrum');
  var water  = document.getElementById('wmWater');
  var ring   = document.getElementById('portholeRing');
  var tshirt = document.getElementById('tshirtWrap');
  var steams = [
    document.getElementById('st1'),
    document.getElementById('st2'),
    document.getElementById('st3')
  ];

  drum.classList.remove('spin-slow', 'spin-fast', 'spin-stop');
  water.classList.remove('fill', 'drain');
  ring.classList.remove('door-open');
  tshirt.classList.remove('emerge');
  document.getElementById('wmOuter').classList.remove('shake');
  document.getElementById('knob').classList.remove('spinning');
  document.getElementById('timerDisp').textContent = '00:00';
  document.getElementById('progressFill').style.width = '0%';
  steams.forEach(function (s) { s.classList.remove('active'); });
}
