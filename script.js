const GAMES = [
  {
    name: "Subway Surfers",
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
    name: "Échecs",
    url: "https://mpdynq.csb.app/",
    cls: "echecs",
    cat: "Réflexion",
  },
  {
    name: "Clash Royale",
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
    name: "Traîneau de Noël",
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
    name: "Survie aux zombies",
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
    url: "https://945hwc.csb.app/", 
    cls: "doodle", 
    cat: "Arcade", 
    isnew: true 
  },
  ];


const SUPABASE_URL = "https://woxljspqzqtzzkkypxdd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_c50eC6bQtx7QLPvCeROmmg_hVQBvTcn";

const supabaseReady =
  window.supabase &&
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY.startsWith("sb_publishable_");

const db = supabaseReady
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;


const $=id=>document.getElementById(id), read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let games=GAMES.map(g=>({...g,name:g.name.replace(/^./,c=>c.toUpperCase()),device:'unknown'})),favs=read('jeux_favs',[]),recent=read('jeux_recent',[]),stats=read('jeux_stats',{}),prefs=read('jeux_prefs',{theme:'dark',accent:'#8b5cf6',motion:false}),page='Accueil',cat='Tous',current=null,started=0,timer,toastTimer,installPrompt;
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const el=(tag,text,cls)=>{let e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};const button=(text,fn)=>{let b=el('button',text);b.onclick=fn;return b};function toast(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2500)}
function filtered(){let q=norm($('search').value.trim()),a=games.filter(g=>!g.hidden&&norm(g.name)!=="simon"&&(page!=='Favoris'||favs.includes(g.url))&&(page!=='Récents'||recent.includes(g.url))&&(page!=='Nouveautés'||fresh(g))&&(cat==='Tous'||g.cat===cat||g.device===cat)&&norm(g.name+' '+g.cat).includes(q));if($('sort').value==='az')a.sort((a,b)=>a.name.localeCompare(b.name,'fr'));if($('sort').value==='popular')a.sort((a,b)=>(stats[b.url]?.plays||0)-(stats[a.url]?.plays||0));if($('sort').value==='new')a.sort((a,b)=>Number(fresh(b))-Number(fresh(a)));if(page==='Récents')a.sort((a,b)=>recent.indexOf(a.url)-recent.indexOf(b.url));return a}function fresh(g){return !!(g.fresh??g.isnew)&&Date.now()-new Date(g.created_at||'2026-12-25').getTime()<30*86400000}
function card(g){let a=el('article','','game'),p=button('',()=>openGame(g));p.className='play';p.append(el('strong',g.name),el('small',g.cat+(g.device==='unknown'?'':' · '+({desktop:'PC',mobile:'Mobile',both:'PC / Mobile'}[g.device]||''))));if(fresh(g))p.append(el('span','Nouveau','new'));let f=button(favs.includes(g.url)?'★':'☆',()=>{favs=favs.includes(g.url)?favs.filter(x=>x!==g.url):[...favs,g.url];save('jeux_favs',favs);render();toast('Favoris mis à jour')});f.className='fav'+(favs.includes(g.url)?' on':'');f.setAttribute('aria-label','Favori : '+g.name);f.setAttribute('aria-pressed',favs.includes(g.url));a.append(p,f);return a}
function navigate(p){page=p;cat='Tous';$('search').value='';render()}function render(){ $('heading').textContent=page;$('nav').replaceChildren(...['Accueil','Favoris','Récents','Nouveautés'].map(p=>{let b=button(p,()=>navigate(p));b.classList.toggle('active',p===page);b.setAttribute('aria-pressed',p===page);return b}));$('chips').replaceChildren(...['Tous',...new Set(games.filter(g=>!g.hidden).map(g=>g.cat)),'desktop','mobile','both'].map(c=>{let b=button(({desktop:'PC',mobile:'Mobile',both:'PC / Mobile'}[c]||c),()=>{cat=c;render()});b.classList.toggle('active',c===cat);b.setAttribute('aria-pressed',c===cat);return b}));let a=filtered();$('games').replaceChildren(...a.map(card));$('count').textContent=a.length+' jeux';$('listTitle').textContent=page==='Accueil'?'Tous les jeux':page;$('empty').hidden=!!a.length;$('recent').replaceChildren();if(page==='Accueil'&&cat==='Tous'&&!$('search').value){let r=recent.slice(0,4).map(u=>games.find(g=>g.url===u&&!g.hidden)).filter(Boolean);if(r.length){let grid=el('div','','grid');grid.append(...r.map(card));$('recent').append(el('h2','Reprendre un jeu'),grid)}}}
function record(){if(!current)return;stats[current.url]??={plays:0,seconds:0};stats[current.url].seconds+=(Date.now()-started)/1000;save('jeux_stats',stats)}function openGame(g){if(!g)return toast('Aucun jeu disponible');if(current){if(!confirm('Quitter la partie actuelle ?'))return;record()}current=g;started=Date.now();stats[g.url]??={plays:0,seconds:0};stats[g.url].plays++;save('jeux_stats',stats);recent=[g.url,...recent.filter(u=>u!==g.url)].slice(0,20);save('jeux_recent',recent);$('player').hidden=false;document.body.style.overflow='hidden';$('gameTitle').textContent=g.name;$('gameInfo').textContent=g.controls||'Commandes et compatibilité à vérifier dans le jeu.';loadFrame();render()}function loadFrame(){clearTimeout(timer);$('gameLoading').hidden=false;$('loadingTitle').textContent=current.name;$('loadingText').textContent='Connexion au jeu…';$('dismissLoad').hidden=true;$('frame').onload=()=>{clearTimeout(timer);$('gameLoading').hidden=true};$('frame').src=current.url;timer=setTimeout(()=>{$('loadingText').textContent='Le chargement prend du temps. Vérifie ta connexion.';$('dismissLoad').hidden=false},12000)}function closeGame(){if(!current||!confirm('Quitter cette partie ?'))return;record();current=null;clearTimeout(timer);$('frame').onload=null;$('frame').src='about:blank';$('player').hidden=true;document.body.style.overflow='';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});render()}
$('search').oninput=render;$('sort').onchange=render;$('home').onclick=e=>{e.preventDefault();navigate('Accueil')};$('random').onclick=()=>{let a=filtered().filter(g=>g!==current);openGame(a[Math.floor(Math.random()*a.length)])};$('next').onclick=()=>{let a=filtered().filter(g=>g!==current);openGame(a[Math.floor(Math.random()*a.length)])};$('back').onclick=closeGame;$('reload').onclick=()=>{if(confirm('Relancer le jeu ?'))loadFrame()};$('dismissLoad').onclick=()=>$('gameLoading').hidden=true;$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('player').requestFullscreen()}catch{toast('Plein écran indisponible sur cet appareil')}};$('report').onclick=()=>{$('ideaForm').elements.type.value='Bug';$('ideaForm').elements.message.value='Jeu : '+current.name+'\n';$('idea').showModal()};document.querySelectorAll('[data-dialog]').forEach(b=>b.onclick=()=>{$(b.dataset.dialog).showModal();if(b.dataset.dialog==='settings')showStats();if(b.dataset.dialog==='admin')refreshAdmin()});document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());document.addEventListener('keydown',e=>{if(e.key==='/'&&!document.querySelector('dialog[open]')&&!current&&!e.target.matches('input,textarea,select')){e.preventDefault();$('search').focus()}});
function applyPrefs(){document.body.classList.toggle('light',prefs.theme==='light');document.body.classList.toggle('reduce',prefs.motion);document.documentElement.style.setProperty('--accent',prefs.accent);$('theme').value=prefs.theme;$('accent').value=prefs.accent;$('motion').checked=prefs.motion;save('jeux_prefs',prefs);applySeason()}for(let id of ['theme','accent','motion'])$(id).onchange=()=>{prefs[id]=id==='motion'?$(id).checked:$(id).value;applyPrefs()};function showStats(){let a=Object.values(stats);$('stats').textContent=a.reduce((s,x)=>s+x.plays,0)+' lancements · '+Math.round(a.reduce((s,x)=>s+x.seconds,0)/60)+' min de jeu estimées'}$('clearHistory').onclick=()=>{if(confirm('Effacer les statistiques et l’historique ?')){recent=[];stats={};save('jeux_recent',recent);save('jeux_stats',stats);showStats();render()}};window.addEventListener('pagehide',record);
$('ideaForm').onsubmit=async e=>{e.preventDefault();let f=e.target,b=f.querySelector('button'),v=Object.fromEntries(new FormData(f));if(!db)return $('ideaStatus').textContent='Service indisponible';if(Date.now()-read('jeux_lastIdea',0)<30000)return $('ideaStatus').textContent='Attends 30 secondes avant un nouvel envoi.';b.disabled=true;try{let {error}=await db.from('suggestions').insert({pseudo:v.pseudo.trim()||'Anonyme',type:v.type,message:v.message.trim()});if(error)throw error;save('jeux_lastIdea',Date.now());f.reset();$('ideaStatus').textContent='Merci pour ta suggestion !'}catch{$('ideaStatus').textContent='Envoi impossible. Réessaie plus tard.'}finally{b.disabled=false}};
const ADMIN_ID='2a5cdc8d-8e86-4b50-9dfc-f3666cb3a95f';
let catalogReady=false, adminRows=[];
async function fetchGames(){if(!db)return;try{let c=await db.from('catalog_config').select('ready').eq('id',1).maybeSingle();let {data,error}=await db.from('games').select('*');if(error)throw error;if(c.data?.ready){catalogReady=true;games=data.filter(g=>!g.hidden&&!g.deleted_at);render()}else{catalogReady=false;let by=new Map(GAMES.map(g=>[g.url,g]));data.forEach(g=>by.set(g.url,{...by.get(g.url),...g}));games=[...by.values()];render()}}catch{toast('Catalogue indisponible')}}
function adminStatus(s){$('adminStatus').textContent=s}
function editGame(g={}){let f=$('gameForm');f.reset();for(let k of ['id','name','url','cat','device','controls'])f.elements[k].value=g[k]??(k==='device'?'unknown':'');f.elements.hidden.checked=!!g.hidden;f.elements.fresh.checked=!!g.fresh;f.hidden=false;f.scrollIntoView({block:'nearest'});f.elements.name.focus()}
function renderAdminGames(){let q=norm($('adminSearch').value),v=$('adminView').value;$('adminCounts').textContent=`${adminRows.filter(g=>!g.hidden&&!g.deleted_at).length} visibles · ${adminRows.filter(g=>g.hidden&&!g.deleted_at).length} masqués · ${adminRows.filter(g=>g.deleted_at).length} corbeille`;let rows=adminRows.filter(g=>(v==='trash'?!!g.deleted_at:v==='hidden'?g.hidden&&!g.deleted_at:!g.deleted_at)&&norm(g.name+' '+g.cat).includes(q));$('adminGames').replaceChildren(...rows.map(g=>{let a=el('article','','adminItem');a.append(el('strong',g.name),el('p',g.cat+' · '+(g.deleted_at?'Corbeille':g.hidden?'Masqué':'Visible')));let actions=el('div','','adminToolbar');if(g.deleted_at){actions.append(button('Restaurer',()=>changeGame(g,{deleted_at:null})),button('Supprimer définitivement',()=>{if(confirm('Supprimer définitivement '+g.name+' ?'))changeGame(g,null)}))}else{actions.append(button('Modifier',()=>editGame(g)),button(g.hidden?'Afficher':'Masquer',()=>changeGame(g,{hidden:!g.hidden})),button('Supprimer',()=>{if(confirm('Déplacer '+g.name+' dans la corbeille ?'))changeGame(g,{deleted_at:new Date().toISOString()})}))}a.append(actions);return a}));if(!rows.length)$('adminGames').append(el('p','Aucun jeu dans cette vue.'))}
async function changeGame(g,patch){let query=patch?db.from('games').update(patch):db.from('games').delete();let {data,error}=await query.eq('id',g.id).select('id');if(error||!data?.length)return adminStatus(error?.message||'Action refusée');await fetchGames();await refreshAdmin();adminStatus('Modification enregistrée.')}
async function refreshAdmin(){if(!db)return adminStatus('Supabase indisponible');let {data}=await db.auth.getUser();let allowed=data.user?.id===ADMIN_ID;$('login').hidden=allowed;$('inbox').hidden=!allowed;if(!allowed)return adminStatus(data.user?'Compte non autorisé':'');let c=await db.from('catalog_config').select('ready').eq('id',1).maybeSingle();if(!c.data?.ready){$('catalog').hidden=true;return adminStatus('Exécute supabase-v51.sql avant de gérer les jeux.')}let {data:rows,error:ge}=await db.from('games').select('*').order('name');if(ge)return adminStatus(ge.message);adminRows=rows;renderAdminGames();let {data:items,error}=await db.from('suggestions').select('*').order('created_at',{ascending:false});if(error)return adminStatus(error.message);$('suggestions').replaceChildren(...items.filter(x=>!$('adminFilter').value||x.type===$('adminFilter').value).map(x=>{let a=el('article','','adminItem');a.append(el('strong',x.type+' — '+x.pseudo),el('p',x.message));let s=document.createElement('select');for(let v of ['En attente','En cours','Terminé','Archivé'])s.add(new Option(v,v));s.value=x.status||'En attente';s.onchange=async()=>{let {error}=await db.from('suggestions').update({status:s.value}).eq('id',x.id);if(error)adminStatus(error.message)};a.append(s,button('Supprimer',async()=>{if(confirm('Supprimer cette suggestion ?')){let {error}=await db.from('suggestions').delete().eq('id',x.id);if(error)adminStatus(error.message);else refreshAdmin()}}));return a}))}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{for(let id of ['catalog','messages','options'])$(id).hidden=id!==b.dataset.tab});$('adminSearch').oninput=renderAdminGames;$('adminView').onchange=renderAdminGames;$('addGame').onclick=()=>editGame();$('cancelGame').onclick=()=>$('gameForm').hidden=true;
$('login').onsubmit=async e=>{e.preventDefault();if(!db)return;let {error}=await db.auth.signInWithPassword(Object.fromEntries(new FormData(e.target)));adminStatus(error?'Connexion refusée':'');if(!error){e.target.reset();await fetchGames();refreshAdmin()}};$('logout').onclick=async()=>{await db.auth.signOut();$('gameForm').hidden=true;await fetchGames();refreshAdmin()};$('adminFilter').onchange=refreshAdmin;$('gameForm').onsubmit=async e=>{e.preventDefault();let f=e.target,v=Object.fromEntries(new FormData(f));if(!v.url.startsWith('https://'))return adminStatus('URL HTTPS requise');let row={name:v.name.trim(),url:v.url.trim(),cat:v.cat.trim(),device:v.device,controls:v.controls,hidden:f.elements.hidden.checked,fresh:f.elements.fresh.checked};let query=v.id?db.from('games').update(row).eq('id',v.id):db.from('games').insert(row);let {data,error}=await query.select('id');if(error||!data?.length)return adminStatus(error?.message||'Enregistrement refusé');f.hidden=true;await fetchGames();await refreshAdmin();adminStatus('Jeu enregistré')};

