(function (global) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const GRAPH_MARGIN = 54;
  const MAP_WIDTH = 180;
  const MAP_HEIGHT = 48;
  const MAP_PADDING = 6;
  let nextViewerId = 1;

  // Portfolio labels only: the exported graph, resource paths, and node properties are untouched.
  const phaseLabels = {
    "pride_alt_gig_master.questphase": "Pandora’s Box",
    "pride_alt_gig_master.questphase.3": "Gig availability and map marker",
    "pride_alt_gig_gameplay.questphase": "Gameplay phase",
    "pride_alt_gig_gameplay.questphase.1": "Estate infiltration",
    "pride_alt_gig_combat.questphase": "Combat phase",
    "pride_alt_gig_combat.questphase.2": "Estate security and combat",
    "pride_alt_gig_combat.questphase.2.104": "Guard combat commands",
    "pride_alt_gig_combat.questphase.2.107": "Guard casualties and reactions",
    "pride_alt_gig_combat.questphase.2.127": "Alert and combat audio",
    "pride_alt_gig_combat.questphase.2.138": "Patrol changes by area",
    "pride_alt_gig_cleanup.questphase": "Post-gig cleanup",
    "pride_david_quest.questphase": "The Kids Aren’t Alright / Running on Empty",
    "pride_david_quest.questphase.51": "Falco’s braindance",
    "pride_morgan_blackhand_quest.questphase": "Sympathy for the Devil"
  };
  const displayLabels = {
    "Journal: Pride Alt Gig Point Of Interest New": "Map marker: Arasaka Estate",
    "Journal: Pride Alt Gig Description": "Journal: Pandora’s Box description",
    "Journal: Pride Alt Gig": "Journal: Pandora’s Box",
    "Journal: Pride David Martinez Quest": "Journal: The Kids Aren’t Alright",
    "Journal: Pride David Martinez Quest Description": "Journal: The Kids Aren’t Alright description",
    "Journal: Pride David Martinez Quest Final": "Journal: Running on Empty",
    "Journal: Pride David Martinez Quest Final Description": "Journal: Running on Empty description",
    "Journal: Pride Quest Message Falco To V": "Message from Falco",
    "Journal: Pride Morgan Blackhand Quest": "Journal: Sympathy for the Devil",
    "Journal: Pride Morgan Blackhand Quest Description": "Journal: Sympathy for the Devil description",
    "Journal: Pride Quest Message Dakota To V": "Message from Dakota",
    "Journal: Wakako Brief Gig": "Wakako briefs V",
    "Journal: V Chooses": "V’s reply options",
    "Journal: V": "V’s reply options",
    "Journal: Wakako Options": "Wakako’s route suggestions",
    "Journal: Enter Arasaka Complex Tunnel": "Objective: Enter through the tunnel",
    "Journal: Enter Arasaka Complex Front Door At Night": "Objective: Check the front gate at night",
    "Journal: Enter Arasaka Complex Broken Wall": "Objective: Enter through the wall breach",
    "Journal: Download Data": "Objective: Download the data",
    "Journal: Loot Data Shard": "Objective: Recover the data shard",
    "Journal: Stealth Objective": "Optional: Avoid raising the alarm",
    "Journal: Wakako Text V Option Clue 1": "Wakako’s route clue 1",
    "Journal: Wakako Text V Option Clue 2": "Wakako’s route clue 2",
    "Journal: Wakako Text V Option Clue 3": "Wakako’s route clue 3",
    "Journal: Extra Reward": "Objective: Collect the bonus",
    "Journal: Find Missing Data": "Objective: Find the missing data",
    "Journal: Find Data": "Objective: Find the data",
    "Journal: Wakako Stealth Congrats": "Wakako acknowledges a quiet job",
    "Journal: Wakako Stealth Mad": "Wakako responds to the alarm",
    "Journal: Gig End Talk To Wakako": "Objective: Contact Wakako",
    "Journal: V Finishes Gig": "V reports the job is done",
    "Journal: Wakako Data Received": "Wakako confirms receipt of the data",
    "Journal: V Mad Arasaka Entrance Useless": "V questions the front-gate tip",
    "Journal: Wakako Wisdom Nugget": "Wakako’s reply",
    "Journal: Leave Area": "Objective: Leave the Estate",
    "Journal: Read Wakako Message": "Objective: Read Wakako’s message",
    "Journal: Find The Other Two Entrances": "Objective: Find the other entrances",
    "Journal: V Mad": "V’s response options",
    "Journal: Give Wakako Data": "Objective: Send the data to Wakako",
    "Journal: Find Weapon Optional": "Optional: Find the weapon",
    "Journal: V Asks Project Lazarus": "V asks about Project Lazarus",
    "Journal: Wakako No Idea": "Wakako’s reply about Lazarus",
    "Journal: Wakako Text About Diana": "Wakako mentions Diana",
    "Journal: V Doesnt Knows About Diana": "V asks who Diana is",
    "Journal: V Knows About Diana": "V recognizes Diana",
    "Journal: Wakako Goodluck": "Wakako signs off",
    "Facts Db Condition": "Check quest fact",
    "Set Var Node Type": "Set quest fact",
    "Show World Node Node Type": "Show or hide world node",
    "Device Manager Node Type": "Device action",
    "Toggle Prefab Variant Node Type": "Toggle prefab variant",
    "Progress Bar Node Type": "Progress bar",
    "Give Reward Node Type": "Give reward",
    "Add Remove Item Node Type": "Add or remove item",
    "Misc Aicommand Node": "AI command",
    "Play Voiceset Node Type": "Play voice set",
    "Audio Mix Node Type": "Set audio mix",
    "Ui Condition": "UI condition",
    "Logical Xor": "Exclusive OR",
    "Logical And": "AND condition",
    "Entry: In1": "Phase entry",
    "Entry: Out1": "Phase exit",
    "Entry: Loop": "Loop exit"
  };
  const morganObjectives = ["Investigate the Badlands aftermath","Search the Combat Cab garage","Find the body in Dogtown"];
  const davidObjectives = ["Pick up Sandy behind Muamar’s garage","Find Dynamo inside Totentanz","Find Failsafe in the NCX lobby","Search Falco’s safehouse","Find Failsafe outside NCX Spaceport","Find Dynamo outside Totentanz"];

  function mountTechnicalQuestGraph(host, data) {
    const document = global.document;
    if (!host || typeof host.appendChild !== "function") {
      throw new TypeError("mountTechnicalQuestGraph requires a host element.");
    }
    if (!data || data.schemaVersion !== 1 || !Array.isArray(data.graphs)) {
      throw new TypeError("Technical quest graph data must use schemaVersion 1 and include graphs.");
    }

    const graphById = new Map(data.graphs.filter(graph => graph && graph.id != null).map(graph => [String(graph.id), graph]));
    const rootId = String(data.root == null ? "" : data.root);
    if (!graphById.has(rootId)) throw new TypeError("The technical quest graph root does not match a graph id.");

    const viewerId = "tqg-" + nextViewerId++;
    const disposers = [];
    let disposed = false;
    let graphStack = [rootId];
    let graph = null;
    let nodesByKey = new Map();
    let nodeElements = new Map();
    let socketElements = new Map();
    let nodeBounds = new Map();
    let graphSize = {width: 1, height: 1};
    let selectedNodeKey = null;
    let fitScale = 1;
    let pendingFocus = null;
    let lastViewportWidth = 0;
    let lastViewportHeight = 0;
    let searchQuery = "";
    let fallbackFullscreen = false;
    const view = {x: 0, y: 0, zoom: 1};
    const pointers = new Map();
    let gesture = null;
    let suppressClick = false;

    const root = document.createElement("section");
    root.className = "technical-quest-graph";
    root.dataset.viewerId = viewerId;
    root.setAttribute("aria-label", "Read-only technical quest graph viewer");
    root.innerHTML = `
      <header class="tqg-header">
        <div class="tqg-heading">
          <h2 class="tqg-current-graph tqg-graph-title"></h2>
          <p class="tqg-graph-meta"><span class="tqg-resource"></span><span aria-hidden="true"> · </span><span class="tqg-layout"></span></p>
        </div>
        <nav class="tqg-graph-navigation" aria-label="Quest graph navigation">
          <button class="tqg-back" type="button" aria-label="Back to parent graph" disabled>← Back</button>
          <label class="tqg-graph-select-label">Graph
            <select class="tqg-graph-select" aria-label="Choose quest graph"></select>
          </label>
        </nav>
      </header>
      <div class="tqg-toolbar" role="group" aria-label="Quest graph controls">
        <label class="tqg-search-label">
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="4.5"/><path d="m12 12 4 4"/></svg>
          <input class="tqg-search" type="search" autocomplete="off" placeholder="Find a node, objective, or fact" aria-label="Search nodes by ID, type, fact, or parameters">
        </label>
        <button type="button" data-tqg-action="fullscreen" aria-label="Open fullscreen graph view" aria-pressed="false">Fullscreen</button>
      </div>
      <div class="tqg-search-panel" hidden>
        <p class="tqg-search-status" aria-live="polite"></p>
        <div class="tqg-search-results" role="listbox" aria-label="Matching quest nodes"></div>
      </div>
      <div class="tqg-workspace">
        <div class="tqg-stage">
          <div class="tqg-viewport" tabindex="0" role="region" aria-label="Quest graph canvas. Drag to pan, use the arrow keys to pan, plus and minus to zoom, and zero to fit.">
            <div class="tqg-world">
              <svg class="tqg-connections" aria-hidden="true" focusable="false"></svg>
              <div class="tqg-node-layer"></div>
            </div>
            <p class="tqg-empty" hidden>No nodes are available in this graph.</p>
          </div>
          <div class="tqg-view-controls" role="group" aria-label="Graph view controls">
            <button type="button" data-tqg-action="zoom-out" aria-label="Zoom out" title="Zoom out">−</button>
            <output class="tqg-zoom-readout" aria-label="Zoom">Zoom: Fit</output>
            <button type="button" data-tqg-action="zoom-in" aria-label="Zoom in" title="Zoom in">+</button>
            <button type="button" data-tqg-action="fit" aria-label="Fit graph to view" title="Fit graph to view">Fit</button>
          </div>
          <button type="button" class="tqg-minimap" aria-label="Navigate graph overview" title="Click or drag to move the graph view. Use arrow keys when focused.">
            <svg viewBox="0 0 ${MAP_WIDTH} ${MAP_HEIGHT}" preserveAspectRatio="none" aria-hidden="true">
              <g class="tqg-map-nodes"></g><rect class="tqg-map-frame" rx="2"></rect>
            </svg>
          </button>
        </div>
        <aside class="tqg-inspector" aria-label="Node properties" hidden>
          <details class="tqg-property-panel">
            <summary class="tqg-inspector-title"></summary>
            <div class="tqg-inspector-content"></div>
          </details>
          <button type="button" class="tqg-dismiss" aria-label="Clear node selection" title="Clear selection">×</button>
        </aside>
      </div>
      <p class="tqg-status" role="status" aria-live="polite"></p>`;
    host.appendChild(root);

    const currentGraph = root.querySelector(".tqg-current-graph");
    const graphNavigation = root.querySelector(".tqg-graph-navigation");
    const resource = root.querySelector(".tqg-resource");
    const layout = root.querySelector(".tqg-layout");
    const backButton = root.querySelector(".tqg-back");
    const graphSelect = root.querySelector(".tqg-graph-select");
    const searchInput = root.querySelector(".tqg-search");
    const searchPanel = root.querySelector(".tqg-search-panel");
    const searchStatus = root.querySelector(".tqg-search-status");
    const searchResults = root.querySelector(".tqg-search-results");
    const viewport = root.querySelector(".tqg-viewport");
    const world = root.querySelector(".tqg-world");
    const svg = root.querySelector(".tqg-connections");
    const nodeLayer = root.querySelector(".tqg-node-layer");
    const empty = root.querySelector(".tqg-empty");
    const zoomReadout = root.querySelector(".tqg-zoom-readout");
    const fullscreenButton = root.querySelector('[data-tqg-action="fullscreen"]');
    const inspector = root.querySelector(".tqg-inspector");
    const propertyPanel = root.querySelector(".tqg-property-panel");
    const inspectorTitle = root.querySelector(".tqg-inspector-title");
    const inspectorContent = root.querySelector(".tqg-inspector-content");
    const status = root.querySelector(".tqg-status");
    const minimap = root.querySelector(".tqg-minimap");
    const mapNodes = root.querySelector(".tqg-map-nodes");
    const mapFrame = root.querySelector(".tqg-map-frame");

    for (const item of graphById.values()) {
      const option = document.createElement("option");
      option.value = String(item.id);
      option.textContent = graphLabel(item);
      graphSelect.appendChild(option);
    }

    function listen(target, eventName, handler, options) {
      target.addEventListener(eventName, handler, options);
      disposers.push(() => target.removeEventListener(eventName, handler, options));
      disposers.push(() => target.removeEventListener(eventName, handler, options));
    }

    function slug(value) {
      return String(value || "node").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "node";
    }

    function categoryColor(category) {
      const name = String(category || "").toLowerCase();
      if (name === "journal") return "#47687b";
      if (name === "world") return "#756044";
      if (/condition|branch|check|compare|logic|fact|variable|parameter|data/.test(name)) return "#855620";
      if (/phase|scene|section|action|quest|gameplay/.test(name)) return "#47687b";
      if (/entry|flow|start|end|sequence/.test(name)) return "#566236";
      return "#685e50";
    }

    function categoryIcon(category) {
      const name = String(category || "").toLowerCase();
      if (name === "entry") return "⇢";
      if (name === "journal") return "▣";
      if (name === "world") return "⌖";
      if (/condition|branch|check|compare|logic/.test(name)) return "◇";
      if (/fact|variable|parameter|data/.test(name)) return "◆";
      if (/event|signal|trigger/.test(name)) return "ϟ";
      if (/phase|scene|section/.test(name)) return "▤";
      if (/dialog|conversation|choice/.test(name)) return "◌";
      if (/flow|start|end|sequence/.test(name)) return "⇢";
      return "●";
    }

    function safeJson(value, spaces) {
      try {
        const result = JSON.stringify(value, null, spaces);
        return result === undefined ? String(value) : result;
      } catch (error) {
        return String(value);
      }
    }

    function valueText(value) {
      if (value === null) return "null";
      if (typeof value === "object") return safeJson(value, 0);
      return String(value);
    }

    function socketKey(nodeKey, direction, socketId) {
      return JSON.stringify([String(nodeKey), direction, String(socketId)]);
    }

    function nodeName(node) {
      const fallback = String(node.type || ("Node " + node.id));
      const label = String(node.label || fallback).trim();
      const idSuffix = "#" + String(node.id);
      const original = label.endsWith(idSuffix) ? label.slice(0, -idSuffix.length).trim() || fallback : label;
      const child = graphById.get(String(node.child));
      if (child) return graphLabel(child);
      const objective = /^Journal: Objective (\d+)$/.exec(original);
      if (objective) {
        const names = rootId.endsWith("pride_morgan_blackhand_quest.questphase") ? morganObjectives : davidObjectives;
        const name = names[Number(objective[1]) - 1];
        if (name) return "Objective: " + name;
      }
      const scene = node.properties?.sceneFile?.DepotPath?.split("\\").pop();
      if (scene === "pride_david_quest_braindance.scene") return "Play Falco’s braindance";
      if (scene === "pride_david_quest_voiceline_arms_looted.scene") return "Voice line: Gorilla Arms picked up";
      if (scene === "pride_david_quest_voiceline_shard_read.scene") return "Voice line: shard read";
      if (node.properties?.condition?.type?.kind === "questInventory_ConditionType") return "Check player inventory";
      return displayLabels[original] || original;
    }

    function graphLabel(item) {
      return phaseLabels[String(item.id).split("/").pop()] || String(item.label || item.id);
    }

    function socketArray(node, direction) {
      const sockets = node && node[direction];
      return Array.isArray(sockets) ? sockets : [];
    }

    function makeSocket(socket, direction) {
      const row = document.createElement("div");
      row.className = "tqg-socket-row tqg-socket-" + direction;
      row.dataset.socketId = String(socket.id);
      row.dataset.socketDirection = direction;
      const kind = String(socket.kind || "");
      row.setAttribute("aria-label", [socket.name || socket.id, direction, kind].filter(Boolean).join(" "));
      row.title = [socket.name || socket.id, kind, "Socket " + socket.id].filter(Boolean).join(" · ");

      const port = document.createElement("span");
      port.className = "tqg-socket-port tqg-socket-kind-" + slug(kind);
      port.setAttribute("aria-hidden", "true");
      const name = document.createElement("span");
      name.className = "tqg-socket-name";
      name.textContent = String(socket.name || socket.id);
      row.append(port, name);
      return row;
    }

    function propertyPreview(properties) {
      const fields = new Map(Object.entries({
        factName: "Fact", fact: "Fact", triggerAreaRef: "Trigger", prefabNodeRef: "Prefab", itemID: "Item",
        quantity: "Quantity", operation: "Logic", seconds: "Seconds", minutes: "Minutes",
        socketName: "Interface", realPath: "Journal", visited: "Visited", newState: "State",
      }));
      const matches = new Map();
      function visit(source) {
        if (!source || typeof source !== "object") return;
        for (const [key, value] of Object.entries(source)) {
          if (value && typeof value === "object") visit(value);
          else if (fields.has(key) && value !== "" && !matches.has(key) &&
              (value !== 0 || (key !== "seconds" && key !== "minutes"))) matches.set(key, value);
        }
      }
      visit(properties);
      return [...fields].filter(([key]) => matches.has(key)).slice(0, 2).map(([key, label]) => {
        const value = valueText(matches.get(key));
        return {label, value, display: key === "realPath" ? value.split("/").at(-1) : value};
      });
    }

    function makeNode(node) {
      const key = String(node.key);
      const category = String(node.category || "Other");
      const element = document.createElement("article");
      element.className = "tqg-node tqg-category-" + slug(category);
      element.dataset.nodeKey = key;
      element.dataset.nodeId = String(node.id);
      element.dataset.nodeType = String(node.type || "");
      element.dataset.nodeX = String(node.x);
      element.dataset.nodeY = String(node.y);
      element.dataset.category = category;
      element.tabIndex = 0;
      element.setAttribute("role", "button");
      element.setAttribute("aria-pressed", "false");
      element.setAttribute("aria-label", ["Node " + node.id, node.type, nodeName(node)].filter(Boolean).join(". "));
      element.style.setProperty("--tqg-category", categoryColor(category));
      element.style.left = "0px";
      element.style.top = "0px";

      const heading = document.createElement("div");
      heading.className = "tqg-node-heading";
      const icon = document.createElement("span");
      icon.className = "tqg-node-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = categoryIcon(category);
      const titleBlock = document.createElement("div");
      titleBlock.className = "tqg-node-title-block";
      const title = document.createElement("span");
      title.className = "tqg-node-title";
      title.textContent = nodeName(node);
      const type = document.createElement("span");
      type.className = "tqg-node-type";
      type.textContent = String(node.type || "Unknown node type");
      type.title = type.textContent;
      const id = document.createElement("span");
      id.className = "tqg-node-id";
      id.textContent = "#" + String(node.id);
      titleBlock.append(title, type);
      heading.append(icon, titleBlock, id);
      element.appendChild(heading);

      const sockets = document.createElement("div");
      sockets.className = "tqg-node-sockets";
      const inputs = document.createElement("div");
      inputs.className = "tqg-socket-list tqg-inputs";
      inputs.setAttribute("aria-label", "Input sockets");
      const outputs = document.createElement("div");
      outputs.className = "tqg-socket-list tqg-outputs";
      outputs.setAttribute("aria-label", "Output sockets");
      for (const socket of socketArray(node, "inputs")) inputs.appendChild(makeSocket(socket, "input"));
      for (const socket of socketArray(node, "outputs")) outputs.appendChild(makeSocket(socket, "output"));
      sockets.append(inputs, outputs);
      element.appendChild(sockets);

      const fields = propertyPreview(node.properties);
      if (fields.length) {
        const preview = document.createElement("dl");
        preview.className = "tqg-node-preview";
        for (const {label, value, display} of fields) {
          appendText(preview, "dt", "", label);
          appendText(preview, "dd", "", display).title = value;
        }
        element.appendChild(preview);
      }
      if (node.child && graphById.has(String(node.child))) {
        const nested = document.createElement("span");
        nested.className = "tqg-nested-indicator";
        nested.textContent = "Nested graph";
        element.appendChild(nested);
      }
      return element;
    }

    function createDefinition() {
      const defs = document.createElementNS(SVG_NS, "defs");
      const marker = document.createElementNS(SVG_NS, "marker");
      marker.setAttribute("id", viewerId + "-arrow");
      marker.setAttribute("viewBox", "0 0 10 10");
      marker.setAttribute("refX", "8");
      marker.setAttribute("refY", "5");
      marker.setAttribute("markerWidth", "6");
      marker.setAttribute("markerHeight", "6");
      marker.setAttribute("orient", "auto-start-reverse");
      const arrow = document.createElementNS(SVG_NS, "path");
      arrow.setAttribute("d", "M 0 0 L 10 5 L 0 10 z");
      marker.appendChild(arrow);
      defs.appendChild(marker);
      return defs;
    }

    function graphNodePosition(node, index) {
      const x = Number(node.x);
      const y = Number(node.y);
      if (Number.isFinite(x) && Number.isFinite(y)) return {x, y};
      return {x: (index % 5) * 380, y: Math.floor(index / 5) * 240};
    }

    function measureGraph() {
      const list = Array.isArray(graph.nodes) ? graph.nodes : [];
      const boxes = [];
      for (let index = 0; index < list.length; index += 1) {
        const node = list[index];
        if (!node || node.key == null) continue;
        const key = String(node.key);
        const element = nodeElements.get(key);
        const position = graphNodePosition(node, index);
        const width = Math.max(element.offsetWidth || 0, 208);
        const height = Math.max(element.offsetHeight || 0, 76);
        boxes.push({node, key, element, x: position.x, y: position.y, width, height});
      }

      const margin = GRAPH_MARGIN;
      const minX = boxes.length ? Math.min(...boxes.map(box => box.x)) : 0;
      const minY = boxes.length ? Math.min(...boxes.map(box => box.y)) : 0;
      const maxX = boxes.length ? Math.max(...boxes.map(box => box.x + box.width)) : 1;
      const maxY = boxes.length ? Math.max(...boxes.map(box => box.y + box.height)) : 1;
      const offsetX = margin - minX;
      const offsetY = margin - minY;
      nodeBounds.clear();
      for (const box of boxes) {
        box.x += offsetX;
        box.y += offsetY;
        box.element.style.left = box.x + "px";
        box.element.style.top = box.y + "px";
        nodeBounds.set(box.key, box);
      }
      graphSize = {
        width: Math.max(1, maxX - minX + margin * 2),
        height: Math.max(1, maxY - minY + margin * 2)
      };
      world.style.width = graphSize.width + "px";
      world.style.height = graphSize.height + "px";
      nodeLayer.style.width = graphSize.width + "px";
      nodeLayer.style.height = graphSize.height + "px";
      svg.setAttribute("width", String(graphSize.width));
      svg.setAttribute("height", String(graphSize.height));
      svg.setAttribute("viewBox", "0 0 " + graphSize.width + " " + graphSize.height);
      svg.replaceChildren(createDefinition());
      drawEdges();
      drawMinimap(boxes);
      updateFitScale();
    }

    function mapProjection() {
      return {
        x: (MAP_WIDTH - 2 * MAP_PADDING) / graphSize.width,
        y: (MAP_HEIGHT - 2 * MAP_PADDING) / graphSize.height,
      };
    }

    function drawMinimap(boxes) {
      const projection = mapProjection();
      const elements = boxes.map(box => {
        const rect = document.createElementNS(SVG_NS, "rect");
        rect.classList.add("tqg-map-node");
        rect.dataset.mapNodeKey = box.key;
        rect.setAttribute("x", String(MAP_PADDING + box.x * projection.x));
        rect.setAttribute("y", String(MAP_PADDING + box.y * projection.y));
        rect.setAttribute("width", String(Math.max(1, box.width * projection.x)));
        rect.setAttribute("height", String(Math.max(1, box.height * projection.y)));
        rect.setAttribute("rx", "1");
        rect.setAttribute("fill", categoryColor(box.node.category));
        return rect;
      });
      mapNodes.replaceChildren(...elements);
      minimap.hidden = !elements.length;
    }

    function paintMinimap(scale, width, height) {
      const projection = mapProjection();
      const left = Math.max(0, -view.x / scale);
      const top = Math.max(0, -view.y / scale);
      const right = Math.min(graphSize.width, (width - view.x) / scale);
      const bottom = Math.min(graphSize.height, (height - view.y) / scale);
      mapFrame.setAttribute("x", String(MAP_PADDING + left * projection.x));
      mapFrame.setAttribute("y", String(MAP_PADDING + top * projection.y));
      mapFrame.setAttribute("width", String(Math.max(0, right - left) * projection.x));
      mapFrame.setAttribute("height", String(Math.max(0, bottom - top) * projection.y));
    }

    function socketCenter(nodeKey, direction, id) {
      const socket = socketElements.get(socketKey(nodeKey, direction, id));
      const box = nodeBounds.get(String(nodeKey));
      if (!box) return null;
      if (socket) {
        const port = socket.querySelector(".tqg-socket-port");
        if (port) {
          return {
            x: box.x + (direction === "output" ? box.element.offsetWidth : 0),
            y: box.y + port.offsetTop + port.offsetHeight / 2
          };
        }
      }
      return {x: box.x + (direction === "output" ? box.width : 0), y: box.y + box.height / 2};
    }

    function drawEdges() {
      const paths = [];
      for (const edge of Array.isArray(graph.edges) ? graph.edges : []) {
        if (!edge || edge.from == null || edge.to == null) continue;
        const from = socketCenter(edge.from, "output", edge.fromSocket);
        const to = socketCenter(edge.to, "input", edge.toSocket);
        if (!from || !to) continue;
        const bend = to.x >= from.x ? Math.min(160, (to.x - from.x) / 2) : Math.max(36, Math.min(180, (from.x - to.x) / 2));
        const path = document.createElementNS(SVG_NS, "path");
        path.classList.add("tqg-edge");
        path.dataset.edgeFrom = String(edge.from);
        path.dataset.edgeTo = String(edge.to);
        path.dataset.edgeFromSocket = String(edge.fromSocket);
        path.dataset.edgeToSocket = String(edge.toSocket);
        path.setAttribute("d", "M " + from.x + " " + from.y + " C " + (from.x + bend) + " " + from.y + ", " + (to.x - bend) + " " + to.y + ", " + to.x + " " + to.y);
        path.setAttribute("marker-end", "url(#" + viewerId + "-arrow)");
        paths.push(path);
      }
      svg.append(...paths);
    }

    function updateFitScale() {
      const width = Math.max(1, viewport.clientWidth - 64);
      const height = Math.max(1, viewport.clientHeight - 64);
      fitScale = Math.max(0.0001, Math.min(width / graphSize.width, height / graphSize.height));
    }

    function maxZoom() {
      return Math.max(16, 2.5 / fitScale);
    }

    function constrainedOffset(offset, frame, content) {
      if (content <= frame - 32) return (frame - content) / 2;
      const edge = frame / 2;
      return Math.min(edge, Math.max(edge - content, offset));
    }

    function paint() {
      if (disposed) return;
      const width = viewport.clientWidth;
      const height = viewport.clientHeight;
      if (width <= 0 || height <= 0) return;
      updateFitScale();
      if (pendingFocus) {
        const {box, alignStart} = pendingFocus;
        pendingFocus = null;
        focusNode(box, alignStart);
        return;
      }
      const scale = fitScale * view.zoom;
      const contentWidth = graphSize.width * scale;
      const contentHeight = graphSize.height * scale;
      view.x = constrainedOffset(view.x, width, contentWidth);
      view.y = constrainedOffset(view.y, height, contentHeight);
      world.style.transform = "translate(" + view.x + "px, " + view.y + "px) scale(" + scale + ")";
      paintMinimap(scale, width, height);
      zoomReadout.textContent = view.zoom <= 1.005 ? "Zoom: Fit" : "Zoom: " + Math.round(scale * 100) + "%";
      zoomReadout.title = view.zoom <= 1.005 ? "Zoom fitted to the viewport" : "Transform scale relative to the saved graph coordinates: " + Math.round(scale * 100) + "%";
      root.dataset.zoom = String(Number(view.zoom.toFixed(3)));
      root.dataset.zoomScale = String(Number(scale.toFixed(3)));
      lastViewportWidth = width;
      lastViewportHeight = height;
    }

    function zoomAt(value, x, y) {
      if (viewport.clientWidth <= 0 || viewport.clientHeight <= 0) return;
      const centerX = x == null ? viewport.clientWidth / 2 : x;
      const centerY = y == null ? viewport.clientHeight / 2 : y;
      const nextZoom = Math.min(maxZoom(), Math.max(1, value));
      const ratio = nextZoom / view.zoom;
      view.x = centerX - (centerX - view.x) * ratio;
      view.y = centerY - (centerY - view.y) * ratio;
      view.zoom = nextZoom;
      paint();
    }

    function unobstructedWidth() {
      const reserved = inspector.hidden || global.getComputedStyle(inspector).position !== "absolute" ? 0 : inspector.offsetWidth + 16;
      return Math.max(1, viewport.clientWidth - reserved);
    }

    function focusNode(box, alignStart = false) {
      if (!box) return;
      if (viewport.clientWidth <= 0 || viewport.clientHeight <= 0) {
        pendingFocus = {box, alignStart};
        return;
      }
      updateFitScale();
      const usableWidth = unobstructedWidth();
      const targetScale = Math.min(1.05, (usableWidth - 32) / box.width, (viewport.clientHeight - 48) / box.height);
      view.zoom = Math.min(maxZoom(), Math.max(1, targetScale / fitScale));
      const scale = fitScale * view.zoom;
      const start = 28 - GRAPH_MARGIN * scale;
      view.x = alignStart ? start : Math.min(start, usableWidth / 2 - (box.x + box.width / 2) * scale);
      view.y = viewport.clientHeight / 2 - (box.y + box.height / 2) * scale;
      pendingFocus = null;
      paint();
    }

    function appendText(parent, tag, className, text) {
      const element = document.createElement(tag);
      if (className) element.className = className;
      element.textContent = text;
      parent.appendChild(element);
      return element;
    }

    function propertyList(source, depth = 0) {
      const list = document.createElement("ul");
      list.className = "tqg-properties";
      for (const [key, value] of Object.entries(source)) {
        const label = Array.isArray(source) ? "[" + key + "]" : key;
        const isGroup = value !== null && typeof value === "object";
        const row = document.createElement("li");
        row.className = isGroup ? "tqg-property-group" : "tqg-property-row";
        if (isGroup) {
          const group = document.createElement("details");
          const entries = Object.keys(value).length;
          group.open = depth < 2 && entries > 0 && entries <= 4;
          const summary = group.appendChild(document.createElement("summary"));
          const count = entries + (Array.isArray(value) ? (entries === 1 ? " item" : " items") : (entries === 1 ? " field" : " fields"));
          appendText(summary, "span", "tqg-property-key", label);
          appendText(summary, "span", "tqg-property-count", count);
          if (entries) group.appendChild(propertyList(value, depth + 1));
          row.appendChild(group);
        } else {
          appendText(row, "span", "tqg-property-key", label);
          appendText(row, "span", "tqg-property-value", valueText(value) || '""');
        }
        list.appendChild(row);
      }
      return list;
    }

    function inspectorGroup(label, content, open = false) {
      const details = document.createElement("details");
      details.className = "tqg-inspector-group";
      details.open = open;
      appendText(details, "summary", "", label);
      details.appendChild(content);
      return details;
    }

    function renderInspector(node) {
      inspector.hidden = false;
      propertyPanel.open = true;
      inspectorTitle.textContent = "#" + String(node.id) + " · " + nodeName(node);
      inspectorContent.replaceChildren();
      const identity = document.createElement("dl");
      identity.className = "tqg-identity-list";
      const position = [node.x, node.y].map(value => Number.isFinite(value) ? Number(value.toFixed(2)) : value);
      for (const [term, value] of [["Type", node.type || "Unknown"], ["Category", node.category || "Other"], ["Position", position.join(", ")]]) {
        appendText(identity, "dt", "", term);
        const cell = appendText(identity, "dd", "", String(value));
        if (term === "Position") cell.title = node.x + ", " + node.y;
      }
      inspectorContent.appendChild(identity);

      if (node.properties && Object.keys(node.properties).length) {
        const preview = propertyPreview(node.properties);
        if (preview.length) {
          const highlights = document.createElement("dl");
          highlights.className = "tqg-featured-properties";
          for (const {label, value} of preview) {
            appendText(highlights, "dt", "", label);
            appendText(highlights, "dd", "tqg-property-value", value);
          }
          inspectorContent.appendChild(highlights);
        }
        inspectorContent.appendChild(inspectorGroup("All parameters", propertyList(node.properties), !preview.length));
      }

      for (const [direction, sockets] of [["Inputs", socketArray(node, "inputs")], ["Outputs", socketArray(node, "outputs")]]) {
        if (!sockets.length) continue;
        const list = document.createElement("ul");
        list.className = "tqg-inspector-sockets";
        for (const socket of sockets) {
          const row = document.createElement("li");
          appendText(row, "span", "", String(socket.name || socket.id));
          appendText(row, "span", "tqg-property-value", [socket.kind, "#" + socket.id].filter(Boolean).join(" · "));
          list.appendChild(row);
        }
        inspectorContent.appendChild(inspectorGroup(direction + " (" + sockets.length + ")", list));
      }

      const childId = node.child == null ? "" : String(node.child);
      if (childId && graphById.has(childId)) {
        const child = graphById.get(childId);
        const enter = document.createElement("button");
        enter.type = "button";
        enter.className = "tqg-enter-child";
        enter.dataset.childGraphId = childId;
        enter.textContent = "Open " + graphLabel(child);
        enter.setAttribute("aria-label", "Open nested graph " + graphLabel(child));
        inspectorContent.appendChild(enter);
      }
    }

    function selectNode(key, center = false) {
      const node = nodesByKey.get(String(key));
      if (!node) return;
      selectedNodeKey = String(node.key);
      root.dataset.focusedNodeKey = selectedNodeKey;
      updateSelection();
      renderInspector(node);
      const box = nodeBounds.get(selectedNodeKey);
      const scale = fitScale * view.zoom;
      const outOfView = box && (view.x + box.x * scale < 12 ||
        view.x + (box.x + box.width) * scale > unobstructedWidth() - 12 ||
        view.y + box.y * scale < 12 || view.y + (box.y + box.height) * scale > viewport.clientHeight - 12);
      if (center || outOfView || scale < .75) focusNode(box);
      else paint();
    }

    function clearSelection() {
      if (selectedNodeKey === null) return;
      selectedNodeKey = null;
      delete root.dataset.focusedNodeKey;
      inspector.hidden = true;
      inspectorContent.replaceChildren();
      updateSelection();
    }

    function updateSelection() {
      for (const [nodeKey, element] of nodeElements) {
        const selected = nodeKey === selectedNodeKey;
        element.classList.toggle("is-selected", selected);
        element.setAttribute("aria-pressed", String(selected));
      }
      for (const edge of svg.querySelectorAll(".tqg-edge")) {
        edge.classList.toggle("is-related", edge.dataset.edgeFrom === selectedNodeKey || edge.dataset.edgeTo === selectedNodeKey);
      }
      for (const rect of mapNodes.children) rect.classList.toggle("is-selected", rect.dataset.mapNodeKey === selectedNodeKey);
    }

    function searchValue(node) {
      return [node.id, node.type, nodeName(node), node.label, node.category, safeJson(node.properties, 0)].join(" ").toLowerCase();
    }

    function updateSearch() {
      searchQuery = searchInput.value.trim().toLowerCase();
      searchResults.replaceChildren();
      searchPanel.hidden = !searchQuery;
      if (!searchQuery) {
        searchStatus.textContent = "";
        for (const element of nodeElements.values()) element.classList.remove("is-search-match", "is-search-dimmed");
        return;
      }

      const matches = (Array.isArray(graph.nodes) ? graph.nodes : []).filter(node => node && searchValue(node).includes(searchQuery));
      searchStatus.textContent = matches.length ? matches.length + (matches.length === 1 ? " matching node" : " matching nodes") : "No nodes match this search.";
      const matchedKeys = new Set(matches.map(node => String(node.key)));
      for (const [key, element] of nodeElements) {
        element.classList.toggle("is-search-match", matchedKeys.has(key));
        element.classList.toggle("is-search-dimmed", !matchedKeys.has(key));
      }
      for (const node of matches.slice(0, 40)) {
        const result = document.createElement("button");
        result.type = "button";
        result.className = "tqg-search-result";
        result.setAttribute("role", "option");
        result.dataset.nodeKey = String(node.key);
        result.textContent = "#" + String(node.id) + " · " + String(node.type || "Unknown") + " — " + nodeName(node);
        result.setAttribute("aria-label", "Select node " + node.id + ", " + String(node.type || "Unknown") + ", " + nodeName(node));
        searchResults.appendChild(result);
      }
      if (matches.length > 40) {
        appendText(searchResults, "p", "tqg-search-limit", "Showing the first 40 matches. Refine the search to narrow the list.");
      }
    }

    let phaseFade;
    const reducedMotion = global.matchMedia("(prefers-reduced-motion: reduce)");
    listen(reducedMotion, "change", () => phaseFade?.cancel());

    function renderGraph(graphId, inspectFirst = true) {
      const selectedGraph = graphById.get(String(graphId));
      if (!selectedGraph) return;
      phaseFade?.cancel();
      graph = selectedGraph;
      root.dataset.graphId = String(graph.id);
      currentGraph.textContent = graphLabel(graph);
      resource.textContent = graph.resource ? "Resource: " + graph.resource : "Resource not specified";
      layout.textContent = String(graph.layout || "automatic") + " layout";
      graphSelect.value = String(graph.id);
      graphNavigation.hidden = graphById.size < 2;
      backButton.disabled = graphStack.length < 2;
      backButton.setAttribute("aria-label", graphStack.length < 2 ? "No parent graph" : "Back to " + graphLabel(graphById.get(graphStack[graphStack.length - 2])));
      nodesByKey = new Map();
      nodeElements = new Map();
      socketElements = new Map();
      nodeBounds = new Map();
      nodeLayer.replaceChildren();
      svg.replaceChildren(createDefinition());
      const nodes = Array.isArray(graph.nodes) ? graph.nodes : [];
      const validNodes = nodes.filter(node => node && node.key != null);
      for (const node of validNodes) {
        const key = String(node.key);
        nodesByKey.set(key, node);
        const element = makeNode(node);
        nodeElements.set(key, element);
        nodeLayer.appendChild(element);
        for (const direction of ["inputs", "outputs"]) {
          for (const socket of socketArray(node, direction)) {
            const socketId = String(socket.id);
            const row = Array.from(element.querySelectorAll(".tqg-socket-row")).find(candidate =>
              candidate.dataset.socketDirection === (direction === "inputs" ? "input" : "output") && candidate.dataset.socketId === socketId);
            if (row) socketElements.set(socketKey(key, direction === "inputs" ? "input" : "output", socketId), row);
          }
        }
      }
      empty.hidden = validNodes.length > 0;
      measureGraph();
      searchInput.value = "";
      searchQuery = "";
      updateSearch();
      inspector.hidden = true;
      inspectorContent.replaceChildren();
      selectedNodeKey = null;
      delete root.dataset.focusedNodeKey;
      Object.assign(view, {x: 0, y: 0, zoom: 1});
      pendingFocus = null;
      const first = validNodes[0];
      if (first && inspectFirst) selectNode(first.key, true);
      else if (first) focusNode(nodeBounds.get(String(first.key)), true);
      else fitView();
      if (!reducedMotion.matches && world.animate) {
        phaseFade = world.animate([{opacity: .68}, {opacity: 1}], {duration: 190, easing: "ease-out"});
      }
      status.textContent = validNodes.length + " nodes · " + (Array.isArray(graph.edges) ? graph.edges.length : 0) + " connections · Read-only";
    }

    function fitView() {
      view.zoom = 1;
      view.x = (viewport.clientWidth - graphSize.width * fitScale) / 2;
      view.y = (viewport.clientHeight - graphSize.height * fitScale) / 2;
      paint();
    }

    function toggleFallbackFullscreen(enabled) {
      fallbackFullscreen = enabled;
      root.classList.toggle("tqg-fullscreen-fallback", enabled);
      fullscreenButton.setAttribute("aria-pressed", String(enabled || document.fullscreenElement === root));
      fullscreenButton.textContent = enabled ? "Exit fullscreen" : "Fullscreen";
      fullscreenButton.setAttribute("aria-label", enabled ? "Exit fullscreen graph view" : "Open fullscreen graph view");
      if (!enabled) paint();
    }

    function toggleFullscreen() {
      if (document.fullscreenElement === root || fallbackFullscreen) {
        if (document.fullscreenElement === root && document.exitFullscreen) {
          document.exitFullscreen().catch(() => toggleFallbackFullscreen(false));
        } else {
          toggleFallbackFullscreen(false);
        }
        return;
      }
      if (typeof root.requestFullscreen === "function") {
        root.requestFullscreen().then(() => {
          fullscreenButton.textContent = "Exit fullscreen";
          fullscreenButton.setAttribute("aria-label", "Exit fullscreen graph view");
          fullscreenButton.setAttribute("aria-pressed", "true");
          paint();
        }).catch(() => toggleFallbackFullscreen(true));
      } else {
        toggleFallbackFullscreen(true);
      }
    }

    listen(backButton, "click", () => {
      if (graphStack.length < 2) return;
      graphStack.pop();
      renderGraph(graphStack[graphStack.length - 1], true);
    });
    listen(graphSelect, "change", () => {
      graphStack = [String(graphSelect.value)];
      renderGraph(graphStack[0], true);
    });
    listen(searchInput, "input", updateSearch);
    listen(root.querySelector(".tqg-dismiss"), "click", () => {
      clearSelection();
      viewport.focus({preventScroll: true});
    });
    listen(nodeLayer, "click", event => {
      const nodeElement = event.target.closest(".tqg-node");
      if (!nodeElement || !nodeLayer.contains(nodeElement)) return;
      selectNode(nodeElement.dataset.nodeKey);
    });
    listen(nodeLayer, "keydown", event => {
      const nodeElement = event.target.closest(".tqg-node");
      if (!nodeElement || !nodeLayer.contains(nodeElement) || (event.key !== "Enter" && event.key !== " ")) return;
      event.preventDefault();
      selectNode(nodeElement.dataset.nodeKey);
    });
    listen(searchResults, "click", event => {
      const result = event.target.closest(".tqg-search-result");
      if (result && searchResults.contains(result)) selectNode(result.dataset.nodeKey, true);
    });
    listen(inspectorContent, "click", event => {
      const enter = event.target.closest(".tqg-enter-child");
      if (!enter || !inspectorContent.contains(enter)) return;
      const childId = enter.dataset.childGraphId;
      graphStack.push(childId);
      renderGraph(childId, true);
    });
    listen(root.querySelector('[data-tqg-action="zoom-out"]'), "click", () => zoomAt(view.zoom / 1.35));
    listen(root.querySelector('[data-tqg-action="zoom-in"]'), "click", () => zoomAt(view.zoom * 1.35));
    listen(root.querySelector('[data-tqg-action="fit"]'), "click", fitView);
    listen(fullscreenButton, "click", toggleFullscreen);

    listen(viewport, "wheel", event => {
      event.preventDefault();
      const rect = viewport.getBoundingClientRect();
      zoomAt(view.zoom * Math.exp(-event.deltaY * 0.0025), event.clientX - rect.left, event.clientY - rect.top);
    }, {passive: false});
    function navigateByKey(event) {
      if (event.target !== event.currentTarget) return;
      const pan = {ArrowLeft: [56, 0], ArrowRight: [-56, 0], ArrowUp: [0, 56], ArrowDown: [0, -56]};
      if (pan[event.key]) {
        view.x += pan[event.key][0];
        view.y += pan[event.key][1];
      } else if (event.key === "+" || event.key === "=") {
        zoomAt(view.zoom * 1.35);
      } else if (event.key === "-") {
        zoomAt(view.zoom / 1.35);
      } else if (event.key === "0") {
        fitView();
      } else {
        return;
      }
      if (event.key in pan) paint();
      event.preventDefault();
    }
    listen(viewport, "keydown", navigateByKey);
    listen(minimap, "keydown", navigateByKey);

    function navigateMap(event) {
      const bounds = minimap.querySelector("svg").getBoundingClientRect();
      const projection = mapProjection();
      const x = ((event.clientX - bounds.left) / bounds.width * MAP_WIDTH - MAP_PADDING) / projection.x;
      const y = ((event.clientY - bounds.top) / bounds.height * MAP_HEIGHT - MAP_PADDING) / projection.y;
      const scale = fitScale * view.zoom;
      view.x = viewport.clientWidth / 2 - Math.max(0, Math.min(graphSize.width, x)) * scale;
      view.y = viewport.clientHeight / 2 - Math.max(0, Math.min(graphSize.height, y)) * scale;
      paint();
    }
    listen(minimap, "pointerdown", event => {
      if (event.button !== 0 || !event.isPrimary) return;
      minimap.setPointerCapture(event.pointerId);
      navigateMap(event);
    });
    listen(minimap, "pointermove", event => {
      if (minimap.hasPointerCapture(event.pointerId)) navigateMap(event);
    });
    listen(minimap, "click", event => {
      if (event.detail !== 0) return;
      const mapBounds = minimap.getBoundingClientRect();
      navigateMap({clientX: mapBounds.left + mapBounds.width / 2, clientY: mapBounds.top + mapBounds.height / 2});
    });

    function pointerPoint(event) {
      const rect = viewport.getBoundingClientRect();
      return {x: event.clientX - rect.left, y: event.clientY - rect.top};
    }

    function pointerGeometry() {
      const list = Array.from(pointers.values());
      if (list.length < 2) return {...list[0], distance: 0};
      return {
        x: (list[0].x + list[1].x) / 2,
        y: (list[0].y + list[1].y) / 2,
        distance: Math.hypot(list[0].x - list[1].x, list[0].y - list[1].y)
      };
    }

    function beginGesture() {
      const next = pointerGeometry();
      if (!next || !Number.isFinite(next.x)) return;
      gesture = {x: next.x, y: next.y, distance: next.distance, startX: view.x, startY: view.y, zoom: view.zoom};
    }

    listen(viewport, "pointerdown", event => {
      if (event.button !== 0 || pointers.size >= 2) return;
      if (!pointers.size) suppressClick = false;
      pointers.set(event.pointerId, pointerPoint(event));
      if (!event.target.closest(".tqg-node")) viewport.setPointerCapture(event.pointerId);
      beginGesture();
    });
    listen(viewport, "pointermove", event => {
      if (!pointers.has(event.pointerId) || !gesture) return;
      pointers.set(event.pointerId, pointerPoint(event));
      const next = pointerGeometry();
      const movement = Math.hypot(next.x - gesture.x, next.y - gesture.y);
      const zoomGesture = gesture.distance > 0 && next.distance > 0;
      if (!suppressClick && movement < 4 && !zoomGesture) return;
      suppressClick = true;
      for (const pointerId of pointers.keys()) {
        if (!viewport.hasPointerCapture(pointerId)) viewport.setPointerCapture(pointerId);
      }
      const zoom = zoomGesture ? Math.min(maxZoom(), Math.max(1, gesture.zoom * next.distance / gesture.distance)) : gesture.zoom;
      view.x = next.x - (gesture.x - gesture.startX) * zoom / gesture.zoom;
      view.y = next.y - (gesture.y - gesture.startY) * zoom / gesture.zoom;
      view.zoom = zoom;
      paint();
    });
    function endPointer(event) {
      if (!pointers.delete(event.pointerId)) return;
      if (pointers.size) beginGesture();
      else gesture = null;
    }
    listen(viewport, "pointerup", endPointer);
    listen(viewport, "pointercancel", endPointer);
    listen(viewport, "lostpointercapture", endPointer);
    listen(viewport, "click", event => {
      if (!suppressClick || event.detail === 0) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }, true);
    listen(viewport, "click", event => {
      if (!event.target.closest(".tqg-node")) clearSelection();
    });

    listen(document, "fullscreenchange", () => {
      const fullscreen = document.fullscreenElement === root;
      fullscreenButton.setAttribute("aria-pressed", String(fullscreen || fallbackFullscreen));
      fullscreenButton.textContent = fullscreen || fallbackFullscreen ? "Exit fullscreen" : "Fullscreen";
      fullscreenButton.setAttribute("aria-label", fullscreen || fallbackFullscreen ? "Exit fullscreen graph view" : "Open fullscreen graph view");
      paint();
    });
    listen(document, "keydown", event => {
      if (event.key !== "Escape") return;
      if (fallbackFullscreen) toggleFallbackFullscreen(false);
      else if (document.fullscreenElement !== root && root.contains(document.activeElement)) clearSelection();
    });

    let resizeObserver = null;
    if (typeof global.ResizeObserver === "function") {
      resizeObserver = new global.ResizeObserver(() => {
        const width = viewport.clientWidth;
        const height = viewport.clientHeight;
        const wasHidden = lastViewportWidth === 0 || lastViewportHeight === 0;
        if (wasHidden && !pendingFocus && selectedNodeKey && nodeBounds.has(selectedNodeKey)) {
          pendingFocus = {box: nodeBounds.get(selectedNodeKey)};
        }
        paint();
      });
      resizeObserver.observe(viewport);
    } else {
      listen(global, "resize", paint);
    }

    renderGraph(rootId, false);

    return function cleanup() {
      if (disposed) return;
      disposed = true;
      if (resizeObserver) resizeObserver.disconnect();
      if (document.fullscreenElement === root && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      fallbackFullscreen = false;
      for (const dispose of disposers.splice(0)) dispose();
      pointers.clear();
      gesture = null;
      if (root.parentNode === host) host.removeChild(root);
    };
  }

  global.mountTechnicalQuestGraph = mountTechnicalQuestGraph;
})(window);
