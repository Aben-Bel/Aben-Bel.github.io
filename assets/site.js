// Project filter. The URL (?tag=...) is the source of truth for which projects are shown:
// refresh, back/forward and shared links all restore the same view.
// The param is untrusted input: unknown or malformed values fall back to "all".
(function () {
  const grid = document.getElementById("project-grid");
  const chips = Array.from(document.querySelectorAll(".chip[data-tag]"));
  if (!grid || !chips.length) return;
  const cards = Array.from(grid.querySelectorAll(".card"));
  const allowed = new Set(chips.map((c) => c.dataset.tag));

  function tagFromUrl() {
    const raw = (new URLSearchParams(location.search).get("tag") || "").trim().toLowerCase();
    return allowed.has(raw) ? raw : "all";
  }

  function render(tag) {
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.tag === tag)));
    cards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(" ");
      card.hidden = !(tag === "all" || tags.includes(tag));
    });
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const tag = chip.dataset.tag;
      const url = new URL(location.href);
      if (tag === "all") url.searchParams.delete("tag"); else url.searchParams.set("tag", tag);
      history.pushState({}, "", url);
      render(tag);
    })
  );

  window.addEventListener("popstate", () => render(tagFromUrl()));
  render(tagFromUrl());
})();
