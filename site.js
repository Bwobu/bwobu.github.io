/* Draws every page from content.js. You shouldn't need to edit this file. */
{
// The profile box: your facts, with what is in each About window before "Last updated".
function facts() {
  const now = SITE.windows.filter(w => w.items.length).map(w =>
    [w.title, w.items.map(x => x.line || [x.title, x.by].filter(Boolean).join(", "))]);
  const at = SITE.facts.findIndex(([a]) => a === "Last updated");
  const n = at < 0 ? SITE.facts.length : at;
  return [...SITE.facts.slice(0, n), ...now, ...SITE.facts.slice(n)];
}

const PAGES = { home: "index.html", videos: "videos.html", audio: "audio.html", visual: "visual.html", projects: "projects.html", photos: "photos.html", writing: "prose.html", sketches: "sketches.html", events: "events.html", about: "about.html", invigorate: "invigorate.html" };
const NAMES = { audio: "Audio", videos: "Audio Visual", visual: "Visual", photos: "Photos", writing: "Prose", sketches: "Sketches", projects: "Random projects", events: "Events", about: "About", invigorate: "Invigorate" };
const MENU = ["audio", "videos", "visual", "events", "about"]; // what the top menu shows, in order
const VISUAL = ["photos", "writing", "sketches", "projects"]; // what sits inside Visual
const LISTS = { videos: VIDEOS, audio: AUDIO, projects: PROJECTS, photos: PHOTOS, writing: WRITING, events: EVENTS };
const KIND = { videos: "Video", audio: "Audio", projects: "Project", photos: "Photo", writing: "Prose", events: "Event" };
const kind = (page, x) => x.photos ? x.label || "Photo series" : KIND[page]; // albums say so everywhere
const label = x => x.photos ? `<span class="series"><b>${esc(x.title)}</b> ${kind("photos", x)}</span>` : ""; // under an album
const ONE_FILE = document.documentElement.hasAttribute("data-one-file"); // preview mode: all pages inside one

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const safe = u => /^(https?:|mailto:|media\/)/i.test(u) ? esc(u) : "#";
// Every piece in made.js has a page of its own. Anything newer falls back to page.html#id, which still works.
const own = id => typeof PIECES !== "undefined" && PIECES.includes(id);
const url = (page, id) => ONE_FILE ? `#${page}${id ? "--" + id : ""}` : own(id) ? id + ".html" : PAGES[page] + (id ? "#" + id : "");
const paras = t => (t || []).map(p => `<p>${esc(p)}</p>`).join("");
// An article: "## " starts a subheading, "> " a quote, and *stars* make italics.
const slant = t => esc(t).replace(/\*([^*]+)\*/g, "<em>$1</em>").replace(/\^([^^]+)\^/g, "<sup>$1</sup>");
const article = t => (t || []).map(p => p.startsWith("## ") ? `<h2>${slant(p.slice(3))}</h2>` : p.startsWith("> ") ? `<blockquote>${slant(p.slice(2))}</blockquote>` : `<p>${slant(p)}</p>`).join("");
const cover = x => x.photos?.[0] || x.cover || x.poster || (/\.(mp4|mp3|wav|m4a)$/i.test(x.file || "") ? "" : x.file);
// A picture's address, its size, and its small copies. The browser takes the smallest that stays sharp in the space ("sizes").
const size = u => typeof SIZES !== "undefined" && SIZES[u] || null;
const src = (u, sizes) => { const s = size(u); return `src="${safe(u)}"` + (s ? ` width="${s[0]}" height="${s[1]}"` : "") + (s?.length > 2 && !ONE_FILE ? ` sizes="${sizes}" srcset="${[...s.slice(2).map(w => `${esc(u.replace(/^media\//, "media/small/").replace(/\.\w+$/, `-${w}.jpg`))} ${w}w`), `${safe(u)} ${s[0]}w`].join(", ")}"` : ""); };
const WALL = "(max-width:860px) 46vw, 380px"; // how wide a picture sits in the photo wall and in the rows of stills
const pic = (x, eager, sizes = WALL) => `<img ${src(cover(x), sizes)} alt="${esc(x.alt || x.title)}"${x.focus ? ` style="object-position:${esc(x.focus)}"` : ""}${eager ? "" : ' loading="lazy"'}>`;
const shown = page => !(SITE.hidden || []).includes(page);
// A series shows its cover flat, with a small red note saying how many photos are inside.
const tally = x => x.photos?.length > 1 ? `<span class="tally" aria-hidden="true">1/${x.photos.length}</span>` : "";
const all = Object.entries(LISTS).filter(([page]) => shown(page)).flatMap(([page, list]) => list.filter(x => !x.hold).map(x => ({ page, x })));
// The three newest pieces, of the kinds SITE.recent names. tools/make-pages.py notes in made.js when each one went up; what was here before January 2, 2027 has no date.
const recent = () => typeof ADDED === "undefined" ? [] : all.filter(a => SITE.recent.includes(a.page) && ADDED[a.x.id]).sort((a, b) => ADDED[b.x.id].localeCompare(ADDED[a.x.id])).slice(0, 3);
const back = page => `<a class="back" href="${url(page)}">Back to ${NAMES[page]}</a>`;
const count = (n, one, many) => n ? `${n} ${n === 1 ? one : many}` : "Coming soon";

const START = document.body.dataset.page; // the page this file was made for
function here() {
  let h = ""; try { h = decodeURIComponent(location.hash.slice(1)); } catch {}
  if (!ONE_FILE) {
    const name = location.pathname.split("/").pop().replace(/\.html$/, "");
    const page = own(name) && Object.keys(LISTS).find(p => LISTS[p].some(x => x.id === name));
    return page ? [page, name] : [Object.keys(PAGES).find(p => PAGES[p] === name + ".html") || START, h];
  }
  const [p, id] = h.split("--");
  return [PAGES[p] ? p : "home", id || ""];
}

// Favorites sit in rows, each piece in its own shape. The first one leads. A row's pieces share its width by
// shape, so they come out the same height. Phones get their own rows: the lead alone, then mostly pairs.
function favorites() {
  const top = SITE.top8.map(id => all.find(a => a.x.id === id)).filter(Boolean)
    .map(a => { const s = size(cover(a.x)); return { ...a, r: s ? +(s[0] / s[1]).toFixed(4) : 1 }; });
  const lay = (kind, rows, least) => rows.forEach(row => {
    const sum = Math.max(least, row.reduce((t, a) => t + a.r, 0));
    row.forEach(a => a[kind] = { w: +(a.r / sum).toFixed(5), n: row.length });
  });
  const wide = [], phone = [];
  for (const a of top) {
    const row = wide.at(-1), sum = row?.reduce((t, b) => t + b.r, 0);
    row && sum < (wide.length === 1 ? 2.2 : 3.9) ? row.push(a) : wide.push([a]);
  }
  for (let k = 0; k < top.length;) {
    const left = top.length - k, alone = !k || left === 1 || (left % 2 && top[k].r > 1.7);
    phone.push(top.slice(k, k += alone ? 1 : 2));
  }
  lay("wide", wide, 2.2); lay("phone", phone, 1);
  return top;
}

const views = {
  // The hidden page. The only way in is the little red figure beside the random button at the bottom of every page.
  invigorate: () => `<main class="invigorate"><img src="media/invigorate.jpg" alt="A glowing red figure with one arm raised over its head"><a href="${url("home")}">Back</a><h1>Invigorate</h1></main>${INVIGORATE.length ? `<div class="log">${INVIGORATE.map(x =>
    `<article>${x.date ? `<p class="when">${esc(x.date)}</p>` : ""}${x.title ? `<h2>${esc(x.title)}</h2>` : ""}${paras(x.text || [])}${(x.photos || []).map(p => `<img src="${safe(p)}" alt="${esc(x.title || x.date)}" loading="lazy">`).join("")}</article>`).join("")}</div>` : ""}`,
  home() {
    const top = favorites();
    return `<main class="wrap"><h1 hidden>${esc(SITE.name)}</h1><div class="front">
      <div class="side"><section class="box me"><h2>About ${esc(SITE.name)}</h2><div class="in">
        <img src="${safe(SITE.picture)}" alt="${esc(SITE.name)}"><p>${esc(SITE.tagline)}</p>
        <dl>${facts().filter(([, b]) => b).map(([a, b]) => `<div><dt>${esc(a)}</dt>${[].concat(b).map(t => `<dd>${esc(t)}</dd>`).join("")}</div>`).join("")}</dl>
      </div></section>
      <section class="box new"><h2>Recently added</h2><div class="in">${recent().length ? `<ul>${recent().map(({ page, x }) =>
        `<li><a href="${url(page, x.id)}">${esc(x.title)}</a><span>${kind(page, x)}, ${new Date(ADDED[x.id]).toLocaleDateString("en-US", { month: "long", day: "numeric" })}</span></li>`).join("")}</ul>` : "<p>New things soon.</p>"}</div></section></div>
      <section class="box"><h2>Favorites<svg class="heart" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21.5C5 16 1 12 1 7.2 1 3.6 3.7 1 7 1c2.100 0 3.900 1.100 5 2.900C13.100 2.100 14.900 1 17 1c3.300 0 6 2.600 6 6.200C23 12 19 16 12 21.500z"/></svg></h2><div class="in"><ol class="eight">${top.map(({ page, x, r, wide, phone }) =>
        `<li style="--r:${r};--w:${wide.w};--n:${wide.n};--pw:${phone.w};--pn:${phone.n}"><a href="${url(page, x.id)}"><div class="pic">${cover(x) ? pic(x, 1, `(max-width:560px) ${Math.ceil(phone.w * 86)}vw, (max-width:860px) ${Math.ceil(wide.w * 90)}vw, ${Math.ceil(wide.w * 790)}px`) : `<div class="page">${esc(x.text?.[0] || x.note || x.title)}</div>`}${tally(x)}</div><b>${esc(x.title)}</b><span class="kind">${kind(page, x)}</span></a></li>`).join("")}</ol></div></section>
    </div></main>
    <div class="doors">${[["audio", count(AUDIO.length, "song", "songs")], ["videos", count(VIDEOS.length, "video", "videos")], ["visual", VISUAL.filter(shown).map(p => NAMES[p]).join(", ").toLowerCase().replace(/^./, c => c.toUpperCase())], ["events", count(EVENTS.length, "event", "events")]].filter(([p]) => shown(p)).map(([p, t]) =>
      `<a class="d-${p}" href="${url(p)}">${NAMES[p]}<span>${t}</span></a>`).join("")}</div>`;
  },
  visual: () => `<main class="wrap visual"><h1 hidden>Visual</h1>${VISUAL.filter(shown).map(p => `<a href="${url(p)}">${NAMES[p]}</a>`).join("")}</main>`,
  sketches: () => `<main class="wrap">${back("visual")}<h1>Sketches</h1><p class="soon-big">Coming soon</p></main>`,
  videos: () => tiles("videos", '<span class="play">Play</span>'),
  audio: () => `<main class="wrap"><h1>Audio</h1>${AUDIO.length ? "" : `<p class="soon-big">Coming soon</p>`}<div class="tracks">${AUDIO.map(x =>
    `<article class="track" id="track-row-${esc(x.id)}">${x.cover ? pic(x) : ""}<div><h3>${esc(x.title)}</h3>${x.note ? `<p>${esc(x.note)}</p>` : ""}
      <div class="ctl"><button type="button" data-play aria-label="Play ${esc(x.title)}">${icon("M4 2.5v11l9-5.5z")}</button><input type="range" min="0" max="1000" value="0" aria-label="Position in ${esc(x.title)}"><span class="time">0:00</span></div>
      <audio src="${safe(x.file)}" preload="metadata"></audio></div></article>`).join("")}</div></main>`,
  projects: () => tiles("projects", ""),
  photos: () => `<main class="wrap">${back("visual")}<h1>Photos</h1><div class="wall">${PHOTOS.map((x, k) =>
    `<button type="button" data-photo="${esc(x.id)}" aria-label="Open ${x.photos ? `${esc(x.title)}, ${x.shoots ? "a collection" : "a series"} of ${x.photos.length} photos` : esc(x.alt ? `${x.title}: ${x.alt}` : x.title)}"><span class="shot">${pic(x, k < 3)}${tally(x)}</span>${label(x)}</button>`).join("")}</div></main>`,
  writing: () => `<main class="wrap">${back("visual")}<h1>Prose</h1>${DRAFT || WRITING.some(x => !x.hold) ? "" : `<p class="soon-big">Coming soon</p>`}<div class="list">${DRAFT ? draft(DRAFT) : ""}${WRITING.filter(x => !x.hold).map(x =>
    `<a href="${url("writing", x.id)}"><h2>${esc(x.title)}</h2><p>${esc(x.date || (typeof ADDED !== "undefined" && ADDED[x.id] ? new Date(ADDED[x.id]).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : ""))}</p></a>`).join("")}</div></main>`,
  events: () => `<main class="wrap"><h1>Events</h1><div class="posters">${EVENTS.map(x =>
    `<article><button type="button" data-event="${esc(x.id)}" aria-label="Open the poster for ${esc(x.title)}">${pic(x)}</button><h3>${esc(x.title)}</h3><p>${[x.date, x.place].filter(Boolean).map(esc).join("<br>")}</p>${x.link ? `<p><a href="${safe(x.link[1])}">${esc(x.link[0])}</a></p>` : ""}</article>`).join("")}</div></main>`,
  about: () => `<main class="wrap"><div class="name" style="--ems:${(6 + SITE.name.length) * .54 + (SITE.signs || []).length}"><h1>About ${esc(SITE.name)}</h1>${(SITE.signs || []).map(s => s.wanders ? (away(s.wanders) ? `<span></span>` : beast(s.wanders, s.label, true)) : s.picture
    ? `<img src="${safe(s.picture)}" alt="${esc(s.label)}" title="${esc(s.label)}">` : `<span role="img" aria-label="${esc(s.label)}" title="${esc(s.label)}">${esc(s.text)}\uFE0E</span>`).join("")}</div><div class="about"><div class="words">${SITE.picture ? `<img class="face" src="${safe(SITE.picture)}" alt="${esc(SITE.name)}">` : ""}${paras(SITE.about)}</div>
    <section class="box contact"><h2>Contacting ${esc(SITE.name)}</h2><div class="in">
      ${SITE.email ? `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a><div><button class="do" type="button" data-copy>Copy address</button></div>` : `<p class="soon">Your email address goes here.</p>`}
      ${SITE.links.length ? SITE.links.map(([t, u]) => `<a href="${safe(u)}">${esc(t)}</a>`).join("") : ""}
    </div></section></div>
    ${SITE.windows?.length ? `<div class="desk">${SITE.windows.map(win).join("")}</div>` : ""}</main>`,
};
// The piece being written: an entry like any other, with its status beside the title and the cursor after its last word.
const CARET = `<span class="caret" aria-hidden="true"></span>`;
const draft = ({ title, opening, status, note }) => `<article class="draft"><div><h2>${esc(title)}${opening ? "" : CARET}</h2><span class="status">${esc(status)}</span></div>
  ${opening ? `<p>${esc(opening)}${CARET}</p>` : ""}<p class="when">${esc(note)}</p></article>`;
const icon = d => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg>`;
const apple = (x, tall = 450) => ONE_FILE && /music\.apple\.com/.test(x.link || "") ? `<p class="note">The Apple Music player shows here on the live site.</p>` : /^https:\/\/music\.apple\.com\//.test(x.link || "") ? `<iframe class="music" src="${esc(x.link.replace("//music.", "//embed.music."))}" title="${esc(x.title)} on Apple Music" height="${/\/song\/|[?&]i=/.test(x.link) ? 175 : tall}" allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"></iframe>` : "";
const spotify = x => { const id = /^https:\/\/open\.spotify\.com\/((?:track|album)\/\w+)/.exec(x.spotify || "")?.[1]; return !id ? "" : ONE_FILE ? `<p class="note">The Spotify player shows here on the live site.</p>` : `<iframe class="music" src="https://open.spotify.com/embed/${id}" title="${esc(x.title)} on Spotify" height="152" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`; };
const youtube = u => /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/.exec(u || "")?.[1] || "";
// A YouTube trailer in a window. It waits for a press. YouTube needs to know which site is asking, hence referrerpolicy.
const trailer = x => { const id = x.embed !== false && !ONE_FILE && youtube(x.link); return id ? `<iframe class="trailer" src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="Trailer: ${esc(x.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>` : ""; };
const win = w => `<section class="win" aria-label="${esc(w.title)}"><div class="top"><h2>${esc(w.title)}</h2>
  <button type="button" data-win="min" aria-label="Minimize ${esc(w.title)}" aria-expanded="true">${icon("M3 12.5h10")}</button>
  <button type="button" data-win="max" aria-label="Maximize ${esc(w.title)}" aria-pressed="false">${icon("M3 3h10v10H3zM3 4.5h10")}</button></div>
  <ul>${w.items.map(x => `<li>${apple(x, [450, 300][w.items.length - 1] || 220) + spotify(x) || trailer(x) || (x.cover ? `<img src="${safe(x.cover)}" alt="${esc(x.alt)}"${x.whole ? ' class="whole"' : x.real ? ' class="real"' : ""}>` : "")}${!x.title ? "" : `<b>${x.link ? `<a href="${safe(x.link)}">${esc(x.title)}</a>` : slant(x.title)}</b><span>${esc(x.by)}</span>`}</li>`).join("")}</ul></section>`;
function setWin(w, state) { // state: "min", "max" or "" for normal size
  if (state === "min") w.querySelectorAll(".trailer").forEach(f => f.replaceWith(f.cloneNode())); // a fresh frame stops the video
  document.querySelectorAll(".win.max").forEach(o => o !== w && setWin(o, ""));
  w.classList.toggle("min", state === "min"); w.classList.toggle("max", state === "max");
  document.documentElement.classList.toggle("held", state === "max");
  const [a, b] = w.querySelectorAll("[data-win]"), name = w.getAttribute("aria-label");
  a.setAttribute("aria-expanded", state !== "min"); a.setAttribute("aria-label", (state === "min" ? "Open " : "Minimize ") + name);
  b.setAttribute("aria-pressed", state === "max"); b.setAttribute("aria-label", (state === "max" ? "Restore " : "Maximize ") + name);
  b.innerHTML = icon(state === "max" ? "M5.5 5.5V3H13v7.5h-2.5M3 5.5h7.5V13H3z" : "M3 3h10v10H3zM3 4.5h10");
}
const tiles = (page, tag) => `<main class="wrap">${VISUAL.includes(page) ? back("visual") : ""}<h1>${NAMES[page]}</h1><div class="tiles">${LISTS[page].map((x, k, l) => tile(page, x, tag, !k && l.length % 2)).join("")}</div></main>`;
const tile = (page, x, tag, lead) => `<a class="tile" href="${url(page, x.id)}"><div class="pic">${pic(x, lead, lead ? "(max-width:1240px) 92vw, 1144px" : "(max-width:560px) 92vw, (max-width:1240px) 45vw, 560px")}${tag}</div><h3>${esc(x.title)}</h3>${x.note ? `<p>${esc(x.note)}</p>` : ""}</a>`;

const clock = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
function wireAudio() {
  document.querySelectorAll(".track").forEach(row => {
    const a = row.querySelector("audio"), b = row.querySelector("[data-play]"), r = row.querySelector("input"), t = row.querySelector(".time"), name = row.querySelector("h3").textContent;
    const tick = () => { if (a.duration) r.value = a.currentTime / a.duration * 1000; r.style.setProperty("--at", r.value / 10 + "%"); t.textContent = `${clock(a.currentTime)} / ${clock(a.duration)}`; };
    const face = () => { b.innerHTML = icon(a.paused ? "M4 2.5v11l9-5.5z" : "M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"); b.setAttribute("aria-label", (a.paused ? "Play " : "Pause ") + name); };
    b.addEventListener("click", () => a.paused ? a.play().catch(() => {}) : a.pause());
    a.addEventListener("play", () => { document.querySelectorAll("audio").forEach(o => o !== a && o.pause()); face(); });
    a.addEventListener("pause", face);
    for (const e of ["timeupdate", "loadedmetadata", "ended"]) a.addEventListener(e, tick);
    r.addEventListener("input", () => { if (a.duration) a.currentTime = r.value / 1000 * a.duration; tick(); });
  });
}

function player(x) {
  const yt = youtube(x.link);
  const vm = /vimeo\.com\/(?:video\/)?(\d+)/.exec(x.link || "");
  const src = yt ? `https://www.youtube-nocookie.com/embed/${yt}` : vm ? `https://player.vimeo.com/video/${vm[1]}` : "";
  if (src) return `<iframe src="${src}" title="${esc(x.title)}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  const v = `src="${safe(x.file)}" poster="${safe(x.cover || "")}" loop playsinline`;
  // No sound: plays by itself. With sound: waits for a press, so it's never playing silently.
  return x.silent ? `<video class="silent" ${v} controls autoplay muted></video>` : `<video ${v} preload="metadata"></video><button class="start" type="button" data-start aria-label="Play with sound"><span class="play">Play</span></button>`;
}
// Stills share a row by shape, so they come out the same height and nothing is cropped. Three to a row, two on phones.
function share(list, k, per) {
  const r = list.map(s => { const z = size(s); return z ? z[0] / z[1] : 16 / 9; }), row = r.slice(k - k % per, k - k % per + per);
  while (row.length < per) row.push(16 / 9);
  return (r[k] / row.reduce((a, b) => a + b, 0)).toFixed(4);
}
const pieces = {
  videos: x => `<h1>${esc(x.title)}</h1><div class="watch"><div class="stage">${player(x)}</div><div class="words">${paras(x.text?.length ? x.text : x.note ? [x.note] : [])}<p class="ask">Full video available <a href="mailto:${esc(SITE.email)}?subject=${encodeURIComponent("Full video request: " + x.title)}&amp;body=${encodeURIComponent(`Hi ${SITE.name}, I saw the clip of ${x.title} on your site and would love to see the full video.`)}">upon request</a>.</p></div></div>${x.stills?.length ? `<h2 class="sub">Stills</h2><div class="stills">${x.stills.map((s, i) =>
    `<button type="button" style="--w:${share(x.stills, i, 3)};--pw:${share(x.stills, i, 2)}" data-still="${i}" aria-label="Open still ${i + 1}"><img ${src(s, WALL)} alt="Still ${i + 1} from ${esc(x.title)}" loading="lazy"></button>`).join("")}</div>` : ""}`,
  projects: x => `<h1>${esc(x.title)}</h1><div class="words" style="margin-top:24px">${paras(x.text)}${x.link ? `<p><a href="${safe(x.link[1])}">${esc(x.link[0])}</a></p>` : ""}</div>
    <div class="stack">${(x.images || []).map(s => `<img src="${safe(s)}" alt="${esc(x.title)}">`).join("")}</div>`,
  writing: x => `<h1>${esc(x.title)}</h1><div class="sheet"><div class="words article">${x.date ? `<p class="when">${esc(x.date)}</p>` : ""}${article(x.text)}${x.end ? `<p class="end">${slant(x.end)}</p>` : ""}</div>${x.with ? `<div class="desk with">${x.with.map(win).join("")}</div>` : ""}</div>`,
};

// Picture viewer, for photos and video stills. The pictures sit side by side in a strip, so a finger or a trackpad
// moves them, and it settles on one. Opening it adds a step to the browser's history, so Back closes it.
let box, strip, set = [], i = 0, aim = null; // aim: where a button press is taking the strip, until it gets there
const step = (how, state, to) => { try { history[how + "State"](state, "", to || location.href); } catch {} }; // refused when the files are opened straight from a folder
const name = t => { if (!ONE_FILE) document.title = (t ? t + " · " : "") + SITE.name; };
function show() { // the words for picture i. It and its neighbors load now, the rest when they're near
  const p = set[i];
  [...strip.children].forEach((el, k) => {
    const near = Math.min(Math.abs(k - i), set.length - Math.abs(k - i)) < 2, img = el.firstChild;
    if (near && !img.getAttribute("src")) img.src = set[k].file;
    el.ariaHidden = k !== i;
  });
  box.querySelector("b").textContent = p.title; box.querySelector(".count").textContent = p.count || "";
  if (p.at) name(p.title);
}
function slide(n, smooth) { // move the strip to picture n
  i = n; show();
  smooth &&= !matchMedia("(prefers-reduced-motion: reduce)").matches;
  aim = smooth ? n : null;
  strip.scrollTo({ left: n * strip.clientWidth, behavior: smooth ? "smooth" : "instant" });
}
const mark = () => step("replace", history.state?.view ? { view: true, i } : history.state, set[i].at);
// fresh: opened by a press on this page, rather than by arriving at the photo's own address
function openPictures(list, at, fresh) {
  if (!list[at]) return;
  set = list;
  if (!box) {
    box = document.createElement("dialog");
    box.innerHTML = `<div class="strip" tabindex="-1"></div><div class="bar"><b></b><span class="count" aria-live="polite"></span><button class="do" type="button" data-s="-1">Previous</button><button class="do" type="button" data-s="1" autofocus>Next</button><button class="do" type="button" data-s="0">Close</button></div>`;
    document.body.append(box);
    strip = box.firstChild;
    box.addEventListener("click", e => { const s = e.target.dataset?.s; if (s === "0") box.close(); else if (s) box.step(+s); });
    box.addEventListener("keydown", e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) { e.preventDefault(); box.step(s); } });
    strip.addEventListener("scroll", () => {
      if (!box.open || !strip.clientWidth) return;
      const at = strip.scrollLeft / strip.clientWidth, n = Math.min(set.length - 1, Math.max(0, Math.round(at)));
      if (aim !== null) { if (Math.abs(at - aim) < .02) aim = null; return; }
      if (n !== i) { i = n; show(); mark(); }
    }, { passive: true });
    for (const e of ["wheel", "touchstart", "pointerdown"]) strip.addEventListener(e, () => { aim = null; }, { passive: true }); // the hand takes over
    new ResizeObserver(() => box.open && slide(i)).observe(strip);
    box.addEventListener("close", () => {
      if (history.state?.view) return history.back(); // closed with the button or Escape: undo the step
      const [p, id] = here();
      if (OPENS[p] && id) step("replace", null, ONE_FILE ? "#" + p : PAGES[p]);
      if (OPENS[p]) name(NAMES[p]);
    });
  }
  // From the last picture to the first there is no smooth way round, so that one jumps.
  box.step = s => { const n = (i + s + set.length) % set.length; slide(n, Math.abs(n - i) === 1); mark(); };
  strip.replaceChildren(...set.map(p => { const el = document.createElement("figure"), img = new Image(); img.alt = p.alt || p.title; el.append(img); return el; }));
  if (!box.open) box.showModal();
  slide(at);
  if (fresh) step("push", { view: true, i }, set[i].at);
}
function openPhoto(id, fresh) {
  const x = PHOTOS.find(p => p.id === id); if (!x) return;
  const names = x.shoots?.flatMap(s => s.photos.map(() => s.title)); // a collection names the shoot each photo is from
  if (x.photos) return openPictures(x.photos.map((file, k) => ({ file, title: names?.[k] || x.title, count: `${k + 1} of ${x.photos.length}`, at: url("photos", x.id) })), 0, fresh);
  const singles = PHOTOS.filter(p => !p.photos);
  openPictures(singles.map(p => ({ file: p.file, title: p.title, alt: p.alt, at: url("photos", p.id) })), singles.indexOf(x), fresh);
}
const openEvent = (id, fresh) => openPictures(EVENTS.map(x => ({ file: x.poster, title: x.title, at: url("events", x.id) })), EVENTS.findIndex(x => x.id === id), fresh);
const OPENS = { photos: openPhoto, events: openEvent }; // pages whose pieces open in the viewer
function openStill(n, fresh = true) {
  const x = VIDEOS.find(v => v.id === here()[1]);
  if (x) openPictures(x.stills.map((file, k) => ({ file, title: `${x.title}, still ${k + 1}` })), n, fresh);
}

// The sheep and the bull beside "About Norbu". Click one and it walks off, then waits at the bottom of another
// page (remembered in the visitor's own browser). Click it there and it goes home.
const SHEEP = `<svg viewBox="4 10 88 88" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"><path d="M85.2 50.8A9.4 9.4 0 0 1 72.0 61.3A11.4 11.4 0 0 1 51.8 63.7A10.7 10.7 0 0 1 34.0 56.9A8.2 8.2 0 0 1 27.0 44.0A8.2 8.2 0 0 1 34.0 31.1A10.7 10.7 0 0 1 51.8 24.3A11.4 11.4 0 0 1 72.0 26.7A9.4 9.4 0 0 1 85.2 37.2A7.7 7.7 0 0 1 85.2 50.8Z"/><path class="leg" d="M44 68V92"/><path class="leg" d="M70 68V92"/></g><g fill="currentColor"><ellipse cx="17" cy="47" rx="11" ry="16" transform="rotate(14 17 47)"/><path d="M22 36Q33 32 38 42Q30 47 22 42Z"/></g></svg>`;
// The bull at t = 1. At t = 0 it is the Taurus sign: the circle splits into a head and a body as t grows.
const mix = (a, b, t) => a.map((v, k) => +(v + (b[k] - v) * t).toFixed(2));
const curve = ([x, y, ...n]) => `M${x} ${y}` + n.map((v, k) => (k % 6 ? " " : "C") + v).join("");
const BULL = {
  body: [[25, 65, 25, 51.2, 36.2, 40, 50, 40, 63.8, 40, 75, 51.2, 75, 65, 75, 78.8, 63.8, 90, 50, 90, 36.2, 90, 25, 78.8, 25, 65],
    [29, 47, 30, 28, 42, 24, 54, 30, 66, 35, 87, 27, 88.5, 46, 90, 66, 78, 70, 58, 70, 40, 70, 28, 63, 29, 47]],
  horns: [[18, 11, 22, 32, 34, 40, 50, 40, 66, 40, 78, 32, 82, 11], [5, 23, 4, 33, 10, 39, 18, 39, 26, 39, 32, 32, 30, 21]],
  head: [[50, 65, 25, 25], [18, 51, 10, 14]],
};
function bull(t) {
  const [cx, cy, rx, ry] = mix(...BULL.head, t), out = Math.max(0, (t - .45) / .55), hole = Math.max(0, 1 - t * 1.5), leg = (x, y) => `<path class="leg" d="M${x} ${y}V${y + (93 - y) * out}"/>`;
  return `<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${out ? leg(43, 68) + leg(77, 67) + `<path d="M88 42Q${88 + 7 * out} ${42 + 6 * out} ${88 + 6 * out} ${42 + 20 * out}"/>` : ""}
    <path d="${curve(mix(...BULL.body, t))}Z" style="fill:var(--bg)"/><path d="${curve(mix(...BULL.horns, t))}"/><g stroke="none" transform="rotate(${14 * t} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy}" rx="${rx + 3.5}" ry="${ry + 3.5}" fill="currentColor"/><ellipse cx="${cx}" cy="${cy}" rx="${(rx - 3.5) * hole}" ry="${(ry - 3.5) * hole}" style="fill:var(--bg)"/></g></g>`;
}
const beast = (kind, name, sign) => `<button class="beast ${kind}" type="button" data-beast="${kind}" aria-label="${esc(name)}">${kind === "bull" ? `<svg viewBox="0 0 100 100" aria-hidden="true">${bull(sign ? 0 : 1)}</svg>` : SHEEP}</button>`;
const fields = () => ["home", ...MENU.filter(p => p !== "about"), ...VISUAL].filter(shown);
const strayed = { sheep: "", bull: "" }; // the page each one is on, or "" when it's home
const recall = () => { try { for (const k in strayed) strayed[k] = localStorage.getItem(k) || ""; } catch {} };
recall();
const away = kind => fields().includes(strayed[kind]) ? strayed[kind] : "";
const grazing = page => Object.keys(strayed).filter(k => away(k) === page);
function stray(el) {
  if (el.classList.contains("walk")) return;
  const kind = el.dataset.beast, home = here()[0] === "about", pool = fields().filter(p => !grazing(p).length); // one animal to a page
  strayed[kind] = home ? pool[Math.floor(Math.random() * pool.length)] : "";
  try { localStorage.setItem(kind, strayed[kind]); } catch {}
  const gone = () => el.style.visibility = "hidden";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return gone();
  el.classList.add("walk");
  const go = () => {
    el.classList.add("step");
    const { left, width } = el.getBoundingClientRect(), far = document.documentElement.clientWidth - left + 10;
    el.animate([{ transform: "none" }, { transform: `translateX(${far}px)` }], { duration: far / width / 1.9 * 1000, fill: "forwards" }).onfinish = e => { gone(); e.target.cancel(); };
  };
  if (kind !== "bull" || !home) return go();
  const svg = el.firstElementChild; let from;
  requestAnimationFrame(function turn(now) {
    const p = Math.min(1, (now - (from ??= now)) / 1100);
    svg.innerHTML = bull(p < .5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2);
    p < 1 ? requestAnimationFrame(turn) : setTimeout(go, 250);
  });
}

// Vines down the red on both sides of an article, drawn from scratch: a gnarled, uneven stem full of thorns, with a few
// torn leaves and a little dead heather, all blown the same way, like the trees at Wuthering Heights.
// They grow as the page is scrolled and never reach the sheet.
function vine(length, width, spread, seed) {
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, u = width / 100, f = n => +n.toFixed(1), off = n => (rnd() - .5) * n;
  const phase = rnd() * 6, bends = Array.from({ length: Math.ceil(length / 46) + 3 }, () => off(17 * u));
  const at = y => { const t = y / 46, n = t | 0, e = (t - n) ** 2 * (3 - 2 * (t - n)); return 36 * u + Math.sin(y / 120 + phase) * 9 * u + bends[n] * (1 - e) + bends[n + 1] * e; };
  // the stem is a filled shape with two rough edges, thicker at its knots, thin at the end
  const rows = [], bits = [];
  for (let y = 0; y <= length; y += 5) {
    const knot = Math.max(0, Math.sin(y / 31 + phase * 3)) ** 8 * 2.2, w = (1.5 + Math.sin(y / 67 + phase) * .5 + knot) * Math.max(u, .6) * Math.min(1, .25 + (length - y) / 160);
    rows.push([y, at(y) - w + off(1.1), at(y) + w + off(1.1)]);
  }
  const torn = (l, w) => { // a withered leaf: ragged edge, a bite out of it, a bent tip
    const up = [], low = [], bite = .35 + rnd() * .3;
    for (let t = .08; t < 1; t += .09) {
      const fat = Math.sin(Math.PI * t ** .75) * w, hurt = Math.abs(t - bite) < .07 ? .3 : 1, bend = l * .22 * t * t;
      up.push(`${f(l * t + off(1.5))} ${f(bend - fat * (.75 + rnd() * .45))}`); low.unshift(`${f(l * t + off(1.5))} ${f(bend + fat * hurt * (.6 + rnd() * .5))}`);
    }
    return `<path d="M0 0L${up.join("L")}L${f(l * 1.06)} ${f(l * .27)}L${low.join("L")}Z"/><path class="vein" d="M${f(l * .1)} ${f(l * .01)}Q${f(l * .5)} ${f(l * .02)} ${f(l * .82)} ${f(l * .15)}"/>`;
  };
  const thorn = (l, w) => `<path d="M0 ${f(-w)}Q${f(l * .35)} ${f(-w * .25)} ${f(l)} ${f(l * .22)}Q${f(l * .3)} ${f(w * .55)} 0 ${f(w)}Z"/>`;
  const twig = l => `<path class="line" d="M0 0L${f(l * .3)} ${f(-l * .09)}L${f(l * .55)} ${f(-l * .05)}L${f(l)} ${f(l * .1)}"/>`;
  const heather = l => twig(l) + [.4, .52, .64, .76, .88, 1].map((t, n) => `<ellipse cx="${f(l * t)}" cy="${f(l * (t < .55 ? -.07 : -.05 + (t - .55) * .33) + (n % 2 ? 1 : -1) * l * .075)}" rx="${f(l * .05)}" ry="${f(l * .036)}"/>`).join("");
  const briar = l => twig(l) + [[.3, -.09, -62], [.45, -.06, 58], [.62, -.03, -50], [.8, .03, 64]].map(([x, y, r]) => `<g transform="translate(${f(l * x)} ${f(l * y)}) rotate(${r})">${thorn(l * .2, l * .035)}</g>`).join("");
  let k = 0;
  const put = (y, turn, art, loose) => bits.push({ y, x: at(y), turn, art, loose, phase: rnd() * 6 }); // loose: how far the wind can turn it
  for (let y = 12; y < length - 14; y += Math.max(spread, 80) * (.2 + rnd() * .22)) { const left = rnd() < .5; put(y, left ? 158 + off(36) : 12 + off(40), thorn((9 + rnd() * 8) * Math.max(u, .6), 2.1 * Math.max(u, .7)), 0); }
  for (let y = 26 * u + 8; y < length - 30 * u; y += spread * (1 + rnd() * .9), k++) {
    const left = k % 2, rare = k % 6;
    if (rare === 3) put(y, 10 + rnd() * 14, briar(48 * u), .2); else if (rare === 5) put(y, 8 + rnd() * 12, heather(50 * u), .45);
    else put(y, left ? 102 + rnd() * 18 : 14 + rnd() * 24, torn((left ? 27 : 37) * u * (.85 + rnd() * .35), (left ? 7.5 : 10) * u), .6);
  }
  return { rows, bits };
}
// The wind: a gust now and then, calm in between, always from the left. It crosses the page, so the left side feels it first.
// Everything it touches sits on a spring, so it bends, shakes and swings back.
function makeWind() {
  let gusts = [], next = 2;
  const ease = n => { n = Math.max(0, Math.min(1, n)); return n * n * (3 - 2 * n); };
  return {
    fresh: null, // the gust that just began
    step(t) {
      this.fresh = null; gusts = gusts.filter(g => t < g.at + g.long + 4);
      if (t >= next) { const g = { at: t, long: 2.4 + Math.random() * 2.4, power: .5 + Math.random() * .5, p: Math.random() * 6 }; gusts.push(this.fresh = g); next = t + g.long + 3.5 + Math.random() * 6; }
    },
    at(x, t) { return gusts.reduce((sum, g) => { const e = t - g.at - x / 800; return e < 0 || e > g.long ? sum : sum + g.power * ease(e / .7) * ease((g.long - e) / 1.3) * (1 + .22 * Math.sin(e * 5.1 + g.p) + .14 * Math.sin(e * 11.3 + g.p)); }, 0); },
    wait: t => gusts.length ? 0 : Math.max(0, next - t),
  };
}
const spring = (x, k = 62, c = 4.6) => ({ x, s: 0, v: 0, step(pull, dt) { this.v += ((pull - this.s) * k - this.v * c) * dt; this.s += this.v * dt; }, get quiet() { return Math.abs(this.s) + Math.abs(this.v) < .004; } });

function wireVines() {
  const sheet = document.querySelector(".sheet"); if (!sheet) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, f = n => n.toFixed(1), sharp = Math.min(2, devicePixelRatio || 1);
  let grown = 0, busy = false, size = "";

  // the vines
  const plants = ["left", "right"].map(s => { sheet.insertAdjacentHTML("beforeend", `<svg class="vine ${s}" aria-hidden="true"></svg>`); return { svg: sheet.lastElementChild, spring: spring(0), parts: [], bits: [], wide: true }; });
  const show = () => plants.forEach(p => {
    p.svg.querySelector("rect")?.setAttribute("height", p.wide ? grown : 999);
    p.bits.forEach(b => b.el.firstChild.classList.toggle("on", !p.wide || b.y < grown));
  });
  const goal = () => calm ? 1e6 : Math.max(grown, Math.min(sheet.offsetHeight, innerHeight * .82 - sheet.getBoundingClientRect().top));
  const grow = () => {
    const left = goal() - grown;
    if (calm || left < .5) { grown = goal(); busy = false; } else { grown += Math.min(left, Math.max(.6, Math.min(left * .03, 14))); requestAnimationFrame(grow); }
    show();
  };
  const wake = () => { if (!sheet.isConnected) return removeEventListener("scroll", wake); grown = Math.max(grown, Math.min(sheet.offsetHeight, -60 - sheet.getBoundingClientRect().top)); if (!busy) { busy = true; requestAnimationFrame(grow); } };
  // Where the wind has pushed the stem at a height. It clings to the frame in places, so it bows out between them.
  const push = (p, y, t) => p.spring.s * (p.wide ? 11 * (.25 + .75 * Math.sin(y / 99 + p.hold) ** 2) + 1.2 * Math.sin(t * 9 + y * .03) : 2.2 * Math.sin(t * 10 + y * .05));
  const bend = (p, t, all) => {
    const top = p.svg.getBoundingClientRect().top, seen = y => all || !p.wide || (top + y > -260 && top + y < innerHeight + 260), down = p.wide ? 0 : 90;
    p.parts.forEach(({ el, rows }) => {
      if (!seen(rows[0][0])) return;
      const moved = rows.map(([y, a, b]) => { const m = push(p, y, t); return [y, a + m, b + m]; });
      el.setAttribute("d", `M${moved.map(r => `${f(r[1])} ${r[0]}`).join("L")}L${moved.reverse().map(r => `${f(r[2])} ${r[0]}`).join("L")}Z`);
    });
    p.bits.forEach(b => {
      if (!seen(b.y)) return;
      const blown = b.turn + b.loose * ((down - b.turn) * Math.max(-.35, Math.min(1.1, p.spring.s)) + 13 * p.spring.s * Math.sin(t * 15 + b.phase));
      b.el.setAttribute("transform", `translate(${f(b.x + push(p, b.y, t))} ${f(b.y)}) rotate(${f(blown)})`);
    });
  };

  // the moor grass, along the bottom of the page
  const moor = document.createElement("canvas"); moor.className = "moor"; moor.setAttribute("aria-hidden", "true"); sheet.closest("main").after(moor);
  const ink = moor.getContext("2d"), TALL = 92;
  let blades = [], gusted = [], across = 0;
  const sow = () => {
    across = moor.clientWidth; moor.width = across * sharp; moor.height = TALL * sharp;
    gusted = Array.from({ length: Math.ceil(across / 60) + 2 }, (_, n) => spring(n * 60, 80, 5.5));
    let seed = 90217; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, short = across < 640 ? .62 : 1;
    blades = [];
    for (let x = -12; x < across + 4; x += 2.6 + rnd() * 3.4) {
      const clump = .5 + .5 * Math.sin(x / 57) * Math.sin(x / 23 + 2), tint = rnd();
      blades.push({ x, h: (12 + clump * 34 + rnd() * 20) * short, w: 1 + rnd() * 1.5, lean: .1 + rnd() * .42, soft: .75 + rnd() * .5, phase: rnd() * 6, color: tint < .5 ? "#1f4a26" : tint < .72 ? "#18321b" : tint < .9 ? "#3b2a16" : "#54431f", bloom: rnd() < .06 });
    }
  };
  const mow = t => {
    ink.setTransform(sharp, 0, 0, sharp, 0, 0); ink.clearRect(0, 0, across, TALL);
    for (const b of blades) {
      const n = Math.max(0, b.x / 60), a = gusted[n | 0], z = gusted[(n | 0) + 1], s = a.s + (z.s - a.s) * (n % 1);
      const lean = Math.max(-.5, Math.min(1.3, b.lean + b.soft * s * .95 + s * .1 * Math.sin(t * 12 + b.phase)));
      const tx = b.x + Math.sin(lean) * b.h, ty = TALL - Math.cos(lean) * b.h, mx = b.x + Math.sin(lean * .35) * b.h * .55, my = TALL - Math.cos(lean * .35) * b.h * .55;
      ink.fillStyle = b.color; ink.beginPath(); ink.moveTo(b.x - b.w, TALL); ink.quadraticCurveTo(mx - b.w * .8, my, tx, ty); ink.quadraticCurveTo(mx + b.w * .8, my, b.x + b.w, TALL); ink.fill();
      if (b.bloom) { ink.fillStyle = PETAL; for (let j = 0; j < 5; j++) { const q = .55 + j * .11, r = 1 - q; ink.beginPath(); ink.ellipse(r * r * b.x + 2 * r * q * mx + q * q * tx + (j % 2 ? 2 : -2), r * r * TALL + 2 * r * q * my + q * q * ty, 2, 1.5, 0, 0, 7); ink.fill(); } }
    }
  };
  const PETAL = "#4a1f3d";

  // what the wind tears off. Most of it blows behind the words and the sheet; two pieces a gust (one on a phone) cross in front, quickly.
  const [sky, near] = ["air", "air near"].map(name => { const c = document.createElement("canvas"); c.className = name; c.setAttribute("aria-hidden", "true"); if (!calm) document.getElementById("site").append(c); return c.getContext("2d"); });
  const SHAPES = ["M-9 0L-6-3L-3-3.5L-1-5L2-3.6L5-3.8L10 1L5 2L4 .6L1 3.6L-3 2.4L-5 3Z", "M-8-1L-4-4L-2-2.6L1-4.4L5-2L9 2L4 2.6L2 4L-1 2L-4 3.4Z", "M-7 0L-3-3L1-3.4L2-1L6-2L8 1L2 3L-2 2L-4 3Z"].map(d => new Path2D(d));
  let loose = [], scrolled = scrollY;
  const tear = (x, y, delay, front) => {
    const petal = Math.random() < .4;
    loose.push({ x, y, delay, front, vx: 0, vy: 0, petal, turn: Math.random() * 6, spin: 0, roll: Math.random() * 6, phase: Math.random() * 6, size: petal ? 1.1 + Math.random() * .5 : 1.3 + Math.random() * .8, shape: SHAPES[Math.random() * 3 | 0], color: petal ? PETAL : Math.random() < .6 ? "#1f4a26" : "#3b2a16" });
  };
  const strip = gust => {
    for (let n = innerWidth < 900 ? 1 : 2; n--;) tear(-20 - n * 60, innerHeight * (.12 + Math.random() * .6), .35 + n * .4 + Math.random() * .4, true);
    const many = Math.round((innerWidth < 900 ? 4 : 8) + gust.power * 6);
    const s = sheet.getBoundingClientRect(), open = s.top > 90 ? [0, Math.min(s.top, innerHeight)] : innerHeight - s.bottom > 60 ? [s.bottom - 40, innerHeight - s.bottom] : [0, innerHeight * .8];
    for (let n = 0; n < many; n++) {
      const p = plants[n % 3 === 1 ? 1 : 0], box = p.svg.getBoundingClientRect(), top = Math.max(0, box.top), end = Math.min(innerHeight, p.wide ? box.top + grown : box.bottom);
      if (n % 3 < 2 && end > top + 20) { const x = box.left + box.width * .5; tear(x, top + Math.random() * (end - top), x / 800 + .5 + Math.random() * 1.2); } // off a vine
      else tear(-20, open[0] + Math.random() * open[1], .3 + Math.random() * 1.6); // from further up the moor, where there is open red to cross
    }
  };
  const drift = (t, dt) => {
    for (const c of [sky, near]) {
      const w = Math.round(innerWidth * sharp), h = Math.round(innerHeight * sharp); if (c.canvas.width !== w || c.canvas.height !== h) { c.canvas.width = w; c.canvas.height = h; }
      c.setTransform(sharp, 0, 0, sharp, 0, 0); c.clearRect(0, 0, innerWidth, innerHeight);
    }
    const rise = scrolled - scrollY; scrolled = scrollY;
    loose = loose.filter(l => l.x < innerWidth + 30 && l.y < innerHeight + 30 && l.y > -innerHeight);
    for (const l of loose) {
      l.y += rise; if ((l.delay -= dt) > 0) continue;
      const gust = wind.at(Math.max(0, l.x), t), blow = l.front ? .55 + gust * .9 : gust, heavy = l.petal ? 1.25 : 1; // light things follow the wind sooner and fall slower
      l.vx += (blow * (l.front ? 900 : 560) * heavy + 14 - l.vx) * 2.1 * heavy * dt;
      l.vy += ((l.petal ? 42 : 66) - blow * 48 + Math.sin(t * 3.1 + l.phase) * (26 + blow * 70) - l.vy) * 2.4 * dt;
      l.x += l.vx * dt; l.y += l.vy * dt; l.spin += ((l.vx * .016 + Math.sin(t * 2 + l.phase)) - l.spin) * 2 * dt; l.turn += l.spin * dt; l.roll += (1.4 + l.vx * .012) * dt;
      const c = l.front ? near : sky;
      c.save(); c.translate(l.x, l.y); c.rotate(l.turn); c.scale(l.size, l.size * (.4 + .6 * Math.abs(Math.cos(l.roll)))); c.fillStyle = l.color;
      if (l.petal) { c.beginPath(); c.ellipse(0, 0, 3, 2.2, 0, 0, 7); c.fill(); } else c.fill(l.shape);
      c.restore();
    }
  };

  const wind = makeWind();
  let clock = 0, last = 0;
  const blow = now => {
    if (!sheet.isConnected) return;
    const dt = Math.min(.034, (now - last) / 1000 || .016); last = now; clock += dt;
    wind.step(clock); if (wind.fresh) strip(wind.fresh);
    for (const p of plants) if (p.parts.length) { p.spring.step(wind.at(p.spring.x, clock), dt); bend(p, clock); }
    for (const g of gusted) g.step(wind.at(g.x, clock), dt);
    if (moor.getBoundingClientRect().top < innerHeight) mow(clock);
    drift(clock, dt);
    const rest = !loose.length && [...plants.map(p => p.spring), ...gusted].every(q => q.quiet) ? wind.wait(clock) : 0;
    if (rest > .1) setTimeout(() => { clock += rest; last = 0; requestAnimationFrame(blow); }, rest * 1000); else requestAnimationFrame(blow); // nothing moves in the calm, so stop drawing
  };

  const plant = () => {
    const edge = sheet.getBoundingClientRect().left, tall = sheet.offsetHeight, now = `${edge | 0} ${tall}`; if (now === size) return; size = now;
    const wide = edge >= 70, width = wide ? Math.min(edge - 26, 84) : 40, long = wide ? tall : 150;
    plants.forEach((p, n) => {
      const { rows, bits } = vine(long, width, wide ? 105 : 38, [48271907, 1904371][n]), pieces = [];
      for (let k = 0; k < rows.length - 1; k += 40) pieces.push(rows.slice(k, k + 41));
      p.wide = wide; p.hold = n * 2; p.svg.classList.toggle("short", !wide);
      p.svg.setAttribute("width", wide ? width : long); p.svg.setAttribute("height", wide ? long : width);
      p.svg.innerHTML = `<clipPath id="grow${n}"><rect x="-20" width="${width + 40}" height="0"/></clipPath><g${wide ? "" : ` transform="translate(0 ${width}) rotate(-90)"`}><g class="stem" clip-path="url(#grow${n})">${pieces.map(() => "<path/>").join("")}</g>${bits.map(b => `<g><g class="bit">${b.art}</g></g>`).join("")}</g>`;
      const stem = p.svg.querySelector(".stem"); p.parts = pieces.map((rows, k) => ({ rows, el: stem.children[k] }));
      p.bits = bits.map((b, k) => ({ ...b, el: stem.parentNode.children[k + 1] }));
      p.spring.x = Math.max(0, p.svg.getBoundingClientRect().left); bend(p, 0, true);
    });
    if (across !== moor.clientWidth) { sow(); mow(0); }
    show(); wake();
  };
  new ResizeObserver(plant).observe(sheet);
  addEventListener("scroll", wake, { passive: true });
  if (!calm) requestAnimationFrame(blow);
}

// The random button gives out three pieces a day, never the same one twice, then says so. The day is the visitor's own,
// and every page and tab in the same browser shares the count.
let hand = [];
const dealt = ids => {
  const day = new Date().toDateString();
  if (ids) hand = ids;
  try {
    if (ids) localStorage.setItem("dealt", JSON.stringify({ day, ids }));
    else { const kept = JSON.parse(localStorage.getItem("dealt")); hand = kept?.day === day && Array.isArray(kept.ids) ? kept.ids : []; }
  } catch {}
  return hand;
};

function draw(moved) {
  let [page, id] = here();
  if (!shown(page)) [page, id] = ["home", ""];
  const x = id && LISTS[page]?.find(p => p.id === id);
  if (x && own(id) && location.hash && !ONE_FILE) step("replace", history.state, url(page, id)); // an old #link: show the piece's own address
  document.body.dataset.page = page;
  document.documentElement.classList.remove("held");
  if (box?.open && !(OPENS[page] && x)) box.close();
  const body = x && pieces[page] ? `<main class="wrap piece">${back(page)}${pieces[page](x)}</main>` : views[page]();
  document.getElementById("site").innerHTML = page === "invigorate" ? body : `<header class="wrap"><a class="home" href="${url("home")}">${esc(SITE.name)}</a><nav aria-label="Main">${MENU.filter(shown).map(p =>
    `<a href="${url(p)}"${p === page || (p === "visual" && VISUAL.includes(page)) ? ' aria-current="page"' : ""}>${NAMES[p]}</a>`).join("")}</nav></header>${body}${grazing(page).length && !(x && pieces[page]) ? `<div class="field wrap">${grazing(page).map(k => beast(k, "A " + k)).join("")}</div>` : ""}
    <footer><div class="wrap"><p>© ${new Date().getFullYear()} ${esc(SITE.name)}. All rights reserved.</p><div class="last"><button class="do" type="button" data-random>Show me something random</button><a class="red" href="${url("invigorate")}" aria-label="A little red figure"><img src="media/red.png" alt=""></a></div></div></footer>`;
  name(x ? x.title : NAMES[page]);
  if (page === "audio") wireAudio();
  wireVines();
  const v = document.querySelector(".stage [data-start]")?.previousElementSibling;
  if (v) {
    v.addEventListener("play", () => { v.controls = true; v.nextElementSibling?.remove(); });
    if (moved && navigator.userActivation?.isActive !== false) v.play().catch(() => {}); // opened with a click: start right away if the browser allows sound
  }
  if (x && OPENS[page]) OPENS[page](id);
  if (x && page === "audio") document.getElementById("track-row-" + id).scrollIntoView({ block: "center" }); else if (moved) scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const t = e.target.closest("[data-win],[data-photo],[data-event],[data-still],[data-random],[data-copy],[data-beast],[data-start]"); if (!t) return;
  if (t.dataset.win) { const w = t.closest(".win"), s = t.dataset.win; setWin(w, w.classList.contains(s) ? "" : s); }
  else if ("beast" in t.dataset) stray(t);
  else if ("start" in t.dataset) { const v = t.previousElementSibling; v.play().catch(() => {}); v.focus(); }
  else if (t.dataset.photo) openPhoto(t.dataset.photo, true);
  else if (t.dataset.event) openEvent(t.dataset.event, true);
  else if (t.dataset.still) openStill(+t.dataset.still);
  else if ("random" in t.dataset) {
    const now = here()[1], seen = dealt(), pool = all.filter(a => a.x.id !== now && !a.x.quiet && !seen.includes(a.x.id)), r = pool[Math.floor(Math.random() * pool.length)];
    if (seen.length >= 3 || !r) { t.outerHTML = `<p class="enough" role="status">${esc(ENOUGH[0])}${here()[0] === "home" ? "" : ` <a href="${url("home")}">${esc(ENOUGH[1])}</a>`}</p>`; document.querySelector(".enough a")?.focus({ preventScroll: true }); return; }
    dealt([...seen, r.x.id]);
    location.href = url(r.page, r.x.id);
  } else navigator.clipboard.writeText(SITE.email).then(() => t.textContent = "Copied", () => {});
});
addEventListener("keydown", e => { const w = e.key === "Escape" && document.querySelector(".win.max"); if (w) setWin(w, ""); });
addEventListener("hashchange", () => draw(true));
// A video picked from the list opens without loading a new page, so the press that opened it can also start its sound.
document.addEventListener("click", e => {
  const a = e.target.closest("a.tile");
  if (!a || ONE_FILE || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !/^http/.test(location.protocol) || a.hash) return;
  e.preventDefault(); step("push", null, a.href); draw(true);
});
// Back and Forward, within this page
addEventListener("popstate", e => {
  if (ONE_FILE) { if (box?.open && !e.state?.view) box.close(); return; }
  if (e.state?.view) { // Forward, to a picture that was open
    if (box?.open) return;
    const [page, id] = here();
    if (OPENS[page] && id) { openPhoto(id); slide(e.state.i < set.length ? e.state.i : 0); }
    else if (page === "videos") openStill(e.state.i, false);
  } else if (box?.open) box.close();
  else if (!location.hash) draw();
});
// Coming back with the browser's Back button shows a saved page, so put the animals where they are now.
addEventListener("pageshow", e => { if (!e.persisted) return; recall(); if (here()[0] === "about" || document.querySelector(".field") || grazing(here()[0]).length) draw(); });
draw();
}
