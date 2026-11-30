/* Daftar gambar. Ganti file di folder assets (atau ubah nama filenya di sini). */
const A = {
  coinA: "assets/coinA.webp",
  coinG: "assets/coinG.webp",
  happy: "assets/happy.webp",
  head: "assets/head.webp",
  loc1: "assets/loc1.webp",
  loc2: "assets/loc2.webp",
  loc3: "assets/loc3.webp",
  think: "assets/think.webp",
  trophy: "assets/trophy.webp",
  walk: "assets/walk.webp",
  wave: "assets/wave.webp",
};
("use strict");
/* ===== util & data tetap ===== */
const $ = (s, e = document) => e.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const acak = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const S = ["GG", "GA", "AG", "AA"];
const P = (k) => `(${k[0]},${k[1]})`;
const himp = (a) =>
  a.length
    ? "{" +
      S.filter((x) => a.includes(x))
        .map(P)
        .join(", ") +
      "}"
    : "{ }";
const sama = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
const img = (n, cls = "", alt = "") =>
  `<img src="${A[n]}" class="${cls}" alt="${alt}">`;
const koin2 = (k) =>
  `<span class="pasang" aria-hidden="true">${[...k].map((c) => img("coin" + c)).join("")}</span>`;
const pecahan = (a, b) => `<span class="pecah"><b>${a}</b><b>${b}</b></span>`;

const IK = {
  rumah: '<path d="M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10"/>',
  peta: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
  buku: '<path d="M12 6C9 3 5 4 3 5v14c2-1 6-2 9 1 3-3 7-2 9-1V5c-2-1-6-2-9 1v14"/>',
  cek: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 13l2 2 4-4"/>',
  gembok:
    '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  keluar: '<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  kompas: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
};
const ik = (n) =>
  `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;

const LOK = [
  null,
  {
    r: "taman",
    n: "Taman Coba-Coba",
    d: "Eksperimen melempar dua keping uang logam.",
    w: 480,
    max: 6,
    img: "loc1",
  },
  {
    r: "hutan",
    n: "Hutan Kemungkinan",
    d: "Temukan semua kemungkinan hasil.",
    w: 480,
    max: 7,
    img: "loc2",
  },
  {
    r: "lembah",
    n: "Lembah Pemburu Kejadian",
    d: "Tentukan kejadian dan temukan rumus peluang.",
    w: 540,
    max: 7,
    img: "loc3",
  },
];
/* aktivitas wajib & nilai bintangnya (total 20). l2bonus = ketepatan, tidak wajib */
const AKT = {
  l1a: 1,
  l1b: 1,
  l1c: 0,
  l1d: 1,
  l1e: 1,
  l1f: 1,
  l1g: 1,
  l2a: 1,
  l2b: 1,
  l2d: 1,
  l2e: 1,
  l2f: 1,
  l2g: 1,
  l3m1: 1,
  l3m2: 1,
  l3m3: 1,
  l3m4: 1,
  l3m5: 1,
  l3k: 0,
  l3p: 1,
  l3z: 1,
};
const BONUS = { l2bonus: 1 };
const LENCANA = [
  {
    n: "Penjelajah Pemula",
    d: "Langkah pertama petualanganmu.",
    s: "Lakukan pelemparan dua koin pertama.",
    w: "#7ED957",
    g: "kompas",
    ok: (d) => !!d.acts.l1c,
  },
  {
    n: "Ahli Percobaan Koin",
    d: "Kamu teliti mengamati percobaan.",
    s: "Selesaikan Taman Coba-Coba.",
    w: "#FFD93D",
    g: "koin",
    ok: (d) => !!d.done[1],
  },
  {
    n: "Detektif Kemungkinan",
    d: "Semua kemungkinan hasil kamu temukan.",
    s: "Selesaikan Hutan Kemungkinan.",
    w: "#6fc3df",
    g: "lup",
    ok: (d) => !!d.done[2],
  },
  {
    n: "Pemburu Kejadian",
    d: "Kamu mahir menentukan anggota kejadian.",
    s: "Selesaikan lima misi kejadian di Lembah.",
    w: "#FFAA4C",
    g: "peti",
    ok: (d) => [1, 2, 3, 4, 5].every((i) => d.acts["l3m" + i]),
  },
  {
    n: "Master Peluang",
    d: "Konsep peluang sudah kamu kuasai.",
    s: "Selesaikan semua lokasi dan raih skor kuis minimal 80.",
    w: "#b99be0",
    g: "bintang",
    ok: (d) => d.done[3] && (d.quiz.best ?? 0) >= 80,
  },
];
const GLIF = {
  kompas:
    '<circle r="13" fill="#fff"/><path d="M6-6 2 2-6 6-2-2z" fill="#d9553b"/>',
  koin: '<circle r="13" fill="#f7c331" stroke="#a97310" stroke-width="2"/><circle r="8" fill="none" stroke="#a97310" stroke-width="1.5"/>',
  lup: '<circle cx="-3" cy="-3" r="9" fill="#e9fbff" stroke="#3b2314" stroke-width="3"/><path d="m4 4 9 9" stroke="#3b2314" stroke-width="4" stroke-linecap="round"/>',
  peti: '<rect x="-13" y="-6" width="26" height="17" rx="3" fill="#8a5a34"/><path d="M-13-2h26" stroke="#ffd93d" stroke-width="3"/><rect x="-3" y="-4" width="6" height="8" fill="#ffd93d"/>',
  bintang:
    '<path d="M0-15 4-5h11L6 2l3 12L0 7l-9 7 3-12-9-7h11z" fill="#fff"/>',
};
const medali = (l) =>
  `<svg viewBox="0 0 60 72" aria-hidden="true"><path d="M16 40 9 68l11-5 7 8 5-25zM44 40l7 28-11-5-7 8-5-25z" fill="#d9553b"/><circle cx="30" cy="29" r="27" fill="${l.w}" stroke="#3b2314" stroke-width="2.5"/><circle cx="30" cy="29" r="20" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/><g transform="translate(30 29)">${GLIF[l.g]}</g></svg>`;

/* ===== penyimpanan ===== */
const mem = {};
const simpanan = {
  get(k) {
    try {
      const v = localStorage.getItem(k);
      if (v != null) return JSON.parse(v);
    } catch (e) {}
    return mem[k] ?? null;
  },
  set(k, v) {
    mem[k] = v;
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
  del(k) {
    delete mem[k];
    try {
      localStorage.removeItem(k);
    } catch (e) {}
  },
};
const baru = (role, id, info) => ({
  role,
  id,
  nama: "",
  kelas: "",
  anggota: "",
  ...info,
  acts: {},
  bintang: {},
  done: {},
  unlocked: false,
  hist: [],
  frek: { GG: 0, GA: 0, AG: 0, AA: 0 },
  lempar: 0,
  kerja: { 1: {}, 2: {}, 3: {} },
  waktu: { 1: { t: 0 }, 2: { t: 0 }, 3: { t: 0 } },
  mode: role === "umum" ? "santai" : "terpandu",
  sembunyi: false,
  suara: true,
  quiz: { last: null, best: null },
  refleksi: {},
  antre: [],
  soalAkhir: null,
});
let sesi = simpanan.get("peka.sesi"),
  D = sesi ? simpanan.get("peka.data." + sesi.id) : null;
if (!D) sesi = null;
function simpan() {
  if (D) {
    D.frek = S.reduce(
      (o, k) => ((o[k] = D.hist.filter((h) => h === k).length), o),
      {},
    );
    simpanan.set("peka.data." + D.id, D);
  }
}
const totalBintang = () => Object.values(D.bintang).reduce((a, b) => a + b, 0);
const jmlLencana = () => LENCANA.filter((l) => l.ok(D)).length;
const progres = () =>
  Math.round(
    (Object.keys(AKT).filter((k) => D.acts[k]).length /
      Object.keys(AKT).length) *
      100,
  );
const bebas = () => D.role === "umum" || D.unlocked;
const terbuka = (i) => i === 1 || !!D.done[i - 1];

/* ===== umpan balik ===== */
function toast(msg, pose = "head", ms = 4200) {
  $(".toast")?.remove();
  const t = document.createElement("div");
  t.className = "toast";
  t.setAttribute("role", "status");
  t.innerHTML = img(pose) + `<span>${msg}</span>`;
  document.body.append(t);
  setTimeout(() => t.remove(), ms);
}
function modal(html, aksi) {
  const prev = document.activeElement;
  const t = document.createElement("div");
  t.className = "tirai";
  t.innerHTML = `<div class="card modal" role="dialog" aria-modal="true">${html}<div class="baris">${aksi.map((a, i) => `<button class="btn ${a.c || ""}" data-m="${i}">${a.t}</button>`).join("")}</div></div>`;
  const tutup = () => {
    t.remove();
    prev?.focus?.();
  };
  t.addEventListener("click", (e) => {
    const b = e.target.closest("[data-m]");
    if (b) {
      tutup();
      aksi[b.dataset.m].f?.();
    }
  });
  t.addEventListener("keydown", (e) => {
    if (e.key === "Escape") tutup();
    if (e.key === "Tab") {
      const f = [...t.querySelectorAll("button")],
        i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  document.body.append(t);
  $("button", t).focus();
}
function konfeti() {
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("span");
    s.className = "konfeti";
    s.textContent = i % 3 ? "★" : "●";
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDelay = Math.random() * 0.7 + "s";
    s.style.color = ["#FFD93D", "#7ED957", "#FFAA4C", "#39834A"][i % 4];
    document.body.append(s);
    setTimeout(() => s.remove(), 2700);
  }
}
let ac;
function bunyi(f = 660, d = 0.12) {
  if (!D?.suara) return;
  try {
    ac ??= new AudioContext();
    ac.resume();
    const o = ac.createOscillator(),
      g = ac.createGain();
    o.type = "triangle";
    o.frequency.value = f;
    g.gain.setValueAtTime(0.12, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + d);
    o.connect(g).connect(ac.destination);
    o.start();
    o.stop(ac.currentTime + d);
  } catch (e) {}
}

/* catat aktivitas selesai; bintang hanya sekali per aktivitas */
function raih(id) {
  const lama = jmlLencana();
  const pertama = !D.acts[id];
  D.acts[id] = true;
  const n = AKT[id] ?? BONUS[id] ?? 0;
  if (n && !D.bintang[id]) {
    D.bintang[id] = n;
    konfeti();
    bunyi(880, 0.25);
    toast(`Hebat! +${n} bintang untukmu.`, "happy");
  } else if (pertama) bunyi(740, 0.15);
  const i = +id[1];
  let selesai = false,
    bukaSemua = false;
  if (LOK[i] && !id.includes("bonus")) {
    const wajib = Object.keys(AKT).filter((k) => k[1] == i);
    if (wajib.every((k) => D.acts[k])) {
      if (!D.done[i]) {
        D.done[i] = true;
      }
      if (!D.kerja[i].tamat && wajib.every((k) => D.kerja[i][k])) {
        D.kerja[i].tamat = true;
        selesai = true;
      }
    }
  }
  if (D.done[1] && D.done[2] && D.done[3] && !D.unlocked) {
    D.unlocked = true;
    bukaSemua = true;
  }
  simpan();
  if (bukaSemua)
    modal(
      img("trophy") +
        `<h2>Hebat! Kamu berhasil menemukan rahasia peluang!</h2><p>Semua pos selesai. ${D.role === "siswa" ? "Menu Beranda, Materi, dan Evaluasi &amp; Refleksi sekarang terbuka." : "Lanjutkan ke kuis dan refleksi."}</p>`,
      [
        { t: "Ke Evaluasi & Refleksi", c: "k", f: () => pergi("evaluasi") },
        { t: "Tetap di sini", c: "o" },
      ],
    );
  else if (selesai)
    modal(
      img("trophy") +
        `<h2>${LOK[i].n} selesai!</h2><p>${i < 3 ? `Pos berikutnya, ${LOK[i + 1].n}, sudah terbuka.` : "Hebat! Kamu berhasil menemukan rahasia peluang!"}</p>`,
      [
        { t: "Ke Peta Petualangan", c: "k", f: () => pergi("peta") },
        { t: "Lihat lagi", c: "o" },
      ],
    );
  else if (jmlLencana() > lama)
    setTimeout(
      () =>
        toast(
          `Lencana baru: ${LENCANA.filter((l) => l.ok(D)).pop().n}!`,
          "trophy",
        ),
      1500,
    );
}
function selesaikan(id) {
  D.kerja[+id[1]][id] = true;
  raih(id);
}
const pergi = (r) => {
  if (location.hash === "#" + r) render();
  else location.hash = r;
};

/* ===== latar ilustrasi (SVG) ===== */
const pohon = (x, y, s = 1, p = false) =>
  `<g transform="translate(${x} ${y}) scale(${s})" stroke="#2f5a2c" stroke-width="2.5" stroke-linejoin="round"><rect x="-6" y="0" width="12" height="30" fill="#8a5a34"/>${p ? '<path d="M0-70 24-34H12L32-4H20L38 18H-38L-20-4H-32L-12-34H-24z" fill="#3f8b45"/>' : '<path d="M-34 4c-22-6-14-36 4-34-4-26 28-40 40-20 24-12 44 20 22 32 12 20-16 34-30 22-12 12-30 10-36 0z" fill="#5aa84a"/>'}</g>`;
const semak = (x, y, s = 1) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M-34 10c-12-18 8-30 18-18 4-22 34-20 32 0 16-10 32 10 16 18z" fill="#6bb350" stroke="#2f5a2c" stroke-width="2.5"/>`;
const bunga = (x, y, w = "#ffd93d") =>
  `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(6 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(6 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" r="4.5" fill="${w}"/>`).join("")}<circle r="3.5" fill="#d96b2b"/></g>`;
const svgPeta =
  () => `<svg viewBox="0 0 1000 580" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1000" height="580" fill="#a3d16a"/>
