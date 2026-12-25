// ---------- Liste des jeux (ajoute une ligne ici pour un nouveau jeu) ----------
// Options : isNew: true ("NOUVEAU") et isUpdate: true ("UPDATE")
// Genres : "Arcade", "io", "Puzzle", "Réflexion", "Stratégie", "Course", "Action", "Survie", "Sport", "Rythme",
const GAMES = [
  {
    name: "Subway Surfer",
    url: "https://t98tgd.csb.app/",
    cls: "subway",
    cat: "Arcade",
  },
  {
    name: "agar.io",
    url: "https://rr7ws3.csb.app/",
    cls: "agar",
    cat: "io",
  },
  {
    name: "snake",
    url: "https://sqr498.csb.app/",
    cls: "snake",
    cat: "Arcade",
  },
  {
    name: "slither.io",
    url: "https://chtqfz.csb.app/",
    cls: "slither",
    cat: "io",
  },
  {
    name: "candy crush",
    url: "https://t6n2qv.csb.app/",
    cls: "candy",
    cat: "Puzzle",
  },
  {
    name: "block blast",
    url: "https://h968r6.csb.app/",
    cls: "block",
    cat: "Puzzle",
  },
  {
    name: "Geometry dash",
    url: "https://fjr3xp.csb.app/",
    cls: "Geometry",
    cat: "Rythme",
  },
  {
    name: "sudoku",
    url: "https://25clyz.csb.app/",
    cls: "sudoku",
    cat: "Réflexion",
  },
  {
    name: "echecs",
    url: "https://mpdynq.csb.app/",
    cls: "echecs",
    cat: "Réflexion",
  },
  {
    name: "clash royal",
    url: "https://c4gjf8.csb.app/",
    cls: "clash",
    cat: "Stratégie",
  },
  {
    name: "2048",
    url: "https://kwc2yw.csb.app/",
    cls: "2048",
    cat: "Puzzle",
  },
  {
    name: "flappy bird",
    url: "https://sp9fhx.csb.app/",
    cls: "flappy",
    cat: "Arcade",
  },
  {
    name: "puzzle",
    url: "https://34d7pm.csb.app/",
    cls: "puzzle",
    cat: "Puzzle",
  },
  {
    name: "tetris",
    url: "https://mj2mq4.csb.app/",
    cls: "tetris",
    cat: "Puzzle",
  },
  {
    name: "morpion",
    url: "https://43j9yf.csb.app/",
    cls: "morpion",
    cat: "Réflexion",
  },
  {
    name: "ping pong",
    url: "https://2hrfwv.csb.app/",
    cls: "ping",
    cat: "Sport",
  },
  {
    name: "memory",
    url: "https://t894wl.csb.app/",
    cls: "memory",
    cat: "Réflexion",
  },
  {
    name: "casse brique",
    url: "https://khrrj8.csb.app/",
    cls: "casse",
    cat: "Arcade",
  },
  {
    name: "invasion",
    url: "https://fvc9kr.csb.app/",
    cls: "invasion",
    cat: "Action",
  },
  {
    name: "taupe",
    url: "https://wh4qlg.csb.app/",
    cls: "taupe",
    cat: "Arcade",
  },
  {
    name: "simon",
    url: "https://p8p3hk.csb.app/",
    cls: "simon",
    cat: "Réflexion",
  },
  {
    name: "pendu",
    url: "https://7df255.csb.app/",
    cls: "pendu",
    cat: "Réflexion",
  },
  {
    name: "clicker",
    url: "https://43vhr8.csb.app/",
    cls: "clicker",
    cat: "Stratégie",
  },
  {
    name: "dino",
    url: "https://hgp95w.csb.app/",
    cls: "dino",
    cat: "Arcade",
  },
  {
    name: "puissance 4",
    url: "https://34dgry.csb.app/",
    cls: "puissance",
    cat: "Réflexion",
  },
  {
    name: "traineau de noel",
    url: "https://85ytvj.csb.app/",
    cls: "course",
    cat: "Course",
    isupdate: true,
  },
  {
    name: "karting",
    url: "https://m7stzw.csb.app/",
    cls: "karting",
    cat: "Course",
    isnew: true,
  },
  {
    name: "suvit au zombie",
    url: "https://947wrd.csb.app/",
    cls: "survie",
    cat: "Survie",
    isnew: true,
  },
  {
    name: "tower defense",
    url: "https://jfdfgt.csb.app/",
    cls: "tower",
    cat: "Stratégie",
    isnew: true,
  },
  {
    name: "fish",
    url: "https://5d3sgy.csb.app/",
    cls: "fish",
    cat: "Arcade",
    isnew: true,
  },
  {
    name: "chp",
    url: "https://gmvlw8.csb.app/",
    cls: "chp",
    cat: "Arcade",
    isnew: true,
  },
    { name: "Diep.io",
    url: "https://wmqzvk.csb.app/", 
    cls: "diep", 
    cat: "io", 
    isnew: true 
  },
    { name: "Doodle Jump",
    url: "https://945hwc.csb.app/, 
    cls: "doodle", 
    cat: "Arcade", 
    isnew: true 
  },
  ];