const SEASONS={
 classic:{name:'Classique',icon:'',title:'',accent:'',bg:'',panel:'',line:'',emoji:[]},
 christmas:{name:'Noël',icon:'🎄',title:'Joyeuses fêtes !',accent:'#83dfb1',bg:'#0c1916',panel:'#172620',line:'#30483c',emoji:['❄️','🎄','🎁','⭐','☃️']},
 halloween:{name:'Halloween',icon:'🎃',title:'Joyeux Halloween !',accent:'#ffab63',bg:'#1a1220',panel:'#281e2d',line:'#493448',emoji:['🎃','👻','🦇','🕸️','🌙']},
 newyear:{name:'Nouvel An',icon:'✨',title:'Bonne année !',accent:'#f2cf80',bg:'#111522',panel:'#202535',line:'#3c4050',emoji:['✨','🎆','🎉','⭐','🎊']},
 valentine:{name:'Saint-Valentin',icon:'💗',title:'Bonne Saint-Valentin !',accent:'#f5a5c1',bg:'#21131d',panel:'#30212b',line:'#513646',emoji:['💗','💌','💕','🌹','♡']},
 easter:{name:'Pâques',icon:'🐰',title:'Joyeuses Pâques !',accent:'#d2b5ff',bg:'#191626',panel:'#282338',line:'#453b59',emoji:['🐣','🐰','🥚','🌷','✨']}
};
function easterDate(y){let a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return Date.UTC(y,Math.floor(n/31)-1,n%31+1)}
function automaticSeason(date=new Date()){let m=date.getMonth()+1,d=date.getDate();if(m===12)return 'christmas';if(m===10)return 'halloween';if(m===1&&d<=7)return 'newyear';if(m===2&&d>=10&&d<=14)return 'valentine';if(Math.abs(Date.UTC(date.getFullYear(),m-1,d)-easterDate(date.getFullYear()))<=7*86400000)return 'easter';return 'classic'}
let lastDecor='';
function applySeason(){let mode=prefs.season||'auto';if(mode!=='auto'&&!SEASONS[mode])mode='auto';let key=mode==='auto'?automaticSeason():mode,t=SEASONS[key],active=key!=='classic',decor=prefs.decorations!==false;document.body.dataset.season=key;let root=document.documentElement;for(let prop of ['bg','panel','line'])root.style.removeProperty('--season-'+prop);if(active){for(let prop of ['bg','panel','line'])root.style.setProperty('--season-'+prop,t[prop]);root.style.setProperty('--accent',t.accent)}else root.style.setProperty('--accent',prefs.accent||'#8b5cf6');$('season').value=mode;$('adminSeason').value=mode;$('decorations').checked=decor;$('seasonStatus').textContent='Thème actif : '+t.name;$('seasonBanner').hidden=!active;$('seasonTitle').textContent=t.title;$('seasonSubtitle').textContent='Retrouve tous tes jeux préférés.';$('seasonIcon').textContent=decor?t.icon:'';$('seasonLogo').textContent=decor?t.icon:'';document.querySelectorAll('.season-mark').forEach(e=>e.textContent=decor?t.icon:'');$('bootMessage').textContent=active?t.title:'Préparation de votre espace de jeux';let signature=key+decor;if(lastDecor!==signature){lastDecor=signature;$('seasonDecor').replaceChildren();if(active&&decor){for(let i=0;i<22;i++){let p=el('span',t.emoji[i%t.emoji.length],'season-particle');p.style.setProperty('--x',((i*37+3)%96)+'%');p.style.setProperty('--y',((i*23+5)%94)+'%');p.style.setProperty('--size',(15+i%5*8)+'px');p.style.setProperty('--delay',-(i%7)+'s');$('seasonDecor').append(p)}}}document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.body).getPropertyValue('--bg').trim()||'#101016'}
for(let id of ['season','adminSeason'])$(id).onchange=()=>{prefs.season=$(id).value;applyPrefs()};$('decorations').onchange=()=>{prefs.decorations=$('decorations').checked;applyPrefs()};setInterval(applySeason,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)applySeason()});