<path d="M0 90Q150 10 300 80T640 60T1000 120V0H0z" fill="#8cc25a"/><path d="M360 90 430 18l70 72z M470 92l48-52 54 52z" fill="#9b8b6b" stroke="#5c4b33" stroke-width="3"/>
<path d="M610-10C560 110 700 170 680 290S560 470 620 590" fill="none" stroke="#6cc5de" stroke-width="34"/>
<path d="M130 440C80 250 270 80 370 220S470 520 640 420 720 120 860 180 960 360 880 450" fill="none" stroke="#b98a4f" stroke-width="50" stroke-linecap="round"/><path d="M130 440C80 250 270 80 370 220S470 520 640 420 720 120 860 180 960 360 880 450" fill="none" stroke="#f0d49a" stroke-width="40" stroke-linecap="round"/><path d="M130 440C80 250 270 80 370 220S470 520 640 420 720 120 860 180 960 360 880 450" fill="none" stroke="#a87b45" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 26"/>
<g transform="translate(668 392) rotate(-24)" stroke="#5c3b20" stroke-width="3"><rect x="-48" y="-30" width="96" height="60" rx="6" fill="#c78d55"/><path d="M-24-30v60M0-30v60M24-30v60"/></g>
${pohon(50, 120, 1.3)}${pohon(150, 70, 0.9, 1)}${pohon(255, 75, 0.7, 1)}${pohon(590, 90, 0.8, 1)}${pohon(950, 420, 1, 1)}${pohon(40, 300, 0.8, 1)}${pohon(500, 520, 0.9)}${pohon(765, 510, 1)}${semak(260, 300)}${semak(320, 500, 1.2)}${semak(780, 330, 0.8)}${semak(70, 540, 1.5)}${semak(930, 550, 1.3)}${bunga(230, 240)}${bunga(300, 540, "#fff")}${bunga(440, 130, "#f4806a")}${bunga(830, 300, "#fff")}${bunga(740, 70)}
<g transform="translate(300 390)" stroke="#5c3b20" stroke-width="3" fill="#c78d55"><rect x="-4" y="0" width="8" height="42"/><path d="M-30-14H20l16 12-16 12H-30z"/></g>
<g transform="translate(530 140)"><circle r="30" fill="#f6df9b" stroke="#6d4a22" stroke-width="3"/><path d="M0-36 8-8 36 0 8 8 0 36-8 8-36 0-8-8z" fill="#c58b3a" stroke="#6d4a22" stroke-width="2"/><text y="-40" text-anchor="middle" font-size="16" font-weight="900" fill="#5c3b20">U</text></g>
<g fill="#ffd93d" stroke="#8a6200" stroke-width="2">${[
    [200, 160],
    [560, 300],
    [920, 60],
  ]
    .map(
      ([x, y]) =>
        `<path transform="translate(${x} ${y})" d="M0-14 4-4h11L6 3l3 11L0 8l-9 6 3-11-9-7h11z"/>`,
    )
    .join("")}</g></svg>`;
const svgArena = () =>
  `<svg viewBox="0 0 535 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="535" height="440" fill="#cdeaf2"/><path d="M360 55c4-24 38-24 44-6 20-8 34 20 6 22h-50z" fill="#fff"/><path d="M0 150Q140 90 290 130T535 110V440H0z" fill="#8fc65b"/><path d="M0 230Q240 150 535 220V440H0z" fill="#a6d46b"/>${pohon(40, 150, 1.7)}${pohon(135, 115, 1.1, 1)}${pohon(515, 170, 1.6)}${semak(20, 420, 1.8)}${semak(520, 425, 2)}${semak(280, 405, 0.9)}${bunga(60, 320)}${bunga(330, 350, "#fff")}${bunga(460, 370)}<path d="m190 80 4 12 12 4-12 4-4 12-4-12-12-4 12-4zM470 260l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#ffd93d"/></svg>`;

/* ===== halaman publik ===== */
const logo = () =>
  `<div class="logo">Pe<b>K</b>A<small>Petualangan Konsep Peluang</small></div>`;
function pLanding() {
  const k = [
    ["Coba simulasi koin!", "Lempar dua koin, amati, dan catat hasilnya."],
    ["Eksplorasi peluang!", "Buka peti misteri dan susun semua kemungkinan."],
    ["Temukan rahasia peluang!", "Buru anggota kejadian lalu temukan polanya."],
  ];
  return `
    <div class="wrap">
      <header class="atas">
        ${logo()}
        <nav aria-label="Navigasi publik">
          <button class="tautan" data-a="gulir" data-v="puncak">Beranda</button>
          <button class="tautan" data-a="gulir" data-v="tentang">Tentang Kami</button>
          <button class="tautan" data-a="gulir" data-v="pratinjau">Materi</button>
          <button class="btn" data-a="ke" data-v="masuk">Masuk</button>
        </nav>
      </header>

      <section class="hero" id="puncak">
        <div>
          <h1>PeKA: Petualangan Konsep Peluang</h1>
          <p>Belajar konsep peluang secara interaktif bersama Kibo si Penjelajah Cilik!</p>
          <button class="btn k besar" data-a="ke" data-v="masuk">Mulai Petualangan ${ik("kompas")}</button>
        </div>
        <div class="pentas">
          ${img("coinG", "melayang", "Koin sisi Garuda")}
          ${img("coinA", "melayang", "Koin sisi Angka")}
          ${img("wave", "kibo", "Kibo melambaikan tangan sambil memegang kaca pembesar")}
          <span class="hias" style="right:4%;top:8%" aria-hidden="true">★</span>
          <span class="hias" style="left:8%;bottom:18%;color:var(--hijau)" aria-hidden="true">✦</span>
        </div>
      </section>
      
      <div class="panggung grid3">
        ${[1, 2, 3].map((i) => `
          <button class="lok" data-a="info" data-v="${i}">
            ${img(LOK[i].img, "", "Ilustrasi " + LOK[i].n)}
            <h3>${LOK[i].n}</h3>
            <span>${k[i - 1][0]}</span>
            <span class="l">Lihat Selengkapnya<span class="putar" aria-hidden="true">▶</span></span></button>`).join("")}
      </div>

      <section class="seksi card" id="tentang">
        <h2>Tentang PeKA</h2>
        <p>${esc("PeKA mengajak siswa kelas IX menemukan sendiri konsep peluang teoretis lewat pelemparan dua keping uang logam. Kamu akan mencoba, mengamati, menyusun, membandingkan, lalu menarik kesimpulan di tiga lokasi petualangan.")}</p>
      </section>

      <section class="seksi card" id="pratinjau">
        <h2>Pratinjau Materi</h2>
        <div class="grid3" style="margin-top:10px">
          ${[
            [
              "Percobaan & titik sampel",
              "Apa yang bisa terjadi saat dua koin dilempar?",
            ],
            [
              "Ruang sampel & kejadian",
              "Bagaimana mengumpulkan semua hasil dan memilih yang diinginkan?",
            ],
            ["Peluang teoretis", "Bagaimana mengukur seberapa mungkin suatu kejadian?"],
          ]
            .map(([a, b]) => `<div><h3>${a}</h3><p class="kecil">${b}</p></div>`)
            .join("",)
          }
        </div>
        <p class="kecil" style="margin-top:12px">Materi lengkap tersedia setelah masuk. Siswa membukanya dengan menyelesaikan tiga lokasi.</p>
      </section>
      
      <footer>
        <strong>PeKA · Petualangan Konsep Peluang</strong>
        <p>Jelajahi Kemungkinan, Temukan Konsep Peluang!</p>
        <p class="kecil">Media pembelajaran matematika kelas IX SMP</p>
      </footer>
    </div>
  `;
}
let peran = "siswa";
function pMasuk() {
  const s = peran === "siswa";
  return `<main class="masuk">${[
    [6, 12, 90],
    [84, 8, 70],
    [12, 68, 60],
    [80, 70, 100],
    [26, 36, 44],
    [72, 40, 38],
  ]
    .map(
      ([x, y, w], i) =>
        `<img class="koin-hias" src="${A[i % 2 ? "coinA" : "coinG"]}" style="left:${x}%;top:${y}%;width:${w}px" alt="">`,
    )
    .join("")}
<svg viewBox="0 0 400 100" style="position:absolute;bottom:0;left:0;width:100%;max-height:150px" preserveAspectRatio="xMinYMax meet" aria-hidden="true">${semak(40, 88, 1.1)}${semak(95, 94, 0.7)}${pohon(370, 62, 0.8, 1)}<g fill="#a98a68">${[
    [130, 90],
    [150, 78],
    [175, 85],
    [198, 72],
  ]
    .map(
      ([x, y]) =>
        `<ellipse cx="${x}" cy="${y}" rx="4" ry="6" transform="rotate(40 ${x} ${y})"/>`,
    )
    .join("")}</g></svg>
<div class="card kartu"><div class="avatar-atas">${img("head", "", "Kibo menyambutmu")}</div><h1 style="font-size:1.6rem;color:var(--tua)">Selamat Datang di PeKA!</h1><p>Yuk, mulai petualangan belajar!</p>
<div class="peran">${[
    [
      "siswa",
      "Siswa",
      "Belajar bersama kelompok",
      '<svg viewBox="0 0 48 48"><path d="M17 10c0-8 14-8 14 0" fill="none" stroke="#6d4a22" stroke-width="3"/><rect x="9" y="10" width="30" height="34" rx="12" fill="#4e9a5a" stroke="#3b2314" stroke-width="2"/><path d="M9 22c6-14 24-14 30 0v4H9z" fill="#ffb94c" stroke="#3b2314" stroke-width="2"/><rect x="15" y="30" width="18" height="11" rx="4" fill="#ffd97a" stroke="#3b2314" stroke-width="2"/></svg>',
    ],
    [
      "umum",
      "Umum",
      "Akses bebas menjelajahi PeKA",
      '<svg viewBox="0 0 48 48"><circle cx="24" cy="26" r="18" fill="#ffd97a" stroke="#3b2314" stroke-width="2.5"/><circle cx="24" cy="26" r="12" fill="#fff"/><path d="m31 19-4 11-10 4 4-11z" fill="#d9553b"/><circle cx="24" cy="6" r="3" fill="none" stroke="#3b2314" stroke-width="2"/></svg>',
    ],
  ]
    .map(
      ([v, t, d, g]) =>
        `<button type="button" aria-pressed="${peran === v}" data-a="peran" data-v="${v}">${g}<strong>${t}</strong><small>${d}</small></button>`,
    )
    .join("")}</div>
<form id="form-masuk" class="tumpuk" style="gap:10px" novalidate>
  ${s ? `
    <div>
      <label for="f-nama">Nama Kelompok</label>
      <input type="text" id="f-nama" maxlength="40" placeholder="Contoh: Kelompok Garuda">
    </div>
    <div>
      <label for="f-kelas">Kelas</label>
      <input type="text" id="f-kelas" maxlength="15" placeholder="Contoh: IX-A">
    </div>
    <div>
      <label for="f-anggota">Nama Anggota Kelompok</label>
      <textarea id="f-anggota" rows="2" maxlength="250" placeholder="Pisahkan dengan koma"></textarea>
    </div>` : `
    <div>
      <label for="f-nama">Nama Panggilan</label>
      <input type="text" id="f-nama" maxlength="30" placeholder="Contoh: Sari"></div>`
  }
  <p class="salah-teks" id="f-salah" role="alert"></p>
  <button class="btn besar" type="submit">
    ${s ? 
      "Masuk Sekarang" : "Jelajahi PeKA"
    }
  </button>
</form>
<button class="tautan" data-a="ke" data-v="" style="color:var(--tua);text-decoration:underline;margin-top:8px">Kembali</button></div></main>`;
}
function masuk() {
  const v = (id) => ($("#" + id)?.value || "").trim();
  const nama = v("f-nama");
  if (peran === "siswa") {
    const kelas = v("f-kelas"),
      anggota = v("f-anggota");
    if (!nama || !kelas || !anggota) {
      $("#f-salah").textContent =
        "Isi nama kelompok, kelas, dan nama anggota terlebih dahulu.";
      return;
    }
    const norm = (x) => x.toLowerCase().replace(/\s+/g, " ");
    const id = "s:" + norm(nama) + "|" + norm(kelas).replace(/[\s-]/g, "");
    D = simpanan.get("peka.data." + id) || baru("siswa", id, { nama, kelas });
    Object.assign(D, { nama, kelas, anggota });
  } else {
    D = simpanan.get("peka.data.umum") || baru("umum", "umum", {});
    D.nama = nama || "Penjelajah";
  }
  sesi = { id: D.id, role: D.role };
  simpan();
  simpanan.set("peka.sesi", sesi);
  pergi(D.role === "siswa" ? "peta" : "beranda");
}

