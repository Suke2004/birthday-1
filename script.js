/* ═══════════════════════════════════════════════════════════════════════════

   ✦  EVERYTHING PERSONAL LIVES IN THIS ONE OBJECT  ✦

   You do not need to know how to code to make this hers.
   Just replace the text between the quote marks. Keep the quote marks.
   Anything that still looks like {{THIS}} hasn't been filled in yet.

   ═══════════════════════════════════════════════════════════════════════════ */

const CONFIG = {

  /* ── who ──────────────────────────────────────────────────────────────
     Her name as you'd say it out loud. Short is better — it gets very big
     on screen. "Amara", not "Amara Josephine Whitfield-Blake".            */
  herName: 'Harshitha',

  /* Who it's from. This signs the letter at the end.                      */
  fromName: 'someone who is endlessly proud of you',

  /* Her date of birth, in YYYY-MM-DD form. Example: '2005-03-14'
     This is what the "days alive / heartbeats" counter is built from.
     If you leave the placeholder, the site quietly assumes 20 years ago.  */
  birthDate: '2006-08-28',


  /* ── the very first screen ────────────────────────────────────────────
     The line she sees before she opens anything.                          */
  gateTitle: 'A little birthday universe is waiting for you.',
  gateTitleReturning: 'It kept the light on for you.',   // shown on a repeat visit


  /* ── the greeting, after her name appears ─────────────────────────────
     Picked automatically depending on what time of day she opens it.      */
  greetings: {
    morning: 'good morning, birthday girl',
    afternoon: 'happy birthday, Harshitha',
    evening: 'happy birthday, starlight',
    lateNight: 'still your birthday, somewhere',   // used between midnight and 5am
  },


  /* ── the cake ─────────────────────────────────────────────────────────
     What appears once all 20 candles are out.                             */
  cakeWish: 'May the next year bring you brave rooms, good people, and work that makes you light up.',


  /* ── the memory wall · 19 polaroids ───────────────────────────────────
     photo:   put your image in the assets folder and write its filename
              here, e.g. 'assets/photo-1.jpg'
              Leave the {{PHOTO_n}} placeholder to keep the pretty
              stand-in artwork that ships with the site.
     caption: a few words in her handwriting-font. Short beats clever.     */
  memories: [
    { photo: 'assets/harshu_pics/framed/harshitha-01.jpg', caption: 'the smile that survives every late night' },
    { photo: 'assets/harshu_pics/framed/harshitha-02.jpg', caption: 'main character energy, casually' },
    { photo: 'assets/harshu_pics/framed/harshitha-03.jpg', caption: 'good friends, better stories' },
    { photo: 'assets/harshu_pics/framed/harshitha-04.jpg', caption: 'proof that joy is a team sport' },
    { photo: 'assets/harshu_pics/framed/harshitha-06.jpg', caption: 'soft heart, serious ambition' },
    { photo: 'assets/harshu_pics/framed/harshitha-07.jpg', caption: 'a little sunshine in human form' },
    { photo: 'assets/harshu_pics/framed/harshitha-08.jpg', caption: 'always finding the best view' },
    { photo: 'assets/harshu_pics/framed/harshitha-09.jpg', caption: 'twenty looks very good on you' },
    { photo: 'assets/harshu_pics/framed/harshitha-10.jpg', caption: 'the kind of confidence you grow into' },
    { photo: 'assets/harshu_pics/framed/harshitha-11.jpg', caption: 'a whole story in one frame' },
    { photo: 'assets/harshu_pics/framed/harshitha-12.jpg', caption: 'bright eyes, big plans' },
    { photo: 'assets/harshu_pics/framed/harshitha-13.jpg', caption: 'quietly stealing the scene' },
    { photo: 'assets/harshu_pics/framed/harshitha-14.jpg', caption: 'proof that joy can be elegant' },
    { photo: 'assets/harshu_pics/framed/harshitha-15.jpg', caption: 'everywhere looks better with you in it' },
    { photo: 'assets/harshu_pics/framed/harshitha-17.jpg', caption: 'friends, laughter, and no boring moments' },
    { photo: 'assets/harshu_pics/framed/harshitha-18.jpg', caption: 'the glow-up is mostly hard work' },
    { photo: 'assets/harshu_pics/framed/harshitha-19.jpg', caption: 'soft light, strong spirit' },
    { photo: 'assets/harshu_pics/framed/harshitha-20.jpg', caption: 'twenty, and already unforgettable' },
    { photo: 'assets/harshu_pics/framed/harshitha-21.jpg', caption: 'the future looks good from here' },
  ],


  /* ── twenty true things ───────────────────────────────────────────────
     One line per year. Specific beats poetic: "the way you say 'oh!' when
     you remember something" lands harder than "your beautiful soul".      */
  things: [
    'You can walk into a room full of strangers and leave it warmer than you found it.',
    'You make hard things look less frightening by simply starting.',
    'You built MineShield because “someone should fix this” sounded like an invitation.',
    'You have the rare gift of being both wildly capable and deeply kind.',
    'You turn curiosity into actual prototypes, not just bookmarked ideas.',
    'You know a spreadsheet can be a love language when it saves somebody time.',
    'You carry NIT Durgapur with pride, but you never let a label be your limit.',
    'You are brave enough to ask better questions when everyone else is nodding.',
    'You bring a quiet focus to the work that makes the final result feel inevitable.',
    'You make leadership look like listening first and stepping up second.',
    'You have crossed from sensors to software without asking permission from the syllabus.',
    'You notice the small mismatch before it becomes the big problem.',
    'You can be beautifully serious about your goals and still laugh at the right moment.',
    'You make ambition feel generous instead of intimidating.',
    'You show up for people, projects, and the promises you make to yourself.',
    'You have already done things your younger self would have called impossible.',
    'You keep learning in public, which is its own kind of courage.',
    'You are the friend people trust with both the plan and the panic.',
    'You are not waiting to become “ready”; you are becoming ready by doing.',
    'You are twenty, and the best part is that this is still only the beginning.',
  ],


  /* ── four things to unwrap ────────────────────────────────────────────
     label: the word under the box before it's opened
     kind:  the small caps line at the top of the card
     text:  what the card says
     photo: only used by the box with kind 'a photograph'                  */
  gifts: [
    { label: 'open me first', kind: 'a message', text: 'You make ordinary days feel like they were worth keeping.' },
    { label: 'a promise', kind: 'a promise', text: 'There are people in your corner for every brave next step.' },
    { label: 'evidence', kind: 'a photograph', text: 'Exhibit A: you, making a moment look effortless.', photo: 'assets/harshu_pics/framed/harshitha-09.jpg' },
    { label: 'you know why', kind: 'an inside joke', text: 'For every “this will only take five minutes” that became a whole adventure.' },
  ],

  /* Unlocked only when all four boxes are open.                           */
  giftBonus: {
    kind: 'one more, hidden',
    text: 'The hidden gift is simple: you never have to shrink yourself to fit the room.',
  },


  /* ── the letter ───────────────────────────────────────────────────────
     The heart of it. Write it like you'd actually say it.
     Press Enter twice for a new paragraph.
     Don't worry about length — she can skip the typing if she wants.      */
  letterSalutation: 'Dear Harsu,',
  letterBody: 'I\'ve spent a lot of time reflecting on our friendship and how things have shifted between us over the past few months. Rather than letting things drift into uncomfortable silences or unspoken friction, I wanted to reach out before stepping back, because I didn\'t want to just go silent without letting you know.\n\nBeing your best friend meant a great deal to me. Whenever I reached out, tried to plan trips, helped with things, or simply showed up, it always came from a genuine place of caring about you and valuing our bond. Over time, though, I\'ve realized that we view connection, effort, and boundaries very differently. What I thought was being supportive often ended up feeling overwhelming or unnecessary to you, and constantly holding onto expectations only left me feeling drained and hurt.\n\nI don\'t carry any bitterness, blame, or hard feelings about how things turned out. People naturally grow, prioritize differently, and handle relationships in their own way. You were right when you said we each have to stand on our own and focus on our own paths. You have always had your own priorities and circle from the start; I was someone who came in the middle, and staying would only mean remaining an option rather than a priority. We are also just built differently—you operate on logic, while I move by instinct and feeling. You often looked for logical explanations for things I couldn\'t easily justify, and being naturally shy made it even harder for me to express myself openly or feel comfortable in every setting.\n\nSaying all this isn\'t easy for me, but I genuinely don\'t want to cause you any more discomfort. With you, I was always my truest self, and I really loved who I was when we were close. But over time, it felt like being myself wasn\'t welcome, and trying to hold that back only made me feel disconnected from who I am. I don\'t know how to treat a best friend like just another casual acquaintance. Rather than pretending or being distant while calling it a friendship, it feels healthier to gracefully step away.\n\nThank you for all the shared memories, the laughs, the college milestones, and the good moments we had along the way. I will always genuinely wish the absolute best for you. I hope you get placed in a company and role you truly want, build the future you envision, and find happiness in everything you pursue.\n\nTake good care of yourself, Harshu. Goodbye.',


  /* ── the last screen ──────────────────────────────────────────────────  */
  wishLine: 'Twenty looks good on you. The next chapter is going to be even better.',
  wishKeptNote: 'Your wish is still up there.',   // shown when she comes back


  /* ── the tab title when she looks away ────────────────────────────────  */
  title: 'Something is waiting for you',
  titleAway: '✦ come back — there\'s more',


  /* ── sound ────────────────────────────────────────────────────────────
     Optional. Leave this placeholder and the site generates its own soft
     ambient hum, so the sound toggle always does something.
     To use your own track instead, drop an mp3 in the assets folder and
     put its path here, e.g. 'assets/ambient.mp3'
     Sound starts OFF either way — she has to choose it.                   */
  ambientAudio: '{{AMBIENT_TRACK}}',


  /* ── fine tuning (safe to ignore) ─────────────────────────────────────  */
  tuning: {
    holdToOpenMs: 1500,   // how long the press-and-hold lasts
    typeSpeedMs: 26,   // milliseconds per letter of the letter
    heartRateBpm: 78,   // used for the heartbeat count
    breathsPerMin: 15,   // used for the breath count
  },
};