window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('install').hidden=false});$('install').onclick=async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null;$('install').hidden=true}};if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});applyPrefs();render();$('boot').hidden=true;fetchGames();


/* math. V7.1 — panneau admin unique, progression privée */
(()=>{'use strict';const frame=$('frame'),b=$('jeuxDiagnostic'),panel=$('jeuxDiagnosticPanel'),info=$('jeuxDiagnosticInfo'),controls=$('mathAdminControls'),progressButton=$('mathProgressButton'),progressDialog=$('mathProgressDialog'),progressList=$('mathProgressList'),cloudInfo=$('mathCloudInfo');
 const ids=['2048','agario','block-blast','candy-crush','casse-brique','clash-royal','clickers','diepio','dino','doodle','echecs','fish','flappy-birth','geometry-dash','gere-ton-village','invasion','jeu-de-voiture','memory','morpion','pendu','ping-pong','puissance-4','puzzle','slitherio','snake','sudoku','survit-au-zombit','taupe','tetris','tower-defence','traineau-du-pere-noel'];
 const alias={'agar.io':'agario','snake':'snake','slither.io':'slitherio','candy crush':'candy-crush','block blast':'block-blast','geometry dash':'geometry-dash','sudoku':'sudoku','echecs':'echecs','clash royale':'clash-royal','2048':'2048','flappy bird':'flappy-birth','puzzle':'puzzle','tetris':'tetris','morpion':'morpion','ping pong':'ping-pong','memory':'memory','casse brique':'casse-brique','invasion':'invasion','taupe':'taupe','pendu':'pendu','clicker':'clickers','clickers':'clickers','dino':'dino','puissance 4':'puissance-4','traineau de noel':'traineau-du-pere-noel','traineau du pere noel':'traineau-du-pere-noel','karting':'jeu-de-voiture','jeu de voiture':'jeu-de-voiture','survie aux zombies':'survit-au-zombit','tower defense':'tower-defence','fish':'fish','chp':'gere-ton-village','gere ton village':'gere-ton-village','diep.io':'diepio','doodle jump':'doodle'};
 const byURL=new Map(GAMES.filter(g=>alias[norm(g.name)]).map(g=>[g.url,alias[norm(g.name)]]));
 let allowed=false,peer=null,hello=null,wait,op=null,opTimer,authEpoch=0,backupPending=null;const nativeButton=$('mathNativeSave'),restoreButton=$('mathNativeRestore');
 let history=read('math.v71.progress',{});if(!history||typeof history!=='object'||Array.isArray(history))history={};
 const rand=()=>crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(24)),v=>v.toString(16).padStart(2,'0')).join('');
 function expected(){if(!current)return null;return byURL.get(current.url)||alias[norm(current.name).replace(/-/g,' ')]||null}
 function target(){try{const u=new URL(current.url);return u.protocol==='https:'||u.protocol==='http:'?u.origin:null}catch{return null}}
 function send(type,extra){if(!peer||!current||peer.origin!==target())return;frame.contentWindow.postMessage({type,game:peer.game,nonce:peer.nonce,...extra},peer.origin)}
 function clear(){peer=null;hello=null;backupPending=null;nativeButton.disabled=restoreButton.disabled=true;clearTimeout(wait);clearTimeout(opTimer);op=null;controls.replaceChildren();panel.hidden=true;progressButton.hidden=false;b.hidden=!allowed||!expected()}
 function request(){if(!expected()||!target())return;hello=rand();frame.contentWindow.postMessage({type:'math:v71:hello',request:hello},target());clearTimeout(wait);wait=setTimeout(()=>{if(!peer&&!panel.hidden)info.textContent='Ce jeu ne répond pas. Vérifie sa version V7.1 et son URL directe dans le catalogue.'},3500)}
 function clean(p){if(!p||!Number.isFinite(p.best)||!Number.isFinite(p.seconds)||!Array.isArray(p.ach)||typeof p.metric!=='string'||!Number.isFinite(p.step))return null;const step=Math.max(0,Math.min(1e6,p.step));return {best:Math.min(1e9,Math.max(0,p.best)),seconds:Math.min(1e9,Math.max(0,p.seconds)),ach:[...new Set(p.ach.filter(x=>['Découverte','Premier défi','Maîtrise','Passionné'].includes(x)))],metric:p.metric.slice(0,60),step}}
 function merge(game,p){const v=clean(p);if(!v||!ids.includes(game))return;const old=clean(history[game]);if(old){v.best=Math.max(old.best,v.best);v.seconds=Math.max(old.seconds,v.seconds);v.ach=[...new Set([...old.ach,...v.ach])]}history[game]=v;save('math.v71.progress',history);if(progressDialog.open)showProgress()}
 function showProgress(){progressList.replaceChildren();for(const id of ids){const p=clean(history[id]);if(!p)continue;const a=el('article','','adminItem');a.append(el('strong',id),el('p',p.metric+' : '+Math.floor(p.best)+(p.step?' · Rang '+(1+Math.floor(p.best/p.step)):'')+' · '+Math.floor(p.seconds/60)+' min'),el('small',p.ach.join(' · ')||'Aucun succès'));progressList.append(a)}if(!progressList.children.length)progressList.append(el('p','Lance un jeu V7.1 pour commencer ta progression.'))}
 function renderCommands(){controls.replaceChildren();if(!allowed||!peer)return;info.textContent='Mode test · commandes de '+current.name+'. Les scores de test ne comptent pas dans la progression commune.';for(const spec of peer.actions){const row=el('div','','adminToolbar');let input=null;if(Number.isInteger(spec.min)&&Number.isInteger(spec.max)&&Number.isInteger(spec.default)&&spec.min<=spec.max&&spec.min>=0&&spec.max<=100000000){const label=el('label',spec.label);input=document.createElement('input');input.type='number';input.min=spec.min;input.max=spec.max;input.step=1;input.value=spec.default;label.append(input);row.append(label)}const action=button(input?'Appliquer':spec.label,()=>command(spec,input));row.append(action);controls.append(row)}}
 async function auth(){const epoch=++authEpoch;let ok=false;try{ok=!!db&&(await db.auth.getUser()).data.user?.id===ADMIN_ID}catch{}if(epoch!==authEpoch)return allowed;allowed=ok;b.hidden=!allowed||!expected();if(!allowed){panel.hidden=true;controls.replaceChildren();op=null;clearTimeout(opTimer)}return allowed}
 async function command(spec,input){if(op||!peer)return;const before=peer;if(!await auth()||!peer||peer!==before||op)return;let v=input?Number(input.value):null;if(input&&(!input.value||!Number.isInteger(v)||v<spec.min||v>spec.max)){info.textContent='Valeur invalide.';return}const snapshot=peer,request=rand();op={request};info.textContent='Autorisation en cours…';try{const {data,error}=await db.rpc('math_v71_issue',{p_game:peer.game,p_nonce:peer.nonce,p_action:spec.id,p_value:v});if(error)throw error;if(!allowed||peer!==snapshot||!op||op.request!==request)return;send('math:v71:command',{grant:data,action:spec.id,value:v,request});opTimer=setTimeout(()=>{if(op?.request===request){op=null;info.textContent='Pas de confirmation du jeu. Vérifie la connexion.'}},6500)}catch(e){if(op?.request===request){op=null;info.textContent='Autorisation impossible : '+(e.message||'migration SQL requise')}}}
 addEventListener('message',e=>{if(!current||e.source!==frame.contentWindow||e.origin!==target()||!e.data||typeof e.data!=='object')return;const d=e.data;if(d.game!==expected())return;
 if(d.type==='math:v71:ready'&&d.request===hello&&typeof d.nonce==='string'&&Array.isArray(d.actions)){clearTimeout(wait);peer={game:d.game,nonce:d.nonce,origin:e.origin,backup:d.backup===true,actions:d.actions.filter(s=>s&&typeof s.id==='string'&&/^[a-z0-9-]{1,40}$/.test(s.id)&&typeof s.label==='string').slice(0,25)};nativeButton.disabled=restoreButton.disabled=!peer.backup;merge(d.game,d.progress);if(history[d.game])send('math:v71:restore',{progress:history[d.game]});if(!panel.hidden)renderCommands();return}
 if(!peer||d.nonce!==peer.nonce)return;if(d.type==='math:v71:progress')merge(d.game,d.progress);if(d.type==='math:v71:backup-result')finishBackup(d);if(d.type==='math:v71:result'&&op&&op.request===d.request){clearTimeout(opTimer);op=null;info.textContent=(d.ok?'✓ ':'')+String(d.message||'Action terminée').slice(0,250)}});
 frame.addEventListener('load',()=>{clear();request()});$('back').addEventListener('click',()=>{if(!current)clear()});$('jeuxDiagnosticClose').onclick=()=>panel.hidden=true;
 b.onclick=async()=>{if(!await auth())return;panel.hidden=false;if(peer)renderCommands();else{info.textContent='Connexion au jeu…';request()}};
 progressButton.onclick=$('mathProgressHome').onclick=()=>{showProgress();progressDialog.showModal()};$('mathProgressClose').onclick=()=>progressDialog.close();
 async function cloudUser(){if(!db)throw Error('Supabase indisponible');const {data,error}=await db.auth.getUser();if(error||!data.user)throw Error('Connecte un compte dans Administration pour synchroniser.');return data.user.id}
 $('mathCloudSync').onclick=async()=>{cloudInfo.textContent='Synchronisation…';try{const uid=await cloudUser();const {data,error}=await db.from('math_v71_progress').select('game,progress').eq('user_id',uid);if(error)throw error;for(const row of data||[])merge(row.game,row.progress);const rows=Object.entries(history).filter(([game,p])=>ids.includes(game)&&clean(p)).map(([game,p])=>({user_id:uid,game,progress:clean(p),updated_at:new Date().toISOString()}));if(rows.length){const res=await db.from('math_v71_progress').upsert(rows,{onConflict:'user_id,game'});if(res.error)throw res.error}if(peer&&history[peer.game])send('math:v71:restore',{progress:history[peer.game]});showProgress();cloudInfo.textContent='Progression commune synchronisée.'}catch(e){cloudInfo.textContent='Synchronisation indisponible : '+(e.message||'erreur')}};

 const nativeMessage=$('mathNativeMessage');
 function backupInfo(s){nativeMessage.textContent=s;toast(s)}
 async function nativeStart(restore){if(!peer?.backup||backupPending)return;const snap=peer;let uid=null;try{uid=await cloudUser()}catch{}if(peer!==snap)return;const request=rand();let data=null;try{if(restore){data=read('math.v71.native.'+(uid||'guest')+'.'+snap.game,null);if(uid){const res=await db.from('math_v71_saves').select('snapshot').eq('user_id',uid).eq('game',snap.game).maybeSingle();if(res.error)throw res.error;if(res.data)data=res.data.snapshot}if(!data)throw Error('Aucune sauvegarde disponible')}backupPending={request,game:snap.game,uid,restore};progressDialog.close();send(restore?'math:v71:apply-backup':'math:v71:backup',{request,...(restore?{data}:{})});setTimeout(()=>{if(backupPending?.request===request){backupPending=null;backupInfo('Le jeu ne confirme pas la sauvegarde.')}},60000)}catch(e){backupPending=null;backupInfo(e.message||'Sauvegarde indisponible')}}
 async function finishBackup(d){if(!backupPending||d.request!==backupPending.request)return;const p=backupPending;backupPending=null;if(!d.ok)return backupInfo(d.message||'Action annulée');if(p.restore)return backupInfo(d.message||'Sauvegarde restaurée');const data=d.data;if(!data||typeof data!=='object'||Array.isArray(data)||Object.entries(data).some(([k,v])=>typeof k!=='string'||typeof v!=='string')||JSON.stringify(data).length>300000)return backupInfo('Données de sauvegarde invalides');save('math.v71.native.'+(p.uid||'guest')+'.'+p.game,data);if(p.uid){try{if(await cloudUser()!==p.uid)throw Error('Compte changé');const {error}=await db.from('math_v71_saves').upsert({user_id:p.uid,game:p.game,snapshot:data,updated_at:new Date().toISOString()},{onConflict:'user_id,game'});if(error)throw error;return backupInfo('Sauvegarde locale et cloud enregistrée.')}catch(e){return backupInfo('Sauvegarde locale uniquement : '+(e.message||'cloud indisponible'))}}backupInfo('Sauvegarde locale enregistrée.')}
 nativeButton.onclick=()=>nativeStart(false);restoreButton.onclick=()=>nativeStart(true);
 if(db)db.auth.onAuthStateChange(()=>setTimeout(auth,0));auth();
})();