/* ===== kerangka setelah login ===== */
const MENU = [
  ["beranda", "Beranda", "rumah"],
  ["peta", "Peta Petualangan", "peta"],
  ["materi", "Materi", "buku"],
  ["evaluasi", "Evaluasi & Refleksi", "cek"],
];
function kerangka(r, isi) {
  const aktif = LOK.some((l) => l && l.r === r) ? "peta" : r;
  return `<div class="app" id="app"><div class="bar-hp"><button class="ikbtn" data-a="laci" aria-label="Buka menu">${ik("menu")}</button>${'<div class="logo">Pe<b>K</b>A</div>'}<span class="bintang">★ ${totalBintang()}</span></div>
<aside class="sisi" aria-label="Menu utama">${logo()}<nav class="menu">${MENU.map(
    ([k, t, g]) => {
      const kc = k !== "peta" && !bebas();
      return `<button data-a="menu" data-v="${k}" data-tip="${esc(t)}" class="${aktif === k ? "aktif" : ""} ${kc ? "kunci" : ""}" ${aktif === k ? 'aria-current="page"' : ""} aria-label="${esc(t)}${kc ? " (terkunci)" : ""}">${ik(g)}<span class="tx">${esc(t)}</span>${kc ? `<span class="gem">${ik("gembok")}</span>` : ""}</button>`;
    },
  ).join("")}</nav>
<div class="profil">${img("head", "", "Avatar Kibo")}<div><strong>${esc(D.nama)}</strong><span class="kecil">${D.role === "siswa" ? "Siswa" : "Umum"}</span></div><button class="ikbtn" data-a="logout" aria-label="Keluar" title="Keluar">${ik("keluar")}</button></div></aside>
<button class="latar-laci" data-a="laci" aria-label="Tutup menu" hidden></button><main class="utama"><div class="isi">${isi}</div></main></div>`;
}

function pBeranda() {
  const t = totalBintang(),
    p = progres();
  const tj = [
    ["Memahami konsep percobaan dan hasil yang mungkin terjadi.", D.done[1]],
    [
      "Menentukan titik sampel dan ruang sampel pelemparan dua keping uang logam.",
      D.done[2],
    ],
    ["Mengidentifikasi kejadian sebagai bagian dari ruang sampel.", D.acts.l3k],
    ["Menemukan dan menentukan peluang teoretis suatu kejadian.", D.done[3]],
  ];
  return `<h1>Halo, Penjelajah! <img src="${A.coinG}" alt="" style="width:36px;vertical-align:middle"></h1>
<section class="banner">${img("wave", "", "Kibo melambaikan tangan")}<div class="balon">${p < 100 ? "Ayo lanjutkan petualangan peluangmu!" : "Semua misi selesai. Yuk, ulangi atau kerjakan evaluasi!"}</div><div class="aksi tumpuk"><button class="btn k besar" data-a="lanjut">${ik("kompas")} Lanjutkan Petualangan</button><div class="progres"><div class="baris" style="justify-content:space-between"><span>Progres Petualangan</span><strong>${p}%</strong></div><div class="trek" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="Progres petualangan"><i style="width:${p}%"></i></div></div></div></section>
<div class="grid2"><section class="card"><div class="baris" style="justify-content:space-between"><h2>Tujuan Pembelajaran</h2>${ik("cek")}</div><ul class="cek">${tj.map(([x, y]) => `<li class="${y ? "ya" : ""}"><span class="kotak" aria-label="${y ? "Tercapai" : "Belum tercapai"}">${y ? "✓" : ""}</span><span>${x}</span></li>`).join("")}</ul></section>
<section class="card"><h2>Lencana &amp; Bintang</h2><div class="total"><span class="bintang">★</span>${t}<small>dari 20 bintang</small></div><div class="lencana">${LENCANA.map((l, i) => `<button data-a="lencana" data-v="${i}" class="${l.ok(D) ? "" : "belum"}">${medali(l)}<span>${l.n}</span><span class="kecil">${l.ok(D) ? "Diperoleh" : "Terkunci"}</span></button>`).join("")}</div></section></div>`;
}

const fmt = (s) => {
  s = Math.max(0, Math.floor(s));
  return (
    String(Math.floor(s / 60)).padStart(2, "0") +
    ":" +
    String(s % 60).padStart(2, "0")
  );
};
const posKini = () => [1, 2, 3].find((i) => !D.done[i]) || 3;
const teksWaktu = (i) =>
  fmt(D.mode === "terpandu" ? LOK[i].w - D.waktu[i].t : D.waktu[i].t);
const pilihMode = () =>
  `<div class="baris"><label for="mode" style="margin:0">Mode waktu</label><select id="mode" style="width:auto"><option value="terpandu" ${D.mode === "terpandu" ? "selected" : ""}>Pembelajaran Terpandu</option><option value="santai" ${D.mode === "santai" ? "selected" : ""}>Santai / Eksplorasi Ulang</option></select><button class="btn o s" data-a="sembunyi">${D.sembunyi ? "Tampilkan Timer" : "Sembunyikan Timer"}</button></div>`;
let posAsal = null;
function pPeta() {
  const k = posKini();
  const xy = { 1: [22, 40], 2: [52, 9], 3: [66, 50] };
  const asal = posAsal || k;
  posAsal = k;
  if (asal !== k)
    setTimeout(() => {
      const e = $(".jalan-kibo");
      if (e) {
        e.style.left = xy[k][0] + "%";
        e.style.top = xy[k][1] + "%";
      }
    }, 250);
  return `<div class="judul"><h1>Peta Petualangan</h1><div class="chip">${D.sembunyi ? "" : `<span title="Waktu ${LOK[k].n}">⏱ ${teksWaktu(k)}</span>`}<span title="Total bintang"><b class="bintang">★</b> ${totalBintang()}/20</span><span title="Lencana">🏅 ${jmlLencana()}/5</span></div></div>
<section class="peta">${svgPeta()}${[1, 2, 3]
    .map((i) => {
      const b = terbuka(i),
        s = D.done[i],
        bt = Object.entries(D.bintang)
          .filter(([a]) => a[1] == i)
          .reduce((a, [, n]) => a + n, 0);
      return `<button class="pos p${i} ${b ? "" : "terkunci"}" data-a="pos" data-v="${i}">${img(LOK[i].img, "", "")}<strong>${i}. ${LOK[i].n}</strong><span>${LOK[i].d}</span><br><span class="kecil">${s ? "Selesai" : b ? "Terbuka" : "Terkunci"}</span><span class="tb"><b>★</b> ${bt}/${LOK[i].max}</span>${s || !b ? `<span class="tanda" aria-hidden="true">${s ? "✓" : ik("gembok")}</span>` : ""}</button>`;
    })
    .join("")}
<img class="jalan-kibo" src="${A.walk}" alt="Kibo berjalan di jalur petualangan" style="left:${xy[asal][0]}%;top:${xy[asal][1]}%"><div class="misi"><span>Misi hari ini: Selesaikan petualangan untuk menemukan rahasia peluang!</span>${img("head")}</div></section>${pilihMode()}`;
}

/* ===== soal pemandu (dipakai di tiga lokasi) ===== */
/* [teks, opsi (opsi pertama = benar), petunjuk] ; urutan opsi diacak sekali per sesi */
const Q = {
  l1b: [
    "Sebelum dua koin dilempar bersamaan, bisakah kamu memastikan hasil yang akan muncul?",
    [
      "Tidak bisa dipastikan, tetapi kita bisa mencari semua yang mungkin muncul",
      "Bisa, karena koin pertama selalu Garuda",
      "Bisa, hasilnya pasti sama dengan lemparan sebelumnya",
    ],
    "Coba pikirkan: apakah kamu bisa mengatur sisi koin saat ia berputar di udara?",
  ],
  l1f: [
    "Periksa pemahamanmu. Apa arti catatan (A,G)?",
    [
      "Koin 1 menunjukkan Angka dan koin 2 menunjukkan Garuda",
      "Koin 1 menunjukkan Garuda dan koin 2 menunjukkan Angka",
      "Salah satu koin dilempar dua kali",
    ],
    "Lihat judul kolom di buku catatan. Huruf pertama milik koin yang mana?",
  ],
  l2d: [
    "Ada berapa kemungkinan hasil berbeda yang kamu temukan?",
    ["4", "3", "2", "6"],
    "Hitung kotak yang sudah terisi pada papanmu.",
  ],
  l2e: [
    "Apakah masih ada hasil lain yang belum dimasukkan?",
    [
      "Tidak ada, setiap sisi koin 1 sudah dipasangkan dengan setiap sisi koin 2",
      "Ada, yaitu (G,G) yang kedua",
      "Ada, hasil dengan tiga huruf",
    ],
    "Koin 1 punya 2 sisi. Setiap sisinya bisa berpasangan dengan 2 sisi koin 2.",
  ],
  l2f: [
    "Mengapa (G,A) dan (A,G) merupakan dua hasil berbeda?",
    [
      "Karena urutan koin diperhatikan: sisi yang muncul pada koin 1 dan koin 2 tertukar",
      "Karena (G,A) lebih sering muncul",
      "Sebenarnya sama, hanya cara menulisnya berbeda",
    ],
    "Bayangkan koin 1 berwarna emas dan koin 2 berwarna perak. Apakah keadaannya sama?",
  ],
  l3k1: [
    "Apakah semua hasil dalam ruang sampel memenuhi suatu kejadian?",
    [
      "Tidak selalu, hanya hasil yang sesuai dengan syarat kejadian",
      "Ya, semua hasil pasti memenuhi",
      "Tidak pernah ada hasil yang memenuhi",
    ],
    "Ingat misi “kedua koin Garuda”. Berapa kartu yang kamu pilih?",
  ],
  l3k2: [
    "Berapa banyak hasil yang memenuhi kejadian “minimal satu Garuda”?",
    ["3", "1", "2", "4"],
    "Minimal satu berarti satu atau lebih.",
  ],
  l3k3: [
    "Apakah jumlah hasil yang memenuhi setiap kejadian selalu sama?",
    [
      "Tidak, bergantung pada syarat kejadiannya",
      "Ya, selalu dua",
      "Ya, selalu empat",
    ],
    "Bandingkan hasil Misi 1 dan Misi 3.",
  ],
  l3s: [
    "Berapa banyak seluruh hasil yang mungkin?",
    ["4", "2", "3", "8"],
    "Seluruh hasil adalah anggota ruang sampel.",
  ],
  l3a: [
    "Berapa banyak hasil yang memenuhi kejadian “minimal satu Garuda”?",
    ["3", "1", "2", "4"],
    "Hitung kartu yang memuat huruf G.",
  ],
  l3r: [
    "Bagaimana menyatakan perbandingan hasil yang memenuhi terhadap seluruh hasil?",
    ["3/4", "4/3", "3/1", "1/4"],
    "Tulis banyak hasil yang memenuhi dibanding banyak seluruh hasil.",
  ],
  l3f: [
    "Sekarang nyatakan dengan lambang. A adalah kejadian dan S ruang sampel. Peluang A, yaitu P(A), sama dengan …",
    ["n(A) / n(S)", "n(S) / n(A)", "n(A) + n(S)", "n(S) − n(A)"],
    "Pada 3/4, angka 3 adalah n(A) dan angka 4 adalah n(S).",
  ],
  l3v1: [
    "Pembuktian: mengapa perbandingan ini boleh dipakai pada dua koin seimbang?",
    [
      "Karena keempat hasil memiliki kesempatan muncul yang sama",
      "Karena (G,G) selalu muncul paling dulu",
      "Karena jumlah koinnya genap",
    ],
    "Setiap sisi koin seimbang punya kesempatan 1/2. Bagaimana dengan setiap pasangan?",
  ],
  l3v2: [
    "Gunakan temuanmu: peluang kejadian “kedua sisi sama” adalah …",
    ["2/4 = 1/2", "1/4", "3/4", "4/2 = 2"],
    "Anggota kejadiannya (G,G) dan (A,A).",
  ],
};
const urut = {},
  pilih = {},
  salah = {};
function soal(id, loc) {
  const [t, o, h] = Q[id];
  urut[id] ??= acak(o.map((_, i) => i));
  const ok = D.kerja[loc]["q" + id];
  return `
    <div class="soal">
    <p><strong>${t}</strong></p>
    <div class="opsi">${urut[id].map((i) => `
      <button data-a="jawab" data-v="${id}:${i}:${loc}" ${ok ? "disabled" : ""} class="${ok && i === 0 ? "benar" : salah[id] === i ? "keliru" : ""}">
        ${o[i]}
      </button>`)
      .join("")}</div>${ok ? umpan(true, "Benar!") : salah[id] != null ? umpan(false, "Belum tepat. Petunjuk: " + h) : ""}
    </div>`;
}
const umpan = (ok, t) =>
  `<div class="umpan ${ok ? "" : "no2"}" role="status">${img(ok ? "happy" : "think", "", ok ? "Kibo senang" : "Kibo berpikir")}<span>${ok ? "✅ " : ""}${t}</span></div>`;
const simpul = (t) =>
  `<div class="umpan">${img("trophy")}<span><strong>Kesimpulanmu:</strong> ${t}</span></div>`;
const langkah = (n, j, isi) =>
  `<section class="card langkah" id="langkah${n}"><h3><span class="no">${n}</span>${j}</h3>${isi}</section>`;