// ---------- Sauvegarde locale ----------
const store = {
  get(k, d) {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v === null ? d : v;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
};
let favs = store.get("jeux_favs", []);
let recent = store.get("jeux_recent", []);
let category = "Tous";
let current = null;

const $ = (id) => document.getElementById(id);

// ---------- Affichage ----------
function makeCard(g) {
  const card = document.createElement("div");
  card.className = "card" + (g.url === current ? " active" : "");

  const play = document.createElement("button");
  play.type = "button";
  play.className = "play";
  play.innerHTML = '<span class="ico"></span><span class="nm"></span>';
  play.querySelector(".ico").textContent = g.icon || "";
  play.querySelector(".nm").textContent = g.name;
  play.onclick = () => loadGame(g.url, g.cls);

  const fav = document.createElement("button");
  fav.type = "button";
  const isFav = favs.includes(g.url);
  fav.className = "fav" + (isFav ? " on" : "");
  fav.textContent = isFav ? "★" : "☆";
  fav.title = isFav ? "Retirer des favoris" : "Ajouter aux favoris";
  fav.setAttribute("aria-label", fav.title + " : " + g.name);
  fav.onclick = () => toggleFav(g.url);

  card.append(play, fav);
  if (g.isupdate) {
    const b = document.createElement("span");
    b.className = "badge update";
    b.textContent = "UPDATE";
    card.append(b);
  } else if (g.isbest) {
    const b = document.createElement("span");
    b.className = "badge best";
    b.textContent = "meilleur";
    card.append(b);
  } else if (g.isnew) {
    const b = document.createElement("span");
    b.className = "badge";
    b.textContent = "NOUVEAU";
    card.append(b);
  }
  return card;
}

function renderChips() {
  const extraCats = [
    "Arcade",
    "io",
    "Puzzle",
    "Réflexion",
    "Stratégie",
    "Course",
    "Action",
    "Aventure",
    "Survie",
    "Sport",
    "Rythme",
  ];
  const cats = [
    "Tous",
    "Favoris",
    ...new Set([...extraCats, ...GAMES.map((g) => g.cat)]),
  ];
  const box = $("chips");
  box.innerHTML = "";
  cats.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (c === category ? " on" : "");
    b.textContent = c;
    b.onclick = () => {
      category = c;
      renderChips();
      render();
    };
    box.append(b);
  });
}

