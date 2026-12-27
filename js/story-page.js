const story = STORIES.find((s) => s.id === new URLSearchParams(location.search).get("id"));

if (!story) {
  $("#story").innerHTML = `<header class="top"><div class="wrap"><h1>This story does not exist</h1></div></header><div class="wrap main"><div class="empty" style="background:#fff"><a class="btn gold" href="stories.html">See all stories</a></div></div>`;
} else {
  document.title = `${story.title} | Jombang Heritage`;
  $('meta[name="description"]').content = story.short;
  const others = [...STORIES.filter((s) => s.topic === story.topic && s !== story), ...STORIES.filter((s) => s.topic !== story.topic)].slice(0, 3);
  $("#story").innerHTML = `
    <header class="cover"><img src="foto/${story.photo}" alt=""><div class="wrap">
      <a class="back" href="stories.html?topic=${story.topic}">${icon("arrow-left")}${topicOf(story.topic).name}</a>
      <h1>${story.title}</h1><p>${story.short}</p></div></header>
    <div class="wrap story">
      <article class="story-text">${story.text.map((p) => `<p>${p}</p>`).join("")}
        ${story.sources.length ? `<h2>Where this comes from</h2><ul class="sources">${story.sources.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}${icon("external-link")}</a></li>`).join("")}</ul>` : ""}
      </article>
      <aside class="facts"><dl>${story.facts.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>
        ${story.place ? `<button class="btn" type="button" id="save"></button><a class="btn plain" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(story.place)}">${icon("map-pin")}Open in Google Maps</a>` : ""}
        <button class="btn plain" type="button" id="share">${icon("share-2")}<span>Share this story</span></button>
      </aside>
    </div>
    <section class="wrap" style="padding-bottom:90px"><h2 style="font-size:36px;margin-bottom:24px">Read next</h2><div class="grid">${others.map(card).join("")}</div></section>`;

  const save = $("#save");
  const showSave = () => {
    const on = trip.has(story.id);
    save.className = `btn ${on ? "saved" : "gold"}`;
    save.innerHTML = on ? `${icon("check")}Saved to my trip` : `${icon("plus")}Add to my trip`;
    save.setAttribute("aria-pressed", on);
  };
  if (save) {
    showSave();
    save.addEventListener("click", () => { trip.toggle(story.id); showSave(); });
  }
  $("#share").addEventListener("click", async (e) => {
    const label = $("span", e.currentTarget);
    try {
      if (navigator.share) await navigator.share({ title: story.title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); label.textContent = "Link copied"; }
    } catch (err) {
      if (err.name !== "AbortError") label.textContent = "Copy the address bar link";
    }
  });
}