function isian(id, loc, bagian) {
  const ok = D.kerja[loc][id];
  return `<div class="tumpuk" style="gap:10px">${bagian
    .map(([a, o], i) => {
      urut[id + i] ??= acak(o.map((_, x) => x));
      return `<div><label for="${id}-${i}">${a}</label><select id="${id}-${i}" ${ok ? "disabled" : ""}><option value="">Pilih jawaban…</option>${urut[id + i].map((x) => `<option value="${x}" ${ok && x === 0 ? "selected" : ""}>${o[x]}</option>`).join("")}</select></div>`;
    })
    .join(
      "",
    )}${ok ? "" : `<button class="btn" data-a="isian" data-v="${id}:${bagian.length}:${loc}">Periksa Kesimpulan</button>`}<div id="${id}-u"></div></div>`;
}

/* ===== kepala lokasi & timer ===== */
const TAHAP = [
  "Rangsangan",
  "Identifikasi masalah",
  "Pengumpulan data",
  "Pengolahan data",
  "Pembuktian",
  "Kesimpulan",
];
function kepala(i, judul, tahap) {
  const K = D.kerja[i];
  return `<div class="judul"><div><button class="tautan" data-a="ke" data-v="peta" style="padding-left:0;color:var(--tua)">‹ Peta Petualangan</button><h1>${judul}</h1></div><div class="baris">${D.sembunyi || !K.mulai ? "" : `<span class="waktu" id="waktu">${teksWaktu(i)}</span>`}<span class="waktu bintang">★ ${totalBintang()}</span><button class="btn o s" data-a="ulang" data-v="${i}">Ulangi Pos Ini</button></div></div>
 <ol class="tahap" aria-label="Tahap belajar">${TAHAP.map((t, x) => `<li class="${x < tahap || K.tamat ? "lalu" : x === tahap ? "kini" : ""}">${t}</li>`).join("")}</ol>`;
}
const pembuka = (i, judul, cerita) =>
  `${kepala(i, judul, 0)}<section class="card tumpuk"><div class="pandu">${img(i === 1 ? "walk" : "think", "", "Kibo")}<div class="balon">${cerita}</div></div>${img(LOK[i].img, "", LOK[i].n).replace('class=""', 'style="border-radius:16px;width:100%;max-width:640px;align-self:center"')}${pilihMode()}<button class="btn k besar" data-a="mulai" data-v="${i}">Mulai Misi</button></section>`;
setInterval(() => {
  if (!D || document.hidden || $(".tirai")) return;
  const i = LOK.findIndex((l) => l && "#" + l.r === location.hash);
  if (i < 1) return;
  const K = D.kerja[i],
    W = D.waktu[i];
  if (!K.mulai || K.tamat) return;
  W.t++;
  simpan();
  const el = $("#waktu");
  if (el) el.textContent = teksWaktu(i);
  if (D.mode === "terpandu") {
    const sisa = LOK[i].w - W.t;
    el?.classList.toggle("tipis", sisa <= 120);
    if (sisa <= 120 && sisa > 0 && !K.w2) {
      K.w2 = 1;
      toast(
        "Tinggal 2 menit lagi. Tetap semangat, kamu pasti bisa!",
        "think",
        6000,
      );
    }
    if (sisa <= 0 && !K.w0) {
      K.w0 = 1;
      toast(
        "Waktu petualangan hampir selesai, yuk lanjutkan misi berikutnya! Kamu tetap boleh menyelesaikan aktivitas ini.",
        "happy",
        8000,
      );
    }
  }
}, 1000);

/* ===== Lokasi 1: Taman Coba-Coba ===== */
let melempar = false,
  rotKoin = [0, 180];
const bitAcak = () => {
  const a = new Uint8Array(1);
  crypto.getRandomValues(a);
  return a[0] & 1;
};
function baris() {
  return D.hist.length
    ? D.hist
        .map(
          (h, i) =>
            `<tr><td>${i + 1}</td><td>${h[0]}</td><td>${h[1]}</td><td>${P(h)}</td></tr>`,
        )
        .join("")
    : '<tr><td colspan="4">Belum ada catatan. Lempar koinmu!</td></tr>';
}
const frek = () =>
  S.map(
    (k) => `<div>${P(k)} = ${D.hist.filter((h) => h === k).length}</div>`,
  ).join("");
function pTaman() {
  const K = D.kerja[1];
  if (!K.mulai)
    return pembuka(
      1,
      "Taman Coba-Coba",
      "Aku dan temanku ingin menentukan giliran bermain dengan melempar <b>dua keping uang logam</b> sekaligus. Hasil apa ya yang akan muncul?",
    );
  const d = Math.min(10, K.n || 0),
    tahap = !K.l1a ? 0 : !K.l1b ? 1 : !K.l1d ? 2 : !K.l1e ? 3 : !K.l1f ? 4 : 5;
  const dug = K.dugaan || [];
  return `${kepala(1, "Taman Coba-Coba", tahap)}
 ${langkah(1, "Buat dugaanmu", `<p>Pilih semua pasangan yang menurutmu mungkin muncul. Urutan: (koin 1, koin 2). Dugaan boleh keliru, nanti kamu uji.</p><div class="baris" style="margin:10px 0">${["GG", "GA", "AG", "AA"].map((k) => `<button class="pil" data-a="dugaan" data-v="${k}" aria-pressed="${dug.includes(k)}" ${K.l1a ? "disabled" : ""}>${P(k)}</button>`).join("")}</div>${K.l1a ? umpan(true, "Dugaanmu tersimpan: " + himp(dug)) : '<button class="btn" data-a="simpandugaan">Simpan Dugaan</button>'}`)}
 ${K.l1a ? langkah(2, "Pertanyaan pemantik", soal("l1b", 1)) : ""}
 ${
   K.l1b
     ? `<div class="split"><section class="card tumpuk" id="langkah3"><h3><span class="no" style="display:inline-grid">3</span> Lakukan percobaan <span class="kecil">(${d}/10 lemparan wajib)</span></h3><div class="arena">${svgArena()}${img("walk", "kibo", "Kibo mengamati koin")}${[0, 1].map((i) => `<div class="koin-w c${i + 1}"><div class="koin" id="koin${i}" style="transform:rotateY(${rotKoin[i]}deg)">${img("coinG", "", "Sisi Garuda")}${img("coinA", "bk", "Sisi Angka")}</div><span class="label-koin" id="lab${i}">Koin ${i + 1}</span></div>`).join("")}</div><div class="hasil" id="hasil" aria-live="polite">Koin siap dilempar!</div><div class="baris" style="justify-content:center"><button class="btn k besar lbtn" data-a="lempar" data-v="1">${D.hist.length ? "Lempar Lagi" : "Lempar 2 Koin!"}</button><button class="btn h besar lbtn" data-a="lempar" data-v="5">Lempar 5x</button><button class="btn o s" data-a="suara">${D.suara ? "🔊 Suara aktif" : "🔇 Suara mati"}</button></div></section>
 <section class="papan" aria-label="Buku catatan"><div class="kertas"><h2>Buku Catatan Digital Kibo</h2><div class="gulir" id="gulir"><table><thead><tr><th>Ke-</th><th>Koin 1</th><th>Koin 2</th><th>Hasil</th></tr></thead><tbody id="catatan">${baris()}</tbody></table></div><p class="kecil" style="margin-top:10px">Banyak kemunculan pada catatan pengamatan:</p><div class="frek" id="frek">${frek()}</div><div class="baris" style="justify-content:center"><button class="btn o s lbtn" data-a="reset">Reset &amp; Coba Lagi</button></div></div></section></div>`
     : ""
 }
 ${K.l1d ? langkah(4, "Kelompokkan temuanmu", `<p>Amati buku catatan. Pilih <b>semua pasangan yang sudah pernah muncul</b> pada catatanmu.</p><div class="baris" style="margin:10px 0">${S.map((k) => `<button class="pil" data-a="olah" data-v="${k}" aria-pressed="${(K.olah || []).includes(k)}" ${K.l1e ? "disabled" : ""}>${koin2(k)} ${P(k)}</button>`).join("")}</div>${K.l1e ? umpan(true, "Pengelompokanmu sesuai catatan. Dugaan awalmu: " + himp(dug) + ". Apakah ada yang perlu diperbaiki?") : '<button class="btn" data-a="cekolah">Periksa</button><div id="u-olah"></div>'}`) : ""}
 ${K.l1e ? langkah(5, "Buktikan", soal("l1f", 1)) : ""}
 ${
   K.l1f
     ? langkah(
         6,
         "Tarik kesimpulan",
         isian("l1g", 1, [
           [
             "Kegiatan melempar dua koin untuk melihat hasilnya disebut …",
             ["percobaan", "kesimpulan", "rumus"],
           ],
           [
             "Sebelum dilempar, hasilnya …",
             [
               "tidak dapat dipastikan",
               "selalu dapat dipastikan",
               "selalu sama",
             ],
           ],
           [
             "Setiap hasil ditulis berpasangan dengan urutan …",
             ["(koin 1, koin 2)", "(koin 2, koin 1)", "bebas tanpa aturan"],
           ],
         ]) +
           (K.l1g
             ? simpul(
                 "Melempar dua koin adalah <b>percobaan</b>. Hasilnya tidak dapat dipastikan, tetapi setiap kemungkinan dapat dicatat sebagai pasangan (koin 1, koin 2).",
               )
             : ""),
       )
     : ""
 }`;
}
async function lempar(n) {
  if (melempar) return;
  melempar = true;
  const hidup = () => location.hash === "#taman" && $("#koin0");
  document.querySelectorAll(".lbtn").forEach((b) => (b.disabled = true));
  const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const R = [
    "Wah, lihat hasilnya!",
    "Coba perhatikan kemungkinan lainnya!",
    "Menarik sekali! Hasilnya berbeda!",
  ];
  let baruMuncul = [];
  for (let x = 0; x < n; x++) {
    if (!hidup()) break;
    const h = [bitAcak(), bitAcak()];
    const k = h.map((b) => (b ? "A" : "G")).join("");
    $("#hasil").textContent =
      n > 1 ? `Percobaan ${x + 1} dari ${n}…` : "Koin berputar…";
    const anim = [0, 1].map((i) => {
      const el = $("#koin" + i),
        dari = rotKoin[i],
        ke = Math.ceil(dari / 360) * 360 + 360 * (3 + i) + (h[i] ? 180 : 0);
      rotKoin[i] = ke;
      $("#lab" + i).textContent = "Koin " + (i + 1);
      el.style.transform = `rotateY(${ke}deg)`;
      return el.animate(
        [
          {
            transform: `translateY(0) rotateX(0) rotateY(${dari}deg)`,
            filter: "brightness(1)",
          },
          {
            transform: `translateY(-55%) rotateX(360deg) rotateY(${(dari + ke) / 2}deg)`,
            filter: "brightness(1.35)",
            offset: 0.45,
          },
          {
            transform: `translateY(0) rotateX(720deg) rotateY(${ke}deg)`,
            offset: 0.78,
          },
          {
            transform: `translateY(-14%) rotateX(720deg) rotateY(${ke}deg)`,
            offset: 0.89,
          },
          {
            transform: `translateY(0) rotateX(720deg) rotateY(${ke}deg)`,
            filter: "brightness(1)",
          },
        ],
        { duration: tenang ? 60 : n > 1 ? 800 : 1300, easing: "ease-in-out" },
      ).finished;
    });
    bunyi(520, 0.1);
    await Promise.all(anim);
    if (!D) break;
    D.hist.push(k);
    D.lempar++;
    D.kerja[1].n = (D.kerja[1].n || 0) + 1;
    simpan();
    bunyi(780, 0.12);
    if (hidup()) {
      [0, 1].forEach(
        (i) =>
          ($("#lab" + i).textContent =
            k[i] === "G" ? "Garuda (G)" : "Angka (A)"),
      );
      $("#catatan").innerHTML = baris();
      $("#frek").innerHTML = frek();
      $("#gulir").scrollTop = 1e6;
      $("#hasil").innerHTML =
        `Koin 1: <b>${k[0]}</b> · Koin 2: <b>${k[1]}</b> · Hasil: <b>${P(k)}</b><br><span class="kecil">${R[D.lempar % 3]}</span>`;
    }
    if (n > 1) await new Promise((r) => setTimeout(r, tenang ? 20 : 350));
  }
  melempar = false;
  if (!D) return;
  const teks = $("#hasil")?.innerHTML;
  const K = D.kerja[1];
  const ulang = [];
  if (K.n >= 1 && !K.l1c) ulang.push("l1c");
  if (K.n >= 10 && !K.l1d) ulang.push("l1d");
  ulang.forEach(selesaikan);
  if (hidup()) {
    if (ulang.length) {
      render(true);
      if (teks) $("#hasil").innerHTML = teks;
    } else {
      document.querySelectorAll(".lbtn").forEach((b) => (b.disabled = false));
      const j = $("#langkah3 .kecil");
      if (j) j.textContent = `(${Math.min(10, K.n)}/10 lemparan wajib)`;
    }
  }
}

/* ===== Lokasi 2: Hutan Kemungkinan ===== */
let petiAktif = null,
  kunciPeti = ["", ""],
  kartuAktif = null;