function render() {
  const q = $("searchBar").value.toLowerCase().trim();
  const list = GAMES.filter((g) => {
    if (q && !g.name.toLowerCase().includes(q)) return false;
    if (category === "Favoris") return favs.includes(g.url);
    return (
      category === "Tous" || g.cat.toLowerCase() === category.toLowerCase()
    );
  });

  const menu = $("menu");
  menu.innerHTML = "";
  list.forEach((g) => menu.append(makeCard(g)));
  $("empty").hidden = list.length > 0;
  $("empty").textContent =
    category === "Favoris" && !q
      ? "Pas encore de favori : clique sur ☆ à côté d'un jeu."
      : "Aucun jeu trouvé.";
  $("count").textContent = "(" + list.length + ")";

  const showSections = !q && category === "Tous";
  const news = GAMES.filter(g => g.isnew);
  const updated = GAMES.filter(g => g.isupdate);
  $("newBox").hidden = !showSections || !news.length;
  $("updatedBox").hidden = !showSections || !updated.length;
  $("newGames").replaceChildren(...news.map(makeCard));
  $("updatedGames").replaceChildren(...updated.map(makeCard));
  const rec = recent.map((u) => GAMES.find((g) => g.url === u)).filter(Boolean);
  $("recentBox").hidden = rec.length === 0 || !showSections;
  const rbox = $("recent");
  rbox.innerHTML = "";
  rec.forEach((g) => rbox.append(makeCard(g)));
}

// ---------- Fonctions de ton script d'origine (améliorées) ----------
function loadGame(url, gameClass) {
  const frame = $("gameFrame");

  // Re-cliquer sur le jeu ouvert le ferme (comme avant)
  if (current === url) {
    closeGame();
    return;
  }

  current = url;
  frame.className = gameClass || "";
  $("loader").hidden = false;
  frame.onload = () => {
    $("loader").hidden = true;
  };
  frame.src = url;

  const g = GAMES.find((x) => x.url === url);
  $("playerTitle").textContent = g ? (g.icon ? g.icon + " " : "") + g.name : "";
  $("player").classList.add("open");

  recent = [url, ...recent.filter((u) => u !== url)].slice(0, 5);
  store.set("jeux_recent", recent);

  render();
  $("player").scrollIntoView({ behavior: "smooth", block: "start" });
}

function searchGame() {
  render();
}

// ---------- Nouveautés ----------
function closeGame() {
  current = null;
  $("gameFrame").src = "about:blank";
  $("player").classList.remove("open");
  $("loader").hidden = true;
  render();
}

function toggleFav(url) {
  favs = favs.includes(url) ? favs.filter((u) => u !== url) : [...favs, url];
  store.set("jeux_favs", favs);
  render();
}

function randomGame() {
  const pool = GAMES.filter((g) => g.url !== current);
  const g = pool[Math.floor(Math.random() * pool.length)];
  loadGame(g.url, g.cls);
}

function toggleFullscreen() {
  const wrap = document.querySelector(".frameWrap");
  if (document.fullscreenElement) document.exitFullscreen();
  else if (wrap.requestFullscreen) wrap.requestFullscreen();
}

document.addEventListener("keydown", (e) => {
  const typing = document.activeElement.matches("input, textarea, select, [contenteditable]");
  if (!typing && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "i") togglePanel("adminPanel");
  if (e.key === "/" && !typing) {
    e.preventDefault();
    $("searchBar").focus();
  }
  if (e.key === "Escape") {
    if (document.activeElement === $("searchBar") && $("searchBar").value) {
      $("searchBar").value = "";
      render();
    } else if (current && !document.fullscreenElement) closeGame();
  }
});

renderChips();
render();


// ---------- Boîte à suggestions (Supabase) ----------
// 1) Crée un projet sur https://supabase.com
// 2) Remplace les deux valeurs ci-dessous par Project URL et anon/public key.
// La clé anon est faite pour être publique : la sécurité est assurée par les règles RLS.

const SUPABASE_URL = "https://woxljspqzqtzzkkypxdd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_c50eC6bQtx7QLPvCeROmmg_hVQBvTcn";

const supabaseReady =
  window.supabase &&
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY.startsWith("sb_publishable_");

const db = supabaseReady
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;


const suggestionForm = $("suggestionForm");
const suggestionStatus = $("suggestionStatus");
const adminStatus = $("adminStatus");

function setStatus(element, message, kind = "") {
  if (!element) return;
  element.textContent = message;
  element.className = "suggestion-status" + (kind ? " " + kind : "");
}

