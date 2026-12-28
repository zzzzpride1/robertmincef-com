"use strict";

function mountQuestGraphExplorer(graphs, {conceptual = false} = {}) {
  const triggerAttribute = conceptual ? "data-mermaid-open" : "data-quest-graph";
  const triggers = [...document.querySelectorAll("[" + triggerAttribute + "]")];
  if (!triggers.length) return;

  const dialog = document.createElement("dialog");
  const titleId = conceptual ? "conceptual-diagram-title" : "graph-explorer-title";
  dialog.className = conceptual ? "graph-explorer diagram-explorer" : "graph-explorer";
  dialog.setAttribute("aria-labelledby", titleId);
  dialog.innerHTML = `
    <header class="graph-explorer-header">
      <h2 id="${titleId}">${conceptual ? "Conceptual diagram" : "Quest graph explorer"}</h2>
      <div class="graph-explorer-controls" role="group" aria-label="Graph controls">
        <button type="button" data-control="out" aria-label="Zoom out">−</button>
        <output aria-label="Zoom relative to fit" aria-live="off">100%</output>
        <button type="button" data-control="in" aria-label="Zoom in">+</button>
        <button type="button" data-control="fit">Fit to view</button>
        <button type="button" data-control="reset">Reset view</button>
        <form method="dialog"><button autofocus>Close</button></form>
      </div>
    </header>
    <div class="graph-explorer-body">
      <div class="graph-port" tabindex="0" role="region" aria-label="${conceptual ? "Conceptual diagram" : "Quest graph"}. Drag or use arrow keys to pan. Use plus and minus to zoom.">
        <div class="graph-world" hidden><img draggable="false" alt=""><div class="graph-markers"></div></div>
        <p class="graph-status" role="status"></p>
      </div>
      <aside class="graph-annotation-panel" aria-label="Graph notes">
        <label class="graph-switch">Graph <select aria-label="Graph"></select></label>
        <p class="graph-export-caption"></p>
        <div class="graph-notes" hidden>
          <div aria-live="polite" aria-atomic="true">
            <h3>Annotations</h3>
            <p>Select a numbered marker to see its explanation.</p>
          </div>
          <div class="graph-annotation-controls" aria-label="Browse annotations" role="group">
            <button type="button" data-annotation-step="-1">Previous</button>
            <button type="button" data-annotation-step="1">Next</button>
          </div>
        </div>
      </aside>
    </div>`;
  document.body.append(dialog);

  const port = dialog.querySelector(".graph-port");
  const world = dialog.querySelector(".graph-world");
  const image = world.querySelector("img");
  const markers = world.querySelector(".graph-markers");
  const status = dialog.querySelector(".graph-status");
  const title = dialog.querySelector("h2");
  const caption = dialog.querySelector(".graph-export-caption");
  const controls = [...dialog.querySelectorAll("[data-control]")];
  const control = Object.fromEntries(controls.map(button => [button.dataset.control, button]));
  const zoomLabel = dialog.querySelector("output");
  const graphSelect = dialog.querySelector("select");
  const panel = dialog.querySelector(".graph-annotation-panel");
  const notes = panel.querySelector(".graph-notes");
  const noteTitle = notes.querySelector("h3");
  const explanation = notes.querySelector("p");
  const annotationControls = notes.querySelector(".graph-annotation-controls");
  const closeButton = dialog.querySelector('form[method="dialog"] button');
  const graphById = new Map(graphs.map(graph => [graph.id, graph]));
  for (const graph of graphById.values()) graphSelect.add(new Option(graph.title, graph.id));
  graphSelect.parentElement.hidden = conceptual || graphById.size < 2;

  const position = {x: 0, y: 0, zoom: 1};
  const pointers = new Map();
  let gesture;
  let suppressClick = false;
  let opener;
  let version = 0;
  let size;
  let annotations = [];
  let selectedIndex = -1;

  function fitScale() {
    const availableWidth = Math.max(1, port.clientWidth - 40);
    const availableHeight = Math.max(1, port.clientHeight - 40);
    return Math.min(availableWidth / size.width, availableHeight / size.height);
  }

  function maxZoom() {
    return Math.max(16, 2 / fitScale());
  }

  function constrainedOffset(offset, frame, content) {
    if (content <= frame - 40) return (frame - content) / 2;
    return Math.min(20, Math.max(frame - content - 20, offset));
  }

  function paint() {
    if (!size || !port.clientWidth) return;
    const scale = fitScale() * position.zoom;
    const width = size.width * scale;
    const height = size.height * scale;
    position.x = constrainedOffset(position.x, port.clientWidth, width);
    position.y = constrainedOffset(position.y, port.clientHeight, height);
    world.style.width = width + "px";
    world.style.height = height + "px";
    world.style.transform = `translate(${position.x}px, ${position.y}px)`;
    zoomLabel.value = Math.round(position.zoom * 100) + "%";
    control.out.disabled = position.zoom <= 1;
    control.in.disabled = position.zoom >= maxZoom();
  }

  function zoomAt(value, x = port.clientWidth / 2, y = port.clientHeight / 2) {
    if (!size) return;
    const zoom = Math.min(maxZoom(), Math.max(1, value));
    position.x = x - (x - position.x) * zoom / position.zoom;
    position.y = y - (y - position.y) * zoom / position.zoom;
    position.zoom = zoom;
    paint();
  }

  function centerAnnotation(annotation, zoom) {
    position.zoom = zoom;
    const scale = fitScale() * zoom;
    position.x = port.clientWidth / 2 - (annotation.x + (annotation.width || 0) / 2) * size.width * scale;
    position.y = port.clientHeight / 2 - (annotation.y + (annotation.height || 0) / 2) * size.height * scale;
    paint();
  }

  function selectAnnotation(index, center = false) {
    selectedIndex = index;
    const annotation = annotations[index];
    for (const [i, marker] of [...markers.children].entries()) marker.setAttribute("aria-pressed", String(i === index));
    noteTitle.textContent = annotation ? (index + 1) + ". " + annotation.title : "Annotations";
    explanation.textContent = annotation?.description || "Select a numbered marker to see its explanation.";
    if (annotation && center && size) centerAnnotation(annotation, Math.max(position.zoom, 2.5));
  }

  function setAnnotations(graph) {
    const unit = value => Number.isFinite(value) && value >= 0 && value <= 1;
    annotations = (graph.annotations || []).filter(note =>
      note.title && note.description && unit(note.x) && unit(note.y) &&
      (note.width === undefined && note.height === undefined ||
        unit(note.width) && unit(note.height) && note.width > 0 && note.height > 0 &&
        note.x + note.width <= 1 && note.y + note.height <= 1));
    const buttons = annotations.map((note, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = note.width ? "graph-region" : "graph-point";
      button.setAttribute("aria-label", (i + 1) + ". " + note.title);
      button.style.left = note.x * 100 + "%";
      button.style.top = note.y * 100 + "%";
      if (note.width) {
        button.style.width = note.width * 100 + "%";
        button.style.height = note.height * 100 + "%";
      }
      const number = document.createElement("span");
      number.textContent = i + 1;
      button.append(number);
      button.addEventListener("click", () => selectAnnotation(i, true));
      button.addEventListener("focus", () => {
        if (!size || !button.matches(":focus-visible")) return;
        const frame = port.getBoundingClientRect();
        const point = number.getBoundingClientRect();
        if (point.left < frame.left || point.right > frame.right || point.top < frame.top || point.bottom > frame.bottom) {
          centerAnnotation(note, position.zoom);
        }
      });
      return button;
    });
    markers.replaceChildren(...buttons);
    notes.hidden = !annotations.length;
    annotationControls.hidden = annotations.length < 2 || graph.annotationNavigation === false;
    selectAnnotation(-1);
  }

  async function showGraph(graph) {
    const request = ++version;
    size = null;
    world.hidden = true;
    status.hidden = false;
    status.textContent = conceptual ? "Loading diagram…" : "Loading quest graph…";
    for (const button of controls) button.disabled = true;
    zoomLabel.value = "100%";
    title.textContent = graph.title;
    graphSelect.value = graph.id;
    caption.textContent = graph.caption || "";
    caption.hidden = !graph.caption;
    panel.hidden = graphSelect.parentElement.hidden && caption.hidden && !graph.annotations?.length;
    notes.hidden = true;
    image.alt = graph.alt || graph.title;
    image.src = graph.src;
    try {
      await image.decode();
      if (request !== version || !dialog.open) return;
      if (!image.naturalWidth || !image.naturalHeight) throw new Error();
    } catch {
      if (request === version && dialog.open) {
        status.textContent = conceptual ? "This diagram could not be loaded." : "This quest graph could not be loaded.";
      }
      return;
    }
    size = {width: image.naturalWidth, height: image.naturalHeight};
    setAnnotations(graph);
    panel.hidden = graphSelect.parentElement.hidden && caption.hidden && notes.hidden;
    Object.assign(position, {x: 0, y: 0, zoom: 1});
    world.hidden = false;
    status.hidden = true;
    for (const button of controls) button.disabled = false;
    paint();
  }

  const resize = new ResizeObserver(paint);
  closeButton.addEventListener("touchend", event => {
    // Some mobile browsers suppress the click immediately after a graph gesture.
    if (event.touches.length || event.changedTouches.length !== 1) return;
    const {clientX, clientY} = event.changedTouches[0];
    if (!closeButton.contains(document.elementFromPoint(clientX, clientY))) return;
    event.preventDefault();
    dialog.close();
  }, {passive: false});
  for (const trigger of triggers) {
    trigger.addEventListener("click", () => {
      opener = trigger;
      dialog.showModal();
      resize.observe(port);
      showGraph(graphById.get(trigger.getAttribute(triggerAttribute)));
    });
  }
  dialog.addEventListener("close", () => {
    ++version;
    resize.disconnect();
    size = null;
    pointers.clear();
    gesture = null;
    suppressClick = false;
    image.removeAttribute("src");
    opener?.focus({preventScroll: true});
  });
  graphSelect.addEventListener("change", () => showGraph(graphById.get(graphSelect.value)));

  control.out.addEventListener("click", () => zoomAt(position.zoom / 1.5));
  control.in.addEventListener("click", () => zoomAt(position.zoom * 1.5));
  control.fit.addEventListener("click", () => zoomAt(1));
  control.reset.addEventListener("click", () => {
    selectAnnotation(-1);
    zoomAt(1);
  });
  annotationControls.addEventListener("click", event => {
    const step = Number(event.target.closest("[data-annotation-step]")?.dataset.annotationStep);
    if (!step) return;
    const start = selectedIndex < 0 && step < 0 ? 0 : selectedIndex;
    selectAnnotation((start + step + annotations.length) % annotations.length, true);
  });

  port.addEventListener("wheel", event => {
    if (!size) return;
    event.preventDefault();
    const rect = port.getBoundingClientRect();
    const unit = [1, 16, port.clientHeight][event.deltaMode] || 1;
    zoomAt(position.zoom * Math.exp(-event.deltaY * unit * 0.003), event.clientX - rect.left, event.clientY - rect.top);
  }, {passive: false});
  port.addEventListener("keydown", event => {
    if (!size || event.target !== port) return;
    const directions = {ArrowLeft: [55, 0], ArrowRight: [-55, 0], ArrowUp: [0, 55], ArrowDown: [0, -55]};
    if (event.key in directions) {
      const [dx, dy] = directions[event.key];
      position.x += dx;
      position.y += dy;
      paint();
    } else if (event.key === "+" || event.key === "=") zoomAt(position.zoom * 1.5);
    else if (event.key === "-") zoomAt(position.zoom / 1.5);
    else if (event.key === "0") zoomAt(1);
    else return;
    event.preventDefault();
  });

  function pointerGeometry() {
    const [first, second] = pointers.values();
    if (!second) return {...first, distance: 0};
    return {x: (first.x + second.x) / 2, y: (first.y + second.y) / 2,
      distance: Math.hypot(first.x - second.x, first.y - second.y)};
  }

  function beginGesture() {
    const {x, y, distance} = pointerGeometry();
    gesture = {x, y, distance, startX: position.x, startY: position.y, zoom: position.zoom};
  }

  function pointerPosition(event) {
    const rect = port.getBoundingClientRect();
    return {x: event.clientX - rect.left, y: event.clientY - rect.top};
  }

  port.addEventListener("pointerdown", event => {
    if (!size || event.button !== 0 || pointers.size >= 2) return;
    if (!pointers.size) suppressClick = false;
    pointers.set(event.pointerId, pointerPosition(event));
    if (!event.target.closest("button")) port.setPointerCapture(event.pointerId);
    beginGesture();
  });
  port.addEventListener("pointermove", event => {
    if (!pointers.has(event.pointerId) || !gesture || !size) return;
    pointers.set(event.pointerId, pointerPosition(event));
    const next = pointerGeometry();
    const delta = Math.hypot(next.x - gesture.x, next.y - gesture.y);
    if (!suppressClick && !next.distance && delta < 5) return;
    suppressClick = true;
    for (const id of pointers.keys()) if (!port.hasPointerCapture(id)) port.setPointerCapture(id);
    const ratio = gesture.distance > 0 ? next.distance / gesture.distance : 1;
    const zoom = Math.min(maxZoom(), Math.max(1, gesture.zoom * ratio));
    position.x = next.x - (gesture.x - gesture.startX) * zoom / gesture.zoom;
    position.y = next.y - (gesture.y - gesture.startY) * zoom / gesture.zoom;
    position.zoom = zoom;
    paint();
  });
  function endPointer(event) {
    if (!pointers.delete(event.pointerId)) return;
    if (pointers.size) beginGesture();
    else gesture = null;
  }
  port.addEventListener("pointerup", endPointer);
  port.addEventListener("pointercancel", endPointer);
  port.addEventListener("pointerleave", event => {
    if (!port.hasPointerCapture(event.pointerId)) endPointer(event);
  });
  port.addEventListener("lostpointercapture", event => {
    if (event.target === port) endPointer(event);
  });
  port.addEventListener("click", event => {
    if (suppressClick && event.detail > 0) event.stopPropagation();
  }, true);
}
