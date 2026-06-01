/**
 * thinker.js — Web Z: Thinker Quotes Page
 * 
 * Flow:
 *  1. Display a philosophical quote
 *  2. Countdown timer: 2 → 1 → 0
 *  3. At 0: play a single loud beep (Web Audio API)
 *  4. When beep ends: signal Web Y via BroadcastChannel ('beep-ended')
 *  5. User can mute the alarm or close the tab
 */
(function () {
  'use strict';

  // ── Quotes ──
  const QUOTES = [
    { text: 'The unexamined life is not worth living.', author: 'Socrates' },
    { text: 'I think, therefore I am.', author: 'René Descartes' },
    { text: 'The only true wisdom is in knowing you know nothing.', author: 'Socrates' },
    { text: 'He who has a why to live can bear almost any how.', author: 'Friedrich Nietzsche' },
    { text: 'Man is condemned to be free.', author: 'Jean-Paul Sartre' },
    { text: 'The mind is everything. What you think you become.', author: 'Buddha' },
    { text: 'Knowing yourself is the beginning of all wisdom.', author: 'Aristotle' },
    { text: 'We are what we repeatedly do. Excellence is not an act, but a habit.', author: 'Aristotle' },
    { text: 'The only thing I know is that I know nothing.', author: 'Socrates' },
    { text: 'Happiness is the highest good.', author: 'Aristotle' }
  ];

  // ── Communication channel ──
  const channel = new BroadcastChannel('quantum-gravity-wiki');

  // ── DOM ──
  const timerEl   = document.getElementById('timer');
  const quoteText = document.getElementById('quoteText');
  const quoteAuth = document.getElementById('quoteAuthor');
  const controls  = document.getElementById('controls');
  const muteBtn   = document.getElementById('muteBtn');
  const closeBtn  = document.getElementById('closeBtn');
  const statusMsg = document.getElementById('statusMsg');
  const bgCanvas  = document.getElementById('bgCanvas');

  // ── Show random quote ──
  const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  quoteText.textContent = `"${q.text}"`;
  quoteAuth.textContent = `— ${q.author}`;

  // ── Background animation (nebula particles) ──
  (function initBg() {
    const ctx = bgCanvas.getContext('2d');
    let w, h;
    const particles = [];

    function resize() {
      w = bgCanvas.width = window.innerWidth;
      h = bgCanvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        a: Math.random() * 0.6 + 0.2
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(127, 0, 255, ${p.a})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    draw();
  })();

  // ── Audio state ──
  let audioCtx = null;
  let beepStopped = false;

  // ── Timer ──
  let count = 2;

  const interval = setInterval(() => {
    count--;
    timerEl.textContent = count;

    if (count <= 0) {
      clearInterval(interval);
      timerEl.textContent = '⚡';
      timerEl.classList.add('beeping');
      playBeep();
      controls.style.display = 'flex';
      statusMsg.textContent = 'Alarm active — deactivate or close portal';
    }
  }, 1000);

  // ── Beep: single loud 0.6s square wave ──
  function playBeep() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    const osc  = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(880, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.85, audioCtx.currentTime);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    // Ramp down after 0.5s for a sharp cut-off feel
    gain.gain.setValueAtTime(0.85, audioCtx.currentTime + 0.5);
    gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.6);
    osc.stop(audioCtx.currentTime + 0.6);

    // When beep naturally ends → signal Web Y
    osc.onended = function () {
      if (!beepStopped) {
        beepStopped = true;
        channel.postMessage({ type: 'beep-ended' });
        statusMsg.textContent = 'Signal transmitted to origin page';
      }
    };
  }

  // ── Mute button ──
  muteBtn.addEventListener('click', () => {
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    if (!beepStopped) {
      beepStopped = true;
      channel.postMessage({ type: 'beep-ended' });
    }
    muteBtn.textContent = '✓ Alarm Deactivated';
    muteBtn.disabled = true;
    statusMsg.textContent = 'Alarm silenced — signal transmitted';
  });

  // ── Close button ──
  closeBtn.addEventListener('click', () => {
    if (!beepStopped) {
      beepStopped = true;
      channel.postMessage({ type: 'beep-ended' });
    }
    window.close();
  });

  // ── Fallback: signal on unload ──
  window.addEventListener('beforeunload', () => {
    if (!beepStopped) {
      channel.postMessage({ type: 'beep-ended' });
    }
  });
})();
