/* Meet the crew: each face photo cropped into an oval and dressed as Santa, an elf or a reindeer.
   crop = [x, y, width, height] of the face as fractions of the photo (0–1). */
const CREW = [
  { img:'assets/crew/p1.png',   crop:[.12,.12,.80,.80], costume:'santa',    skin:'#b98258', role:'', name:'', note:'' },
  { img:'assets/crew/p2.png',   crop:[.15,.07,.72,.80], costume:'elf',      skin:'#c99474', role:'', name:'', note:'' },
  { img:'assets/crew/p4.png',   crop:[.10,.01,.78,.95], costume:'elf',      skin:'#a8714e', role:'', name:'', note:'' },
  { img:'assets/crew/p5.png',   crop:[.15,.04,.72,.72], costume:'elf',      skin:'#c08865', role:'', name:'', note:'' },
  { img:'assets/crew/p3.webp',  crop:[.10,.25,.68,.65], costume:'elf',      skin:'#c99070', role:'', name:'', note:'' },
  { img:'assets/crew/dog1.png', crop:[.12,.34,.76,.64], costume:'reindeer', role:'', name:'', note:'' },
  { img:'assets/crew/dog2.png', crop:[.11,.34,.78,.64], costume:'reindeer', role:'', name:'', note:'' },
];

const SVG = {
  santaHat: `<svg viewBox="0 0 200 130"><path d="M22 112 C 30 60, 70 14, 128 10 C 160 8, 182 30, 186 64 L 168 70 C 160 46, 146 38, 132 40 C 150 60, 160 86, 170 112 Z" fill="#c8202a"/><path d="M60 40 C 90 22, 120 18, 140 26" stroke="#e8424a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/><rect x="10" y="100" width="172" height="28" rx="14" fill="#fff"/><circle cx="182" cy="70" r="16" fill="#fff"/></svg>`,
  elfHat: `<svg viewBox="0 0 200 150"><path d="M28 128 C 40 80, 70 40, 120 18 C 140 10, 166 14, 186 30 C 168 28, 150 34, 140 48 C 150 76, 160 104, 170 128 Z" fill="#1f7a3e"/><path d="M60 92 C 80 60, 104 40, 128 30" stroke="#2f9a55" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M18 120 H182 V146 H18 Z" fill="#d22b34"/><path d="M18 120 l14 13 l14 -13 l14 13 l14 -13 l14 13 l14 -13 l14 13 l14 -13 l14 13 l14 -13 l14 13 l12 -13" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><circle cx="188" cy="32" r="11" fill="#f1c84b" stroke="#b8902a" stroke-width="2"/><circle cx="188" cy="36" r="2.4" fill="#6b4c10"/></svg>`,
  antlers: `<svg viewBox="0 0 240 120" fill="none" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M86 112 C 70 80, 60 60, 30 40 M60 64 C 50 44, 52 26, 60 12 M44 50 C 26 52, 14 44, 8 30"/><path d="M154 112 C 170 80, 180 60, 210 40 M180 64 C 190 44, 188 26, 180 12 M196 50 C 214 52, 226 44, 232 30"/><circle cx="30" cy="40" r="7" fill="#e33" stroke="none"/><circle cx="210" cy="40" r="7" fill="#2a8" stroke="none"/><circle cx="60" cy="12" r="6" fill="#f1c84b" stroke="none"/><circle cx="180" cy="12" r="6" fill="#f1c84b" stroke="none"/></svg>`,
  elfEars: (skin) => `<svg viewBox="0 0 200 80" preserveAspectRatio="none"><path d="M44 30 L2 8 L36 62 Z" fill="${skin}" stroke="rgba(0,0,0,.25)" stroke-width="2"/><path d="M156 30 L198 8 L164 62 Z" fill="${skin}" stroke="rgba(0,0,0,.25)" stroke-width="2"/></svg>`,
  santaBody: `<svg class="body" viewBox="0 0 200 200"><path d="M36 50 L8 128" stroke="#c8202a" stroke-width="26" stroke-linecap="round"/><path d="M164 50 L192 128" stroke="#c8202a" stroke-width="26" stroke-linecap="round"/><rect x="-4" y="118" width="28" height="12" rx="6" fill="#fff" transform="rotate(-18 10 124)"/><rect x="176" y="118" width="28" height="12" rx="6" fill="#fff" transform="rotate(18 190 124)"/><circle cx="8" cy="140" r="12" fill="#222"/><circle cx="192" cy="140" r="12" fill="#222"/><rect x="52" y="160" width="40" height="28" fill="#b51b24"/><rect x="108" y="160" width="40" height="28" fill="#b51b24"/><path d="M46 186 h50 v14 h-62 c0 -8 4 -14 12 -14z M104 186 h50 c8 0 12 6 12 14 h-62z" fill="#1d1d1d"/><path d="M58 18 C 34 22, 26 40, 24 60 L 20 160 C 20 166, 24 170, 30 170 H 170 C 176 170, 180 166, 180 160 L 176 60 C 174 40, 166 22, 142 18 Z" fill="#c8202a"/><rect x="90" y="18" width="20" height="148" fill="#fff"/><rect x="18" y="152" width="164" height="20" rx="10" fill="#fff"/><rect x="21" y="98" width="158" height="20" fill="#1d1d1d"/><rect x="84" y="94" width="32" height="28" rx="4" fill="none" stroke="#f1c84b" stroke-width="6"/><ellipse cx="100" cy="20" rx="56" ry="14" fill="#fff"/></svg>`,
  elfBody: `<svg class="body" viewBox="0 0 200 200"><path d="M50 48 L22 116" stroke="#1f7a3e" stroke-width="22" stroke-linecap="round"/><path d="M150 48 L178 116" stroke="#1f7a3e" stroke-width="22" stroke-linecap="round"/><rect x="10" y="110" width="24" height="10" rx="5" fill="#d22b34" transform="rotate(-22 22 115)"/><rect x="166" y="110" width="24" height="10" rx="5" fill="#d22b34" transform="rotate(22 178 115)"/><circle cx="20" cy="130" r="10" fill="SKIN"/><circle cx="180" cy="130" r="10" fill="SKIN"/><g><rect x="70" y="150" width="20" height="36" fill="#fff"/><rect x="110" y="150" width="20" height="36" fill="#fff"/><path d="M70 156h20M70 168h20M70 180h20M110 156h20M110 168h20M110 180h20" stroke="#d22b34" stroke-width="6"/></g><path d="M68 184 h24 v10 h-30 c-10 0 -16 -6 -16 -14 c4 4 12 4 22 4z M108 184 h24 c10 0 18 0 22 -4 c0 8 -6 14 -16 14 h-30z" fill="#1f7a3e"/><circle cx="46" cy="180" r="5" fill="#f1c84b"/><circle cx="154" cy="180" r="5" fill="#f1c84b"/><path d="M62 18 C 40 24, 36 40, 34 56 L 24 150 l14 10 l14 -10 l14 10 l14 -10 l14 10 l12 -10 l12 10 l14 -10 l14 10 l14 -10 l14 10 L 166 56 C 164 40, 160 24, 138 18 Z" fill="#1f7a3e"/><rect x="31" y="96" width="138" height="16" fill="#d22b34"/><rect x="88" y="92" width="24" height="24" rx="3" fill="none" stroke="#f1c84b" stroke-width="5"/><path d="M52 16 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 l12 14 l12 -14 v-4 H52z" fill="#d22b34"/><circle cx="100" cy="60" r="5" fill="#f1c84b"/><circle cx="100" cy="78" r="5" fill="#f1c84b"/></svg>`,
  reindeerBody: `<svg class="body" viewBox="0 0 200 170"><path d="M40 40 C 30 70, 30 110, 44 150 H 156 C 170 110, 170 70, 160 40 C 140 26, 60 26, 40 40 Z" fill="#9a6a3c"/><ellipse cx="100" cy="104" rx="38" ry="44" fill="#e8cfa6"/><rect x="54" y="140" width="30" height="24" rx="8" fill="#9a6a3c"/><rect x="116" y="140" width="30" height="24" rx="8" fill="#9a6a3c"/><rect x="52" y="156" width="34" height="14" rx="5" fill="#3b2a1c"/><rect x="114" y="156" width="34" height="14" rx="5" fill="#3b2a1c"/><path d="M40 34 C 70 52, 130 52, 160 34 L 162 50 C 130 68, 70 68, 38 50 Z" fill="#d22b34"/><circle cx="100" cy="66" r="11" fill="#f1c84b" stroke="#b8902a" stroke-width="2"/><path d="M93 68 h14" stroke="#6b4c10" stroke-width="2.5"/></svg>`,
};