const peti = (b) =>
  `<svg viewBox="0 0 80 62" aria-hidden="true"><g stroke="#4a2d16" stroke-width="2.5">${b ? '<path d="M10 24C10 2 70 2 70 24l-4-2C60 10 20 10 14 22z" fill="#8a5a34"/><circle cx="30" cy="25" r="9" fill="#ffd93d"/><circle cx="46" cy="22" r="9" fill="#ffc21f"/><circle cx="55" cy="27" r="8" fill="#ffd93d"/>' : '<path d="M8 28C8 6 72 6 72 28z" fill="#a06a3d"/>'}<rect x="8" y="28" width="64" height="28" rx="4" fill="#8a5a34"/><path d="M8 36h64" stroke="#ffc21f" stroke-width="5"/><rect x="34" y="31" width="12" height="14" rx="3" fill="#ffd93d"/></g></svg>`;
const KARTU = ["AG", "G", "GG", "GAG", "AA", "2A", "GA"];
function pHutan() {
  const K = D.kerja[2];
  if (!K.mulai)
    return pembuka(
      2,
      "Misi Kedua: Temukan Semua Kemungkinan!",
      "Di hutan ini tersembunyi peti-peti misteri. Setiap peti menyimpan <b>satu kemungkinan hasil</b> pelemparan dua koin.",
    );
  const temu = K.temu || [null, null, null, null],
    isi = K.slot || {},
    tahap = !K.tebak
      ? 1
      : !K.l2a
        ? 2
        : !K.l2b
          ? 3
          : !(K.l2d && K.l2e && K.l2f)
            ? 4
            : 5;
  return `${kepala(2, "Misi Kedua: Temukan Semua Kemungkinan!", tahap)}
 ${langkah(1, "Perkirakan dulu", `<p>Menurutmu, ada berapa hasil berbeda yang mungkin muncul?</p><div class="baris" style="margin-top:8px">${[2, 3, 4, 6].map((n) => `<button class="pil" data-a="tebak" data-v="${n}" aria-pressed="${K.tebak === n}" ${K.tebak ? "disabled" : ""}>${n} hasil</button>`).join("")}</div>`)}
 ${K.tebak ? langkah(2, "Buka empat peti misteri", `<p>Klik sebuah peti, atur sisi kedua koin, lalu buka. Setiap peti harus berisi pasangan yang <b>berbeda</b>.</p><div class="peti" style="margin-top:12px">${temu.map((k, i) => `<button data-a="peti" data-v="${i}" class="${k ? "buka" : ""}" aria-pressed="${petiAktif === i}" ${k ? "disabled" : ""}>${peti(k)}<span>${k ? P(k) : "Peti " + (i + 1)}</span>${k ? koin2(k) : ""}</button>`).join("")}</div>${petiAktif != null && !temu[petiAktif] ? `<div class="tumpuk" style="margin-top:14px;gap:8px"><strong>Kunci Peti ${petiAktif + 1}</strong>${[0, 1].map((c) => `<div class="baris"><span>Koin ${c + 1}:</span>${["G", "A"].map((s) => `<button class="pil" data-a="kunci" data-v="${c}${s}" aria-pressed="${kunciPeti[c] === s}">${s === "G" ? "Garuda (G)" : "Angka (A)"}</button>`).join("")}</div>`).join("")}<div><button class="btn k" data-a="bukapeti">Buka Peti</button></div><div id="u-peti"></div></div>` : ""}${K.l2a ? umpan(true, "Keempat peti sudah terbuka.") : ""}`) : ""}
 ${
   K.l2a
     ? langkah(
         3,
         "Susun papan kemungkinan",
         `<p>Seret kartu ke kotak yang sesuai, atau klik kartu lalu klik kotaknya. Hati-hati, ada kartu pengecoh yang bukan hasil dua koin.</p>${
           K.l2b
             ? ""
             : `<div class="baris" style="margin-top:10px">${KARTU.filter(
                 (k) => !Object.values(isi).includes(k),
               )
                 .map(
                   (k) =>
                     `<button class="pil" draggable="true" data-a="kartu" data-v="${k}" aria-pressed="${kartuAktif === k}">${k === "GAG" ? "(G,A,G)" : k === "G" ? "(G)" : k === "2A" ? "(2,A)" : P(k)}</button>`,
                 )
                 .join("")}</div>`
         }
 <div class="susun"><span></span><strong>Koin 2: G</strong><strong>Koin 2: A</strong>${[
   "G",
   "A",
 ]
   .map(
     (a) =>
       `<strong class="kep">Koin 1: ${a}</strong>${["G", "A"]
         .map((b) => {
           const t = a + b;
           return `<button class="slot ${isi[t] ? "isi-s" : ""}" data-a="slot" data-v="${t}" aria-label="Kotak koin 1 ${a}, koin 2 ${b}">${isi[t] ? "✓ " + P(isi[t]) : "?"}</button>`;
         })
         .join("")}`,
   )
   .join(
     "",
   )}</div><div id="u-susun">${K.l2b ? umpan(true, "Tersusun rapi menurut koin pertama dan kedua. Perhatikan: (G,A) berbeda dengan (A,G) karena posisi koin diperhatikan.") : ""}</div>`,
       )
     : ""
 }
 ${K.l2b ? langkah(4, "Periksa temuanmu", soal("l2d", 2) + (K.l2d ? "<br>" + soal("l2e", 2) : "") + (K.l2e ? "<br>" + soal("l2f", 2) : "")) : ""}
 ${
   K.l2f
     ? langkah(
         5,
         "Tarik kesimpulan",
         `<p><strong>S = ${himp(S)}</strong><br><strong>n(S) = 4</strong></p><p class="kecil" style="margin:8px 0">Perkiraan awalmu: ${K.tebak} hasil.</p>` +
           isian("l2g", 2, [
             [
               "Kumpulan seluruh hasil yang mungkin terjadi disebut …",
               ["ruang sampel", "kejadian", "percobaan"],
             ],
             [
               "Setiap anggota kumpulan itu, misalnya (G,A), disebut …",
               ["titik sampel", "ruang sampel", "peluang"],
             ],
           ]) +
           (K.l2g
             ? simpul(
                 "Seluruh kumpulan hasil yang mungkin disebut <b>ruang sampel (S)</b>. Setiap anggotanya disebut <b>titik sampel</b>.",
               )
             : ""),
       )
     : ""
 }`;
}

/* ===== Lokasi 3: Lembah Pemburu Kejadian ===== */
const MISI = [
  ["Kedua koin menunjukkan Garuda", ["GG"]],
  ["Tepat satu Garuda", ["GA", "AG"]],
  ["Minimal satu Garuda", ["GG", "GA", "AG"]],
  ["Kedua sisi sama", ["GG", "AA"]],
  ["Kedua sisi berbeda", ["GA", "AG"]],
];
const pilM = {};
function pLembah() {
  const K = D.kerja[3];
  if (!K.mulai)
    return pembuka(
      3,
      "Misi Ketiga: Temukan Hasil yang Memenuhi Kejadian!",
      "Jembatan lembah hanya terbuka bagi pemburu yang jeli. Gunakan <b>ruang sampel</b> yang kamu temukan di hutan.",
    );
  const m = [1, 2, 3, 4, 5].filter((i) => K["l3m" + i]).length,
    tahap = m < 5 ? 2 : !K.l3k ? 3 : !K.l3p ? 3 : !K.l3z ? 4 : 5;
  return `${kepala(3, "Misi Ketiga: Temukan Hasil yang Memenuhi Kejadian!", tahap)}
 <section class="card pandu">${img("think", "", "Kibo")}<p>Ruang sampelmu: <strong>S = ${himp(S)}</strong>. Pada setiap misi, pilih semua hasil yang memenuhi.</p></section>
 ${MISI.map(([t, a], x) => {
   const i = x + 1;
   if (i > m + 1) return "";
   const ok = K["l3m" + i];
   return langkah(
     i,
     `Misi ${i}: ${t}`,
     `<div class="kartu-s">${S.map((k) => `<button data-a="misi" data-v="${i}:${k}" aria-pressed="${ok ? a.includes(k) : (pilM[i] || []).includes(k)}" ${ok ? "disabled" : ""}>${koin2(k)}${P(k)}</button>`).join("")}</div>${ok ? umpan(true, `Himpunan kejadian: <b>${himp(a)}</b>. Banyak anggotanya ${a.length}.`) : `<button class="btn" data-a="cekmisi" data-v="${i}">Periksa</button><div id="u-m${i}"></div>`}`,
   );
 }).join("")}
 ${
   m === 5
     ? langkah(
         6,
         "Apa itu kejadian?",
         soal("l3k1", 3) +
           (K.ql3k1 ? "<br>" + soal("l3k2", 3) : "") +
           (K.ql3k2 ? "<br>" + soal("l3k3", 3) : "") +
           (K.ql3k3
             ? "<br>" +
               isian("l3k", 3, [
                 [
                   "Setiap anggota suatu kejadian pasti merupakan anggota …",
                   ["ruang sampel", "kejadian lain", "pelemparan berikutnya"],
                 ],
                 [
                   "Jadi, kejadian adalah …",
                   [
                     "himpunan bagian dari ruang sampel",
                     "gabungan beberapa ruang sampel",
                     "banyaknya lemparan",
                   ],
                 ],
               ])
             : "") +
           (K.l3k
             ? simpul(
                 "<b>Kejadian</b> adalah himpunan bagian dari ruang sampel.",
               )
             : ""),
       )
     : ""
 }
 ${K.l3k ? langkah(7, "Tantangan utama: seberapa mungkin?", `<p><strong>Bagaimana menentukan peluang muncul minimal satu Garuda jika dua keping uang logam dilempar bersamaan?</strong></p><div class="kartu-s">${S.map((k) => `<div class="${K.ql3a ? (k.includes("G") ? "sorot" : "redup") : ""}">${koin2(k)}${P(k)}</div>`).join("")}</div>` + soal("l3s", 3) + (K.ql3s ? "<br>" + soal("l3a", 3) : "") + (K.ql3a ? "<br>" + soal("l3r", 3) : "") + (K.ql3r ? "<br>" + soal("l3f", 3) : "") + (K.l3p ? `<div class="umpan" style="flex-direction:column;align-items:flex-start"><span class="rumus">P(A) = ${pecahan("n(A)", "n(S)")}</span><span>P(A) = peluang kejadian A<br>n(A) = banyak anggota kejadian A<br>n(S) = banyak anggota ruang sampel</span><span>A = ${himp(["GG", "GA", "AG"])}, n(A) = 3, n(S) = 4, maka <b>P(A) = 3/4</b></span></div>` : "")) : ""}
 ${
   K.l3p
     ? langkah(
         8,
         "Buktikan dan simpulkan",
         soal("l3v1", 3) +
           (K.ql3v1 ? "<br>" + soal("l3v2", 3) : "") +
           (K.ql3v2
             ? "<br>" +
               isian("l3z", 3, [
                 [
                   "Peluang teoretis suatu kejadian adalah perbandingan antara …",
                   [
                     "banyak anggota kejadian dan banyak anggota ruang sampel",
                     "banyak anggota ruang sampel dan banyak koin",
                     "sisi Garuda dan sisi Angka",
                   ],
                 ],
                 [
                   "Cara ini berlaku jika setiap titik sampel …",
                   [
                     "memiliki kesempatan muncul yang sama",
                     "ditulis dengan huruf yang sama",
                     "sudah pernah muncul",
                   ],
                 ],
               ])
             : "") +
           (K.l3z
             ? simpul(
                 "Jika semua hasil berkesempatan sama, <b>P(A) = n(A) / n(S)</b>. Hebat! Kamu berhasil menemukan rahasia peluang!",
               )
             : ""),
       )
     : ""
 }`;
}
/* setelah jawaban benar: tandai aktivitas lokasi */
function sesudahSoal(id) {
  if (id === "l3f") return selesaikan("l3p");
  if (["l1b", "l1f", "l2d", "l2e", "l2f"].includes(id)) selesaikan(id);
}

/* ===== Materi ===== */
const kartuS = (a) =>
  `<div class="kartu-s">${S.map((k) => `<div class="${a ? (a.includes(k) ? "sorot" : "redup") : ""}">${koin2(k)}${P(k)}</div>`).join("")}</div>`;
