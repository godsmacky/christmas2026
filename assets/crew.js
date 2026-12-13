/* ============================================================
   The crew: face photos dressed as Santa, elves and reindeer,
   walking around the North Pole, flying the sleigh, and more.
   crop = [x, y, width, height] of the face as fractions of the photo.
   Fill in name / role / note / lines to personalise each one.
   ============================================================ */
const CREW = [
  { img:'assets/crew/p1.png',   crop:[.12,.12,.80,.80], costume:'santa',    skin:'#b98258', name:'Sandy',  role:'Free advice', note:'(whether you ask or not)',
    lines:['Ho ho ho! Free advice, anyone? 🎅', 'Have you been good this year? 👀', 'My advice: have seconds!', 'I have opinions. Ask me!'] },
  { img:'assets/crew/p2.png',   crop:[.15,.07,.72,.80], costume:'elf',      skin:'#c99474', name:'Yoshna', role:'Games',       note:'(no cheating… mostly)',
    lines:['Games at 4! 🎲', 'I never cheat… often 😇', 'Ready to lose? 😏', 'Rules are more like guidelines'] },
  { img:'assets/crew/p4.png',   crop:[.10,.01,.78,.95], costume:'elf',      skin:'#a8714e', name:'Alvina', role:'Karaoke',     note:'(earplugs optional)',
    lines:['Mic check! 🎤', 'Karaoke later? 🎶', 'Earplugs at the door 😅', 'All I want for Christmas is… the mic'] },
  { img:'assets/crew/p5.png',   crop:[.13,.17,.75,.68], costume:'elf',      skin:'#c08865', name:'Mala',   role:'Food',        note:'(come hungry!)',
    lines:['Come hungry! 🍛', 'Who wants seconds?', 'Dinner is nearly ready!', 'Save room for dessert 🍰'] },
  { img:'assets/crew/p3.webp',  crop:[.10,.25,.68,.65], costume:'elf',      skin:'#c99070', name:'Inaaya', role:'Chaos',       note:'',
    lines:['CHAOS TIME! 😈', 'Catch me if you can!', 'Is it present time yet? 🎁', 'Merry Christmas! 🎄'] },
  { img:'assets/crew/dog1.png', crop:[.12,.34,.76,.64], costume:'reindeer', name:'Bella',  role:'Welcome committee', note:'',
    lines:['Woof! Welcome! 🐾', 'Belly rubs at the door please', 'Golden fur, free with every hug 💛'] },
  { img:'assets/crew/dog2.png', crop:[.19,.36,.62,.64], costume:'reindeer', name:'Simba',  role:'Welcome committee', note:'',
    hatY:'-50%', face:'brightness(1.2) saturate(1.1)',
    lines:['Did someone say snacks? 🍖', 'Woof! I am on the welcome committee', 'Hugs come with fur 💛'] },
];
const LINES = {
  santa:    ['Ho ho ho! 🎅', 'Free advice: have seconds', 'Have you been good? 👀', 'See you on the 24th!', 'Who ate my cookies?'],
  elf:      ['Merry Christmas! 🎄', 'Karaoke later? 🎤', 'Who\'s hungry? 🍗', 'No peeking at presents!', 'Games at 4! 🎲', 'Jingle all the way!', 'Bring your appetite!'],
  reindeer: ['Woof! 🐾', 'Belly rubs at the door', 'Golden fur, free with every hug 💛', 'Did someone say snacks?', 'I\'m on the welcome committee!'],
};
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const sound = k => { if (typeof Music !== 'undefined' && Music.ding) Music.ding(k); };