/* ═══════════════════════════════════════════════════════════════════════════
   Below here is the machinery. You shouldn't need to touch any of it.
   ═══════════════════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  // ── libraries, defensively ───────────────────────────────────────────────
  const gsap = window.gsap || null;
  const ST = window.ScrollTrigger || null;
  const LenisC = window.Lenis && (window.Lenis.default || window.Lenis);
  const Matter = window.Matter || null;
  const burst = typeof window.confetti === 'function' ? window.confetti : () => { };

  if (gsap && ST) gsap.registerPlugin(ST);

  /* ScrollTrigger's own `once: true` kills the trigger from inside a refresh
     pass, splicing the array GSAP is mid-iteration over — which throws once
     enough triggers exist. Fire once with a flag instead; nothing self-destructs.
     (Tweens don't need this: GSAP's default toggleActions already plays forward
     once and never reverses.) */
  const onceIn = (vars, fn) => {
    let fired = false;
    return ST.create({
      ...vars,
      onEnter: self => { if (fired) return; fired = true; fn(self); },
    });
  };

  // ── environment ──────────────────────────────────────────────────────────
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(pointer: fine)').matches;
  const smallScreen = matchMedia('(max-width: 60rem)').matches;

  /** Calm mode: reduced-motion asked for, or the animation engine never arrived. */
  let CALM = motionQuery.matches || !gsap;
  if (CALM) document.body.classList.add('is-calm');

  // ── tiny helpers ─────────────────────────────────────────────────────────
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  /** True when a CONFIG value is still an unfilled {{PLACEHOLDER}}. */
  const isBlank = v => typeof v !== 'string' || /^\s*\{\{[^}]*\}\}\s*$/.test(v.trim()) || v.trim() === '';

  /** Swap {{HER_NAME}} into any string that mentions it. */
  const withName = s => String(s).replace(/\{\{HER_NAME\}\}/g, CONFIG.herName);

  const hexToRgb = hex => {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  };

  const fmt = n => Math.round(n).toLocaleString('en-US');

  const store = {
    get(k, d = null) { try { return localStorage.getItem('bday:' + k) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('bday:' + k, v); } catch { /* private mode */ } },
  };

  /** Photo paths fall back to the shipped placeholder art, never to a broken icon. */
  const placeholderPhoto = i => `assets/photo-${(i % 8) + 1}.svg`;
  const GIFT_PLACEHOLDER = 'assets/gift-photo.svg';
  const photoSrc = (value, fallback) => (isBlank(value) ? fallback : value);
  const guardImage = (img, fallback) => {
    img.addEventListener('error', () => {
      if (!img.dataset.fellBack) { img.dataset.fellBack = '1'; img.src = fallback; }
    });
  };

  // ── birth date → a life, in numbers ──────────────────────────────────────
  function resolveBirthDate() {
    if (!isBlank(CONFIG.birthDate)) {
      const d = new Date(`${CONFIG.birthDate.trim()}T08:00:00`);
      if (!Number.isNaN(d.getTime())) return d;
    }
    const fallback = new Date();
    fallback.setFullYear(fallback.getFullYear() - 21);
    return fallback;
  }
  const BIRTH = resolveBirthDate();

  function lifeNumbers() {
    const ms = Math.max(0, Date.now() - BIRTH.getTime());
    const minutes = ms / 60000;
    return {
      days: Math.floor(ms / 86400000),
      hours: Math.floor(ms / 3600000),
      breaths: Math.floor(minutes * CONFIG.tuning.breathsPerMin),
      beats: Math.floor(minutes * CONFIG.tuning.heartRateBpm),
    };
  }

  // ── one shared clock ─────────────────────────────────────────────────────
  const ticker = {
    jobs: new Set(),
    running: false,
    add(fn) { this.jobs.add(fn); this.start(); },
    remove(fn) { this.jobs.delete(fn); },
    start() {
      if (this.running) return;
      this.running = true;
      let last = performance.now();
      const loop = now => {
        if (!this.running) return;
        const dt = Math.min(50, now - last);
        last = now;
        this.jobs.forEach(fn => fn(dt, now));
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    },
    stop() { this.running = false; },
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) ticker.stop();
    else ticker.start();
  });

  /* ═══════════════════════════════════════════════════════════════════════════
     ambient sky — stars, bokeh, petals, on one capped canvas
     ═══════════════════════════════════════════════════════════════════════════ */
  const sky = (() => {
    const canvas = $('#sky-canvas');
    const ctx = canvas.getContext('2d', { alpha: true });
    let w = 0, h = 0, dpr = 1;
    let stars = [], bokeh = [], petals = [];
    let scrollY = 0, px = 0, py = 0, tx = 0, ty = 0;

    const budget = () => {
      const area = window.innerWidth * window.innerHeight;
      const dense = area > 900000 && !smallScreen;
      return {
        stars: CALM ? 70 : (dense ? 150 : 90),
        bokeh: CALM ? 6 : (dense ? 16 : 9),
        petals: CALM ? 0 : (dense ? 18 : 10),
      };
    };

    function seed() {
      const b = budget();
      stars = Array.from({ length: b.stars }, () => ({
        x: Math.random(), y: Math.random(),
        r: rand(.35, 1.5),
        a: rand(.25, .95),
        tw: rand(.4, 1.8),
        ph: rand(0, Math.PI * 2),
        depth: rand(.12, 1),
      }));
      bokeh = Array.from({ length: b.bokeh }, () => ({
        x: Math.random(), y: Math.random(),
        r: rand(40, 130),
        a: rand(.03, .1),
        hue: pick([[247, 188, 210], [201, 166, 240], [232, 201, 138]]),
        vx: rand(-.004, .004), vy: rand(-.006, -.001),
        depth: rand(.3, 1),
      }));
      petals = Array.from({ length: b.petals }, () => newPetal(true));
    }

    function newPetal(spread) {
      return {
        x: Math.random(), y: spread ? Math.random() : -.06,
        s: rand(4, 9),
        vy: rand(.00006, .00018),
        sway: rand(.15, .5),
        ph: rand(0, Math.PI * 2),
        rot: rand(0, Math.PI * 2),
        vr: rand(-.0009, .0009),
        a: rand(.25, .6),
        hue: pick([[251, 218, 230], [222, 208, 251], [255, 246, 234]]),
      };
    }

    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function draw(dt, now) {
      ctx.clearRect(0, 0, w, h);
      px += (tx - px) * .06;
      py += (ty - py) * .06;
      const t = now * .001;

      // bokeh first — big soft light behind everything
      for (const b of bokeh) {
        if (!CALM) {
          b.x += b.vx * dt * .01; b.y += b.vy * dt * .01;
          if (b.y < -.2) { b.y = 1.2; b.x = Math.random(); }
          if (b.x < -.2) b.x = 1.2; else if (b.x > 1.2) b.x = -.2;
        }
        const cx = b.x * w + px * 26 * b.depth;
        const cy = b.y * h + py * 20 * b.depth - scrollY * .04 * b.depth;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, b.r);
        const [r, gg, bl] = b.hue;
        g.addColorStop(0, `rgba(${r},${gg},${bl},${b.a})`);
        g.addColorStop(1, `rgba(${r},${gg},${bl},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, b.r, 0, Math.PI * 2); ctx.fill();
      }

      // stars
      for (const s of stars) {
        const a = CALM ? s.a * .8 : s.a * (.55 + .45 * Math.sin(t * s.tw + s.ph));
        const x = s.x * w + px * 44 * s.depth;
        let y = (s.y * h - scrollY * .09 * s.depth) % (h + 60);
        if (y < -30) y += h + 60;
        y += py * 30 * s.depth;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,250,240,${a})`;
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.15) {
          ctx.fillStyle = `rgba(247,214,231,${a * .16})`;
          ctx.beginPath(); ctx.arc(x, y, s.r * 4, 0, Math.PI * 2); ctx.fill();
        }
      }

      // petals
      for (const p of petals) {
        p.y += p.vy * dt;
        p.ph += .0012 * dt;
        p.rot += p.vr * dt;
        if (p.y > 1.08) Object.assign(p, newPetal(false));
        const x = (p.x + Math.sin(p.ph) * .04 * p.sway) * w + px * 16;
        const y = p.y * h;
        const [r, g, b] = p.hue;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(p.rot);
        ctx.fillStyle = `rgba(${r},${g},${b},${p.a})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.s, p.s * .58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    return {
      init() {
        resize();
        addEventListener('resize', debounce(resize, 200), { passive: true });
        ticker.add(draw);
        if (finePointer && !CALM) {
          addEventListener('pointermove', e => {
            tx = (e.clientX / window.innerWidth - .5) * 2;
            ty = (e.clientY / window.innerHeight - .5) * 2;
          }, { passive: true });
        }
      },
      setScroll(y) { scrollY = y; },
    };
  })();

  function debounce(fn, ms) {
    let id;
    return (...a) => { clearTimeout(id); id = setTimeout(() => fn(...a), ms); };
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     colour temperature per section
     ═══════════════════════════════════════════════════════════════════════════ */
  function initTints() {
    const host = $('#tints');
    const sections = $$('.beat[data-tint]');
    const layers = sections.map((sec, i) => {
      const el = document.createElement('div');
      el.className = 'tint';
      const [r, g, b] = hexToRgb(sec.dataset.tint);
      el.style.background =
        `radial-gradient(120% 80% at 50% ${i % 2 ? 20 : 80}%, rgba(${r},${g},${b},.85), rgba(${r},${g},${b},.35) 60%, transparent 100%)`;
      host.appendChild(el);
      return el;
    });
    if (layers[0]) layers[0].style.opacity = 1;

    if (!ST) return;
    sections.forEach((sec, i) => {
      ST.create({
        trigger: sec,
        start: 'top 70%',
        end: 'bottom 30%',
        onToggle: self => {
          if (!self.isActive) return;
          layers.forEach((l, j) => gsap.to(l, { opacity: j === i ? 1 : 0, duration: 1.6, ease: 'power2.out', overwrite: true }));
        },
      });
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     cursor comet — fine pointers only
     ═══════════════════════════════════════════════════════════════════════════ */
  function initComet() {
    if (!finePointer || CALM) return;
    document.body.classList.add('has-comet');

    const canvas = $('#cursor-canvas');
    const glow = $('#cursor-glow');
    const ctx = canvas.getContext('2d');
    const MAX = 46;
    const parts = [];
    let dpr = 1, mx = -100, my = -100, gx = -100, gy = -100, moved = false;

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(innerWidth * dpr);
      canvas.height = Math.floor(innerHeight * dpr);
      canvas.style.width = innerWidth + 'px';
      canvas.style.height = innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener('resize', debounce(resize, 200), { passive: true });

    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY; moved = true;
      if (parts.length < MAX && Math.random() > .35) {
        parts.push({
          x: mx + rand(-3, 3), y: my + rand(-3, 3),
          vx: rand(-.16, .16), vy: rand(-.16, .05),
          life: 1, decay: rand(.012, .026),
          r: rand(.8, 2.4),
          hue: pick([[255, 250, 240], [247, 188, 210], [232, 201, 138], [201, 166, 240]]),
        });
      }
    }, { passive: true });

    ticker.add(dt => {
      gx += (mx - gx) * .18;
      gy += (my - gy) * .18;
      if (moved) glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;

      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const step = dt / 16.67;
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.vy += .0016 * dt;
        p.life -= p.decay * step;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        const [r, g, b] = p.hue;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${r},${g},${b},${p.life * .7})`;
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     3D tilt + magnetic buttons
     ═══════════════════════════════════════════════════════════════════════════ */
  function initTilt() {
    if (!finePointer || CALM || !gsap) return;
    $$('.tilt').forEach(card => {
      const qx = gsap.quickTo(card, 'rotationY', { duration: .7, ease: 'power3' });
      const qy = gsap.quickTo(card, 'rotationX', { duration: .7, ease: 'power3' });
      const qz = gsap.quickTo(card, 'z', { duration: .7, ease: 'power3' });
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        qx(((e.clientX - r.left) / r.width - .5) * 13);
        qy(((e.clientY - r.top) / r.height - .5) * -11);
        qz(18);
      });
      card.addEventListener('pointerleave', () => { qx(0); qy(0); qz(0); });
    });
  }

  function initMagnetic() {
    if (!finePointer || CALM || !gsap) return;
    $$('.magnetic').forEach(btn => {
      const qx = gsap.quickTo(btn, 'x', { duration: .5, ease: 'power3' });
      const qy = gsap.quickTo(btn, 'y', { duration: .5, ease: 'power3' });
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        qx(clamp((e.clientX - (r.left + r.width / 2)) * .32, -16, 16));
        qy(clamp((e.clientY - (r.top + r.height / 2)) * .42, -12, 12));
      });
      btn.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     constellation scroll rail
     ═══════════════════════════════════════════════════════════════════════════ */
  function initConstellation() {
    const rail = $('#constellation');
    const track = $('#constellation-track');
    const fillPath = $('#constellation-fill');
    const list = $('#constellation-nodes');
    const sections = $$('.beat[data-nav]');

    // A hand-wobbled vertical line so it reads as a constellation, not a scrollbar.
    const pts = sections.map((_, i) => {
      const y = 8 + (i / (sections.length - 1)) * 284;
      return [12 + (i % 2 ? 5.5 : -5.5) * Math.sin(i * 1.7), y];
    });
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' ');
    track.setAttribute('d', d);
    fillPath.setAttribute('d', d);

    const len = fillPath.getTotalLength();
    fillPath.style.strokeDasharray = len;
    fillPath.style.strokeDashoffset = len;

    const nodes = sections.map((sec, i) => {
      const li = document.createElement('li');
      li.className = 'cnode';
      li.style.top = `${(pts[i][1] / 300) * 100}%`;
      li.innerHTML =
        `<button class="cnode__btn" type="button">
         <span class="cnode__dot"></span>
         <span class="cnode__label">${sec.dataset.nav}</span>
       </button>`;
      li.querySelector('button').addEventListener('click', () => {
        if (window.__lenis) window.__lenis.scrollTo(sec, { offset: -20, duration: 1.6 });
        else sec.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth' });
      });
      list.appendChild(li);
      return li;
    });

    let current = -1;
    function update(progress) {
      fillPath.style.strokeDashoffset = String(len * (1 - progress));
      rail.style.setProperty('--progress', progress.toFixed(4));

      const mid = innerHeight * .5;
      let active = 0;
      sections.forEach((sec, i) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= mid) active = i;
      });
      if (active !== current) {
        current = active;
        nodes.forEach((n, i) => {
          n.classList.toggle('is-lit', i <= active);
          n.classList.toggle('is-current', i === active);
        });
      }
    }
    update(0);
    return update;
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     sound — a real file if it exists, otherwise a synthesised hum
     ═══════════════════════════════════════════════════════════════════════════ */
  const sound = (() => {
    const toggle = $('#sound-toggle');
    const label = $('#sound-toggle-label');
    let on = false;
    let audio = null;
    let actx = null, master = null, synth = false, started = false;

    function buildSynth() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      actx = new AC();
      master = actx.createGain();
      master.gain.value = 0;
      master.connect(actx.destination);

      // Three detuned sines plus a slow filtered breath — a pad, not a melody.
      const chord = [174.61, 261.63, 329.63, 392.0];
      chord.forEach((f, i) => {
        const osc = actx.createOscillator();
        const g = actx.createGain();
        const lfo = actx.createOscillator();
        const lfoGain = actx.createGain();
        osc.type = 'sine';
        osc.frequency.value = f;
        osc.detune.value = (i % 2 ? 5 : -5) * (i + 1);
        g.gain.value = .09 / (i * .5 + 1);
        lfo.frequency.value = .045 + i * .017;
        lfoGain.gain.value = g.gain.value * .65;
        lfo.connect(lfoGain).connect(g.gain);
        osc.connect(g).connect(master);
        osc.start(); lfo.start();
      });
      synth = true;
      return true;
    }

    function render() {
      toggle.setAttribute('aria-pressed', String(on));
      label.textContent = on ? 'Sound on' : 'Sound off';
      toggle.setAttribute('aria-label', on ? 'Turn ambient sound off' : 'Turn ambient sound on');
    }

    async function enable() {
      if (audio) {
        try { await audio.play(); }
        catch { if (!synth) buildSynth(); }
      }
      if (actx) {
        if (actx.state === 'suspended') await actx.resume();
        gsap ? gsap.to(master.gain, { value: .16, duration: 3, ease: 'sine.inOut' })
          : master.gain.setTargetAtTime(.16, actx.currentTime, 1.2);
      }
    }

    function disable() {
      if (audio) audio.pause();
      if (actx && master) {
        gsap ? gsap.to(master.gain, { value: 0, duration: 1.2, ease: 'sine.out' })
          : master.gain.setTargetAtTime(0, actx.currentTime, .4);
      }
    }

    return {
      init() {
        if (!isBlank(CONFIG.ambientAudio)) {
          audio = new Audio(CONFIG.ambientAudio);
          audio.loop = true;
          audio.volume = 0;
          audio.preload = 'none';
          // No file at that path? Fall back to the synth silently.
          audio.addEventListener('error', () => { audio = null; }, { once: true });
        }
        toggle.hidden = false;
        render();
        toggle.addEventListener('click', () => {
          on = !on;
          store.set('sound', on ? '1' : '0');
          render();
          if (on) {
            if (!audio && !synth) buildSynth();
            enable();
            if (audio) gsap ? gsap.to(audio, { volume: .3, duration: 3 }) : (audio.volume = .3);
          } else disable();
        });
      },

      /** Called from the unlock gesture — the only moment a browser will let audio start. */
      onUnlock() {
        if (started) return;
        started = true;
        if (store.get('sound') === '1') {
          on = true;
          render();
          if (!audio && !synth) buildSynth();
          enable();
          if (audio) gsap ? gsap.to(audio, { volume: .3, duration: 4 }) : (audio.volume = .3);
        } else {
          // Warm up the context so the first toggle is instant, but keep it silent.
          if (!audio) buildSynth();
        }
      },
    };
  })();

  /* ═══════════════════════════════════════════════════════════════════════════
     beat 1 · the locked door
     ═══════════════════════════════════════════════════════════════════════════ */
  function initGate(onOpen) {
    const gate = $('#gate');
    const btn = $('#gate-button');
    const ring = $('#gate-ring-fill');
    const crack = $('#gate-crack');
    const halves = $$('.gate__half');
    const flash = $('.gate__burst');
    const title = $('#gate-title');
    const hint = $('#gate-hint');

    const returning = store.get('opened') === '1';
    title.textContent = returning && !isBlank(CONFIG.gateTitleReturning)
      ? CONFIG.gateTitleReturning
      : CONFIG.gateTitle;

    const R = 54;
    const C = 2 * Math.PI * R;
    ring.style.strokeDasharray = C;
    ring.style.strokeDashoffset = C;

    const DUR = Math.max(400, CONFIG.tuning.holdToOpenMs);
    let raf = 0, start = 0, done = false, holding = false;

    const setProgress = p => { ring.style.strokeDashoffset = String(C * (1 - p)); };

    function step(now) {
      if (!holding) return;
      const p = clamp((now - start) / DUR, 0, 1);
      setProgress(p);
      if (gsap) gsap.set(btn, { scale: 1 + p * .07 });
      if (p >= 1) open();
      else raf = requestAnimationFrame(step);
    }

    function begin(e) {
      if (done || holding) return;
      if (e && e.pointerId != null && btn.setPointerCapture) {
        try { btn.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      }
      holding = true;
      start = performance.now();
      hint.textContent = 'keep holding';
      raf = requestAnimationFrame(step);
    }

    function cancel() {
      if (done || !holding) return;
      holding = false;
      cancelAnimationFrame(raf);
      hint.innerHTML = '<span class="gate__hint-key">press and hold</span>';
      if (gsap) {
        gsap.to(btn, { scale: 1, duration: .5, ease: 'power2.out' });
        gsap.to(ring, { strokeDashoffset: C, duration: .5, ease: 'power2.out' });
      } else setProgress(0);
    }

    function open() {
      if (done) return;
      done = true;
      holding = false;
      cancelAnimationFrame(raf);
      setProgress(1);
      store.set('opened', '1');

      sound.onUnlock();
      document.body.classList.remove('is-locked');
      document.body.classList.add('is-open');
      $('#main').removeAttribute('inert');
      if (window.scrollY > 0) window.scrollTo(0, 0);

      if (!gsap) { gate.remove(); onOpen(); return; }

      const tl = gsap.timeline({
        onComplete: () => { gate.remove(); onOpen(); },
      });

      tl.to(crack, { opacity: 1, duration: .18, ease: 'none' })
        .to(halves[0], { xPercent: -14, rotation: -13, duration: .9, ease: 'power3.out' }, '<')
        .to(halves[1], { xPercent: 14, rotation: 13, duration: .9, ease: 'power3.out' }, '<')
        .to(flash, { opacity: 1, scale: 1.15, duration: .28, ease: 'power2.out' }, '<')
        .to(flash, { opacity: 0, scale: 2.6, duration: 1.1, ease: 'power2.out' }, '>-.05')
        .to([title, hint, $('#gate-eyebrow')], { opacity: 0, y: -18, duration: .7, ease: 'power2.in' }, '<.1')
        .to(btn, { opacity: 0, scale: 1.5, duration: .9, ease: 'power2.in' }, '<')
        .to(gate, { opacity: 0, duration: .9, ease: 'power2.inOut' }, '>-.55');

      if (!CALM) {
        burst({
          particleCount: 70, spread: 100, startVelocity: 32, ticks: 160, scalar: .85,
          origin: { y: .48 }, disableForReducedMotion: true,
          colors: ['#f7bcd2', '#c9a6f0', '#fff6ea', '#e8c98a'],
        });
      }
    }

    btn.addEventListener('pointerdown', begin);
    btn.addEventListener('pointerup', cancel);
    btn.addEventListener('pointercancel', cancel);
    btn.addEventListener('pointerleave', cancel);
    btn.addEventListener('contextmenu', e => e.preventDefault());

    // Keyboard: hold Enter or Space, same feel.
    btn.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      begin();
    });
    btn.addEventListener('keyup', e => {
      if (e.key === 'Enter' || e.key === ' ') cancel();
    });
    btn.addEventListener('blur', cancel);

    requestAnimationFrame(() => btn.focus({ preventScroll: true }));
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     beat 2 · the reveal
     ═══════════════════════════════════════════════════════════════════════════ */
  function buildReveal() {
    const nameEl = $('#reveal-title');
    const greet = $('#reveal-greeting');

    const name = isBlank(CONFIG.herName) ? 'you' : CONFIG.herName.trim();
    nameEl.setAttribute('aria-label', name);
    nameEl.innerHTML = '';
    Array.from(name).forEach(ch => {
      const span = document.createElement('span');
      span.className = 'char';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = ch === ' ' ? ' ' : ch;
      nameEl.appendChild(span);
    });

    const hour = new Date().getHours();
    const key = hour < 5 ? 'lateNight' : hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
    const g = CONFIG.greetings[key];
    greet.textContent = isBlank(g) ? 'happy birthday' : g;

    document.title = isBlank(CONFIG.title) ? document.title : CONFIG.title;
    $('#footer-from').textContent = isBlank(CONFIG.fromName) ? '' : `— ${CONFIG.fromName}`;
  }

  function playReveal() {
    const chars = $$('#reveal-title .char');
    const numeral = $('#reveal-21');
    const greet = $('#reveal-greeting');
    const sub = $('.reveal__sub');
    const cue = $('.reveal__scroll');

    if (!gsap) { [greet, sub, cue].forEach(el => el && (el.style.opacity = 1)); return; }

    gsap.set(chars, { opacity: 0, yPercent: 108, rotate: () => rand(-16, 16), scale: .84 });
    gsap.set([greet, sub, cue], { opacity: 0, y: 18 });

    const tl = gsap.timeline({ delay: .15 });

    // The "21" draws itself behind everything.
    try {
      const len = numeral.getComputedTextLength ? numeral.getComputedTextLength() * 2.4 : 1400;
      gsap.set(numeral, { attr: { 'stroke-dasharray': len, 'stroke-dashoffset': len }, opacity: 0 });
      tl.to(numeral, { opacity: 1, duration: .6, ease: 'power1.out' }, 0)
        .to(numeral, { attr: { 'stroke-dashoffset': 0 }, duration: 3.4, ease: 'power2.inOut' }, 0);
    } catch { gsap.set(numeral, { opacity: 1 }); }

    tl.to(greet, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, .1)
      .to(chars, {
        opacity: 1, yPercent: 0, rotate: 0, scale: 1,
        duration: 1.5, ease: 'elastic.out(1, .78)',
        stagger: { each: .07, from: 'start' },
      }, .5)
      .to(sub, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, '>-.7')
      .to(cue, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '>-.4');

    return tl;
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     beat 3 · a life, counted
     ═══════════════════════════════════════════════════════════════════════════ */
  function initLife() {
    const nodes = $$('#life .life__num');
    const section = $('#life');
    let played = false;

    const run = () => {
      if (played) return;
      played = true;
      const n = lifeNumbers();

      nodes.forEach(el => {
        const target = n[el.dataset.count] || 0;
        if (!gsap) { el.textContent = fmt(target); return; }
        const box = { v: 0 };
        gsap.to(box, {
          v: target,
          duration: CALM ? 1.2 : 2.9,
          ease: 'power3.out',
          onUpdate: () => { el.textContent = fmt(box.v); },
          onComplete: () => { el.textContent = fmt(target); },
        });
      });

      // The heartbeat keeps climbing while she reads — the number is alive.
      const beatsEl = nodes.find(el => el.dataset.count === 'beats');
      if (beatsEl && !CALM) {
        setTimeout(() => {
          setInterval(() => {
            if (document.hidden) return;
            beatsEl.textContent = fmt(lifeNumbers().beats);
          }, 60000 / CONFIG.tuning.heartRateBpm);
        }, 3200);
      }
    };

    if (ST) onceIn({ trigger: section, start: 'top 72%' }, run);
    else run();

    if (gsap && ST) {
      gsap.from('#life .life__stat', {
        opacity: 0, y: 40, duration: 1.2, ease: 'power3.out', stagger: .12,
        scrollTrigger: { trigger: section, start: 'top 76%' },
      });
      gsap.from('.life__line', {
        opacity: 0, y: 26, duration: 1.4, ease: 'power3.out',
        scrollTrigger: { trigger: '.life__line', start: 'top 88%' },
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     beat 4 · the cake
     ═══════════════════════════════════════════════════════════════════════════ */
  function initCake() {
    const TOTAL = 20;
    const host = $('#candles');
    const stage = $('.cake__stage');
    const section = $('#cake');
    const canvas = $('#smoke-canvas');
    const ctx = canvas.getContext('2d');
    const statusEl = $('#cake-status');
    const wishEl = $('#cake-wish');
    const micBtn = $('#mic-button');
    const blowBtn = $('#blow-button');
    const meter = $('#mic-meter');
    const meterFill = $('#mic-meter-fill');

    // Candles: a shuffled blow-out order so it never looks mechanical.
    const candles = [];
    for (let i = 0; i < TOTAL; i++) {
      const c = document.createElement('span');
      c.className = 'candle';
      c.style.height = `${34 + (i % 3) * 7}px`;
      c.style.animationDelay = `${(i * 137) % 900}ms`;
      c.innerHTML = '<span class="candle__wick"></span><span class="candle__flame"></span>';
      c.querySelector('.candle__flame').style.animationDelay = `${(i * 213) % 1050}ms`;
      host.appendChild(c);
      candles.push(c);
    }
    const order = candles.map((_, i) => i).sort(() => Math.random() - .5);
    let lit = TOTAL, finished = false;

    // ── smoke ──────────────────────────────────────────────────────────────
    let puffs = [];
    let dpr = 1, visible = false;

    function sizeCanvas() {
      const r = stage.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(r.width * dpr);
      canvas.height = Math.floor(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    sizeCanvas();
    addEventListener('resize', debounce(sizeCanvas, 200), { passive: true });

    function smokeAt(el) {
      if (CALM) return;
      const s = stage.getBoundingClientRect();
      const f = el.querySelector('.candle__flame').getBoundingClientRect();
      const x = f.left - s.left + f.width / 2;
      const y = f.top - s.top + f.height / 2;
      for (let i = 0; i < 7; i++) {
        if (puffs.length > 90) break;
        puffs.push({
          x, y, r: rand(2, 5),
          vx: rand(-.012, .012), vy: rand(-.05, -.022),
          life: 1, decay: rand(.004, .009),
          drift: rand(.4, 1.4), ph: rand(0, 6.28),
        });
      }
    }

    function drawSmoke(dt) {
      const w = canvas.width / dpr, h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);
      if (!puffs.length) return;
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.ph += .002 * dt;
        p.x += (p.vx + Math.sin(p.ph) * .01 * p.drift) * dt;
        p.y += p.vy * dt;
        p.r += .018 * dt * .06;
        p.life -= p.decay * (dt / 16.67);
        if (p.life <= 0) { puffs.splice(i, 1); continue; }
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        g.addColorStop(0, `rgba(228,222,236,${p.life * .17})`);
        g.addColorStop(1, 'rgba(228,222,236,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2); ctx.fill();
      }
    }

    const io = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) ticker.add(drawSmoke);
      else { ticker.remove(drawSmoke); puffs = []; ctx.clearRect(0, 0, canvas.width, canvas.height); }
    }, { threshold: 0 });
    io.observe(section);

    // ── blowing out ────────────────────────────────────────────────────────
    function status() {
      statusEl.textContent = lit === 0
        ? 'all twenty, out.'
        : `${lit} candle${lit === 1 ? '' : 's'} still lit`;
    }

    function extinguish(count) {
      if (finished) return;
      for (let k = 0; k < count && lit > 0; k++) {
        const idx = order[TOTAL - lit];
        const el = candles[idx];
        el.classList.add('is-out');
        if (gsap) {
          gsap.to(el.querySelector('.candle__flame'), {
            opacity: 0, scaleY: .2, scaleX: 1.5, duration: .28, ease: 'power2.in',
          });
        }
        smokeAt(el);
        lit--;
      }
      status();
      if (lit === 0) allOut();
    }

    function allOut() {
      if (finished) return;
      finished = true;
      stopMic();
      blowBtn.disabled = true;
      micBtn.disabled = true;
      meter.hidden = true;

      wishEl.textContent = isBlank(CONFIG.cakeWish) ? '' : CONFIG.cakeWish;
      wishEl.hidden = false;

      // the lights come up
      if (gsap) {
        gsap.to(section, { '--lights': 1, duration: 2.2, ease: 'power2.inOut' });
        gsap.fromTo(wishEl, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.6, delay: .5, ease: 'power3.out' });
      } else section.style.setProperty('--lights', '1');

      if (!CALM) {
        const shoot = (x, delay) => setTimeout(() => burst({
          particleCount: 90, spread: 78, startVelocity: 45, ticks: 220, scalar: .95,
          origin: { x, y: .72 }, disableForReducedMotion: true,
          colors: ['#f7bcd2', '#c9a6f0', '#fff6ea', '#e8c98a', '#c2e7de'],
        }), delay);
        shoot(.28, 0); shoot(.72, 140); shoot(.5, 300);
      }
    }

    blowBtn.addEventListener('click', () => extinguish(lit > 6 ? 3 : 2));

    // ── microphone ─────────────────────────────────────────────────────────
    let actx = null, stream = null, analyser = null, buf = null, micJob = null;
    let baseline = .012, lastBlow = 0;

    function stopMic() {
      if (micJob) { ticker.remove(micJob); micJob = null; }
      if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
      if (actx && actx.state !== 'closed') actx.close().catch(() => { });
      actx = null;
      host.classList.remove('is-windy');
    }

    async function startMic() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        micBtn.disabled = true;
        statusEl.textContent = 'No microphone here — tap to blow instead.';
        return;
      }
      micBtn.disabled = true;
      micBtn.textContent = 'listening…';
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        });
      } catch {
        micBtn.textContent = 'Let me really blow them out';
        micBtn.disabled = false;
        statusEl.textContent = 'No mic? No problem — tap to blow works just the same.';
        return;
      }

      const AC = window.AudioContext || window.webkitAudioContext;
      actx = new AC();
      const src = actx.createMediaStreamSource(stream);
      analyser = actx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = .6;
      src.connect(analyser);
      buf = new Float32Array(analyser.fftSize);

      meter.hidden = false;
      micBtn.textContent = 'blow!';
      statusEl.textContent = 'Go on. Blow.';

      micJob = () => {
        if (finished || !analyser) return;
        analyser.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);

        // Track the quiet floor so a noisy room doesn't blow the candles out for her.
        baseline += (rms - baseline) * (rms < baseline ? .05 : .0015);
        const level = clamp((rms - baseline - .014) / .1, 0, 1);
        meterFill.style.transform = `scaleX(${clamp(rms * 9, 0, 1).toFixed(3)})`;

        const blowing = level > .08;
        host.classList.toggle('is-windy', blowing);
        if (blowing) {
          const now = performance.now();
          if (now - lastBlow > 130) {
            lastBlow = now;
            extinguish(1 + Math.floor(level * 3));
          }
        }
      };
      ticker.add(micJob);
    }

    micBtn.addEventListener('click', startMic);
    status();

    if (gsap && ST) {
      gsap.from('.cake', {
        opacity: 0, y: 60, scale: .94, duration: 1.5, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 70%' },
      });
    }
    window.addEventListener('pagehide', stopMic);
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     beat 5 · the memory wall
     ═══════════════════════════════════════════════════════════════════════════ */
  function initMemories() {
    const stage = $('#memories-stage');
    const floor = $('#polaroids');
    const scatterBtn = $('#scatter-button');
    const memories = CONFIG.memories.slice(0, 19);

    const els = memories.map((m, i) => {
      const el = document.createElement('button');
      el.className = 'polaroid';
      el.type = 'button';
      const cap = isBlank(m.caption) ? `Memory ${i + 1}` : m.caption;
      const img = document.createElement('img');
      img.src = photoSrc(m.photo, placeholderPhoto(i));
      img.alt = cap;
      img.loading = 'lazy';
      img.decoding = 'async';
      guardImage(img, placeholderPhoto(i));
      const fig = document.createElement('span');
      fig.className = 'polaroid__cap';
      fig.textContent = cap;
      el.append(img, fig);
      el.setAttribute('aria-label', `Memory ${i + 1}: ${cap}. Open it.`);
      el.addEventListener('click', () => openLightbox(i));
      floor.appendChild(el);
      return el;
    });

    // ── lightbox ───────────────────────────────────────────────────────────
    const lb = $('#lightbox');
    const lbImg = $('#lightbox-image');
    const lbCap = $('#lightbox-caption');
    let lastFocus = null;
    let lbFallback = placeholderPhoto(0);
    // One listener for the shared lightbox image, retargeted per photo.
    lbImg.addEventListener('error', () => {
      if (!lbImg.dataset.fellBack) { lbImg.dataset.fellBack = '1'; lbImg.src = lbFallback; }
    });

    function openLightbox(i) {
      const m = memories[i];
      lastFocus = document.activeElement;
      lbImg.dataset.fellBack = '';
      lbFallback = placeholderPhoto(i);
      lbImg.src = photoSrc(m.photo, lbFallback);
      const cap = isBlank(m.caption) ? `Memory ${i + 1}` : m.caption;
      lbImg.alt = cap;
      lbCap.textContent = cap;
      lb.hidden = false;
      if (gsap) {
        gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: .35, ease: 'power2.out' });
        gsap.fromTo('.lightbox__figure',
          { scale: .82, y: 30, rotate: rand(-4, 4), opacity: 0 },
          { scale: 1, y: 0, rotate: 0, opacity: 1, duration: .8, ease: 'power3.out' });
      }
      $('#lightbox-close').focus({ preventScroll: true });
      if (window.__lenis) window.__lenis.stop();
    }

    function closeLightbox() {
      if (lb.hidden) return;
      const finish = () => { lb.hidden = true; if (lastFocus) lastFocus.focus({ preventScroll: true }); };
      if (gsap) gsap.to(lb, { opacity: 0, duration: .3, ease: 'power2.in', onComplete: finish });
      else finish();
      if (window.__lenis) window.__lenis.start();
    }

    $('#lightbox-close').addEventListener('click', closeLightbox);
    $('.lightbox__backdrop').addEventListener('click', closeLightbox);
    addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

    // ── calm variant: a laid-out fan, no physics ────────────────────────────
    if (CALM || !Matter) {
      stage.classList.add('memories__stage--calm');
      const layOut = () => els.forEach(el => {
        el.style.position = 'relative';
        el.style.transform = `rotate(${rand(-6, 6).toFixed(2)}deg)`;
        el.style.transition = 'transform .6s var(--e-out)';
      });
      layOut();
      scatterBtn.addEventListener('click', layOut);
      return;
    }

    // ── physics ────────────────────────────────────────────────────────────
    const { Engine, Bodies, Composite, Body, Vector } = Matter;
    const engine = Engine.create();
    engine.gravity.y = 1.1;
    engine.positionIterations = 8;

    let W = stage.clientWidth, H = stage.clientHeight;
    const size = () => {
      const r = els[0].getBoundingClientRect();
      return { w: r.width || 128, h: r.height || 170 };
    };
    let dim = size();

    const wallOpts = { isStatic: true, restitution: .2, friction: .6 };
    let walls = [];
    function buildWalls() {
      Composite.remove(engine.world, walls);
      walls = [
        Bodies.rectangle(W / 2, H + 40, W + 400, 80, wallOpts),      // floor
        Bodies.rectangle(-40, H / 2, 80, H * 3, wallOpts),           // left
        Bodies.rectangle(W + 40, H / 2, 80, H * 3, wallOpts),        // right
      ];
      Composite.add(engine.world, walls);
    }
    buildWalls();

    const bodies = els.map((el, i) => {
      const b = Bodies.rectangle(
        rand(dim.w, W - dim.w), -rand(120, 900), dim.w, dim.h,
        { restitution: .34, friction: .42, frictionAir: .016, density: .0016, chamfer: { radius: 4 } },
      );
      Body.setAngle(b, rand(-.6, .6));
      Body.setAngularVelocity(b, rand(-.06, .06));
      el.__body = b;
      b.__el = el;
      b.__i = i;
      return b;
    });
    Composite.add(engine.world, bodies);

    function sync() {
      for (const b of bodies) {
        b.__el.style.transform =
          `translate3d(${(b.position.x - dim.w / 2).toFixed(2)}px, ${(b.position.y - dim.h / 2).toFixed(2)}px, 0) rotate(${b.angle.toFixed(4)}rad)`;
      }
    }

    // Matter is happiest at <=16.667ms. On a slow frame, run a couple of small
    // steps instead of one big one so the pile never jitters or tunnels.
    const stepPhysics = dt => {
      let left = Math.min(50, dt);
      while (left > 0) {
        const step = Math.min(16.666, left);
        Engine.update(engine, step);
        left -= step;
      }
      // Belt and braces: a photo should never be able to leave the pile, whatever
      // the solver does on a bad frame.
      for (const b of bodies) {
        if (b === drag?.body) continue;
        const bad = !Number.isFinite(b.position.x) || !Number.isFinite(b.position.y);
        if (bad || b.position.y > H + dim.h * 2 || Math.abs(b.position.x) > W + dim.w * 3) {
          Body.setPosition(b, { x: rand(dim.w, Math.max(dim.w + 1, W - dim.w)), y: -rand(80, 300) });
          Body.setVelocity(b, { x: 0, y: 0 });
          Body.setAngularVelocity(b, 0);
        }
      }
      sync();
    };

    let running = false;
    const mIO = new IntersectionObserver(entries => {
      const on = entries[0].isIntersecting;
      if (on && !running) { running = true; ticker.add(stepPhysics); }
      else if (!on && running) { running = false; ticker.remove(stepPhysics); }
    }, { threshold: 0 });
    mIO.observe(stage);

    addEventListener('resize', debounce(() => {
      W = stage.clientWidth; H = stage.clientHeight; dim = size();
      buildWalls();
      bodies.forEach(b => Body.setPosition(b, {
        x: clamp(b.position.x, dim.w, W - dim.w),
        y: clamp(b.position.y, dim.h, H - dim.h / 2),
      }));
    }, 250), { passive: true });

    // ── drag / throw / tap, with one pointer path for mouse and finger ─────
    let drag = null;
    let zTop = 10;

    // The card follows the finger exactly — no spring between the two, because a
    // stiff zero-length constraint can feed itself energy and fling a photo off
    // screen. Throw velocity comes from how fast the pointer was actually moving.
    const dragTo = p => {
      const b = drag.body;
      const grab = Vector.rotate(drag.grab, b.angle);
      const target = {
        x: clamp(p.x - grab.x, -dim.w, W + dim.w),
        y: clamp(p.y - grab.y, -H, H + dim.h),
      };
      Body.setPosition(b, target);
      Body.setVelocity(b, {
        x: clamp(target.x - drag.prev.x, -34, 34),
        y: clamp(target.y - drag.prev.y, -34, 34),
      });
      // A photo held between two fingers swings a little and then settles; it
      // doesn't pinwheel. Bleed off spin while it's being carried.
      Body.setAngularVelocity(b, clamp(b.angularVelocity * .72, -.12, .12));
      drag.prev = target;
    };

    els.forEach(el => {
      el.addEventListener('pointerdown', e => {
        if (e.button > 0) return;
        const r = stage.getBoundingClientRect();
        const b = el.__body;
        const point = { x: e.clientX - r.left, y: e.clientY - r.top };
        drag = {
          body: b, el, id: e.pointerId, moved: 0, at: performance.now(),
          start: point, prev: { x: b.position.x, y: b.position.y },
          grab: Vector.rotate(Vector.sub(point, b.position), -b.angle),
        };
        Body.setStatic(b, false);
        Body.setAngularVelocity(b, clamp(b.angularVelocity, -.3, .3));
        el.style.zIndex = String(++zTop);
        try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      });
    });

    stage.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const r = stage.getBoundingClientRect();
      const p = { x: e.clientX - r.left, y: e.clientY - r.top };
      drag.moved = Math.max(drag.moved, Math.hypot(p.x - drag.start.x, p.y - drag.start.y));
      dragTo(p);
      sync();
    });

    function endDrag(e) {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      // A short, still press means "show me this one" rather than "throw it".
      const quick = drag.moved < 8 && performance.now() - drag.at < 420;
      const el = drag.el;
      if (quick) Body.setVelocity(drag.body, { x: 0, y: 0 });
      drag = null;
      if (quick) el.click();
    }
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('pointerleave', endDrag);

    // Keyboard users get the lightbox without needing to catch anything.
    els.forEach(el => el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    }));

    function scatter() {
      bodies.forEach(b => {
        Body.setPosition(b, { x: rand(dim.w, Math.max(dim.w + 1, W - dim.w)), y: rand(-260, H * .3) });
        Body.setVelocity(b, { x: rand(-9, 9), y: rand(-14, -3) });
        Body.setAngularVelocity(b, rand(-.22, .22));
      });
    }
    scatterBtn.addEventListener('click', scatter);

    // First tumble happens when she arrives, not before.
    let dropped = false;
    const drop = () => { if (!dropped) { dropped = true; scatter(); } };
    if (ST) onceIn({ trigger: stage, start: 'top 80%' }, drop);
    else drop();
    sync();
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     beat 6 · twenty things
     ═══════════════════════════════════════════════════════════════════════════ */
  function initThings() {
    const list = $('#things-list');
    const section = $('#things');

    const items = CONFIG.things.slice(0, 20).map((t, i) => {
      const li = document.createElement('li');
      li.className = 'thing';
      const num = document.createElement('span');
      num.className = 'thing__num';
      num.setAttribute('aria-hidden', 'true');
      num.textContent = String(i + 1).padStart(2, '0');
      const txt = document.createElement('span');
      txt.className = 'thing__text';
      txt.textContent = isBlank(t) ? `Thing number ${i + 1} goes here.` : t;
      li.append(num, txt);
      list.appendChild(li);
      return li;
    });

    if (!gsap || !ST) return;

    gsap.set(items, { opacity: 0, x: -34 });
    gsap.set(items.map(li => li.firstChild), { opacity: 0, scale: .5, rotate: -14 });

    // Pin the heading briefly so the first few land with weight, then release.
    if (!CALM && !smallScreen) {
      ST.create({
        trigger: section,
        start: 'top top',
        end: '+=45%',
        pin: '.things__head',
        pinSpacing: false,
      });
    }

    items.forEach((li, i) => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: li, start: 'top 90%' },
      });
      tl.to(li, { opacity: 1, x: 0, duration: .72, ease: 'power3.out' })
        .to(li.firstChild, { opacity: .85, scale: 1, rotate: 0, duration: .6, ease: 'back.out(2)' }, '<.06');
      // The last one gets a beat of its own.
      if (i === items.length - 1) {
        tl.to(li.firstChild, { color: '#fff6ea', textShadow: '0 0 24px rgba(232,201,138,.6)', duration: .8 }, '>');
      }
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     beat 7 · the gifts
     ═══════════════════════════════════════════════════════════════════════════ */
  function initGifts() {
    const grid = $('#gifts-grid');
    const bonusEl = $('#gifts-bonus');
    const gifts = CONFIG.gifts.slice(0, 4);

    const skins = [
      { body: 'linear-gradient(160deg,#f8c6da,#e39fc2)', lid: 'linear-gradient(160deg,#ffe0ec,#f3b6d0)', ribbon: 'linear-gradient(180deg,#fff6ea,#e8c98a)' },
      { body: 'linear-gradient(160deg,#cdb4ee,#a98ada)', lid: 'linear-gradient(160deg,#e5d6fb,#c3a6ec)', ribbon: 'linear-gradient(180deg,#fff6ea,#f7bcd2)' },
      { body: 'linear-gradient(160deg,#f2dcb6,#dbbc86)', lid: 'linear-gradient(160deg,#fdefd6,#eed6a8)', ribbon: 'linear-gradient(180deg,#ffffff,#c9a6f0)' },
      { body: 'linear-gradient(160deg,#bfe3da,#95c9bd)', lid: 'linear-gradient(160deg,#ddf1eb,#b3dbd0)', ribbon: 'linear-gradient(180deg,#fff6ea,#f7bcd2)' },
    ];

    let opened = 0;
    const shakeTweens = [];

    gifts.forEach((g, i) => {
      const skin = skins[i % skins.length];
      const btn = document.createElement('button');
      btn.className = 'gift';
      btn.type = 'button';
      btn.style.setProperty('--gift-body', skin.body);
      btn.style.setProperty('--gift-lid', skin.lid);
      btn.style.setProperty('--gift-ribbon', skin.ribbon);

      const label = isBlank(g.label) ? `gift ${i + 1}` : g.label;
      btn.setAttribute('aria-label', `Unwrap: ${label}`);

      const photoHtml = g.photo !== undefined
        ? `<img class="gift__card-photo" src="${photoSrc(g.photo, GIFT_PLACEHOLDER)}" alt="${isBlank(g.text) ? 'A photograph of us' : String(g.text).replace(/"/g, '&quot;')}">`
        : '';

      btn.innerHTML = `
      <span class="gift__box">
        <span class="gift__body"></span>
        <span class="gift__ribbon-v"></span>
        <span class="gift__lid"></span>
        <span class="gift__ribbon-h"></span>
        <span class="gift__bow"></span>
      </span>
      <span class="gift__label">${label}</span>
      <span class="gift__card" role="note">
        ${photoHtml}
        <span class="gift__card-kind">${isBlank(g.kind) ? 'for you' : g.kind}</span>
        <span class="gift__card-text">${isBlank(g.text) ? 'Write something here.' : withName(g.text)}</span>
      </span>`;

      const cardImg = btn.querySelector('.gift__card-photo');
      if (cardImg) guardImage(cardImg, GIFT_PLACEHOLDER);

      const box = btn.querySelector('.gift__box');
      const lid = btn.querySelector('.gift__lid');
      const bow = btn.querySelector('.gift__bow');
      const rib = btn.querySelector('.gift__ribbon-h');
      const card = btn.querySelector('.gift__card');

      if (gsap && !CALM) {
        const shake = gsap.timeline({ paused: true, repeat: -1 })
          .to(box, { rotation: -4, duration: .1, ease: 'power1.inOut' })
          .to(box, { rotation: 4, duration: .12, ease: 'power1.inOut' })
          .to(box, { rotation: -2.5, duration: .1, ease: 'power1.inOut' })
          .to(box, { rotation: 0, duration: .14, ease: 'power1.inOut' })
          .to(box, { rotation: 0, duration: .9 });
        shakeTweens.push(shake);
        const start = () => { if (!btn.classList.contains('is-open')) shake.play(); };
        const stop = () => { shake.pause(); gsap.to(box, { rotation: 0, duration: .3, ease: 'power2.out' }); };
        btn.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') start(); });
        btn.addEventListener('pointerleave', stop);
        btn.addEventListener('focus', start);
        btn.addEventListener('blur', stop);
      }

      btn.addEventListener('click', () => {
        if (btn.classList.contains('is-open')) return;
        btn.classList.add('is-open');
        opened++;
        btn.setAttribute('aria-expanded', 'true');
        if (shakeTweens[i]) shakeTweens[i].pause();

        if (!gsap) { card.style.opacity = 1; card.style.transform = 'translate(-50%,-130%)'; checkBonus(); return; }

        const tl = gsap.timeline();
        tl.to(box, { rotation: 0, duration: .2, ease: 'power2.out' })
          .to([lid, bow, rib], {
            y: -74, rotation: () => rand(-26, 26), opacity: 0,
            duration: 1.1, ease: 'power2.out', stagger: .03,
          })
          .fromTo(card,
            { opacity: 0, y: 20, scale: .86, rotate: rand(-3, 3) },
            { opacity: 1, y: -132, scale: 1, rotate: 0, duration: 1.1, ease: 'power3.out' }, '<.15');

        if (!CALM) {
          const r = box.getBoundingClientRect();
          burst({
            particleCount: 46, spread: 62, startVelocity: 26, ticks: 130, scalar: .7, gravity: .7,
            origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight },
            disableForReducedMotion: true,
            colors: ['#f7bcd2', '#c9a6f0', '#fff6ea', '#e8c98a'],
          });
        }
        checkBonus();
      });

      grid.appendChild(btn);
    });

    function checkBonus() {
      if (opened < gifts.length) return;
      const b = CONFIG.giftBonus || {};
      bonusEl.innerHTML =
        `<span class="gifts__bonus-kind">${isBlank(b.kind) ? 'one more' : b.kind}</span>
       <span class="gifts__bonus-text">${isBlank(b.text) ? 'And one more thing I never said out loud.' : withName(b.text)}</span>`;
      bonusEl.hidden = false;
      if (gsap) {
        gsap.fromTo(bonusEl, { opacity: 0, y: 30, scale: .96 },
          { opacity: 1, y: 0, scale: 1, duration: 1.3, ease: 'power3.out' });
      }
      if (!CALM) {
        setTimeout(() => burst({
          particleCount: 120, spread: 130, startVelocity: 38, ticks: 240, scalar: 1,
          origin: { y: .62 }, disableForReducedMotion: true,
          colors: ['#e8c98a', '#fff6ea', '#f7bcd2', '#c9a6f0'],
        }), 350);
      }
    }

    if (gsap && ST) {
      gsap.from('.gift', {
        opacity: 0, y: 46, duration: 1.1, ease: 'power3.out', stagger: .1,
        scrollTrigger: { trigger: grid, start: 'top 80%' },
      });
    }
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     beat 8 · the letter
     ═══════════════════════════════════════════════════════════════════════════ */
  function initLetter() {
    const section = $('#letter');
    const sheet = $('#letter-paper');
    const envelope = $('#envelope');
    const flap = $('.envelope__flap');
    const halves = $$('.envelope__seal-half');
    const nudge = $('#envelope-nudge');
    const bodyEl = $('#letter-body');
    const skipBtn = $('#letter-skip');

    $('#letter-salutation').textContent = isBlank(CONFIG.letterSalutation)
      ? `Dear ${isBlank(CONFIG.herName) ? 'you' : CONFIG.herName},`
      : withName(CONFIG.letterSalutation);

    $('#letter-signature').textContent = isBlank(CONFIG.fromName) ? 'me' : CONFIG.fromName;

    const raw = isBlank(CONFIG.letterBody)
      ? 'This is where the letter goes.\n\nWrite it the way you would actually say it — the specific things, the small ones. That is the part she will read twice.'
      : withName(CONFIG.letterBody).replace(/\r\n/g, '\n').trim();

    const paragraphs = raw.split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
    const full = paragraphs.join('\n\n');

    // Ghost copy reserves height so typing never reflows the page.
    const ghost = document.createElement('span');
    ghost.className = 'letter__ghost';
    ghost.textContent = full;

    // Typed copy overlays the ghost with growing text + caret.
    const typedWrap = document.createElement('span');
    typedWrap.className = 'letter__typed';
    const textNode = document.createTextNode('');
    const caret = document.createElement('span');
    caret.className = 'letter__caret';
    caret.setAttribute('aria-hidden', 'true');
    typedWrap.append(textNode, caret);

    bodyEl.append(ghost, typedWrap);

    // Screen readers get the whole letter at once.
    const srCopy = document.createElement('p');
    srCopy.className = 'sr-only';
    srCopy.textContent = full;
    bodyEl.appendChild(srCopy);

    let typed = 0, typing = false, doneTyping = false, caretTween = null;

    function finish() {
      doneTyping = true;
      typing = false;
      textNode.nodeValue = full;
      skipBtn.hidden = true;
      if (caretTween) caretTween.kill();
      if (gsap) gsap.to(caret, { opacity: 0, duration: .6, ease: 'power2.out' });
      else caret.style.opacity = '0';
      if ($('.letter__flourish') && gsap) {
        const path = $('#letter-flourish-path');
        const len = path.getTotalLength();
        gsap.fromTo(path,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' });
      }
      if (ST) ST.refresh();
    }

    function type() {
      if (typing || doneTyping) return;
      typing = true;
      skipBtn.hidden = false;
      if (gsap) caretTween = gsap.to(caret, { opacity: 0, duration: .5, repeat: -1, yoyo: true, ease: 'steps(1)' });

      const speed = Math.max(6, CONFIG.tuning.typeSpeedMs);
      let acc = 0;
      const job = dt => {
        if (!typing) { ticker.remove(job); return; }
        acc += dt;
        while (acc >= speed && typed < full.length) {
          const ch = full[typed];
          acc -= speed * (/[.!?]/.test(ch) ? 9 : /[,;:]/.test(ch) ? 4 : ch === '\n' ? 7 : 1);
          typed++;
        }
        textNode.nodeValue = full.slice(0, typed);
        if (typed >= full.length) { ticker.remove(job); finish(); }
      };
      ticker.add(job);
    }

    skipBtn.addEventListener('click', () => { typing = false; finish(); });

    let opened = false;
    function openEnvelope() {
      if (opened) return;
      opened = true;

      if (!gsap) {
        sheet.style.opacity = '1';
        sheet.style.transform = 'none';
        envelope.style.opacity = '0';
        envelope.style.visibility = 'hidden';
        type();
        return;
      }

      const tl = gsap.timeline({ onComplete: type });
      // Crack the seal
      tl.to(halves[0], { xPercent: -70, rotation: -50, opacity: 0, duration: .9, ease: 'power3.out' })
        .to(halves[1], { xPercent: 70, rotation: 50, opacity: 0, duration: .9, ease: 'power3.out' }, '<')
        .to(nudge, { opacity: 0, duration: .4 }, '<')
        // Flip the flap
        .to(flap, { rotationX: -172, duration: 1.4, ease: 'power2.inOut', transformOrigin: '50% 0%' }, '<.15')
        // Fade the whole envelope overlay out of the way. autoAlpha also flips
        // visibility, so it stops intercepting clicks on the letter beneath.
        .to(envelope, { autoAlpha: 0, duration: .8, ease: 'power2.out' }, '<.7')
        // Reveal the sheet
        .to(sheet, {
          opacity: 1, scale: 1, y: '0%',
          duration: 1.6, ease: 'power3.out',
        }, '<.3');

      if (!CALM) {
        gsap.to(sheet, { y: '-1.5%', duration: 4.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 3.2 });
      }
    }

    if (ST) onceIn({ trigger: section, start: 'top 58%' }, openEnvelope);
    else openEnvelope();

    section.addEventListener('click', openEnvelope, { once: true });
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     beat 9 · make a wish
     ═══════════════════════════════════════════════════════════════════════════ */
  function initWish() {
    const section = $('#wish');
    const skyBox = $('#wish-sky');
    const star = $('#shooting-star');
    const bloom = $('#wish-bloom');
    const panel = $('#wish-panel');
    const finalEl = $('#wish-final');
    const fallback = $('#wish-fallback');
    const form = $('#wish-form');
    const input = $('#wish-input');
    const keptEl = $('#wish-kept');
    const balloonHost = $('#balloons');
    const lanternHost = $('#lanterns');

    finalEl.textContent = isBlank(CONFIG.wishLine) ? 'Twenty looks good on you.' : withName(CONFIG.wishLine);

    let wished = false;
    let loop = null;

    function flyStar() {
      if (!gsap || CALM) { gsap && gsap.set(star, { opacity: 1, x: 40, y: 40 }); return; }
      let y0 = 0, drop = 0;
      // Function-based values are re-read on invalidate, so each pass takes a
      // fresh arc instead of looping like a GIF.
      const reroll = () => {
        const h = skyBox.clientHeight || 260;
        y0 = rand(h * .08, h * .5);
        drop = h * rand(.28, .5);
      };
      reroll();
      loop = gsap.timeline({
        repeat: -1,
        repeatDelay: rand(1.4, 3),
        onRepeat() { reroll(); this.invalidate(); },
      });
      loop.fromTo(star,
        { x: -110, y: () => y0, opacity: 0, rotate: 16, scale: () => rand(.8, 1.15) },
        {
          x: () => (skyBox.clientWidth || 600) + 110, y: () => y0 + drop, opacity: 1,
          duration: rand(2.6, 3.6), ease: 'none'
        })
        .to(star, { opacity: 0, duration: .5 }, '>-.6');
    }

    function makeWish() {
      if (wished) return;
      wished = true;
      if (loop) loop.kill();

      panel.hidden = false;
      fallback.hidden = true;

      if (gsap) {
        gsap.to(star, { opacity: 0, scale: 2.4, duration: .5, ease: 'power2.out' });
        gsap.fromTo(bloom, { opacity: 0, scale: .2 },
          { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' });
        gsap.to(bloom, { opacity: 0, scale: 1.9, duration: 2.4, ease: 'power2.inOut', delay: .9 });
        gsap.fromTo(panel, { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 1.4, delay: .5, ease: 'power3.out' });
      } else { bloom.style.opacity = '0'; }

      $('#wish-lede').textContent = 'Caught it.';
      settle();
    }

    star.addEventListener('click', makeWish);
    fallback.addEventListener('click', makeWish);

    // ── the wish she writes stays on her device, and comes back as a lantern ──
    const savedWish = store.get('wish');
    if (savedWish) {
      keptEl.textContent = `${isBlank(CONFIG.wishKeptNote) ? 'Your wish is still up there.' : CONFIG.wishKeptNote} “${savedWish}”`;
      keptEl.hidden = false;
      input.value = savedWish;
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v) return;
      store.set('wish', v);
      keptEl.textContent = `${isBlank(CONFIG.wishKeptNote) ? 'Your wish is still up there.' : CONFIG.wishKeptNote} “${v}”`;
      keptEl.hidden = false;
      releaseLantern(v);
      input.blur();
      if (!CALM) {
        burst({
          particleCount: 60, spread: 120, startVelocity: 26, ticks: 200, scalar: .8, gravity: .4,
          origin: { y: .8 }, disableForReducedMotion: true,
          colors: ['#e8c98a', '#fff6ea', '#f7bcd2'],
        });
      }
    });

    function releaseLantern(text) {
      const el = document.createElement('div');
      el.className = 'lantern';
      el.innerHTML = `<span>${text.replace(/</g, '&lt;').slice(0, 90)}</span>`;
      el.style.left = `${rand(18, 74)}%`;
      lanternHost.appendChild(el);
      if (!gsap) { el.style.transform = 'translateY(-120vh)'; return; }
      gsap.to(el, {
        y: -(innerHeight * 1.3), x: rand(-70, 70), rotate: rand(-8, 8),
        duration: rand(26, 34), ease: 'none',
        onComplete: () => el.remove(),
      });
      gsap.to(el, { opacity: 0, duration: 6, delay: 20 });
    }

    // ── the resting state: balloons, drifting up, forever, cheaply ─────────
    const BALLOON_COLORS = ['#f7bcd2', '#c9a6f0', '#e8c98a', '#c2e7de', '#fbdae6'];
    function balloon() {
      if (document.hidden) return;
      if (balloonHost.childElementCount > 12) return;
      const el = document.createElement('div');
      el.className = 'balloon';
      const c = pick(BALLOON_COLORS);
      el.innerHTML =
        `<svg viewBox="0 0 60 88" aria-hidden="true">
         <ellipse cx="30" cy="30" rx="26" ry="30" fill="${c}" opacity=".82"/>
         <ellipse cx="21" cy="20" rx="7" ry="10" fill="#fff" opacity=".35"/>
         <path d="M30 60l-4 6h8z" fill="${c}"/>
         <path d="M30 66c6 8-6 12 0 20" stroke="rgba(255,246,234,.4)" stroke-width="1.2" fill="none"/>
       </svg>`;
      el.style.left = `${rand(2, 92)}%`;
      balloonHost.appendChild(el);

      if (!gsap) { el.remove(); return; }
      const dur = rand(18, 30);
      gsap.to(el, { y: -(innerHeight + 320), duration: dur, ease: 'none', onComplete: () => el.remove() });
      gsap.to(el, { x: rand(-60, 60), rotate: rand(-14, 14), duration: dur / 2, yoyo: true, repeat: 1, ease: 'sine.inOut' });
    }

    let settled = false;
    function settle() {
      if (settled) return;
      settled = true;
      if (!CALM) {
        burst({
          particleCount: 160, spread: 160, startVelocity: 42, ticks: 300, scalar: 1.1,
          origin: { y: .55 }, disableForReducedMotion: true,
          colors: ['#f7bcd2', '#c9a6f0', '#fff6ea', '#e8c98a', '#c2e7de'],
        });
        for (let i = 0; i < 5; i++) setTimeout(balloon, i * 700);
        setInterval(balloon, 3400);
      }
      if (savedWish) releaseLantern(savedWish);
    }

    if (ST) {
      onceIn({ trigger: section, start: 'top 60%' }, flyStar);
      gsap && gsap.from([finalEl.parentElement, skyBox], {
        opacity: 0, y: 40, duration: 1.4, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 70%' },
      });
    } else flyStar();
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     the tab title, when she looks away
     ═══════════════════════════════════════════════════════════════════════════ */
  function initTitle() {
    const home = isBlank(CONFIG.title) ? document.title : CONFIG.title;
    const away = isBlank(CONFIG.titleAway) ? '✦ come back' : CONFIG.titleAway;
    let t = null;
    document.addEventListener('visibilitychange', () => {
      clearTimeout(t);
      if (document.hidden) document.title = away;
      else t = setTimeout(() => { document.title = home; }, 400);
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     the surprise: hold anywhere on the finished page and it snows petals of
     her name. Also reachable from the keyboard, because it should be.
     ═══════════════════════════════════════════════════════════════════════════ */
  function initSecret() {
    let timer = null, used = 0;

    const rain = () => {
      if (used > 3) return;
      used++;
      const name = isBlank(CONFIG.herName) ? '♥' : CONFIG.herName;
      const host = document.createElement('div');
      host.setAttribute('aria-hidden', 'true');
      host.style.cssText = 'position:fixed;inset:0;z-index:95;pointer-events:none;overflow:hidden';
      document.body.appendChild(host);

      const n = CALM ? 8 : 22;
      for (let i = 0; i < n; i++) {
        const s = document.createElement('span');
        s.textContent = name;
        s.style.cssText =
          `position:absolute;left:${rand(-2, 98)}%;top:-8%;font-family:var(--font-hand);` +
          `font-size:${rand(14, 34)}px;color:rgba(255,246,234,${rand(.25, .7)});white-space:nowrap;will-change:transform`;
        host.appendChild(s);
        if (!gsap) continue;
        gsap.to(s, {
          y: innerHeight * 1.15, x: rand(-90, 90), rotate: rand(-160, 160),
          duration: rand(5, 10), delay: rand(0, 1.4), ease: 'none',
        });
        gsap.to(s, { opacity: 0, duration: 2.4, delay: rand(3.4, 7) });
      }
      setTimeout(() => host.remove(), 12000);
      if (!CALM) {
        burst({
          particleCount: 40, spread: 360, startVelocity: 14, ticks: 180, scalar: .6, gravity: .3,
          origin: { y: .35 }, disableForReducedMotion: true,
          colors: ['#fbdae6', '#ded0fb', '#fff6ea'],
        });
      }
    };

    const down = e => {
      if (document.body.classList.contains('is-locked')) return;
      if (e.target.closest('button, a, input, .polaroid, .memories__stage')) return;
      timer = setTimeout(rain, 1100);
    };
    const up = () => clearTimeout(timer);

    addEventListener('pointerdown', down, { passive: true });
    addEventListener('pointerup', up, { passive: true });
    addEventListener('pointercancel', up, { passive: true });
    addEventListener('scroll', up, { passive: true });

    // Keyboard equivalent, quietly announced in the footer.
    addEventListener('keydown', e => {
      const el = document.activeElement;
      if (e.key.toLowerCase() === 'h' && !e.metaKey && !e.ctrlKey && !e.altKey &&
        !(el && /^(INPUT|TEXTAREA)$/.test(el.tagName))) rain();
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     boot
     ═══════════════════════════════════════════════════════════════════════════ */
  function boot() {
    buildReveal();
    initTitle();
    sound.init();
    sky.init();
    initComet();

    // Smooth scrolling, wired to GSAP's ticker so ScrollTrigger stays in step.
    let lenis = null;
    if (LenisC && !CALM) {
      lenis = new LenisC({
        duration: 1.35,
        easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.6,
      });
      window.__lenis = lenis;
      if (gsap) {
        gsap.ticker.add(time => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);
        if (ST) lenis.on('scroll', ST.update);
      } else {
        const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }

    const updateRail = initConstellation();
    initTints();
    initLife();
    initCake();
    initMemories();
    initThings();
    initGifts();
    initLetter();
    initWish();
    initTilt();
    initMagnetic();
    initSecret();

    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      sky.setScroll(y);
      const max = document.documentElement.scrollHeight - innerHeight;
      updateRail(max > 0 ? clamp(y / max, 0, 1) : 0);
    };
    addEventListener('scroll', onScroll, { passive: true });
    if (lenis) lenis.on('scroll', onScroll);
    onScroll();

    // Locked until she opens it; scroll position pinned to the top meanwhile.
    window.scrollTo(0, 0);
    initGate(() => {
      playReveal();
      if (ST) ST.refresh();
    });

    // If the OS setting changes mid-visit, the honest thing is a clean reload.
    motionQuery.addEventListener?.('change', () => location.reload());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else boot();

})();
