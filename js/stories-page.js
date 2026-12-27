const params = new URLSearchParams(location.search);
let topic = topicOf(params.get("topic")) ? params.get("topic") : "";
$("#find-icon").innerHTML = icon("search");
$("#q").value = params.get("q") ?? "";

function show() {
  const words = $("#q").value.toLowerCase().split(/\s+/).filter(Boolean);
  const found = STORIES.filter((s) => {
    const all = [s.title, s.short, topicOf(s.topic).name, ...s.text, ...s.facts.flat()].join(" ").toLowerCase();
    return (!topic || s.topic === topic) && words.every((w) => all.includes(w));
  });
  $("#title").textContent = topic ? topicOf(topic).name : "All stories";
  $("#chips").innerHTML = [{ id: "", name: "All" }, ...TOPICS].map((t) => `<button type="button" data-topic="${t.id}" aria-pressed="${t.id === topic}">${t.name}</button>`).join("");
  $("#count").textContent = `${found.length} ${found.length === 1 ? "story" : "stories"}`;
  $("#list").className = found.length ? "grid" : "";
  $("#list").innerHTML = found.map(card).join("") || `<div class="empty"><h2>No story matches that</h2><p>Try a shorter word, or go back to the full list.</p><button class="btn gold" type="button" id="reset">Show all stories</button></div>`;

  const next = new URLSearchParams();
  if (topic) next.set("topic", topic);
  if ($("#q").value) next.set("q", $("#q").value);
  try { history.replaceState(null, "", next.size ? `?${next}` : location.pathname); } catch { /* opened straight from a folder */ }
}

$("#q").addEventListener("input", show);
$("#chips").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  topic = b.dataset.topic;
  show();
  $(`#chips [data-topic="${topic}"]`).focus();
});
$("#list").addEventListener("click", (e) => {
  if (e.target.id !== "reset") return;
  topic = "";
  $("#q").value = "";
  show();
});
show();