function pMateri() {
  const m = (h, t, isi) =>
    `<section class="card"><h2>${h}. ${t}</h2>${isi}</section>`;
  return `<div class="judul"><h1>Jelajahi Materi Peluang</h1><button class="btn k" data-a="gulir" data-v="latihan">Ke Latihan Mandiri</button></div>
<div class="grid2">${m("A", "Percobaan", `<p><b>Percobaan</b> adalah kegiatan yang dapat diulang, yang hasilnya tidak dapat dipastikan sebelumnya tetapi semua kemungkinannya dapat diketahui.</p><div class="pandu">${img("happy", "", "Kibo")}<p>Contoh: melempar dua keping uang logam secara bersamaan.</p></div>`)}
${m("B", "Titik Sampel", `<p><b>Titik sampel</b> adalah satu hasil yang mungkin dari suatu percobaan. Hasil ditulis (koin 1, koin 2).</p>${kartuS()}<p class="kecil">(G,A) berbeda dengan (A,G).</p>`)}</div>
${m("C", "Ruang Sampel", `<p><b>Ruang sampel (S)</b> adalah kumpulan seluruh hasil yang mungkin.</p><p><strong>S = ${himp(S)}</strong><br><strong>n(S) = 4</strong></p><div class="gulir"><table><tr><th>Koin 1 \\ Koin 2</th><th>G</th><th>A</th></tr><tr><th>G</th><td>(G,G)</td><td>(G,A)</td></tr><tr><th>A</th><td>(A,G)</td><td>(A,A)</td></tr></table></div>`)}
${m("D", "Kejadian", `<p><b>Kejadian</b> adalah himpunan bagian dari ruang sampel.</p><div class="grid2">${MISI.map(([t, a]) => `<div><h3>${t}</h3>${kartuS(a)}<p class="kecil">${himp(a)}, banyak anggota ${a.length}</p></div>`).join("")}</div>`)}
${m(
  "E",
  "Peluang Teoretis",
  `<p><b>Peluang teoretis</b> adalah perbandingan banyaknya hasil yang memenuhi kejadian dengan banyaknya seluruh hasil yang mungkin, ketika semua hasil memiliki kesempatan yang sama.</p><p style="margin:12px 0"><span class="rumus">P(A) = ${pecahan("n(A)", "n(S)")}</span></p><p>P(A): peluang kejadian A<br>n(A): banyak anggota kejadian A<br>n(S): banyak anggota ruang sampel</p>
<h3 style="margin-top:14px">Contoh: peluang tepat satu Garuda</h3>${kartuS(["GA", "AG"])}<ol><li>S = ${himp(S)}, jadi n(S) = 4.</li><li>A = ${himp(["GA", "AG"])}, jadi n(A) = 2.</li><li>P(A) = 2/4 = <b>1/2</b>.</li></ol>
<h3>Nilai peluang berada dari 0 sampai 1</h3><div class="grid3" style="margin-top:8px"><div class="pil"><b>P(A) = 0</b><br>Kejadian mustahil, misalnya muncul tiga Garuda dari dua koin.</div><div class="pil"><b>0 &lt; P(A) &lt; 1</b><br>Kejadian mungkin terjadi, misalnya kedua koin Garuda (1/4).</div><div class="pil"><b>P(A) = 1</b><br>Kejadian pasti, misalnya muncul paling banyak dua Garuda.</div></div>`,
)}
<section class="card latih" id="latihan">${vLatih()}</section>`;
}

/* ===== generator latihan ===== */
const EV = [
  [
    "tepat satu Garuda",
    ["GA", "AG"],
    "Cari pasangan yang memuat huruf G persis satu kali.",
  ],
  [
    "minimal satu Garuda",
    ["GG", "GA", "AG"],
    "Minimal satu berarti satu atau dua Garuda.",
  ],
  [
    "minimal satu Angka",
    ["GA", "AG", "AA"],
    "Minimal satu berarti satu atau dua Angka.",
  ],
  ["kedua sisi sama", ["GG", "AA"], "Cari pasangan dengan dua huruf kembar."],
  [
    "kedua sisi berbeda",
    ["GA", "AG"],
    "Cari pasangan dengan dua huruf yang tidak sama.",
  ],
  ["tidak ada Garuda", ["AA"], "Singkirkan semua pasangan yang memuat G."],
  [
    "koin pertama menunjukkan Garuda",
    ["GG", "GA"],
    "Lihat huruf pertama saja.",
  ],
  ["koin kedua menunjukkan Angka", ["GA", "AA"], "Lihat huruf kedua saja."],
  ["kedua koin menunjukkan Garuda", ["GG"], "Kedua hurufnya harus G."],
  ["tepat dua Angka", ["AA"], "Kedua hurufnya harus A."],
  [
    "sisi koin pertama dan kedua tidak sama",
    ["AG", "GA"],
    "Bandingkan huruf pertama dengan huruf kedua.",
  ],
];
const CERITA = [
  "Di taman, Kibo melempar dua koin sekaligus.",
  "Untuk membuka peti di hutan, Kibo melempar dua koin.",
  "Di jembatan lembah, penjaga meminta Kibo melempar dua koin.",
  "Kibo dan temannya memakai dua koin untuk menentukan arah jalan.",
  "Saat beristirahat di tenda, Kibo melempar dua koin bersamaan.",
];
const BANK = [
  ...EV.flatMap((_, i) => [`P${i}`, `N${i}`, `H${i}`]),
  "S0",
  "S1",
  "S2",
];
function buatSoal(kode) {
  const t = kode[0],
    i = +kode.slice(1),
    c = CERITA[Math.floor(Math.random() * CERITA.length)];
  let q,
    benar,
    lain,
    hint,
    bahas,
    a = null;
  if (t === "S") {
    a = S;
    const d = [
      [
        "Manakah ruang sampel percobaan tersebut?",
        himp(S),
        [himp(["GG", "GA", "AA"]), "{G, A}", himp(["GG", "AA"])],
        "Pasangkan setiap sisi koin 1 dengan setiap sisi koin 2.",
      ],
      [
        "Berapa banyak anggota ruang sampel, n(S)?",
        "4",
        ["2", "3", "8"],
        "Hitung semua pasangan (koin 1, koin 2).",
      ],
      [
        "Manakah yang merupakan satu titik sampel?",
        "(A,G)",
        ["{G, A}", "n(S) = 4", "Dua keping uang logam"],
        "Titik sampel adalah satu hasil lengkap dari kedua koin.",
      ],
    ][i];
    [q, benar, lain, hint] = d;
    bahas = [
      `Koin 1 bisa G atau A. Koin 2 juga bisa G atau A.`,
      `S = ${himp(S)}`,
      `Jawaban: ${benar}`,
    ];
  } else {
    const [nm, set, h] = EV[i];
    a = set;
    hint = h;
    const n = set.length;
    if (t === "H") {
      q = `Manakah himpunan anggota kejadian “${nm}”?`;
      benar = himp(set);
      lain = acak(
        [
          ["GG"],
          ["AA"],
          ["GA", "AG"],
          ["GG", "AA"],
          ["GG", "GA", "AG"],
          ["GA", "AG", "AA"],
          ["GG", "GA"],
          ["GA", "AA"],
          ["GG", "AG"],
          ["AG", "AA"],
        ].filter((x) => !sama(x, set)),
      )
        .slice(0, 3)
        .map(himp);
      bahas = [
        `S = ${himp(S)}`,
        `Pilih hasil yang memenuhi “${nm}”.`,
        `A = ${benar}`,
      ];
    } else if (t === "N") {
      q = `Berapa banyak anggota kejadian “${nm}”?`;
      benar = String(n);
      lain = ["0", "1", "2", "3", "4"].filter((x) => x !== benar);
      lain = acak(lain).slice(0, 3);
      bahas = [`A = ${himp(set)}`, `n(A) = ${n}`];
    } else {
      q = `Berapa peluang muncul kejadian “${nm}”?`;
      const F = ["0", "1/4", "1/2", "3/4", "1"];
      benar = F[n];
      lain = acak(F.filter((x) => x !== benar)).slice(0, 3);
      bahas = [
        `n(S) = 4`,
        `A = ${himp(set)}, jadi n(A) = ${n}`,
        `P(A) = n(A)/n(S) = ${n}/4${n === 2 ? " = 1/2" : ""}`,
      ];
    }
  }
  return {
    kode,
    cerita: c,
    q,
    benar,
    opsi: acak([benar, ...lain]),
    hint,
    bahas,
    a,
    pilih: null,
    cek: false,
    petunjuk: false,
  };
}
let L = null;
function soalBaru() {
  if (!D.antre.length) {
    D.antre = acak(BANK);
    if (D.antre[0] === D.soalAkhir) D.antre.push(D.antre.shift());
  }
  const k = D.antre.shift();
  D.soalAkhir = k;
  simpan();
  L = buatSoal(k);
}
function vLatih() {
  if (!L) soalBaru();
  return `<div class="pandu">${img(L.cek ? (L.pilih === L.benar ? "happy" : "think") : "think", "", "Kibo")}<div><h2>Latihan Mandiri Bersama Kibo</h2><p class="kecil">${L.cerita}</p></div></div><p style="margin-top:12px"><strong>${L.q}</strong></p><div class="opsi">${L.opsi.map((o, i) => `<button data-a="lpilih" data-v="${i}" ${L.cek ? "disabled" : ""} class="${L.cek ? (o === L.benar ? "benar" : o === L.pilih ? "keliru" : "") : o === L.pilih ? "dipilih" : ""}" aria-pressed="${o === L.pilih}">${o}</button>`).join("")}</div>
${L.petunjuk ? `<div class="umpan no2">${img("think")}<span>Petunjuk: ${L.hint}</span></div>` : ""}<div class="baris" style="margin-top:12px"><button class="btn o" data-a="lhint">Lihat Petunjuk</button><button class="btn" data-a="lcek" ${L.cek || L.pilih == null ? "disabled" : ""}>Periksa Jawaban</button><button class="btn k" data-a="lnext">Soal Berikutnya</button></div>
${L.cek ? `<div role="status" style="margin-top:14px"><h3>${L.pilih === L.benar ? "✅ Jawabanmu benar!" : "Jawabanmu belum tepat."}</h3><p>Jawaban yang benar: <b>${L.benar}</b></p><ol>${L.bahas.map((b) => `<li>${b}</li>`).join("")}</ol>${kartuS(L.a)}<p class="kecil">Kartu yang disorot adalah ${L.kode[0] === "S" ? "anggota ruang sampel" : "anggota kejadian"}.</p></div>` : ""}`;
}