if (suggestionForm) {
  suggestionForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!db) {
      setStatus(suggestionStatus, "La boîte à suggestions n'est pas encore configurée. Consulte le fichier INSTALLATION.", "error");
      return;
    }
    const submit = $("suggestionSubmit");
    const pseudo = $("suggestionPseudo").value.trim();
    const type = $("suggestionType").value;
    const message = $("suggestionMessage").value.trim();
    if (!pseudo || !message) {
      setStatus(suggestionStatus, "Remplis ton pseudo et ta suggestion.", "error");
      return;
    }
    submit.disabled = true;
    submit.textContent = "Envoi...";
    const { error } = await db.from("suggestions").insert([{ pseudo, type, message }]);
    submit.disabled = false;
    submit.textContent = "Envoyer ma suggestion";
    if (error) {
      setStatus(suggestionStatus, "Impossible d'envoyer la suggestion. Réessaie plus tard.", "error");
      console.error(error);
      return;
    }
    suggestionForm.reset();
    setStatus(suggestionStatus, "Merci ! Ta suggestion a bien été envoyée.", "success");
  });
}

const adminToggle = $("adminToggle");
if (adminToggle) {
  adminToggle.addEventListener("click", () => {
    $("adminPanel").hidden = !$("adminPanel").hidden;
  });
}

async function loadAdminSuggestions() {
  const { data, error } = await db
    .from("suggestions")
    .select("id, pseudo, type, message, created_at")
    .order("created_at", { ascending: false });
  if (error) {
    setStatus(adminStatus, "Impossible de charger les suggestions. Vérifie les règles SQL.", "error");
    console.error(error);
    return;
  }
  $("adminInbox").hidden = false;
  $("adminLoginForm").hidden = true;
  $("adminCount").textContent = data.length + " suggestion(s)";
  const list = $("suggestionList");
  list.replaceChildren();
  if (!data.length) {
    const empty = document.createElement("p");
    empty.className = "admin-empty";
    empty.textContent = "Aucune suggestion pour le moment.";
    list.append(empty);
    return;
  }
  data.forEach((item) => {
    const card = document.createElement("article");
    card.className = "suggestion-item";
    const title = document.createElement("h3");
    title.textContent = item.type + " — " + item.pseudo;
    const meta = document.createElement("div");
    meta.className = "suggestion-meta";
    meta.textContent = new Date(item.created_at).toLocaleString("fr-FR");
    const message = document.createElement("p");
    message.textContent = item.message;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "ghost";
    remove.textContent = "Supprimer";
    remove.addEventListener("click", async () => {
      if (!confirm("Supprimer cette suggestion ?")) return;
      const { error: deleteError } = await db.from("suggestions").delete().eq("id", item.id);
      if (deleteError) {
        setStatus(adminStatus, "Suppression impossible.", "error");
        return;
      }
      loadAdminSuggestions();
    });
    card.append(title, meta, message, remove);
    list.append(card);
  });
}

const adminLoginForm = $("adminLoginForm");
if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!db) {
      setStatus(adminStatus, "Configure d'abord Supabase (voir INSTALLATION).", "error");
      return;
    }
    const { error } = await db.auth.signInWithPassword({
      email: $("adminEmail").value.trim(),
      password: $("adminPassword").value
    });
    if (error) {
      setStatus(adminStatus, "Connexion refusée. Vérifie ton e-mail et ton mot de passe.", "error");
      return;
    }
    setStatus(adminStatus, "Connecté.", "success");
    await loadAdminSuggestions();
  });
}

const adminLogout = $("adminLogout");
if (adminLogout) {
  adminLogout.addEventListener("click", async () => {
    await db.auth.signOut();
    $("adminInbox").hidden = true;
    $("adminLoginForm").hidden = false;
    setStatus(adminStatus, "Tu es déconnecté.");
  });
}

if (db) {
  db.auth.getSession().then(({ data }) => {
    if (data.session) loadAdminSuggestions();
  });
}

// Ouvrir ou fermer un menu
function togglePanel(id) {
  const panel = $(id);
  panel.hidden = !panel.hidden;
  if (!panel.hidden && (id === "adminPanel" || id === "suggestions")) panel.scrollIntoView({behavior: "smooth"});
}
