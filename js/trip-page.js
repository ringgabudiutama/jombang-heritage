function show() {
  const list = trip.stories();
  const places = [...new Set(list.map((s) => s.place))];
  const route = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(places.at(-1) ?? "")}&waypoints=${places.slice(0, -1).map(encodeURIComponent).join("%7C")}`;
  const ideas = STORIES.filter((s) => s.place && !trip.has(s.id)).slice(0, 6);
  $("#trip").innerHTML = `
    ${list.length ? `<ol class="stops">${list.map((s, i) => `<li><b>${i + 1}</b><img src="foto/${s.photo}" alt=""><div><h2><a href="${storyUrl(s)}">${s.title}</a></h2><p>${s.place}</p></div><button type="button" data-remove="${s.id}" aria-label="Remove ${s.title}">${icon("trash-2")}</button></li>`).join("")}</ol>
      <div class="trip-btn"><a class="btn gold" target="_blank" rel="noopener" href="${route}">${icon("route")}Open route in Google Maps</a><button class="btn plain" type="button" id="print">${icon("printer")}Print this list</button></div>`
    : `<div class="empty" style="background:#fff"><h2>No places saved yet</h2><p>Add a place below, or press Add to my trip on any story.</p></div>`}
    ${ideas.length ? `<section class="ideas"><h2>Places you can add</h2><ul class="stops">${ideas.map((s) => `<li><b></b><img src="foto/${s.photo}" alt=""><div><h2><a href="${storyUrl(s)}">${s.title}</a></h2><p>${s.short}</p></div><button type="button" data-add="${s.id}" aria-label="Add ${s.title}">${icon("plus")}</button></li>`).join("")}</ul></section>` : ""}`;
}
$("#trip").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.id === "print") return window.print();
  trip.toggle(b.dataset.add ?? b.dataset.remove);
  show();
});
show();