/* ===== Evaluasi & Refleksi ===== */
/* [topik, soal, benar, pengecoh[], bahasan] */
const KUIS = [
  [
    "percobaan",
    "Manakah yang merupakan percobaan dalam konteks peluang?",
    "Melempar dua keping uang logam dan mengamati sisi yang muncul",
    [
      "Menghitung harga dua keping uang logam",
      "Menyusun dua koin sesuai keinginan",
      "Menggambar lambang Garuda",
    ],
    "Percobaan menghasilkan hasil yang tidak dapat dipastikan sebelumnya.",
  ],
  [
    "percobaan",
    "Sebelum dua koin seimbang dilempar, pernyataan yang tepat adalah …",
    "Hasilnya belum pasti, tetapi semua kemungkinannya dapat didaftar",
    [
      "Hasilnya pasti (G,G)",
      "Tidak ada yang dapat diketahui",
      "Hasilnya pasti berbeda dari lemparan sebelumnya",
    ],
    "Semua kemungkinan ada dalam ruang sampel, tetapi hasil satu lemparan tidak pasti.",
  ],
  [
    "titik",
    "Koin pertama menunjukkan Angka dan koin kedua Garuda. Titik sampelnya …",
    "(A,G)",
    ["(G,A)", "(A,A)", "{A, G, A}"],
    "Urutan penulisan adalah (koin 1, koin 2).",
  ],
  [
    "titik",
    "Mengapa (G,A) dan (A,G) adalah titik sampel yang berbeda?",
    "Urutan koin pertama dan kedua diperhatikan",
    [
      "Nilai koinnya berubah",
      "Salah satunya mustahil",
      "Huruf G lebih penting daripada A",
    ],
    "Posisi huruf menunjukkan koin yang berbeda.",
  ],
  [
    "ruang",
    "Ruang sampel pelemparan dua keping uang logam adalah …",
    himp(S),
    [himp(["GG", "GA", "AA"]), "{G, A}", himp(["GG", "AA"])],
    "Ada empat pasangan hasil.",
  ],
  [
    "ruang",
    "Nilai n(S) pada pelemparan dua keping uang logam adalah …",
    "4",
    ["2", "3", "8"],
    "S memiliki empat anggota.",
  ],
  [
    "kejadian",
    "Anggota kejadian “minimal satu Angka” adalah …",
    himp(["GA", "AG", "AA"]),
    [himp(["GA", "AG"]), himp(["AA"]), himp(["GG", "GA", "AG"])],
    "Minimal satu Angka mencakup satu atau dua Angka.",
  ],
  [
    "kejadian",
    "Kejadian pada suatu percobaan merupakan …",
    "Himpunan bagian dari ruang sampel",
    [
      "Seluruh percobaan yang diulang",
      "Selalu satu titik sampel",
      "Lawan dari ruang sampel",
    ],
    "Kejadian berisi sebagian (atau semua, atau tidak satu pun) anggota S.",
  ],
  [
    "peluang",
    "Peluang muncul tepat satu Garuda adalah …",
    "1/2",
    ["1/4", "3/4", "1"],
    "A = {(G,A), (A,G)}, jadi P(A) = 2/4 = 1/2.",
  ],
  [
    "peluang",
    "Peluang muncul minimal satu Garuda adalah …",
    "3/4",
    ["1/4", "1/2", "4/3"],
    "n(A) = 3 dan n(S) = 4.",
  ],
  [
    "peluang",
    "Peluang kedua koin menunjukkan Angka adalah …",
    "1/4",
    ["1/2", "3/4", "0"],
    "Hanya (A,A), jadi 1/4.",
  ],
  [
    "peluang",
    "Peluang muncul tiga Garuda pada pelemparan dua keping uang logam adalah …",
    "0",
    ["1/4", "1/2", "1"],
    "Kejadian mustahil memiliki peluang 0.",
  ],
];
let KS = null;
function kuisBaru() {
  const pil = [];
  [
    "percobaan",
    "titik",
    "ruang",
    "kejadian",
    "peluang",
    "peluang",
    "peluang",
  ].forEach((t) =>
    pil.push(acak(KUIS.filter((q) => q[0] === t && !pil.includes(q)))[0]),
  );
  KS = {
    id: D.id,
    s: acak(pil).map((q) => ({ q, o: acak([q[2], ...q[3]]) })),
    j: {},
    selesai: false,
  };
}
function vKuis() {
  if (!KS || KS.id !== D.id) KS = null;
  const info =
    D.quiz.last != null
      ? `<p>Skor terakhir: <b>${D.quiz.last}</b> · Skor tertinggi: <b>${D.quiz.best}</b></p>`
      : "";
  if (!KS)
    return `<p>7 soal pilihan ganda tentang percobaan, titik sampel, ruang sampel, kejadian, dan peluang teoretis.</p>${info}<p style="margin-top:10px"><button class="btn k" data-a="kuis">${D.quiz.last != null ? "Kerjakan Ulang Kuis" : "Mulai Kuis"}</button></p>`;
  return `${KS.selesai ? `<div class="skor"><span>Skor kuis</span><b>${D.quiz.last}/100</b></div>` + info : ""}${KS.s.map(({ q, o }, i) => `<fieldset style="border:0;padding:0;margin:16px 0 0"><legend style="padding:0"><b>${i + 1}. ${q[1]}</b></legend><div class="opsi">${o.map((x, n) => `<button data-a="kpilih" data-v="${i}:${n}" aria-pressed="${KS.j[i] === x}" ${KS.selesai ? "disabled" : ""} class="${KS.selesai ? (x === q[2] ? "benar" : KS.j[i] === x ? "keliru" : "") : KS.j[i] === x ? "dipilih" : ""}">${x}</button>`).join("")}</div>${KS.selesai ? `<p class="kecil" style="margin-top:6px"><b>${KS.j[i] === q[2] ? "Benar." : "Belum tepat."}</b> Pembahasan: ${q[4]}</p>` : ""}</fieldset>`).join("")}<p style="margin-top:16px">${KS.selesai ? '<button class="btn k" data-a="kuis">Kerjakan Ulang Kuis</button>' : '<button class="btn" data-a="kirimkuis">Selesai & Lihat Skor</button>'}</p><p class="salah-teks" id="u-kuis" role="alert"></p>`;
}
const EMO = [
  ["😄", "Sangat senang"],
  ["🙂", "Senang"],
  ["😐", "Biasa saja"],
  ["😕", "Masih bingung"],
];
const TANYA = [
  "Apa konsep baru yang kamu temukan selama petualangan PeKA?",
  "Bagian eksplorasi mana yang paling menarik?",
  "Bagaimana caramu menentukan peluang suatu kejadian?",
];
function dataLap() {
  const lg = LENCANA.filter((l) => l.ok(D)).map((l) => l.n);
  return {
    identitas:
      D.role === "siswa"
        ? [
            ["Kelompok", D.nama],
            ["Kelas", D.kelas],
            ["Anggota", D.anggota],
          ]
        : [
            ["Nama", D.nama],
            ["Jenis pengguna", "Umum"],
          ],
    capaian: [
      [
        "Penyelesaian lokasi",
        [1, 2, 3]
          .map((i) => `${LOK[i].n}: ${D.done[i] ? "selesai" : "belum"}`)
          .join("; "),
      ],
      ["Jumlah percobaan koin", D.lempar + " kali"],
      [
        "Ruang sampel yang ditemukan",
        D.done[2] ? "S = " + himp(S) : "Belum ditemukan",
      ],
      [
        "Rumus yang ditemukan",
        D.done[3] ? "P(A) = n(A)/n(S)" : "Belum ditemukan",
      ],
      ["Total bintang", totalBintang() + " dari 20"],
      ["Lencana", lg.length ? lg.join(", ") : "Belum ada"],
    ],
  };
}
const dl = (a) =>
  `<dl class="data">${a.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
const lengkap = () =>
  D.done[1] &&
  D.done[2] &&
  D.done[3] &&
  D.quiz.last != null &&
  D.refleksi.kirim;
const diViewer = () => typeof window.claude?.use === "function";
function isiRingkas() {
  const L2 = dataLap(),
    r = D.refleksi;
  return (
    dl(L2.identitas) +
    "<br>" +
    dl([
      ...L2.capaian,
      ["Skor kuis", `Terakhir ${D.quiz.last}, tertinggi ${D.quiz.best}`],
      ["Perasaan setelah belajar", r.mood],
      ...TANYA.map((t, i) => [t, r["q" + i]]),
    ])
  );
}
function pEval() {
  const L2 = dataLap(),
    r = D.refleksi;
  return `<h1 style="color:var(--tua)">Evaluasi &amp; Refleksi</h1>