function charHTML(c, i){
  const isSanta = c.costume === 'santa', isElf = c.costume === 'elf', isDeer = c.costume === 'reindeer';
  const hat = isSanta ? SVG.santaHat : isElf ? SVG.elfHat : SVG.antlers;
  const body = isSanta ? SVG.santaBody : isElf ? SVG.elfBody.replace(/SKIN/g, c.skin || '#c08865') : SVG.reindeerBody;
  const ears = isElf ? `<div class="ears">${SVG.elfEars(c.skin || '#c08865')}</div>` : '';
  const name = c.name ? `<span class="nm">${c.name}</span>` : `<span class="nm who">Who's this?</span>`;
  const note = c.note ? `<em>${c.note}</em>` : '';
  const label = (c.name ? c.name + ', ' : '') + (isSanta ? 'Santa' : isElf ? 'elf' : 'reindeer') + (c.role && !isSanta ? ', ' + c.role : '');
  return `<button class="char ${c.costume}${isSanta ? ' big' : ''}" data-i="${i}" aria-label="${label}">
    <div class="fig">
      <div class="head"><div class="hat">${hat}</div>${ears}<div class="face" data-img="${c.img}"></div></div>
      ${body}
    </div>
    <div class="tag"><b>${c.role || (isSanta ? 'Santa' : isElf ? 'Elf' : 'Reindeer')}</b>${name}${note}</div>
  </button>`;
}

function cropFace(el, c){
  const im = new Image();
  im.onload = () => {
    const [x, y, w, h] = c.crop;
    el.style.backgroundImage = `url("${c.img}")`;
    el.style.backgroundSize = (100 / w) + '% auto';
    el.style.backgroundPosition = `${w < 1 ? x / (1 - w) * 100 : 0}% ${h < 1 ? y / (1 - h) * 100 : 0}%`;
    el.style.aspectRatio = `${w * im.naturalWidth} / ${h * im.naturalHeight}`;
  };
  im.src = c.img;
}

(function buildCrew(){
  const root = document.getElementById('crew'); if (!root) return;
  root.innerHTML = CREW.map(charHTML).join('');
  root.querySelectorAll('.char').forEach((el, i) => {
    cropFace(el.querySelector('.face'), CREW[i]);
    el.style.transitionDelay = (1.1 + i * .12) + 's';
    el.addEventListener('click', () => {
      el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop');
      if (typeof Music !== 'undefined' && Music.ding) Music.ding(CREW[i].costume);
    });
    el.addEventListener('animationend', e => { if (e.animationName === 'hop') el.classList.remove('hop'); });
  });
})();
