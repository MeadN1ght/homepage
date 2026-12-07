/* MasterChef France : intégrales des saisons (chaîne YouTube officielle), dans une fenêtre par-dessus la page.
   Module TEMPORAIRE et isolé : pour l'enlever, supprimer ce fichier et sa ligne <script src="masterchef.js"> dans index.html.
   En file:/// YouTube refuse le lecteur intégré (erreur 153) : la playlist s'ouvre alors dans un onglet. */
(() => {
  const SEASONS = [
    ["Saison 1", "PLcBy3HYPUNx-IDApLPbtjGd9Rz00F5ucK"],
    ["Saison 2", "PLcBy3HYPUNx9FjfAhCdqMk_ZwnemRPZke"],
    ["Saison 3", "PLcBy3HYPUNx9EYX952R-_l8aWlQrjhiar"],
    ["Saison 4", "PLcBy3HYPUNx8ND0ZwOBfDhSjj24HcqQ11"],
    ["Saison 5", "PLcBy3HYPUNx9qSNFZlcs6FCGI9E62F3sP"],
    ["Saison 6", "PLcBy3HYPUNx8KPx-imLK46Mq3_nj9KMYb"],
  ];
  const KEY = "mc.season";
  const EMBED = location.protocol.startsWith("http");
  let cur = Math.min(+localStorage.getItem(KEY) || 1, SEASONS.length - 1); // Saison 2 par défaut

  const css = document.createElement("style");
  css.textContent = `
    #mcBtn { position: fixed; left: 16px; bottom: 16px; z-index: 50; }
    #mcBox { position: fixed; inset: 0; z-index: 60; display: none; place-items: center; background: rgba(5,6,12,.82); }
    #mcBox.on { display: grid; }
    #mcBox .card { width: min(1100px, 94vw); background: #151826; }
    #mcBox select { background: var(--card); color: var(--text); border: 1px solid var(--line); border-radius: 999px; padding: 4px 10px; font: inherit; }
    #mcBox select option { background: #151826; }
    #mcBox iframe { display: block; width: 100%; aspect-ratio: 16 / 9; max-height: 78vh; border: 0; border-radius: 12px; background: #000; }
    #mcBox .hint { color: var(--dim); font-size: 12px; margin-top: 8px; }`;
  document.head.appendChild(css);

  const btn = Object.assign(document.createElement("button"), {
    id: "mcBtn", className: "pill", textContent: "🍳 MasterChef", title: "Intégrales MasterChef France (touche C)",
  });
  const box = document.createElement("div");
  box.id = "mcBox";
  box.innerHTML = `<section class="card">
      <h2>🍳 MasterChef France
        <span class="act"><select id="mcSeason" title="Saison">${SEASONS.map(([n], i) => `<option value="${i}">${n}</option>`).join("")}</select>
          <button class="pill" id="mcTab" title="Ouvrir sur YouTube">YouTube ↗</button>
          <button class="pill" id="mcClose" title="Fermer (Échap)">✕</button></span></h2>
      <iframe id="mcPlayer" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
      <div class="hint">Liste des épisodes : icône ☰ en haut à droite du lecteur.</div>
    </section>`;
  document.body.append(btn, box);

  const sel = box.querySelector("#mcSeason"), player = box.querySelector("#mcPlayer");
  const url = () => `https://www.youtube.com/playlist?list=${SEASONS[cur][1]}`;
  const load = () => { player.src = `https://www.youtube.com/embed/videoseries?list=${SEASONS[cur][1]}&rel=0`; };
  const open = () => {
    if (!EMBED) return window.open(url(), "_blank");
    sel.value = cur; load(); box.classList.add("on");
  };
  const close = () => { box.classList.remove("on"); player.src = "about:blank"; }; // coupe le son

  btn.onclick = open;
  box.querySelector("#mcClose").onclick = close;
  box.querySelector("#mcTab").onclick = () => { window.open(url(), "_blank"); close(); };
  box.onclick = e => { if (e.target === box) close(); };
  sel.onchange = () => { cur = +sel.value; localStorage.setItem(KEY, cur); load(); };
  document.addEventListener("keydown", e => {
    if (box.classList.contains("on")) { if (e.key === "Escape") close(); return; }
    if (e.key.toLowerCase() === "c" && !e.ctrlKey && !e.altKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) open();
  });
})();