<section class="card"><div class="pita">Kartu Laporan Belajar ${D.role === "siswa" ? "Kelompok" : ""}</div><p class="kecil" style="margin-top:14px;text-align:center">Jejak Petualangan ${D.role === "siswa" ? "Kelompokmu" : "Kamu"}</p><div class="lap">${img("trophy", "", "Kibo membawa piala dan kaca pembesar")}<div>${dl(L2.capaian)}</div><div class="tumpuk"><div class="balon">${D.done[3] ? "Hebat! Kamu telah menyelesaikan petualangan ini!" : "Selesaikan semua pos untuk melengkapi laporanmu!"}</div>${dl(L2.identitas)}<div class="skor"><span>Skor Kuis Akhir</span><b>${D.quiz.last == null ? "–" : D.quiz.last + "/100"}</b></div><button class="btn o" data-a="ke" data-v="peta">Ulangi Eksplorasi</button></div></div></section>
<section class="card" id="kuis"><h2>Kuis Evaluasi Akhir</h2>${vKuis()}</section>
<section class="card tumpuk" id="refleksi"><div class="pandu">${img("happy", "", "Kibo")}<h2>Refleksi Bersama Kibo</h2></div>${TANYA.map((t, i) => `<div><label for="r${i}">${i + 1}. ${t}</label><textarea id="r${i}" rows="2" maxlength="600">${esc(r["q" + i] || "")}</textarea></div>`).join("")}<div><strong>Bagaimana perasaanmu setelah belajar?</strong><div class="emo opsi" style="display:grid">${EMO.map(([e, t]) => `<button data-a="mood" data-v="${t}" aria-pressed="${r.mood === t}" class="${r.mood === t ? "dipilih" : ""}"><span aria-hidden="true">${e}</span>${t}</button>`).join("")}</div></div><p class="salah-teks" id="u-ref" role="alert"></p><div><button class="btn" data-a="kirimref">Kirim Refleksi</button></div>${r.kirim ? umpan(true, "Terima kasih telah menyelesaikan petualangan PeKA!") : ""}</section>
${lengkap() ? `<section class="card tumpuk" id="cetak"><div class="pita">Ringkasan Laporan Belajar PeKA</div>${isiRingkas()}<div class="baris no-print"><button class="btn k" data-a="unduh">Unduh / Simpan Laporan</button>${diViewer() ? '<span class="kecil">Untuk PDF: unduh laporan, buka filenya di browser, lalu pilih Cetak / Simpan sebagai PDF.</span>' : '<button class="btn" data-a="cetak">Cetak Laporan</button>'}</div></section>` : `<section class="card"><h3>Ringkasan laporan siap cetak</h3><p class="kecil">Muncul setelah tiga lokasi selesai, kuis dikerjakan, dan refleksi dikirim.</p></section>`}`;
}
function htmlLaporan() {
  return `
    <!doctype html>
    <html lang="id">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <title>Laporan Belajar PeKA</title>
        <style>
          body{
            font:15px/1.5 system-ui,sans-serif;
            color:#3b2314;
            max-width:720px;
            margin:24px auto;
            padding:0 16px
          }
          h1{
            background:#39834A;
            color:#fff;
            border-radius:12px;
            padding:12px;
            font-size:22px;
            text-align:center;
            -webkit-print-color-adjust:exact;
            print-color-adjust:exact
          }
          dl{
            border:1px solid #d9c48b;
            border-radius:10px;
            padding:0 14px
          }
          dl div{
            padding:7px 0;
            border-bottom:1px dashed #d9c48b;
            break-inside:avoid
          }
          dl div:last-child{
            border:0
          }
          dt{
            font-size:12px;
            color:#75614a
          }
          dd{
            margin:0;
            font-weight:700;
            overflow-wrap:anywhere;
            white-space:pre-wrap
          }
          button{
            font:inherit;
            padding:9px 20px
          }
          @media print{button{display:none}
          @page{margin:15mm}}
        </style>
      </head>
      <body>
        <h1>Ringkasan Laporan Belajar PeKA</h1>
        <p>Petualangan Konsep Peluang, Matematika kelas IX SMP</p>
          ${isiRingkas().replace(/ class="data"/g, "")}
        <button onclick="print()">Cetak / Simpan sebagai PDF</button>
      </body>
    </html>`;
}
async function unduh() {
  const nama =
      "laporan-peka-" +
      (D.nama.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "siswa") +
      ".html",
    data = htmlLaporan();
  try {
    if (diViewer()) {
      const d = await window.claude.use("downloads");
      if (!d) {
        toast("Unduhan tidak tersedia pada tampilan ini.", "think");
        return;
      }
      await d.save({ filename: nama, data });
    } else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([data], { type: "text/html" }));
      a.download = nama;
      document.body.append(a);
      a.click();
      a.remove();
    }
    toast("Laporan disimpan.", "happy");
  } catch (e) {
    toast("Laporan belum tersimpan. Tekan tombol unduh sekali lagi.", "think");
  }
}

/* ===== router ===== */
const HAL = {
  beranda: pBeranda,
  peta: pPeta,
  materi: () => pMateri(),
  evaluasi: pEval,
  taman: pTaman,
  hutan: pHutan,
  lembah: pLembah,
};
let rute = null;
const KUNCI_MSG =
  "Selesaikan dulu semua pos petualanganmu untuk membuka menu ini ya!";
function render(tetap) {
  const r = location.hash.slice(1);
  const root = $("#root");
  if (!D) {
    const isi = r === "masuk" ? pMasuk() : pLanding();
    root.innerHTML = isi;
    if (rute !== r) scrollTo(0, 0);
    rute = r;
    return;
  }
  if (!HAL[r]) {
    history.replaceState(
      null,
      "",
      "#" + (D.role === "siswa" && !D.unlocked ? "peta" : "beranda"),
    );
    return render();
  }
  if (["beranda", "materi", "evaluasi"].includes(r) && !bebas()) {
    history.replaceState(null, "", "#peta");
    toast(KUNCI_MSG, "think");
    return render();
  }
  const i = LOK.findIndex((l) => l && l.r === r);
  if (i > 0 && !terbuka(i)) {
    history.replaceState(null, "", "#peta");
    toast(`Selesaikan ${LOK[i - 1].n} dulu ya!`, "think");
    return render();
  }
  const y = scrollY,
    fokus = document.activeElement?.dataset?.a
      ? [document.activeElement.dataset.a, document.activeElement.dataset.v]
      : null;
  if (rute !== r && r === "materi") L = null;
  root.innerHTML = kerangka(r, HAL[r]());
  if (rute === r || tetap) {
    scrollTo(0, y);
    if (fokus) {
      const e = [...root.querySelectorAll("[data-a]")].find(
        (x) =>
          x.dataset.a === fokus[0] && x.dataset.v === fokus[1] && !x.disabled,
      );
      e?.focus({ preventScroll: true });
    }
  } else scrollTo(0, 0);
  rute = r;
}
addEventListener("hashchange", () => {
  $(".tirai")?.remove();
  render();
});
const salin = (id, h) => {
  const e = $("#" + id);
  if (e) e.innerHTML = h;
};
const toggle = (arr, v) =>
  arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
function taruh(kartu, slot) {
  const K = D.kerja[2];
  K.slot ??= {};
  if (!kartu) {
    salin(
      "u-susun",
      umpan(false, "Pilih sebuah kartu dulu, lalu klik kotaknya."),
    );
    return;
  }
  if (K.slot[slot]) return;
  if (kartu !== slot) {
    K.salah = (K.salah || 0) + 1;
    simpan();
    bunyi(220, 0.2);
    const h = !S.includes(kartu)
      ? "Hasil dua koin selalu berupa pasangan dua sisi, masing-masing G atau A."
      : `Kotak ini untuk koin 1 = ${slot[0]} dan koin 2 = ${slot[1]}. Baca huruf kartumu sesuai urutan.`;
    salin("u-susun", umpan(false, h));
    return;
  }
  K.slot[slot] = kartu;
  kartuAktif = null;
  simpan();
  bunyi(700);
  if (Object.keys(K.slot).length === 4) {
    if (!K.salah) raih("l2bonus");
    selesaikan("l2b");
    render();
  } else {
    render();
    salin("u-susun", umpan(true, "Tepat! Lanjutkan kotak lainnya."));
  }
}
const AKSI = {
  ke: (v) => pergi(v || "awal"),
  gulir: (v) => $("#" + v)?.scrollIntoView({ behavior: "smooth" }),
  info: (v) =>
    modal(
      img(LOK[v].img).replace(
        "<img",
        '<img style="width:100%;border-radius:14px"',
      ) +
        `<h2>${LOK[v].n}</h2><p>${LOK[v].d}</p><p class="kecil">Waktu terpandu ${LOK[v].w / 60} menit, tersedia ${LOK[v].max} bintang.</p>`,
      [
        {
          t: "Mulai Petualangan",
          c: "k",
          f: () => pergi(D ? "peta" : "masuk"),
        },
        { t: "Tutup", c: "o" },
      ],
    ),
  peran: (v) => {
    peran = v;
    render();
  },
  menu: (v) => {
    if (v !== "peta" && !bebas()) {
      tutupLaci();
      toast(KUNCI_MSG, "think");
      return;
    }
    tutupLaci();
    pergi(v);
  },
  laci: () => {
    const a = $("#app"),
      b = a.classList.toggle("laci");
    $(".latar-laci").hidden = !b;
    if (b) $(".menu button").focus();
  },
  logout: () =>
    modal(
      img("think") +
        "<h2>Apakah kamu yakin ingin keluar dari petualangan?</h2>",
      [
        { t: "Tetap di sini" },
        {
          t: "Ya, Keluar",
          c: "o",
          f: () => {
            simpan();
            simpanan.del("peka.sesi");
            sesi = D = null;
            L = KS = posAsal = petiAktif = null;
            Object.keys(pilM).forEach((k) => delete pilM[k]);
            Object.keys(salah).forEach((k) => delete salah[k]);
            $(".toast")?.remove();
            AKSI.ke("");
          },
        },
      ],
    ),
  lanjut: () => {
    const i = [1, 2, 3].find((i) => !D.done[i]);
    pergi(i ? LOK[i].r : "peta");
  },
  lencana: (v) => {
    const l = LENCANA[v];
    modal(
      `<div class="lencana ${l.ok(D) ? "" : "belum"}" style="width:110px"><button tabindex="-1">${medali(l)}</button></div><h2>${l.n}</h2><p>${l.d}</p><p class="kecil">Syarat: ${l.s}<br>Status: <b>${l.ok(D) ? "Diperoleh" : "Terkunci"}</b></p>`,
      [{ t: "Tutup" }],
    );
  },
  pos: (v) => {
    if (terbuka(+v)) pergi(LOK[v].r);
    else
      toast(
        `Pos ini masih terkunci. Selesaikan ${LOK[v - 1].n} dulu ya!`,
        "think",
      );
  },
  sembunyi: () => {
    D.sembunyi = !D.sembunyi;
    simpan();
    render();
  },
  mulai: (v) => {
    D.kerja[v].mulai = true;
    simpan();
    render();
  },
  ulang: (v) =>
    modal(
      img("think") +
        `<h2>Ulangi ${LOK[v].n}?</h2><p>Aktivitas di pos ini dimulai dari awal. Bintang, lencana, menu yang terbuka, dan buku catatan tetap tersimpan.</p>`,
      [
        { t: "Batal", c: "o" },
        {
          t: "Ya, Ulangi",
          f: () => {
            D.kerja[v] = {};
            D.waktu[v] = { t: 0 };
            petiAktif = kartuAktif = null;
            kunciPeti = ["", ""];
            Object.keys(pilM).forEach((k) => delete pilM[k]);
            Object.keys(Q)
              .filter((k) => k[1] == v)
              .forEach((k) => {
                delete salah[k];
                delete urut[k];
              });
            if (D.done[v] && D.role === "siswa") D.mode = "santai";
            simpan();
            render();
            scrollTo(0, 0);
          },
        },
      ],
    ),
  jawab: (v) => {
    const [id, i, loc] = v.split(":");
    if (+i === 0) {
      delete salah[id];
      D.kerja[loc]["q" + id] = true;
      bunyi(760);
      sesudahSoal(id);
      simpan();
    } else {
      salah[id] = +i;
      bunyi(220, 0.2);
    }
    render();
  },
  isian: (v) => {
    const [id, n, loc] = v.split(":");
    let ok = true,
      kosong = false;
    for (let i = 0; i < n; i++) {
      const x = $(`#${id}-${i}`).value;
      if (x === "") kosong = true;
      else if (x !== "0") ok = false;
    }
    if (kosong || !ok) {
      salin(
        id + "-u",
        umpan(
          false,
          kosong
            ? "Lengkapi semua pilihan dulu ya."
            : "Masih ada yang belum tepat. Lihat kembali hasil aktivitasmu di atas.",
        ),
      );
      return;
    }
    selesaikan(id);
    render();
  },
  dugaan: (v) => {
    const K = D.kerja[1];
    K.dugaan = toggle(K.dugaan || [], v);
    simpan();
    render();
  },
  simpandugaan: () => {
    if (!D.kerja[1].dugaan?.length) {
      toast("Pilih minimal satu pasangan sebagai dugaanmu.", "think");
      return;
    }
    selesaikan("l1a");
    render();
  },
  lempar: (v) => lempar(+v),
  suara: () => {
    D.suara = !D.suara;
    simpan();
    $("[data-a=suara]").textContent = D.suara
      ? "🔊 Suara aktif"
      : "🔇 Suara mati";
    bunyi();
  },
  reset: () => {
    if (!D.hist.length) {
      toast("Catatanmu masih kosong.");
      return;
    }
    modal(
      img("think") +
        "<h2>Hapus catatan percobaan?</h2><p>Semua baris di buku catatan akan dihapus. Bintangmu tetap aman.</p>",
      [
        { t: "Batal", c: "o" },
        {
          t: "Ya, Hapus",
          f: () => {
            D.hist = [];
            if (!D.kerja[1].l1d) D.kerja[1].n = 0;
            if (!D.kerja[1].l1e) D.kerja[1].olah = [];
            simpan();
            render();
          },
        },
      ],
    );
  },
  olah: (v) => {
    const K = D.kerja[1];
    K.olah = toggle(K.olah || [], v);
    simpan();
    render();
  },
  cekolah: () => {
    const muncul = S.filter((k) => D.hist.includes(k));
    if (!muncul.length) {
      salin(
        "u-olah",
        umpan(false, "Buku catatan kosong. Lempar koin dulu ya."),
      );
      return;
    }
    if (!sama(D.kerja[1].olah || [], muncul)) {
      salin(
        "u-olah",
        umpan(
          false,
          "Cocokkan lagi dengan kotak banyak kemunculan. Pasangan bernilai 0 berarti belum muncul.",
        ),
      );
      return;
    }
    selesaikan("l1e");
    render();
  },
  tebak: (v) => {
    D.kerja[2].tebak = +v;
    simpan();
    render();
  },
  peti: (v) => {
    petiAktif = +v;
    kunciPeti = ["", ""];
    render();
  },
  kunci: (v) => {
    kunciPeti[v[0]] = v[1];
    render();
  },
  bukapeti: () => {
    const K = D.kerja[2],
      k = kunciPeti.join("");
    K.temu ??= [null, null, null, null];
    if (k.length < 2) {
      salin("u-peti", umpan(false, "Atur sisi kedua koin dulu."));
      return;
    }
    if (K.temu.includes(k)) {
      salin(
        "u-peti",
        umpan(
          false,
          `${P(k)} sudah ditemukan di peti lain. Coba ubah sisi salah satu koin.`,
        ),
      );
      return;
    }
    K.temu[petiAktif] = k;
    petiAktif = null;
    kunciPeti = ["", ""];
    bunyi(800);
    if (K.temu.every(Boolean)) selesaikan("l2a");
    simpan();
    render();
  },
  kartu: (v) => {
    kartuAktif = v;
    render();
  },
  slot: (v) => taruh(kartuAktif, v),
  misi: (v) => {
    const [i, k] = v.split(":");
    pilM[i] = toggle(pilM[i] || [], k);
    render();
  },
  cekmisi: (i) => {
    const a = MISI[i - 1][1],
      p = pilM[i] || [];
    if (!sama(p, a)) {
      const lebih = p.some((x) => !a.includes(x));
      bunyi(220, 0.2);
      salin(
        "u-m" + i,
        umpan(
          false,
          !p.length
            ? "Pilih minimal satu kartu."
            : lebih
              ? "Ada kartu yang tidak memenuhi syarat. Periksa huruf pada tiap pasangan."
              : "Masih ada hasil lain yang juga memenuhi syarat. Cek seluruh ruang sampel.",
        ),
      );
      return;
    }
    selesaikan("l3m" + i);
    render();
  },
  lpilih: (v) => {
    L.pilih = L.opsi[v];
    render();
  },
  lhint: () => {
    L.petunjuk = true;
    render();
  },
  lcek: () => {
    L.cek = true;
    bunyi(L.pilih === L.benar ? 800 : 220);
    render();
  },
  lnext: () => {
    soalBaru();
    render();
    $("#latihan").scrollIntoView();
  },
  kuis: () => {
    kuisBaru();
    render();
    $("#kuis").scrollIntoView();
  },
  kpilih: (v) => {
    const [i, n] = v.split(":");
    KS.j[i] = KS.s[i].o[n];
    render();
  },
  kirimkuis: () => {
    const k = KS.s.findIndex((_, i) => KS.j[i] == null);
    if (k >= 0) {
      salin(
        "u-kuis",
        `Soal nomor ${k + 1} belum dijawab. Jawab semua soal dulu ya.`,
      );
      return;
    }
    const b = KS.s.filter((x, i) => KS.j[i] === x.q[2]).length,
      s = Math.round((b / KS.s.length) * 100),
      lama = jmlLencana();
    KS.selesai = true;
    D.quiz = { last: s, best: Math.max(s, D.quiz.best ?? 0) };
    simpan();
    render();
    $("#kuis").scrollIntoView();
    if (jmlLencana() > lama) {
      konfeti();
      toast("Lencana baru: Master Peluang!", "trophy");
    }
  },
  mood: (v) => {
    D.refleksi.mood = v;
    simpan();
    render();
  },
  kirimref: () => {
    const r = D.refleksi;
    if ([0, 1, 2].some((i) => !(r["q" + i] || "").trim()) || !r.mood) {
      salin("u-ref", "Jawab ketiga pertanyaan dan pilih perasaanmu dulu ya.");
      return;
    }
    r.kirim = true;
    simpan();
    siapkanDanKirimLaporan();
    konfeti();
    render();
    toast("Terima kasih telah menyelesaikan petualangan PeKA!", "trophy");
  },
  unduh: () => {
    siapkanDanKirimLaporan();
    unduh();
  },
  cetak: () => window.print(),
};
function tutupLaci() {
  $("#app")?.classList.remove("laci");
  const l = $(".latar-laci");
  if (l) l.hidden = true;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (b && !b.disabled) AKSI[b.dataset.a]?.(b.dataset.v);
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  if (e.target.id === "form-masuk") masuk();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") tutupLaci();
});
document.addEventListener("change", (e) => {
  if (e.target.id === "mode") {
    D.mode = e.target.value;
    simpan();
    render();
  }
});
document.addEventListener("input", (e) => {
  const m = /^r(\d)$/.exec(e.target.id);
  if (m && D) {
    const r = D.refleksi;
    r["q" + m[1]] = e.target.value;
    if (r.kirim && !e.target.value.trim()) r.kirim = false;
    simpan();
  }
});
document.addEventListener("dragstart", (e) => {
  const b = e.target.closest?.("[data-a=kartu]");
  if (b) {
    e.dataTransfer.setData("text/plain", b.dataset.v);
  }
});
document.addEventListener("dragover", (e) => {
  if (e.target.closest?.("[data-a=slot]")) e.preventDefault();
});
document.addEventListener("drop", (e) => {
  const s = e.target.closest?.("[data-a=slot]");
  if (s) {
    e.preventDefault();
    taruh(e.dataTransfer.getData("text/plain"), s.dataset.v);
  }
});
render();

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz3ju6ilWs2jTs5libJpDUcd-TX8AqF24j-OSWmYygChXbGY_LDkjEn0VvPn4feKCLB/exec";

async function kirimDataKeSheets(payload) {
  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors", // Mencegah blokir CORS dari browser
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    });
    console.log("Data berhasil dikirim ke Google Sheets!");
    return true;
  } catch (error) {
    console.error("Gagal mengirim data ke Google Sheets:", error);
    return false;
  }
}

function siapkanDanKirimLaporan() {
  if (!D) return;
  const infoNama =
    D.role === "siswa"
      ? `${D.nama} (${D.kelas}) - Anggota: ${D.anggota}`
      : D.nama;
  const ringkasanFrek = S.map((k) => `${P(k)}: ${D.frek[k] || 0}`).join(", ");
  const peluangEmpirikGG =
    D.lempar > 0 ? ((D.frek.GG || 0) / D.lempar).toFixed(2) : "0";
  const teksRefleksi = [
    D.refleksi.mood ? `[Mood: ${D.refleksi.mood}]` : "",
    TANYA.map((t, i) => `Q${i + 1}: ${D.refleksi["q" + i] || "-"}`).join(" | "),
  ]
    .filter(Boolean)
    .join(" ");

  kirimDataKeSheets({
    nama: infoNama,
    peran: D.role === "siswa" ? "Siswa" : "Umum",
    totalLempar: D.lempar || 0,
    frekuensi: ringkasanFrek,
    peluangEmpirik: peluangEmpirikGG,
    skorKuis: D.quiz.last ?? 0,
    refleksi: teksRefleksi,
  });
}
