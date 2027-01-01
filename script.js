// ===== Edit your wedding details here =====
const CONFIG = {
  groom: "ផល្លា",
  bride: "ពុទ្រា",
  groomParents: "លោក XXX XXXXX\nលោកស្រី XXX XXXXX",
  brideParents: "លោក XXX XXXXX\nលោកស្រី XXX XXXXX",
  date: "2027-02-20T07:00:00+07:00", // +07:00 = Bangkok / Phnom Penh time
  dateText: "ថ្ងៃសៅរ៍ ទី៣០ ខែកុម្ភៈ ឆ្នាំ២០២៧",
  venue: "គេហដ្ឋានខាងស្រី",
  address: "សូមបញ្ចូលអាសយដ្ឋាននៅទីនេះ",
  schedule: [
    ["០៧:០០ ព្រឹក", "ពិធីហែជំនូន"],
    ["០៨:៣០ ព្រឹក", "ពិធីកាត់សក់"],
    ["១០:០០ ព្រឹក", "ពិធីសំពះផ្ទឹម ចងដៃ"],
    ["១១:៣០ ព្រឹក", "ពិសាភោជនាហារថ្ងៃត្រង់"],
    ["០៥:០០ ល្ងាច", "ពិធីជប់លៀង"],
  ],
  photos: ["", "", "", ""], // e.g. "images/photo1.jpg"
  // Opening trailer: put your photos in images/ with these names
  trailer: [1, 2, 3, 4, 5, 6].map((n) => `images/trailer${n}.jpg`),
  qrImage: "images/qr.png",
  mapImage: "images/map.svg", // e.g. "images/map.jpg"
  music: "music/song.mp3", // e.g. "music/song.mp3" (empty = built-in chime)
  rsvpUrl:
    "https://script.google.com/macros/s/AKfycbzhSSnuUYMnlpX7ZlPLqIlu9n7aA2YGCVnmctw6XvW0QZQ-tDExbUTRY4-cJ2hym9g/exec", // form endpoint, e.g. from Formspree (empty = preview only)
};
// ==========================================

const $ = (id) => document.getElementById(id);
document
  .querySelectorAll("[data-c]")
  .forEach((el) => (el.textContent = CONFIG[el.dataset.c]));
document.title = `មង្គលការ ${CONFIG.groom} & ${CONFIG.bride}`;

// Personal link: index.html?to=Name
const to = new URLSearchParams(location.search).get("to");
if (to) $("guest").textContent = to;

// Programme icons, in the same order as CONFIG.schedule
const ICONS = [
  '<path d="M3 14h18M5 14a7 5 0 0 0 14 0M12 19v2M8 21h8"/><circle cx="8" cy="11" r="2.5"/><circle cx="16" cy="11" r="2.5"/><circle cx="12" cy="7" r="2.5"/>', // offering tray
  '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8 20 19M8.5 16 20 5"/>', // scissors
  '<ellipse cx="12" cy="10" rx="8" ry="5"/><ellipse cx="12" cy="10" rx="8" ry="2"/><path d="M12 15l-3 6M12 15l3 6"/>', // blessing thread
  '<path d="M3 12h18a9 8 0 0 1-18 0ZM9 8q-2-2 0-5M15 8q-2-2 0-5"/>', // rice bowl
  '<path d="M3 4h7l-1 6a2.5 2.5 0 0 1-5 0ZM6.5 13v7M4 20h5M14 4h7l-1 6a2.5 2.5 0 0 1-5 0ZM17.5 13v7M15 20h5"/>', // glasses
];