/* ---------- Cartoon parts (limbs are separate groups so they can move) ---------- */
const SVG = {
  santaHat: `<svg viewBox="0 0 200 130"><path d="M22 112 C 30 60, 70 14, 128 10 C 160 8, 182 30, 186 64 L 168 70 C 160 46, 146 38, 132 40 C 150 60, 160 86, 170 112 Z" fill="#c8202a"/><path d="M60 40 C 90 22, 120 18, 140 26" stroke="#e8424a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/><rect x="10" y="100" width="172" height="28" rx="14" fill="#fff"/><circle cx="182" cy="70" r="16" fill="#fff"/></svg>`,
  elfHat: `<svg viewBox="0 0 200 150"><path d="M28 128 C 40 80, 70 40, 120 18 C 140 10, 166 14, 186 30 C 168 28, 150 34, 140 48 C 150 76, 160 104, 170 128 Z" fill="#1f7a3e"/><path d="M60 92 C 80 60, 104 40, 128 30" stroke="#2f9a55" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M18 120 H182 V146 H18 Z" fill="#d22b34"/><path d="M18 120 l14 13 l14 -13 l14 13 l14 -13 l14 13 l14 -13 l14 13 l14 -13 l14 13 l14 -13 l14 13 l12 -13" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><circle cx="188" cy="32" r="11" fill="#f1c84b" stroke="#b8902a" stroke-width="2"/><circle cx="188" cy="36" r="2.4" fill="#6b4c10"/></svg>`,
  antlers: `<svg viewBox="0 0 240 120" fill="none" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M86 112 C 70 80, 60 60, 30 40 M60 64 C 50 44, 52 26, 60 12 M44 50 C 26 52, 14 44, 8 30"/><path d="M154 112 C 170 80, 180 60, 210 40 M180 64 C 190 44, 188 26, 180 12 M196 50 C 214 52, 226 44, 232 30"/><circle cx="30" cy="40" r="7" fill="#e33" stroke="none"/><circle cx="210" cy="40" r="7" fill="#2a8" stroke="none"/><circle cx="60" cy="12" r="6" fill="#f1c84b" stroke="none"/><circle cx="180" cy="12" r="6" fill="#f1c84b" stroke="none"/></svg>`,
  elfEars: s => `<svg viewBox="0 0 200 80" preserveAspectRatio="none"><path d="M44 30 L2 8 L36 62 Z" fill="${s}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><path d="M156 30 L198 8 L164 62 Z" fill="${s}" stroke="rgba(0,0,0,.25)" stroke-width="2"/></svg>`,
  santaBody: `<svg class="body" viewBox="0 0 200 200" overflow="visible">
    <g class="leg leg-l" style="transform-origin:72px 160px"><rect x="52" y="158" width="40" height="30" fill="#b51b24"/><path d="M46 186 h50 v14 h-62 c0 -8 4 -14 12 -14z" fill="#1d1d1d"/></g>
    <g class="leg leg-r" style="transform-origin:128px 160px"><rect x="108" y="158" width="40" height="30" fill="#b51b24"/><path d="M104 186 h50 c8 0 12 6 12 14 h-62z" fill="#1d1d1d"/></g>
    <g class="arm arm-l" style="transform-origin:40px 46px"><path d="M40 46 L12 124" stroke="#c8202a" stroke-width="26" stroke-linecap="round"/><rect x="-2" y="118" width="28" height="12" rx="6" fill="#fff" transform="rotate(-18 12 124)"/><circle cx="9" cy="138" r="12" fill="#222"/></g>
    <g class="arm arm-r" style="transform-origin:160px 46px"><path d="M160 46 L188 124" stroke="#c8202a" stroke-width="26" stroke-linecap="round"/><rect x="174" y="118" width="28" height="12" rx="6" fill="#fff" transform="rotate(18 188 124)"/><circle cx="191" cy="138" r="12" fill="#222"/></g>
    <path d="M58 18 C 34 22, 26 40, 24 60 L 20 160 C 20 166, 24 170, 30 170 H 170 C 176 170, 180 166, 180 160 L 176 60 C 174 40, 166 22, 142 18 Z" fill="#c8202a"/><rect x="90" y="18" width="20" height="148" fill="#fff"/><rect x="18" y="152" width="164" height="20" rx="10" fill="#fff"/><rect x="21" y="98" width="158" height="20" fill="#1d1d1d"/><rect x="84" y="94" width="32" height="28" rx="4" fill="none" stroke="#f1c84b" stroke-width="6"/><ellipse cx="100" cy="20" rx="56" ry="14" fill="#fff"/></svg>`,
  elfBody: s => `<svg class="body" viewBox="0 0 200 200" overflow="visible">
    <g class="leg leg-l" style="transform-origin:80px 150px"><rect x="70" y="148" width="20" height="38" fill="#fff"/><path d="M70 156h20M70 168h20M70 180h20" stroke="#d22b34" stroke-width="6"/><path d="M68 184 h24 v10 h-30 c-10 0 -16 -6 -16 -14 c4 4 12 4 22 4z" fill="#1f7a3e"/><circle cx="46" cy="180" r="5" fill="#f1c84b"/></g>
    <g class="leg leg-r" style="transform-origin:120px 150px"><rect x="110" y="148" width="20" height="38" fill="#fff"/><path d="M110 156h20M110 168h20M110 180h20" stroke="#d22b34" stroke-width="6"/><path d="M108 184 h24 c10 0 18 0 22 -4 c0 8 -6 14 -16 14 h-30z" fill="#1f7a3e"/><circle cx="154" cy="180" r="5" fill="#f1c84b"/></g>
    <g class="arm arm-l" style="transform-origin:50px 48px"><path d="M50 48 L22 116" stroke="#1f7a3e" stroke-width="22" stroke-linecap="round"/><rect x="10" y="110" width="24" height="10" rx="5" fill="#d22b34" transform="rotate(-22 22 115)"/><circle cx="20" cy="130" r="10" fill="${s}"/></g>
    <g class="arm arm-r" style="transform-origin:150px 48px"><path d="M150 48 L178 116" stroke="#1f7a3e" stroke-width="22" stroke-linecap="round"/><rect x="166" y="110" width="24" height="10" rx="5" fill="#d22b34" transform="rotate(22 178 115)"/><circle cx="180" cy="130" r="10" fill="${s}"/></g>
    <path d="M62 18 C 40 24, 36 40, 34 56 L 24 150 l14 10 l14 -10 l14 10 l14 -10 l14 10 l12 -10 l12 10 l14 -10 l14 10 l14 -10 l14 10 L 166 56 C 164 40, 160 24, 138 18 Z" fill="#1f7a3e"/><rect x="31" y="96" width="138" height="16" fill="#d22b34"/><rect x="88" y="92" width="24" height="24" rx="3" fill="none" stroke="#f1c84b" stroke-width="5"/><path d="M52 16 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 v-4 H52z" fill="#d22b34"/><circle cx="100" cy="60" r="5" fill="#f1c84b"/><circle cx="100" cy="78" r="5" fill="#f1c84b"/></svg>`,
  reindeerBody: `<svg class="body" viewBox="0 0 200 170" overflow="visible">
    <path class="tail" d="M156 112 c 18 -6 26 -20 22 -30 c -10 4 -18 14 -22 22z" fill="#e8cfa6" style="transform-origin:156px 110px"/>
    <g class="leg leg-l" style="transform-origin:69px 140px"><rect x="54" y="136" width="30" height="28" rx="8" fill="#9a6a3c"/><rect x="52" y="156" width="34" height="14" rx="5" fill="#3b2a1c"/></g>
    <g class="leg leg-r" style="transform-origin:131px 140px"><rect x="116" y="136" width="30" height="28" rx="8" fill="#9a6a3c"/><rect x="114" y="156" width="34" height="14" rx="5" fill="#3b2a1c"/></g>
    <path d="M40 40 C 30 70, 30 110, 44 150 H 156 C 170 110, 170 70, 160 40 C 140 26, 60 26, 40 40 Z" fill="#9a6a3c"/><ellipse cx="100" cy="104" rx="38" ry="44" fill="#e8cfa6"/><path d="M40 34 C 70 52, 130 52, 160 34 L 162 50 C 130 68, 70 68, 38 50 Z" fill="#d22b34"/><circle cx="100" cy="66" r="11" fill="#f1c84b" stroke="#b8902a" stroke-width="2"/><path d="M93 68 h14" stroke="#6b4c10" stroke-width="2.5"/></svg>`,
  sleigh: `<svg viewBox="0 0 160 100" overflow="visible"><path d="M36 72 V86 M124 72 V86" stroke="#d4a838" stroke-width="5"/><path d="M8 86 H 140 C 158 86, 162 70, 150 64" stroke="#f1c84b" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M4 14 C 2 56, 28 74, 60 74 H 128 C 148 74, 156 60, 152 40 C 132 48, 104 48, 84 42 L 34 42 C 18 42, 8 30, 4 14 Z" fill="#c8202a"/><path d="M4 14 C 2 56, 28 74, 60 74 H 128 C 148 74, 156 60, 152 40" stroke="#f1c84b" stroke-width="4" fill="none"/><path d="M40 58 c 10 -10 22 -10 30 0 c 8 -10 20 -10 30 0" stroke="#f1c84b" stroke-width="3" fill="none"/><circle cx="70" cy="58" r="4" fill="#f1c84b"/></svg>`,
};

