/* MasterChef France : intégrales des saisons (chaîne YouTube officielle), dans une fenêtre par-dessus la page.
   Module TEMPORAIRE et isolé : pour l'enlever, supprimer ce fichier et sa ligne <script src="masterchef.js"> dans index.html.
   Épisodes relevés le 2026-12-07 sur les playlists « L'intégrale de la saison N », remis dans l'ordre
   (YouTube les mélange) : [id vidéo, titre, durée]. En file:/// YouTube refuse le lecteur intégré (erreur 153) :
   la vidéo s'ouvre alors dans un onglet. */
(() => {
  const LISTS = ["PLcBy3HYPUNx-IDApLPbtjGd9Rz00F5ucK", "PLcBy3HYPUNx9FjfAhCdqMk_ZwnemRPZke", "PLcBy3HYPUNx9EYX952R-_l8aWlQrjhiar",
    "PLcBy3HYPUNx8ND0ZwOBfDhSjj24HcqQ11", "PLcBy3HYPUNx9qSNFZlcs6FCGI9E62F3sP", "PLcBy3HYPUNx8KPx-imLK46Mq3_nj9KMYb"];
  const EPS = [
    [ // Saison 1 : 12 épisodes
      ["uVF9KzPZLHQ", "Premier tablier, premier stress : l’aventure commence ici !", "2:37:26"],
      ["2IRZ9g9hvEw", "Premiers plats, premières éliminations : qui se démarquera ?", "3:00:40"],
      ["fJuNrB7FezM", "Supermarché express : cuisiner contre la montre", "2:36:20"],
      ["cAwA6z8nZzY", "Tensions et rivalités dans l’atelier MASTERCHEF", "2:48:24"],
      ["kIxyKjSH1Mg", "Défi fromage : des saveurs puissantes pour un plat gagnant", "2:39:58"],
      ["xTbzmblRBZM", "Gastronomie et diplomatie à l’ambassade US", "2:56:14"],
      ["4ZHmtK5q6do", "Yves Camdeborde et le cassoulet de la discorde", "2:33:08"],
      ["_3I083fxExY", "Créativité en mer agitée : qui saura tenir le cap sous pression ?", "2:40:01"],
      ["ruWGk-VVHAY", "Top 10 face à Yannick Franques : pression maximale", "2:37:48"],
      ["vEnAo4OAyQs", "Venise : cuisiner avec élégance dans la cité des amoureux", "2:44:07"],
      ["HsmkGMJWSEw", "Demi-finale : des plats pour écrire l’histoire", "2:41:56"],
      ["WfBSILCcPTI", "Finale : qui va gagner cette saison de MASTERCHEF ?", "2:29:49"]],
    [ // Saison 2 : 12 épisodes
      ["Nvc27FFG5_s", "Les premiers tabliers en jeu : à vos couteaux !", "2:19:39"],
      ["6MZwW8ybULg", "La compétition s’intensifie : qui perdra pied en premier ?", "2:13:12"],
      ["SbXK0TWrubI", "La Bretagne en ébullition : plats et larmes salés !", "2:13:30"],
      ["36rvHl7JoO4", "Anne-Sophie Pic teste les limites des talents", "2:08:28"],
      ["N8kXcmO-BSw", "Lieu secret, défi de taille : qui va prendre les devants sous le stress ?", "2:11:41"],
      ["ohK0lesDPAk", "Défi aérien avec la Patrouille de France : qui fera voler les saveurs ?", "2:09:30"],
      ["oKAMgsNJnkc", "Mission New York : réinventer le burger au cœur de Manhattan !", "2:09:44"],
      ["bdqQuot7aXA", "Défi polaire : des plats à couper le souffle au sommet du Mont-Blanc !", "2:12:41"],
      ["kV_98ZTse-s", "Opéra Garnier : la Pêche Melba devient une œuvre d’art !", "2:10:55"],
      ["vW5uNrrkvgc", "Quart de finale : food trucks, surprises et élimination sous pression !", "2:02:50"],
      ["ZO6NKF62l7k", "Demi-finale : une épreuve qui sépare les bons des grands", "2:09:09"],
      ["hg-YGt9JFQg", "Finale : qui va gagner cette saison de MASTERCHEF ?", "2:07:52"]],
    [ // Saison 3 : 12 épisodes
      ["1qXf4Pe565w", "La bataille des tabliers commence ici !", "2:11:11"],
      ["inSoOAxnths", "Jérôme Nutile en juge d’élite : défi au Pont du Gard !", "2:07:41"],
      ["FITgf7OdxVE", "Défi sous terre : cuisiner dans une grotte du Vercors", "2:02:25"],
      ["zgK7KxoIMmI", "Luxe et précision : cuisiner à Monaco avec Philippe Joannès", "2:03:17"],
      ["ePUPcKHyFKk", "Duo sous tension et desserts renversants signés Christophe Felder", "2:02:36"],
      ["eBjyc6UpT-c", "Maroc : cuisiner dans le désert, mission impossible ?", "2:02:55"],
      ["D59NLhPzm5I", "Épreuve monochrome : le défi qui déstabilise tout le monde", "1:57:09"],
      ["CgnkfCrLWNM", "Destination Canada : pêche et challenges extrêmes", "2:01:34"],
      ["8_nynhHjsGs", "Pays Basque : un dessert peut tout changer", "1:58:07"],
      ["1ElStFYJZtw", "Dernières épreuves : la finale approche à grands pas", "1:57:33"],
      ["cLytXI6N1Rk", "Demi-finale : des plats à la hauteur du rêve", "2:12:23"],
      ["fEnRWyHDIMQ", "Finale : qui va gagner cette saison de MASTERCHEF ?", "2:10:24"]],
    [ // Saison 4 : 12 épisodes
      ["QvWM3ANcYIA", "Un Début Intense : Formation des Équipes à Rungis", "2:11:58"],
      ["43TZ6GPqRlc", "Quand la Cuisine Rencontre la Musique : Défi Terre-Mer avec The Voice", "2:10:47"],
      ["brzsCqGhXJE", "Qui Réussira un Carré d’Agneau Parfait ?", "2:13:58"],
      ["vE0IWwOI4Nw", "Un Match Culinaire : Les Footballeurs Français à l’Atelier", "2:12:19"],
      ["VOGHhGtH15U", "Défi Sucré : La Banane sous Toutes ses Formes", "2:01:51"],
      ["5kEeiAKMTec", "À la Recherche de la Paupiette de Veau Parfaite", "2:18:13"],
      ["PYhF5W3dZX0", "Retour de Voyage : Défi Créatif avec les Restes du Frigo", "2:12:46"],
      ["_tod2-rRzkc", "L'Art du Baba au Rhum avec Pierre Hermé", "2:07:39"],
      ["wgvUTn-uUwU", "Quiche Lorraine Revisitée : Une Fusion Franco-Thaï Audacieuse", "2:03:57"],
      ["rGgIJuH7TyM", "Cuisine Végétarienne : Émerveillez avec des Plats Sans Viande", "2:06:10"],
      ["OTqB7MUHC3s", "Les Saveurs de la Méditerranée : Réalisez le Poisson Parfait", "2:11:09"],
      ["Fijunaklfqw", "Grande Finale au Shangri-La Paris : Qui Sera Couronné MASTERCHEF?", "2:17:01"]],
    [ // Saison 5 : 8 épisodes
      ["LZjXmWR2QIc", "Jour 1 à Marseille : Les Premiers Défis de la Saison 5", "1:53:59"],
      ["aI68vn-j2oI", "Secrets des Grands Chefs : Apprenez les Techniques Incontournables", "2:05:51"],
      ["kVvkbeP4P04", "Le Meilleur de la Gastronomie Française : Plats et Techniques d’Exception", "1:59:04"],
      ["FXgEYgIx1zw", "Cuisine Italienne au Sommet : Les Plats qui Font Rêver", "2:00:16"],
      ["X22Eu_U7CfE", "Voyage à Lisbonne: Découvrez les Trésors de la Cuisine Portugaise", "2:09:18"],
      ["fRdjTiNvp9w", "Les Meilleurs Plats Amusants et Nutritifs pour les Enfants", "1:55:43"],
      ["iYSYIwr6ix8", "Patrick Roger : Les Astuces et Secrets d’un Maître Chocolatier", "2:02:41"],
      ["eDYHNsqJVQA", "Le Verdict Final : Qui Obtiendra le Titre de MASTERCHEF Saison 5 ?", "2:19:01"]],
    [ // Saison 6 : 6 épisodes
      ["Sa4u5VTAAWU", "Top départ : que le meilleur cuisinier gagne !", "1:57:40"],
      ["OVvNkcG3xX4", "Explosion de couleurs et saveurs : les candidats se démarquent", "2:01:21"],
      ["1wj93NFdlDw", "Mi-parcours : les nerfs craquent sous la pression", "1:59:21"],
      ["jqZR7d7FcNY", "Christian Constant en invité d’honneur : qui fera sensation ?", "2:45:32"],
      ["EBGnBcw_OgA", "Enchères et boîtes mystères : une épreuve inédite", "2:24:47"],
      ["jU_JQYSwPZw", "Finale : qui va gagner cette saison de MASTERCHEF ?", "2:19:33"]],
  ];
  const EMBED = location.protocol.startsWith("http");
  const store = { s: "mc.season", ep: s => `mc.ep${s}` };
  let season = Math.min(+(localStorage.getItem(store.s) ?? 1), EPS.length - 1); // Saison 2 par défaut
  const epOf = s => Math.min(+(localStorage.getItem(store.ep(s)) ?? (s === 1 ? 10 : 0)), EPS[s].length - 1); // S2 : reprise à l'épisode 11
  let ep = epOf(season);

  const css = document.createElement("style");
  css.textContent = `
    #mcBtn { position: fixed; left: 16px; bottom: 16px; z-index: 50; }
    #mcBox { position: fixed; inset: 0; z-index: 60; display: none; place-items: center; background: rgba(5,6,12,.85); }
    #mcBox.on { display: grid; }
    #mcBox > .card { --w: min(1280px, 96vw); width: var(--w); background: #151826; }
    #mcBox select { background: var(--card); color: var(--text); border: 1px solid var(--line); border-radius: 999px; padding: 4px 10px; font: inherit; }
    #mcBox select option { background: #151826; }
    .mc-body { display: grid; grid-template-columns: 1fr 320px; gap: 12px; height: min(78vh, calc((var(--w) - 368px) * 9 / 16)); }
    .mc-body iframe { width: 100%; height: 100%; border: 0; border-radius: 12px; background: #000; }
    .mc-list { margin: 0; padding: 0 4px 0 0; list-style: none; overflow-y: auto; display: flex; flex-direction: column; gap: 4px; }
    .mc-list li { display: grid; grid-template-columns: 30px 1fr; gap: 0 8px; padding: 8px 10px; border-radius: 10px; cursor: pointer; border: 1px solid transparent; }
    .mc-list li:hover { background: var(--card-h); }
    .mc-list li.cur { background: rgba(139,124,255,.16); border-color: rgba(139,124,255,.45); }
    .mc-list b { grid-row: span 2; color: var(--accent); font-size: 13px; padding-top: 1px; }
    .mc-list span { font-size: 13px; line-height: 1.3; }
    .mc-list small { color: var(--dim); font-size: 11.5px; }
    @media (max-width: 820px) { .mc-body { grid-template-columns: 1fr; grid-template-rows: auto 1fr; height: 86vh; }
      .mc-body iframe { height: auto; aspect-ratio: 16 / 9; } }`;
  document.head.appendChild(css);

  const btn = Object.assign(document.createElement("button"), {
    id: "mcBtn", className: "pill", textContent: "🍳 MasterChef", title: "Intégrales MasterChef France (touche C)",
  });
  const box = document.createElement("div");
  box.id = "mcBox";
  box.innerHTML = `<section class="card">
      <h2>🍳 MasterChef France
        <span class="act"><select id="mcSeason" title="Saison">${EPS.map((l, i) => `<option value="${i}">Saison ${i + 1} · ${l.length} épisodes</option>`).join("")}</select>
          <button class="pill" id="mcTab" title="Ouvrir l'épisode sur YouTube">YouTube ↗</button>
          <button class="pill" id="mcClose" title="Fermer (Échap)">✕</button></span></h2>
      <div class="mc-body"><iframe id="mcPlayer" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
        <ol class="mc-list" id="mcList"></ol></div>
    </section>`;
  document.body.append(btn, box);

  const $ = s => box.querySelector(s);
  const sel = $("#mcSeason"), player = $("#mcPlayer"), list = $("#mcList");
  const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const watchUrl = () => `https://www.youtube.com/watch?v=${EPS[season][ep][0]}&list=${LISTS[season]}`;

  const mark = () => {
    list.querySelectorAll("li").forEach((li, i) => li.classList.toggle("cur", i === ep));
    list.children[ep]?.scrollIntoView({ block: "nearest" });
    localStorage.setItem(store.ep(season), ep);
  };
  const renderList = () => {
    list.innerHTML = EPS[season].map(([, t, d], i) =>
      `<li data-i="${i}" title="${esc(t)}"><b>${String(i + 1).padStart(2, "0")}</b><span>${esc(t)}</span><small>${d}</small></li>`).join("");
    mark();
  };
  // Lecteur : l'épisode choisi puis les suivants, dans l'ordre ; enablejsapi pour savoir quel épisode joue
  const load = (autoplay) => {
    const ids = EPS[season].map(v => v[0]);
    player.src = `https://www.youtube.com/embed/${ids[ep]}?playlist=${ids.slice(ep).join(",")}` // le lecteur part du 1er de playlist=
      + `&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}${autoplay ? "&autoplay=1" : ""}`;
    mark();
  };
  // Le lecteur YouTube annonce la vidéo en cours une fois qu'on « l'écoute » : la liste suit l'enchaînement automatique
  player.onload = () => player.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: "mc", channel: "widget" }), "*");
  addEventListener("message", e => {
    if (e.source !== player.contentWindow) return;
    let d; try { d = JSON.parse(e.data); } catch { return; }
    const id = d?.info?.videoData?.video_id;
    const i = id ? EPS[season].findIndex(v => v[0] === id) : -1;
    if (i >= 0 && i !== ep) { ep = i; mark(); }
  });

  const open = () => {
    if (!EMBED) return window.open(watchUrl(), "_blank");
    box.classList.add("on"); sel.value = season; renderList(); load(false); // visible d'abord : la liste défile jusqu'à l'épisode
  };
  const close = () => { box.classList.remove("on"); player.src = "about:blank"; }; // coupe le son

  btn.onclick = open;
  $("#mcClose").onclick = close;
  $("#mcTab").onclick = () => { window.open(watchUrl(), "_blank"); close(); };
  box.onclick = e => { if (e.target === box) close(); };
  sel.onchange = () => { season = +sel.value; localStorage.setItem(store.s, season); ep = epOf(season); renderList(); load(false); };
  list.onclick = e => { const li = e.target.closest("li"); if (li) { ep = +li.dataset.i; load(true); } };
  document.addEventListener("keydown", e => {
    if (box.classList.contains("on")) { if (e.key === "Escape") close(); return; }
    if (e.key.toLowerCase() === "c" && !e.ctrlKey && !e.altKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) open();
  });
})();