// Schedule
CONFIG.schedule.forEach(([time, what]) => {
  const li = document.createElement("li"),
    b = document.createElement("b");
  b.textContent = time;
  li.append(b, what);
  li.insertAdjacentHTML(
    "afterbegin",
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[$("schedule").children.length] || ICONS[0]}</svg>`,
  );
  $("schedule").append(li);
});

// Map and calendar links
const enc = encodeURIComponent;
$("map").href =
  `https://www.google.com/maps/search/?api=1&query=${enc(CONFIG.venue + " " + CONFIG.address)}`;
const start = new Date(CONFIG.date);
const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
$("calendar").href =
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${enc("មង្គលការ " + CONFIG.groom + " & " + CONFIG.bride)}&dates=${stamp(start)}/${stamp(new Date(+start + 4 * 36e5))}&location=${enc(CONFIG.venue)}`;

// Countdown
const khmer = (n) => String(n).replace(/\d/g, (x) => "០១២៣៤៥៦៧៨៩"[x]);
function tick() {
  const left = Math.max(0, start - Date.now()) / 1000;
  $("d").textContent = khmer(Math.floor(left / 86400));
  $("h").textContent = khmer(Math.floor(left / 3600) % 24);
  $("m").textContent = khmer(Math.floor(left / 60) % 60);
  $("s").textContent = khmer(Math.floor(left) % 60);
}
tick();
setInterval(tick, 1000);

// Music
const audio = CONFIG.music
  ? Object.assign(new Audio(CONFIG.music), { loop: true })
  : null;
let ctx,
  timer,
  note = 0,
  playing = false;
function chime() {
  const freq = [523, 659, 784, 1047, 784, 659, 587, 698][note++ % 8];
  const osc = ctx.createOscillator(),
    gain = ctx.createGain(),
    t = ctx.currentTime;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.06, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 1.4);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 1.5);
}
function setMusic(on) {
  playing = on;
  $("music").setAttribute("aria-pressed", on);
  if (audio)
    return on ? audio.play().catch(() => setMusic(false)) : audio.pause();
  clearInterval(timer);
  if (on) {
    ctx ||= new AudioContext();
    ctx.resume();
    timer = setInterval(chime, 550);
  }
}
$("music").onclick = () => setMusic(!playing);

// Opening trailer, full screen
const film = document.createElement("div");
film.className = "trailer";
const captions = [
  "រឿងស្នេហាមួយ…",
  "ជួបគ្នា",
  "ស្រឡាញ់គ្នា",
  "សន្យាជាមួយគ្នា",
  `${CONFIG.groom} & ${CONFIG.bride}`,
  CONFIG.dateText,
];
CONFIG.trailer.forEach((src, i) => {
  const shot = document.createElement("figure"),
    img = document.createElement("img"),
    text = document.createElement("figcaption");
  // Until a photo is added, show the couple picture
  img.onerror = () => {
    img.onerror = null;
    img.src = "images/couple.jpg";
  };
  img.src = src;
  img.alt = "";
  text.textContent = captions[i] || "";
  shot.style.setProperty("--at", 3.6 + i * 2.4 + "s");
  shot.append(img, text);
  film.append(shot);
});
$("cover").append(film);
// The cover stays until the last shot has played
const filmEnd = 3 + CONFIG.trailer.length * 2.4 + 1.2;
$("cover").style.setProperty("--end", filmEnd + "s");

// Door opening effects: light rays, glowing seam, shockwave and a burst of sparks
const add = (parent, cls) => {
  const el = document.createElement("i");
  el.className = cls;
  el.setAttribute("aria-hidden", "true");
  parent.append(el);
  return el;
};
add(document.querySelector(".stage"), "rays");
["seam", "ring", "ring two", "flare"].forEach((c) => add($("cover"), c));
for (let i = 0; i < 60; i++) {
  const p = add($("cover"), "burst"),
    angle = Math.random() * Math.PI * 2,
    far = 25 + Math.random() * 55;
  p.style.setProperty("--x", Math.cos(angle) * far + "vmax");
  p.style.setProperty("--y", Math.sin(angle) * far + "vmax");
  p.style.setProperty("--d", 0.85 + Math.random() * 0.5 + "s");
}

// The circle scene tears into a top and a bottom half, revealing the trailer
const scene = document.querySelector(".stage");
const edge = Array.from(
  { length: 21 },
  (_, i) => `${i * 5}% ${i % 2 ? 51.5 : 48.5}%`,
);
[
  ["top", ["0 0", "100% 0", ...[...edge].reverse()]],
  ["bottom", [...edge, "100% 100%", "0 100%"]],
].forEach(([side, points]) => {
  const half = scene.cloneNode(true);
  half.classList.add("half", side);
  half.style.clipPath = `polygon(${points.join(",")})`;
  $("cover").append(half);
});

// Cover
document.body.classList.add("locked");
$("open").onclick = () => {
  $("cover").classList.add("open");
  document.body.classList.remove("locked");
  setMusic(true);
};
// Tap during the opening animation to skip it
$("cover").onclick = (e) => {
  if (e.target !== $("open") && $("cover").classList.contains("open"))
    $("cover").classList.add("done");
};

// Reveal items one by one, once the opening animation has finished
const items = [
  ...document.querySelectorAll(".reveal > :not(ol), .reveal ol > li"),
];
let revealing = false;
function startReveal() {
  if (revealing) return;
  revealing = true;
  const io = new IntersectionObserver(
    (list) =>
      list
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          e.target.style.transitionDelay = i * 0.3 + "s";
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
    { threshold: 0.2, rootMargin: "0px 0px -50px 0px" },
  );
  items.forEach((el) => io.observe(el));
}
if ("IntersectionObserver" in window)
  items.forEach((el) => el.classList.add("wait"));
const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("open").addEventListener("click", () =>
  setTimeout(startReveal, quiet ? 0 : filmEnd * 1000),
);
$("cover").addEventListener("click", () => {
  if ($("cover").classList.contains("done")) startReveal();
});

// Floating golden lights
for (let i = 0; i < 24; i++) {
  const s = document.createElement("span");
  s.className = "spark";
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-duration:${2.5 + Math.random() * 3}s;animation-delay:${-Math.random() * 5}s`;
  $("petals").append(s);
}

// Petals
for (let i = 0; i < 16; i++) {
  const p = document.createElement("span");
  p.style.left = Math.random() * 100 + "%";
  p.style.animationDuration = 8 + Math.random() * 8 + "s";
  p.style.animationDelay = -Math.random() * 16 + "s";
  $("petals").append(p);
}

// Gallery
CONFIG.photos.forEach((src, i) => {
  const b = document.createElement("button");
  b.className = "photo";
  b.setAttribute("aria-label", `រូបភាព ${i + 1}`);
  if (src) b.style.backgroundImage = `url("${src}")`;
  else b.textContent = "គេការចោលហើយ អត់មានរូបដាក់ទេ";
  b.onclick = () => {
    $("viewer").firstElementChild.style.cssText = src
      ? `background-image:url("${src}")`
      : "background:linear-gradient(150deg,#e9cfc4,#b97c80)";
    $("viewer").showModal();
  };
  $("gallery").append(b);
});
$("viewer").querySelector("button").onclick = () => $("viewer").close();
const gallery = $("gallery"),
  shots = [...gallery.children];
const dots = document.createElement("div");
dots.className = "dots";
dots.append(...shots.map(() => document.createElement("i")));
gallery.after(dots);
let current = 0,
  held = 0,
  seen = false;
function mark() {
  const mid = gallery.scrollLeft + gallery.clientWidth / 2;
  const far = (el) => Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
  current = shots.reduce(
    (best, el, i) => (far(el) < far(shots[best]) ? i : best),
    0,
  );
  shots.forEach((el, i) => el.classList.toggle("on", i === current));
  [...dots.children].forEach((el, i) =>
    el.classList.toggle("on", i === current),
  );
}
function go(i) {
  const el = shots[(i + shots.length) % shots.length];
  gallery.scrollTo({
    left: el.offsetLeft + el.offsetWidth / 2 - gallery.clientWidth / 2,
    behavior: "smooth",
  });
}
const hold = () => (held = Date.now() + 6000);
gallery.addEventListener("scroll", mark, { passive: true });
gallery.addEventListener("pointerdown", hold);
gallery.addEventListener("touchmove", hold, { passive: true });
mark();
if ("IntersectionObserver" in window)
  new IntersectionObserver(([e]) => (seen = e.isIntersecting), {
    threshold: 0.5,
  }).observe(gallery);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
  setInterval(() => {
    if (seen && !$("viewer").open && Date.now() > held) go(current + 1);
  }, 3000);

if (CONFIG.qrImage) {
  $("qr").textContent = "";
  $("qr").style.backgroundImage = `url("${CONFIG.qrImage}")`;
}

// Map photo
if (CONFIG.mapImage) {
  const img = document.createElement("img");
  img.src = CONFIG.mapImage;
  img.alt = "ផែនទីទីតាំងពិធី";
  $("mapPhoto").replaceChildren(img);
}

// RSVP
// Remove replies saved on this device by earlier versions
try {
  localStorage.removeItem("wishes");
} catch {}

$("rsvp").onsubmit = async (e) => {
  e.preventDefault();
  const form = e.target,
    data = new FormData(form);
  data.append("guest", to || "");
  if (CONFIG.rsvpUrl) {
    $("status").textContent = "កំពុងផ្ញើ…";
    try {
      const res = await fetch(CONFIG.rsvpUrl, {
        method: "POST",
        body: new URLSearchParams(data),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error();
      $("status").textContent = "សូមអរគុណ! ការឆ្លើយតបត្រូវបានផ្ញើហើយ។";
    } catch {
      $("status").textContent = "ផ្ញើមិនបានសម្រេច។ សូមព្យាយាមម្តងទៀត។";
      return;
    }
  } else {
    $("status").textContent = "សាកល្បងប៉ុណ្ណោះ៖ មិនទាន់ផ្ញើទៅម្ចាស់ការទេ។";
  }
  form.reset();
};

// Keep a half-filled form if the preview reloads
const fields = ["name", "attend", "count", "wish"];
const restore = (d) =>
  fields.forEach((f) => {
    if (d?.[f] != null) $("rsvp").elements[f].value = d[f];
  });
window.claude?.hot?.snapshot(() =>
  Object.fromEntries(fields.map((f) => [f, $("rsvp").elements[f].value])),
);
window.claude?.hot?.ready
  ? window.claude.hot.ready(restore)
  : restore(window.claude?.hot?.data);

// Bottom menu
document
  .querySelectorAll("[data-go]")
  .forEach(
    (b) =>
      (b.onclick = () =>
        $(b.dataset.go).scrollIntoView({ behavior: "smooth" })),
  );

// Copy buttons
document.querySelectorAll("[data-copy]").forEach(
  (b) =>
    (b.onclick = async () => {
      const label = b.textContent;
      try {
        await navigator.clipboard.writeText($(b.dataset.copy).textContent);
        b.textContent = "បានចម្លង ✓";
      } catch {
        b.textContent = "សូមចម្លងដោយដៃ";
      }
      setTimeout(() => (b.textContent = label), 2000);
    }),
);

// Round pop-up menu
const menuOpen = (on) => {
  $("menu").classList.toggle("show", on);
  $("menu-toggle").setAttribute("aria-expanded", on);
  $("menu-toggle").textContent = on ? "✕" : "☰";
};
$("menu-toggle").onclick = () =>
  menuOpen(!$("menu").classList.contains("show"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu-toggle")) menuOpen(false);
});

// Butterflies
for (let i = 0; i < 6; i++) {
  const fly = document.createElement("div");
  fly.className = "butterfly";
  fly.style.cssText = `top:${10 + i * 14}%;animation-duration:${14 + Math.random() * 10}s;animation-delay:${-Math.random() * 20}s;--s:${0.7 + Math.random() * 0.5}`;
  if (i % 2) fly.classList.add("back");
  fly.innerHTML = "<div><i></i><i></i></div>";
  $("petals").append(fly);
}
