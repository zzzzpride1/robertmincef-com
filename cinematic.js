// Same-origin view transitions are progressive enhancement. Links, history, and
// viewport restoration still belong to the browser. No navigation is delayed.
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const order = ["pandoras-box", "kids-arent-alright", "sympathy-for-the-devil"];
  const posters = {
    "pandoras-box": "assets/alt-release/case-interior.webp",
    "kids-arent-alright": "assets/video-posters/AB8Zvmlm3mw.jpg",
    "sympathy-for-the-devil": "assets/video-posters/lICsNDx9AHw.jpg"
  };
  let release, current;

  function route(value) {
    if (!value) return null;
    const url = new URL(value, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname) return null;
    const id = url.searchParams.get("project") || url.hash.replace(/^#(?:project-)?/, "");
    const project = order.includes(id) ? id : null;
    return {project, anchor: !!url.hash && url.hash.slice(1).replace(/^project-/, "") !== project,
      view: url.searchParams.get("view") || "home", intro: !project && !url.searchParams.has("view") && !url.hash};
  }

  const initial = route(location.href);
  if (initial?.project) {
    const preload = document.createElement("link");
    preload.rel = "preload";
    preload.as = "image";
    preload.fetchPriority = "high";
    preload.href = posters[initial.project];
    document.head.append(preload);
  }

  function card(id) {
    return [...document.querySelectorAll("[data-flow-card], .work-card > a")]
      .find(link => route(link.href)?.project === id);
  }

  function pager(id) {
    return [...document.querySelectorAll(".project-pager a")]
      .find(link => route(link.href)?.project === id);
  }

  function name(element, id, list) {
    if (!element) return;
    const box = element.getBoundingClientRect();
    if (!box.width || !box.height || box.bottom <= 0 || box.top >= innerHeight ||
        box.right <= 0 || box.left >= innerWidth) return;
    list.push([element, element.style.viewTransitionName]);
    element.style.viewTransitionName = id;
  }

  function choreograph(event, activation, incoming) {
    const vt = event.viewTransition;
    if (!vt) return;
    release?.();
    if (reduced.matches) { vt.skipTransition(); return; }
    if (!vt.types?.add || activation?.navigationType === "reload") return;
    const from = route(activation?.from?.url);
    const to = route(activation?.entry?.url);
    if (!from || !to) return;
    if ((from.intro && to.anchor) || (to.intro && from.anchor)) { vt.skipTransition(); return; }
    if (from.anchor || to.anchor || from.project === to.project) return;
    const opening = !from.project && !!to.project;
    const returning = !!from.project && !to.project;
    const switching = !!from.project && !!to.project;
    const fromList = ["home", "work", "projects"].includes(from.view);
    const toList = ["home", "work", "projects"].includes(to.view);
    const kind = opening && fromList ? "case-open" : returning && toList ? "case-return" :
      switching ? (order.indexOf(to.project) > order.indexOf(from.project) ? "case-next" : "case-previous") : null;
    if (!kind || document.querySelector("dialog[open]")) return;
    const shared = [];
    // A cached document can still hold names from its previous outgoing snapshot.
    vt.types.add(kind);
    current = vt;

    const heroArt = () => document.querySelector(".case-artwork img");
    const heroTitle = () => document.querySelector(".project-lead h1");
    if (kind === "case-open" || kind === "case-return") {
      const inCase = incoming === opening;
      const link = inCase ? null : card(to.project || from.project);
      const art = inCase ? heroArt() : link?.querySelector("img");
      const title = inCase ? heroTitle() : (link?.querySelector("h2,h3") || document.querySelector("[data-flow-copy]:not([inert]) h2"));
      if (link) {
        const preview = link.classList.contains("has-motion-preview");
        link.classList.remove("has-motion-preview");
        if (preview) link.querySelector(".motion-preview")?.remove();
      }
      name(art, "project-art", shared);
      name(title, "project-title", shared);
    } else {
      name(incoming ? heroTitle() : pager(to.project)?.querySelector("strong"), "project-title", shared);
      if (incoming) name(heroArt(), "project-art", shared);
    }

    if (incoming && (opening || switching) && scrollY < 64) {
      name(document.querySelector(".project-premise"), "project-premise", shared);
      name(document.querySelector(".project-details"), "project-details", shared);
      name(document.querySelector(".project-links"), "project-links", shared);
    }
    const clean = () => {
      if (release !== clean) return;
      for (const [element, previous] of shared) element.style.viewTransitionName = previous;
      current = release = undefined;
    };
    release = clean;
    vt.finished.then(clean, clean);
  }

  window.addEventListener("pageswap", event => choreograph(event, event.activation, false));
  window.addEventListener("pagereveal", event => choreograph(event, window.navigation?.activation, true));
  reduced.addEventListener("change", () => { if (reduced.matches) current?.skipTransition(); });
})();