/* ---------- Building a character ---------- */
const imgCache = {};
function cropFace(el, c) {
  const apply = im => {
    const [x, y, w, h] = c.crop;
    el.style.backgroundImage = `url("${c.img}")`;
    el.style.backgroundSize = (100 / w) + '% auto';
    el.style.backgroundPosition = `${x / (1 - w) * 100}% ${y / (1 - h) * 100}%`;
    el.style.aspectRatio = `${w * im.naturalWidth} / ${h * im.naturalHeight}`;
  };
  let im = imgCache[c.img];
  if (!im) { im = imgCache[c.img] = new Image(); im.src = c.img; }
  if (im.complete && im.naturalWidth) apply(im); else im.addEventListener('load', () => apply(im));
}
function makeFig(c) {
  const f = document.createElement('div');
  f.className = 'fig ' + c.costume;
  const s = c.skin || '#c08865';
  const hat = c.costume === 'santa' ? SVG.santaHat : c.costume === 'elf' ? SVG.elfHat : SVG.antlers;
  const body = c.costume === 'santa' ? SVG.santaBody : c.costume === 'elf' ? SVG.elfBody(s) : SVG.reindeerBody;
  const ears = c.costume === 'elf' ? `<div class="ears">${SVG.elfEars(s)}</div>` : '';
  f.innerHTML = `<div class="head"><div class="hat">${hat}</div>${ears}<div class="face"></div></div>${body}`;
  cropFace(f.querySelector('.face'), c);
  if (c.hatY) f.style.setProperty('--hat-y', c.hatY);
  if (c.face) f.querySelector('.face').style.filter = c.face;
  return f;
}
const kindName = c => c.costume === 'santa' ? 'Santa' : c.costume === 'elf' ? 'Elf' : 'Reindeer';
const linesFor = c => (c.lines && c.lines.length ? c.lines : LINES[c.costume]);
function flash(el, cls, ms) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); clearTimeout(el['_' + cls]); el['_' + cls] = setTimeout(() => el.classList.remove(cls), ms); }

