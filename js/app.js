// Menu, footer, gamelan player, and trip list. Used by every page.
const $ = (s, el = document) => el.querySelector(s);
const topicOf = (id) => TOPICS.find((t) => t.id === id);
const storyUrl = (s) => `story.html?id=${s.id}`;
const card = (s) => `<a class="card" href="${storyUrl(s)}"><img src="foto/${s.photo}" alt="" loading="lazy"><div><h3>${s.title}</h3><p>${s.short}</p></div></a>`;

// Some browsers block storage in private mode, so every read and write is guarded.
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* the page still works without it */ } },
};

const trip = {
  ids: store.get("trip", []).filter((id) => STORIES.some((s) => s.id === id && s.place)),
  has(id) { return this.ids.includes(id); },
  toggle(id) { this.ids = this.has(id) ? this.ids.filter((x) => x !== id) : [...this.ids, id]; store.set("trip", this.ids); showTripCount(); },
  stories() { return this.ids.map((id) => STORIES.find((s) => s.id === id)); },
};

const page = document.body.dataset.page;
document.body.insertAdjacentHTML("afterbegin", `
  <header class="nav"><div class="wrap">
    <a class="brand" href="index.html"><img src="foto/lambang.png" alt="" width="34" height="42">Jombang Heritage</a>
    <nav class="links" id="menu">
      <a href="index.html" ${page === "home" ? 'aria-current="page"' : ""}>Home</a>
      <a href="stories.html" ${page === "stories" ? 'aria-current="page"' : ""}>All stories</a>
      <a href="stories.html?topic=cuisine">Food</a>
      <a href="trip.html" ${page === "trip" ? 'aria-current="page"' : ""}>My trip <span id="trip-count"></span></a>
    </nav>
    <div class="nav-end">
      <button class="btn gold" id="play" type="button">${icon("volume-2")}<span>Play gamelan</span></button>
      <button class="open-menu" id="open-menu" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu">${icon("menu")}</button>
    </div>
  </div></header>`);

document.body.insertAdjacentHTML("beforeend", `
  <footer class="foot"><div class="wrap">
    <div><b class="name">Jombang Heritage</b><p style="max-width:34ch">The culture, craft, and food of Jombang, East Java, told in English for visitors.</p></div>
    <div><b>Explore</b><ul>${TOPICS.slice(0, 3).map((t) => `<li><a href="stories.html?topic=${t.id}">${t.name}</a></li>`).join("")}</ul></div>
    <div><b>More</b><ul>${TOPICS.slice(3).map((t) => `<li><a href="stories.html?topic=${t.id}">${t.name}</a></li>`).join("")}</ul></div>
    <div><b>About</b><p>Written and built by Ringga Budi Utama, an informatics student at Politeknik Negeri Malang who comes from Jombang.</p></div>
    <div class="end">Have a correction or a story to add? <a href="mailto:ringgabudiutama819@gmail.com?subject=Jombang%20Heritage">Send an email</a></div>
  </div></footer>
  <audio id="gamelan" src="audio/gamelan.mp3" preload="none" loop></audio>`);

function showTripCount() { $("#trip-count").textContent = trip.ids.length ? `(${trip.ids.length})` : ""; }
showTripCount();

$("#open-menu").addEventListener("click", (e) => {
  const open = $("#menu").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", open);
  e.currentTarget.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  e.currentTarget.innerHTML = icon(open ? "x" : "menu");
});

const player = $("#gamelan");
const showPlayer = () => {
  const on = !player.paused;
  $("#play").innerHTML = `${icon(on ? "pause" : "volume-2")}<span>${on ? "Pause gamelan" : "Play gamelan"}</span>`;
  $("#play").setAttribute("aria-label", on ? "Pause gamelan" : "Play gamelan");
};
showPlayer();
player.volume = 0.6;
player.addEventListener("play", showPlayer);
player.addEventListener("pause", showPlayer);
$("#play").addEventListener("click", () => (player.paused ? player.play().catch(() => {}) : player.pause()));
