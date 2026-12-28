(() => {
  const triggers = document.querySelectorAll("[data-case-graph]");
  if (!triggers.length) return;
  const dialog = document.createElement("dialog");
  dialog.className = "case-graph-dialog";
  dialog.setAttribute("aria-labelledby","case-graph-title");
  dialog.innerHTML = '<header class="case-graph-dialog-header"><h2 id="case-graph-title"></h2><form method="dialog"><button autofocus>Close</button></form></header><p data-case-graph-status role="status"></p><div data-case-graph-content></div>';
  document.body.append(dialog);
  const title = dialog.querySelector("h2"), status = dialog.querySelector("[data-case-graph-status]"), host = dialog.querySelector("[data-case-graph-content]");
  let opener, dispose, ticket = 0;
  dialog.addEventListener("close", () => {
    ticket++;
    dispose?.();
    dispose = undefined;
    host.replaceChildren();
    opener?.focus({preventScroll:true});
  });
  for (const button of triggers) button.addEventListener("click", async () => {
    const id = button.dataset.caseGraph;
    const generation = ++ticket;
    opener = button;
    title.textContent = button.dataset.graphTitle;
    status.textContent = "Loading quest graph…";
    dialog.showModal();
    try {
      await Promise.all([
        loadTechnicalGraphAsset("technical-quest-graph.css?v=light-viewer", true),
        loadTechnicalGraphAsset("technical-quest-graph.js?v=motion19"),
        loadTechnicalGraphAsset("assets/quest-graphs/" + id + ".js" + (id === "morgan-blackhand" ? "?v=morgan-edit1" : ""))
      ]);
      if (!dialog.open || generation !== ticket) return;
      dispose = window.mountTechnicalQuestGraph(host, window.fieldNotesQuestGraphs[id]);
      status.textContent = "";
    } catch {
      if (dialog.open && generation === ticket) status.textContent = "The quest graph could not be loaded. Close and reopen to try again.";
    }
  });
})();