/* ---------- Crew cards (the Festive Rundown) ---------- */
(function buildCrew() {
  const root = document.getElementById('crew'); if (!root) return;
  CREW.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'char ' + c.costume + (c.costume === 'santa' ? ' big' : '');
    b.setAttribute('aria-label', [c.name, kindName(c), c.role].filter(Boolean).join(', '));
    const sway = document.createElement('div'); sway.className = 'sway'; sway.appendChild(makeFig(c)); b.appendChild(sway);
    const tag = document.createElement('div'); tag.className = 'tag';
    tag.innerHTML = `<b>${c.role || kindName(c)}</b>` + (c.name ? `<span class="nm">${c.name}</span>` : `<span class="nm who">Who's this?</span>`) + (c.note ? `<em>${c.note}</em>` : '');
    b.appendChild(tag);
    b.style.transitionDelay = (1.1 + i * .12) + 's';
    b.addEventListener('click', () => { flash(b, 'jump', 700); flash(b, 'waving', 1600); sound(c.costume); });
    root.appendChild(b);
    // every so often, someone waves
    if (!REDUCED) setInterval(() => { if (Math.random() < .35) flash(b, 'waving', 1600); }, rand(3500, 6000));
  });
})();

/* ---------- North Pole stage: the crew wander, chat and hop ---------- */
(function buildStage() {
  const st = document.getElementById('stage'); if (!st) return;
  const layer = st.querySelector('.actors');

  // falling snow + twinkling stars + roof lights
  const fx = st.querySelector('.stage-fx');
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('i'); s.className = 'flake';
    s.style.left = rand(0, 100) + '%'; s.style.animationDuration = rand(5, 10) + 's'; s.style.animationDelay = -rand(0, 10) + 's';
    s.style.width = s.style.height = rand(2, 5) + 'px'; s.style.setProperty('--drift', rand(-30, 30) + 'px');
    fx.appendChild(s);
  }
  const lights = st.querySelector('.roof-lights');
  if (lights) {
    const cols = ['#ff4d4d', '#ffd34d', '#4dff88', '#4dc3ff'];
    let html = '';
    for (let i = 0; i <= 10; i++) {
      const t = i / 10, x = 252 + t * 55, y = 168 - t * 40, x2 = 307 + t * 55, y2 = 128 + t * 40;
      html += `<circle cx="${x}" cy="${y}" r="2.6" fill="${cols[i % 4]}" class="bulb" style="animation-delay:${-i * .3}s"/>`;
      if (i) html += `<circle cx="${x2}" cy="${y2}" r="2.6" fill="${cols[(i + 2) % 4]}" class="bulb" style="animation-delay:${-i * .37}s"/>`;
    }
    lights.innerHTML = html;
  }

  const actors = CREW.map((c, i) => {
    const a = document.createElement('button');
    a.className = 'actor ' + c.costume;
    a.setAttribute('aria-label', 'Tap ' + (c.name || kindName(c)) + ' to say hello');
    const bob = document.createElement('div'); bob.className = 'bob'; bob.appendChild(makeFig(c)); a.appendChild(bob);
    const bub = document.createElement('div'); bub.className = 'bubble'; a.appendChild(bub);
    const lane = [2, 9, 5, 12, 7, 3, 10][i % 7];          // % from the bottom: lower lanes are nearer
    a.style.bottom = lane + '%'; a.style.zIndex = 50 - lane;
    a.style.setProperty('--scale', (1.06 - lane * .012).toFixed(3));
    layer.appendChild(a);
    const s = { el: a, bob, bub, c, x: (i + .5) / CREW.length, target: Math.random(), pause: rand(.5, 3),
      speed: c.costume === 'reindeer' ? rand(.16, .22) : c.costume === 'santa' ? .07 : rand(.08, .11), w: 0, dir: 1 };
    a.addEventListener('click', () => { s.pause = 2.6; a.classList.remove('walking'); flash(a, 'jump', 700); flash(a, 'waving', 1600); say(s); sound(c.costume); });
    return s;
  });

  let W = 0;
  const measure = () => { W = st.clientWidth; st.style.setProperty('--h', st.clientHeight + 'px'); actors.forEach(s => s.w = s.el.offsetWidth); };
  measure(); addEventListener('resize', measure);

  function say(s, text) {
    const b = s.bub; b.textContent = text || pick(linesFor(s.c));
    b.style.left = '50%'; b.classList.add('on');
    // keep the bubble inside the stage
    requestAnimationFrame(() => {
      const r = b.getBoundingClientRect(), sr = st.getBoundingClientRect(); let shift = 0;
      if (r.left < sr.left + 6) shift = sr.left + 6 - r.left; else if (r.right > sr.right - 6) shift = sr.right - 6 - r.right;
      b.style.left = `calc(50% + ${shift}px)`;
    });
    clearTimeout(s.sayT); s.sayT = setTimeout(() => b.classList.remove("on"), 2300);
  }
  function idleAct(s) {
    const r = Math.random();
    if (r < .45) { say(s); flash(s.el, 'waving', 1600); }
    else if (r < .7) flash(s.el, 'jump', 700);
    else if (r < .85) flash(s.el, 'waving', 1600);
  }

  if (REDUCED) { actors.forEach(s => s.el.style.transform = `translate3d(${s.x * (W - s.w)}px,0,0)`); return; }

  let running = false, last = 0;
  function frame(t) {
    if (!running) return;
    const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
    for (const s of actors) {
      if (s.pause > 0) {
        s.pause -= dt;
        if (s.pause <= 0) { s.target = Math.random(); }
      } else {
        const d = s.target - s.x, step = s.speed * dt;
        if (Math.abs(d) <= step) { s.x = s.target; s.pause = rand(1.2, 4); s.el.classList.remove('walking'); if (Math.random() < .5) idleAct(s); }
        else {
          s.x += Math.sign(d) * step;
          if (!s.el.classList.contains('walking')) s.el.classList.add('walking');
          if (Math.sign(d) !== s.dir) { s.dir = Math.sign(d); s.el.style.setProperty('--lean', (s.dir * 4) + 'deg'); }
        }
      }
      s.el.style.transform = `translate3d(${(s.x * (W - s.w)).toFixed(1)}px,0,0)`;
    }
    requestAnimationFrame(frame);
  }
  const start = () => { if (!running && !document.hidden) { running = true; last = 0; measure(); requestAnimationFrame(frame); } };
  const stop = () => { running = false; };
  new IntersectionObserver(es => es[0].isIntersecting ? start() : stop(), { threshold: .05 }).observe(st);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  // say hello once the scene first comes into view
  let greeted = false;
  new IntersectionObserver(es => {
    if (es[0].isIntersecting && !greeted) { greeted = true; actors.forEach((s, i) => setTimeout(() => say(s, i === 0 ? "Ho ho ho! Welcome! 🎅" : undefined), 400 + i * 1500)); }
  }, { threshold: .5 }).observe(st);
})();

