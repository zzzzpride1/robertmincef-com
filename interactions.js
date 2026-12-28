(() => {
  const flow = document.querySelector("[data-coverflow]");
  if (!flow) return;
  const stage = flow.querySelector("[data-flow-stage]");
  const cards = [...stage.querySelectorAll("[data-flow-card]")];
  const panels = [...flow.querySelectorAll("[data-flow-copy]")];
  const wings = [...flow.querySelectorAll("[data-flow-step]")];
  const announcement = flow.querySelector("[role=status]");
  const hover = matchMedia("(hover: hover) and (pointer: fine)");
  const names = ["alt","morgan","david"];
  let selected = cards.findIndex(c=>c.dataset.flowCard===flow.dataset.flowActive);
  let hoverJob, touch, ignoreClickUntil = 0;
  const index = (i) => (i + cards.length) % cards.length;
  const title = i => panels[i].querySelector("h2").textContent;
  function select(i, announce = false) {
    selected = index(i);
    const id = cards[selected].dataset.flowCard;
    const activeCopy = panels[selected];
    const activeCard = cards[selected];
    const lostCopy = panels.some((p,n)=>n!==selected && p.contains(document.activeElement));
    const lostCard = cards.some((c,n)=>n!==selected && c===document.activeElement);
    flow.dataset.flowActive = id;
    flow.dataset.flowArt = names[selected];
    // Move focus before hiding an active surface.
    activeCard.removeAttribute("aria-hidden");
    activeCard.tabIndex = 0;
    activeCopy.inert = false;
    activeCopy.removeAttribute("aria-hidden");
    if (lostCard) activeCard.focus({preventScroll:true});
    if (lostCopy) activeCopy.querySelector("h2 a").focus({preventScroll:true});
    cards.forEach((card,n) => {
      const current = n === selected;
      card.dataset.position = ["center", "right", "left"][index(n-selected)];
      card.tabIndex = current ? 0 : -1;
      if (!current) card.setAttribute("aria-hidden","true");
      panels[n].inert = !current;
      if (!current) panels[n].setAttribute("aria-hidden","true");
    });
    for (const wing of wings) {
      const step = Number(wing.dataset.flowStep);
      const next = index(selected+step);
      wing.setAttribute("aria-label", "Select " + title(next));
      wing.querySelector(".flow-wing-name").textContent = panels[next].querySelector(".flow-character").textContent;
    }
    try { sessionStorage.setItem("portfolio-coverflow",id); } catch {}
    if (announce) announcement.textContent = title(selected) + ", " + (selected+1) + " of " + cards.length;
  }
  select(Math.max(0,selected));
  for (const wing of wings) {
    const step = Number(wing.dataset.flowStep);
    let fromHover = null;
    wing.addEventListener("pointerenter", event => {
      if (!hover.matches || event.pointerType !== "mouse" || touch || flow.querySelector(':focus-visible')) return;
      clearTimeout(hoverJob);
      fromHover = index(selected + step);
      hoverJob = setTimeout(()=>select(fromHover), 105);
    });
    wing.addEventListener("pointerleave", () => {clearTimeout(hoverJob);fromHover = null;});
    wing.addEventListener("click", event => {
      if (event.detail && performance.now()<ignoreClickUntil) return;
      clearTimeout(hoverJob);
      if (event.detail && event.pointerType === "mouse" && fromHover !== null) {
        select(fromHover);
        location.assign(cards[selected].href);
      } else select(selected + step, true);
    });
  }
  flow.addEventListener("keydown", event => {
    const step = {ArrowLeft:-1,ArrowRight:1}[event.key];
    if (!step || event.altKey || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    clearTimeout(hoverJob);
    select(selected+step,true);
  });
  stage.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    clearTimeout(hoverJob);
    touch = {id:event.pointerId,x:event.clientX,y:event.clientY};
  });
  stage.addEventListener("pointerup", event => {
    if (event.pointerId !== touch?.id) return;
    const dx = event.clientX-touch.x, dy=event.clientY-touch.y;
    touch = undefined;
    if (Math.abs(dx)<38 || Math.abs(dx)<Math.abs(dy)*1.3) return;
    ignoreClickUntil=performance.now()+350;
    select(selected+(dx<0?1:-1),true);
  });
  stage.addEventListener("pointercancel", () => {touch=undefined;});
  stage.addEventListener("click", event => {
    if (event.detail && performance.now()<ignoreClickUntil) {
      event.preventDefault();event.stopImmediatePropagation();
    }
  },true);
  // A different tab or an intervening route can restore the page from bfcache.
  addEventListener("pageshow", event => {
    if (!event.persisted) return;
    try {
      const saved = cards.findIndex(c=>c.dataset.flowCard===sessionStorage.getItem("portfolio-coverflow"));
      if(saved>=0 && saved!==selected) select(saved);
    } catch {}
  });
})();
window.expandPortfolioMedia = (source, target, viewport) => {
  if (!source || !target || !viewport || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const from = source.getBoundingClientRect();
  const version = target.getAttribute("src");
  const dialog = target.closest("dialog");
  viewport.getAnimations().forEach(a=>a.cancel());
  const launch = () => {
    if (!dialog?.open || target.getAttribute("src")!==version || !target.naturalWidth) return;
    const to = target.getBoundingClientRect();
    if (!from.width || !from.height || !to.width || !to.height) return;
    const scale = Math.max(.18,Math.min(1,from.width/to.width,from.height/to.height));
    const dx = from.left+from.width/2-to.left-to.width/2;
    const dy = from.top+from.height/2-to.top-to.height/2;
    const animation = target.animate([{transform:"translate("+dx+"px,"+dy+"px) scale("+scale+")",opacity:.67},{transform:"none",opacity:1}],
      {duration:330,easing:"cubic-bezier(.22,.74,.24,1)"});
    dialog.addEventListener("close",()=>animation.cancel(),{once:true});
  };
  if(target.complete && target.naturalWidth) launch();
  else target.decode().then(launch,()=>{});
};

(() => {
  const jump = document.querySelector(".case-toc");
  if (!jump) return;
  const anchors = [...jump.querySelectorAll("a[href^='#']")];
  const sections = anchors.map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(([,section])=>section);
  let frame=0, current;
  const apply = () => {
    frame=0;
    let next;
    for(const [link,section] of sections) {
      if(section.getBoundingClientRect().top<=Math.min(160,innerHeight*.27)) next=link;
    }
    if(current!==next) {
      current?.removeAttribute("aria-current");
      next?.setAttribute("aria-current","location");
      current=next;
    }
  };
  const enqueue=()=>{if(!frame) frame=requestAnimationFrame(apply);};
  addEventListener("scroll",enqueue,{passive:true});
  addEventListener("resize",enqueue,{passive:true});
  addEventListener("pageshow",enqueue);
  enqueue();
})();
