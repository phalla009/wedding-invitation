// ===== Edit your wedding details here =====
const CONFIG = {
  groom: "ផល្លា",
  bride: "ពុទ្រា",
  groomParents: "លោក XXX XXXXX\nលោកស្រី XXX XXXXX",
  brideParents: "លោក XXX XXXXX\nលោកស្រី XXX XXXXX",
  date: "2027-01-03T17:00:00+07:00", // +07:00 = Bangkok / Phnom Penh time
  dateText: "ថ្ងៃអាទិត្យ ទី៣ ខែមករា ឆ្នាំ២០២៧\nម៉ោង ៥:០០ ល្ងាច",
  venue: "គេហដ្ឋានខាងស្រី",
  address: "សូមបញ្ចូលអាសយដ្ឋាននៅទីនេះ",
  // Each line: [time, event, icon name]
  day1: [
    ["ម៉ោង ២:០០ រសៀល", "ពិធីកាត់ផ្កាស្លា", "flower"],
    ["ម៉ោង ៣:០០ រសៀល", "ពិធីសែនក្រុងពាលី", "shrine"],
    ["ម៉ោង ៤:០០ រសៀល", "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត", "monk"],
    ["ម៉ោង ៥:០០ ល្ងាច", "ពិធីកាត់ខាន់ស្លា", "bowl"],
    ["ម៉ោង ៦:០០ ល្ងាច", "ពិធីអាហារពេលល្ងាច", "meal"],
    ["ម៉ោង ៧:០០ យប់", "ពិធីបុកល័ក្ខ", "cone"],
  ],
  day2: [
    ["ម៉ោង ៦:៣០ ព្រឹក", "ជួបជុំភ្ញៀវកិត្តិយស", "people"],
    ["ម៉ោង ៧:០០ ព្រឹក", "ពិធីហែជំនូន កំណត់", "gifts"],
    ["ម៉ោង ៧:៣០ ព្រឹក", "ពិធីរៀបរាប់ផ្លែឈើ ពិសាស្លា, បំពាក់ចិញ្ចៀន", "basket"],
    ["ម៉ោង ៩:០០ ព្រឹក", "ពិធីកាត់សក់បង្កក់សិរី កូនប្រុស-កូនស្រី", "scissors"],
    ["ម៉ោង ១០:១៥ ព្រឹក", "ពិធីសំពះផ្ទឹម និងចងដៃ", "couple"],
    ["ម៉ោង ១១:១៥ ព្រឹក", "ពិធីពិសាភោជនាហារថ្ងៃត្រង់", "meal"],
    ["ម៉ោង ៥:០០ ល្ងាច", "ពិធីពិសាភោជនាហារពេលល្ងាច", "glasses"],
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

// Programme icons
const ICONS = {
  flower:
    '<circle cx="32" cy="16" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="32" cy="16" r="1" fill="#fffaf0"/><circle cx="25" cy="22" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="25" cy="22" r="1" fill="#fffaf0"/><circle cx="32" cy="22" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="32" cy="22" r="1" fill="#fffaf0"/><circle cx="39" cy="22" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="39" cy="22" r="1" fill="#fffaf0"/><circle cx="19" cy="29" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="19" cy="29" r="1" fill="#fffaf0"/><circle cx="25.5" cy="29" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="25.5" cy="29" r="1" fill="#fffaf0"/><circle cx="32" cy="29" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="32" cy="29" r="1" fill="#fffaf0"/><circle cx="38.5" cy="29" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="38.5" cy="29" r="1" fill="#fffaf0"/><circle cx="45" cy="29" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="45" cy="29" r="1" fill="#fffaf0"/><circle cx="14" cy="36" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="14" cy="36" r="1" fill="#fffaf0"/><circle cx="20" cy="36" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="20" cy="36" r="1" fill="#fffaf0"/><circle cx="26" cy="36" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="26" cy="36" r="1" fill="#fffaf0"/><circle cx="32" cy="36" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="32" cy="36" r="1" fill="#fffaf0"/><circle cx="38" cy="36" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="38" cy="36" r="1" fill="#fffaf0"/><circle cx="44" cy="36" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="44" cy="36" r="1" fill="#fffaf0"/><circle cx="50" cy="36" r="3.6" stroke="#fffaf0" stroke-width="1"/><circle cx="50" cy="36" r="1" fill="#fffaf0"/><path d="M10 43q-3 -7 -9 -8q1 8 9 8Z"/><path d="M15 42q0 -8 -6 -11q-2 8 6 11Z"/><path d="M54 43q3 -7 9 -8q-1 8 -9 8Z"/><path d="M49 42q0 -8 6 -11q2 8 -6 11Z"/><circle cx="32" cy="10" r="2.2"/><path d="M31 4h2v5h-2Z"/><path d="M4 41h56q-3 7-12 7H16Q7 48 4 41Z"/><path d="M22 49h20l4 6H18Z"/><path d="M11 44.5h42" fill="none" stroke="#fffaf0" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>',
  shrine:
    '<path d="M6 56 40 26M18 58 52 28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 52.5l11 2M15 48l11 2.5M20 43.5l11 2.5M25 39l11 2.5M30 34.5l11 2.5M35 30l11 2.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 55V45M22 43V33M36 31V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 45 37 19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 28v30M40 26v32M6 58h52" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28V6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 15q10-8 20 0l-1 3H37Z"/><path d="M40 9q6-6 12 0Z"/><circle cx="46" cy="4" r="2"/><path d="M39 19v3M43 19v3M49 19v3M53 19v3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
  monk: '<circle cx="32" cy="15" r="11"/><circle cx="20.5" cy="16" r="2.5"/><circle cx="43.5" cy="16" r="2.5"/><path d="M26.5 15q2-2 4 0M33.5 15q2-2 4 0M29 20.5q3 2.5 6 0" fill="none" stroke="#fffaf0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 47q-1-19 10-20l4 3 4-3q11 1 10 20Z"/><path d="M22 31 40 47" fill="none" stroke="#fffaf0" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 45q4 0 8-4" fill="none" stroke="#fffaf0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 53q4-9 15-7l9 3 9-3q11-2 15 7-5 4-24 4T8 53Z"/><path d="M21 52q11-5 22 0" fill="none" stroke="#fffaf0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 58h40v3H12Z"/>',
  bowl: '<circle cx="32" cy="6" r="2.5"/><path d="M30 8h4l2 6h-8Z"/><path d="M12 29q1-16 20-16t20 16Z"/><path d="M9 30h46v3H9Z"/><path d="M12 34h40q-2 15-20 16Q14 49 12 34Z"/><path d="M25 50h14l2 5H23Z"/><path d="M17 56h30l3 5H14Z"/><path fill="#fffaf0" d="M26 16.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M32 16.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M38 16.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M19 21.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M25.5 21.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M32 21.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M38.5 21.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M45 21.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M19 36.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M25.5 36.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M32 36.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M38.5 36.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M45 36.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M25.5 41.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M32 41.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/><path fill="#fffaf0" d="M38.5 41.8l2.2 2.2-2.2 2.2-2.2-2.2Z"/>',
  meal: '<circle cx="32" cy="33" r="18"/><circle cx="32" cy="33" r="12.5" fill="none" stroke="#fffaf0" stroke-width="1.8"/><path d="M4 10v13q0 4 4 4t4-4V10M8 10v14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 27v28" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 9q-7 4-7 22h3v25h4Z"/>',
  cone: '<circle cx="32" cy="4" r="2.5"/><path d="M32 6 9 40M32 6l23 34M32 6 20 40M32 6l12 34M32 6v34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M23.500 18.500h17M17 28h30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 39h52v4H6Z"/><path d="M11 44h42q-6 11-21 11T11 44Z"/><path d="M19 47.500h26" fill="none" stroke="#fffaf0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 56h24l3 5H17Z"/>',
  people:
    '<g transform="translate(13 36) scale(0.8)"><circle cx="0" cy="-13" r="8" stroke="#fffaf0" stroke-width="1.5"/><path d="M-14 17q0-21 9-21l5 3 5-3q9 0 9 21Z" stroke="#fffaf0" stroke-width="1.5"/><path d="M-5-4 0 8 5-4 0-1Z" fill="#fffaf0"/><path d="M-1.500 0h3L2.500 9 0 12-2.500 9Z"/></g><g transform="translate(51 36) scale(0.8)"><circle cx="0" cy="-13" r="8" stroke="#fffaf0" stroke-width="1.5"/><path d="M-14 17q0-21 9-21l5 3 5-3q9 0 9 21Z" stroke="#fffaf0" stroke-width="1.5"/><path d="M-5-4 0 8 5-4 0-1Z" fill="#fffaf0"/><path d="M-1.500 0h3L2.500 9 0 12-2.500 9Z"/></g><g transform="translate(32 38) scale(1.12)"><circle cx="0" cy="-13" r="8" stroke="#fffaf0" stroke-width="1.5"/><path d="M-14 17q0-21 9-21l5 3 5-3q9 0 9 21Z" stroke="#fffaf0" stroke-width="1.5"/><path d="M-5-4 0 8 5-4 0-1Z" fill="#fffaf0"/><path d="M-1.500 0h3L2.500 9 0 12-2.500 9Z"/></g>',
  gifts:
    '<circle cx="8" cy="19" r="2"/><path d="M2 28q0-7 6-7t6 7Z"/><path d="M1 29h14v2h-14Z"/><path d="M2 32h12q0 9-6 10-6-1-6-10Z"/><path d="M5 42h6l3 6h-12Z"/><path d="M4 36h8" fill="none" stroke="#fffaf0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20.5" cy="34" r="3"/><circle cx="26.5" cy="34" r="3"/><circle cx="23.5" cy="30" r="3"/><path d="M16.5 37h14q-2 6-7 6t-7-6Z"/><path d="M20.5 43h6l2 5h-10Z"/><circle cx="37.5" cy="34" r="3"/><circle cx="43.5" cy="34" r="3"/><circle cx="40.5" cy="30" r="3"/><path d="M33.5 37h14q-2 6-7 6t-7-6Z"/><path d="M37.5 43h6l2 5h-10Z"/><circle cx="56" cy="19" r="2"/><path d="M50 28q0-7 6-7t6 7Z"/><path d="M49 29h14v2h-14Z"/><path d="M50 32h12q0 9-6 10-6-1-6-10Z"/><path d="M53 42h6l3 6h-12Z"/><path d="M52 36h8" fill="none" stroke="#fffaf0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.500 47V20M48.500 47V20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.500 20l7 3-7 3ZM48.500 20l-7 3 7 3Z"/><path d="M2 49h60v3H2Z"/>',
  basket:
    '<path d="M11 34Q10 6 32 6t21 28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="29" r="7" stroke="#fffaf0" stroke-width="1.4"/><circle cx="45" cy="29" r="7" stroke="#fffaf0" stroke-width="1.4"/><circle cx="32" cy="27" r="8" stroke="#fffaf0" stroke-width="1.4"/><circle cx="26" cy="21" r="6.5" stroke="#fffaf0" stroke-width="1.4"/><circle cx="39" cy="20" r="6.5" stroke="#fffaf0" stroke-width="1.4"/><path d="M30 18q-9-1-10-9 9 0 10 9ZM34 17q1-9 11-9-1 9-11 9Z"/><path d="M13 11q-8-6-9 1t9 1q-1 10 3 9t-1-9q10 2 7-3t-9 1Z"/><path d="M8 34h48v5H8Z"/><path d="M11 40h42l-6 20H17Z"/><path d="M14 46h36M16 53h32M23 41l2 18M32 41v18M41 41l-2 18" fill="none" stroke="#fffaf0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
  scissors:
    '<g transform="rotate(42 32 32)"><path d="M4 22h56v8H4Z"/><path d="M6 30v10M10 30v10M14 30v10M18 30v10M22 30v10M26 30v10M30 30v10M34 30v10M38 30v10M42 30v10M46 30v10M50 30v10M54 30v10M58 30v10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g><g stroke="#fffaf0" stroke-width=".800"><circle cx="13" cy="49" r="6.5" fill="none" stroke="currentColor" stroke-width="3.600"/><circle cx="29" cy="56" r="6.5" fill="none" stroke="currentColor" stroke-width="3.600"/><path d="M17 43 55 9q2 8-6 14L22 47Z"/><path d="M27 50 40 14q6 3 4 12L33 52Z"/><circle cx="33" cy="34" r="2" fill="#fffaf0"/></g>',
  couple:
    '<circle cx="20" cy="14" r="7.5"/><path d="M12 13q0-10 10-9 8 1 7 8-9 0-12-4-1 4-5 5Z"/><circle cx="44" cy="15" r="7.5"/><circle cx="50" cy="9" r="4.5"/><path d="M36 14q1-10 9-9t8 11q-6-1-9-6-3 4-8 4Z"/><path d="M7 42q0-19 12-19 8 0 13 13l-4 6Z"/><path d="M57 42q0-19-12-19-8 0-13 13l4 6Z"/><path d="M20 28l10 10M44 28l-10 10" fill="none" stroke="#fffaf0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 39l4-4 4 4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 43h54l3 7H2Z"/><path d="M8 46.500h48" fill="none" stroke="#fffaf0" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 51h4v7H9ZM51 51h4v7h-4Z"/><circle cx="23" cy="42" r="3"/><circle cx="41" cy="42" r="3"/><path d="M28 43q4-7 8 0Z"/>',
  glasses:
    '<g transform="rotate(-18 19 34)"><path d="M10 13h18q1 20-9 21-10-1-9-21ZM19 34v19M11 55h16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.5 22h15q-1 10-7.500 10T11.5 22Z"/></g><g transform="rotate(18 45 34)"><path d="M36 13h18q1 20-9 21-10-1-9-21ZM45 34v19M37 55h16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M37.5 22h15q-1 10-7.500 10T37.5 22Z"/></g><path d="M32 3v7M24 5l3 6M40 5l-3 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
};

// Schedule
const khmerNum = (n) => String(n).replace(/\d/g, (x) => "០១២៣៤៥៦៧៨៩"[x]);
for (const day of ["day1", "day2"])
  CONFIG[day].forEach(([time, what, icon]) => {
    const li = document.createElement("li"),
      b = document.createElement("b");
    b.textContent = time;
    li.append(b, what);
    li.insertAdjacentHTML(
      "afterbegin",
      `<svg class="icon" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">${ICONS[icon]}</svg>`,
    );
    $(day).append(li);
  });

// Wedding month calendar (January 2027 starts on a Friday)
["ច", "អ", "ព", "ព្រ", "សុ", "ស", "អា"].forEach((d) =>
  $("month").insertAdjacentHTML("beforeend", `<b>${d}</b>`),
);
[28, 29, 30, 31, ...Array.from({ length: 31 }, (_, i) => i + 1)].forEach(
  (n, i) => {
    const cls = i < 4 ? "other" : n === 3 ? "wed" : "";
    $("month").insertAdjacentHTML(
      "beforeend",
      `<span class="${cls}">${khmerNum(n)}</span>`,
    );
  },
);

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
document.body.classList.add("locked", "covered");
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
  document.body.classList.remove("covered");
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