/* ---------- Santa's sleigh, pulled by the reindeer-dogs, flies across the screen ---------- */
(function sleighFlights() {
  if (REDUCED) return;
  const santa = CREW.find(c => c.costume === 'santa'), deer = CREW.filter(c => c.costume === 'reindeer');
  if (!santa) return;
  const fly = document.createElement('div'); fly.className = 'sleigh-fly'; fly.setAttribute('aria-hidden', 'true');
  const sl = document.createElement('div'); sl.className = 'sleigh';
  const rider = document.createElement('div'); rider.className = 'rider'; rider.appendChild(makeFig(santa));
  sl.appendChild(rider); sl.insertAdjacentHTML('beforeend', SVG.sleigh);
  fly.appendChild(sl);
  fly.insertAdjacentHTML('beforeend', '<div class="reins"></div>');
  deer.forEach((d, i) => { const w = document.createElement('div'); w.className = 'deer d' + (i + 1); w.appendChild(makeFig(d)); fly.appendChild(w); });
  document.body.appendChild(fly);

  let flying = false;
  function go() {
    if (flying || document.hidden) return schedule();
    flying = true;
    const Wv = innerWidth, Hv = innerHeight, fw = fly.offsetWidth, fh = fly.offsetHeight;
    const y0 = Hv * rand(.1, .32), dur = rand(7500, 9500), t0 = performance.now();
    let lastTrail = 0;
    sound('santa');
    (function step(t) {
      const p = (t - t0) / dur;
      if (p >= 1) { fly.style.transform = 'translate3d(-120vw,0,0)'; flying = false; return schedule(); }
      const x = -fw + (Wv + fw * 1.2) * p, y = y0 + Math.sin(p * Math.PI * 3) * 22 - p * 40, rot = Math.cos(p * Math.PI * 3) * 4 - 3;
      fly.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot}deg)`;
      if (t - lastTrail > 55) { lastTrail = t; trail(x + fw * .04, y + fh * .7); }
      requestAnimationFrame(step);
    })(t0);
  }
  function trail(x, y) {
    const s = document.createElement('span'); s.className = 'trail'; s.textContent = Math.random() < .5 ? '✦' : '•';
    s.style.left = x + rand(-6, 6) + 'px'; s.style.top = y + rand(-8, 8) + 'px'; s.style.fontSize = rand(8, 16) + 'px';
    document.body.appendChild(s); s.addEventListener('animationend', () => s.remove());
  }
  let timer;
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(go, ms || rand(16000, 26000)); }
  addEventListener('invite:open', () => schedule(3200));
})();

/* ---------- Confetti when the envelope opens ---------- */
function confetti(x, y) {
  if (REDUCED) return;
  const cols = ['#e6c46a', '#f3dc98', '#d22b34', '#1f9a4e', '#ffffff'];
  for (let i = 0; i < 90; i++) {
    const p = document.createElement('i'); p.className = 'confetti';
    const star = Math.random() < .3;
    if (star) { p.textContent = '✦'; p.style.color = pick(cols); p.style.fontSize = rand(10, 18) + 'px'; p.classList.add('star'); }
    else { p.style.background = pick(cols); p.style.width = rand(6, 10) + 'px'; p.style.height = rand(8, 14) + 'px'; }
    p.style.left = x + 'px'; p.style.top = y + 'px';
    document.body.appendChild(p);
    const a = rand(0, Math.PI * 2), v = rand(120, Math.min(innerWidth, 520) * .8), dx = Math.cos(a) * v, dy = Math.sin(a) * v - 140;
    p.animate([
      { transform: 'translate(-50%,-50%) rotate(0)', opacity: 1 },
      { transform: `translate(${dx * .8}px,${dy * .8}px) rotate(${rand(-360, 360)}deg)`, opacity: 1, offset: .4 },
      { transform: `translate(${dx}px,${dy + innerHeight * .7}px) rotate(${rand(-900, 900)}deg)`, opacity: 0 }
    ], { duration: rand(1800, 2800), easing: 'cubic-bezier(.15,.7,.35,1)', fill: 'forwards' }).onfinish = () => p.remove();
  }
}
addEventListener('invite:open', e => confetti(e.detail.x, e.detail.y));

/* ---------- Fairy lights along the top of the card ---------- */
(function garland() {
  const g = document.getElementById('garland'); if (!g) return;
  const swags = 4, n = 16, cols = ['#ff4d4d', '#ffd34d', '#4dff88', '#4dc3ff'];
  const yAt = x => 4 + 20 * Math.sin(Math.PI * ((x * swags) % 1));
  let d = 'M0 4';
  for (let i = 1; i <= 80; i++) { const x = i / 80; d += ` L${(x * 400).toFixed(1)} ${yAt(x).toFixed(1)}`; }
  let html = `<svg viewBox="0 0 400 40" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#2b4a33" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
  for (let i = 0; i < n; i++) {
    const x = (i + .5) / n;
    html += `<i class="gbulb" style="left:${x * 100}%;top:${yAt(x) * .95}px;--c:${cols[i % 4]};animation-delay:${-(i * .37) % 1.6}s"></i>`;
  }
  g.innerHTML = html;
})();

/* ---------- Countdown to Christmas Eve, 4pm Melbourne time ---------- */
(function countdown() {
  const el = document.getElementById('countdown'); if (!el) return;
  const target = new Date('2026-12-24T16:00:00+11:00').getTime();
  const parts = ['d', 'h', 'm', 's'].map(k => el.querySelector('[data-u="' + k + '"]'));
  function tick() {
    let ms = target - Date.now();
    if (ms <= 0) { el.innerHTML = '<p class="cd-now">🎉 The party is on! 🎉</p>'; return; }
    const v = [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60];
    v.forEach((n, i) => { const t = String(n).padStart(i ? 2 : 1, '0'); if (parts[i].textContent !== t) { parts[i].textContent = t; if (i === 3) flash(parts[i], 'tick', 400); } });
    setTimeout(tick, 1000 - (Date.now() % 1000));
  }
  tick();
})();

/* ---------- Share ---------- */
(function share() {
  const b = document.getElementById('share'); if (!b) return;
  b.addEventListener('click', async () => {
    const data = { title: 'Christmas Eve with the Ramasawmys 🎄', text: 'You\'re invited! Thursday 24 December, from 4pm.', url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(location.href); b.querySelector('span').textContent = 'Link copied!'; setTimeout(() => b.querySelector('span').textContent = 'Share', 2000); }
    } catch (e) {}
  });
})();
