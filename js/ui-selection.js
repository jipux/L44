/* ===== 4. UI — rendu (construction HTML / DOM) ===== */
function esc(s){
return String(s).replace(/[&<>"']/g,function(c){
return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
});
}
function lireCfg(){
var c=document.getElementById("typeCartes");
if(!c)return;
var m=document.getElementById("modeSansAtout"),j=document.getElementById("optionJoker"),b=document.getElementById("optionBonus"),n=document.getElementById("noms");
UI.cfg.cartes=c.value;
if(m)UI.cfg.mode=m.value;UI.cfg.saNb=UI.saNb||0;
UI.cfg.saChoisi=UI.saChoisi===true;UI.cfg.plafond=UI.plafond||0;
UI.cfg.joker=nbJokerEl();
UI.cfg.bonus=!!(b&&b.getAttribute("aria-pressed")==="true");
var cbx=document.getElementById("optionCarton");UI.cfg.carton=!!(cbx&&cbx.getAttribute("aria-pressed")==="true");
UI.cfg.noms=n?n.value:"";
UI.cfg.ordre=UI.ordreSelection.slice();
memoCfg()
}
function appliquerCfg(){
var c=document.getElementById("typeCartes"),m=document.getElementById("modeSansAtout"),j=document.getElementById("optionJoker"),b=document.getElementById("optionBonus"),n=document.getElementById("noms");
if(c&&c.querySelector('option[value="'+UI.cfg.cartes+'"]'))c.value=UI.cfg.cartes;
if(m)m.value=UI.cfg.mode;UI.saNb=UI.cfg.saNb||0;
UI.saChoisi=UI.cfg.saChoisi;UI.plafond=UI.cfg.plafond||0;
if(j){j.setAttribute("aria-pressed",UI.cfg.joker?"true":"false");j.setAttribute("data-n",String(UI.cfg.joker|0))}
if(b)b.setAttribute("aria-pressed",UI.cfg.bonus?"true":"false");
var cbp=document.getElementById("optionCarton");if(cbp)cbp.setAttribute("aria-pressed",UI.cfg.carton?"true":"false");
if(n)n.value=UI.cfg.noms;
UI.ordreSelection=UI.cfg.ordre.filter(function(x,i,a){return a.indexOf(x)===i&&(typeof LISTE_JOUEURS==="undefined"||LISTE_JOUEURS.indexOf(x)>=0)});
}
function entetesSimu(html){
  var L={fr:["Joueurs","Cartes","Étages","Options"],en:["Players","Cards","Floors","Options"],"en-GB":["Players","Cards","Floors","Options"],es:["Jugadores","Cartas","Pisos","Opciones"]}[LANG]||["Players","Cards","Floors","Options"],k=0;
  return html.replace(/<span class="grp"/g,function(m){return k<4?'<span class="grp" data-lib="'+L[k++]+'"':m});
}
function prochainNumJour(){
  try{var n=new Date(),j=n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate(),c=JSON.parse(localStorage.getItem("ascCompteurJour")||"null");
  var k=(c&&c.d===j&&c.n>=1)?c.n+1:1;localStorage.setItem("ascCompteurJour",JSON.stringify({d:j,n:k}));return k}catch(e){return 1}
}
function textePartieJour(court){
  if(!S||!S.dateDebut)return "";
  var dt=new Date(S.dateDebut);if(isNaN(dt))return "";
  return ' <span class="date-partie">– '+esc(fmtD(dt,optJour("long")))+(S.numJour?(court?' \u00a0':' · ')+"#"+S.numJour:'')+'</span>';
}
function textePartieDate(){
  if(!S||!S.dateDebut)return "";
  var d=new Date(S.dateDebut);
  return fmtD(d,optJour("long"))+(S.numJour?"\u00a0#"+S.numJour:"")+" ("+fmtD(d,{hour:"2-digit",minute:"2-digit"})+")";
}
function majTitre(){
  soustitre.textContent="";
}
function visuelParis(n,somme,sousPari){
var t="",k,deuxLignes=n>5;
var normaux=[],vertes=[];
for(k=0;k<n;k++){
normaux.push('<span class="'+(k<somme?"vis-bleu":(sousPari?"vis-rouge":""))+'">'+(k%2?"¡":"!")+'</span>');
}
if(somme>n)for(k=n;k<somme;k++)vertes.push('<span class="vis-vert">'+(k%2?"¡":"!")+'</span>');
t+=normaux.join('');
if(vertes.length)t+='<span class="allumettes-ecart">'+vertes.join('')+'</span>';
return t;
}
function visuelPlis(n,somme){
var t="",k;
for(k=0;k<n;k++){
t+='<span class="'+(k<somme?"vis-bleu":"")+'">'+(k%2?"▧":"▨")+'</span>';
}
if(somme>n)for(k=n;k<somme;k++){
t+='<span class="vis-bleu">'+(k%2?"▧":"▨")+'</span>';
}
return t;
}
function sommeChamps(prefixe,n,nbCartes){
var s=0,k,raw,v;
for(k=0;k<n;k++){
raw=(document.getElementById(prefixe+k)||{}).value;
if(raw===""||raw===undefined)continue;
v=parseInt(raw,10);
if(isNaN(v)||v<0||v>nbCartes)continue;
s+=v;
}
return s;
}
function iconeSA(mode,sansRepere){
var st=' fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
var sb=' fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"';
var cx=sansRepere?12:8.5,cy=sansRepere?12:11;
var carte='<rect x="'+(sansRepere?5:2.5)+'" y="2.5" width="'+(sansRepere?14:12)+'" height="'+(sansRepere?19:17)+'" rx="2.2"'+st+'/>';
var r=sansRepere?4.2:3.4,d=r*0.8;
var vide='<circle class="ic-sa" cx="'+cx+'" cy="'+cy+'" r="'+r+'"'+st+'/><path class="ic-sa" d="M'+(cx-d)+' '+(cy+d)+'L'+(cx+d)+' '+(cy-d)+'"'+st+'/>';
var fond='<circle class="ic-sa-f" cx="'+cx+'" cy="'+cy+'" r="'+r+'"'+st+'/>';
if(sansRepere&&mode==="auto")vide=fond+'<path class="ic-sa" d="M'+(cx-d)+' '+(cy+d)+'L'+(cx+d)+' '+(cy-d)+'"'+st+'/>';
else if(sansRepere&&mode==="perso")vide=fond+'<path class="ic-sa" d="M'+(cx+r*.7071)+' '+(cy-r*.7071)+'A'+r+' '+r+' 0 0 0 '+(cx-r*.7071)+' '+(cy+r*.7071)+'Z"'+st+'/><path class="ic-sa" d="M'+(cx-d)+' '+(cy+d)+'L'+(cx+d)+' '+(cy-d)+'"'+st+'/>';
var rep='';
if(!sansRepere){
var m=mode==="none"?'<ellipse cx="19" cy="19" rx="1.5" ry="2.6"'+sb+'/>':((mode==="each"||mode==="perso")?'<path d="M19 16.8V21.2M16.9 17.9L21.1 20.1M21.1 17.9L16.9 20.1"'+sb+'/>':'<path d="M18 17.4L19.2 16.4V21.6"'+sb+'/>');
rep='<circle cx="19" cy="19" r="4.6"'+sb+'/>'+m;
}
return '<svg class="ico-svg" viewBox="0 0 24 24" width="22" height="22" focusable="false">'+carte+vide+rep+'</svg>';
}
function majOptionsChoisies(){
var selCartes=document.getElementById("typeCartes");
var selSans=document.getElementById("modeSansAtout");
var joker=document.getElementById("optionJoker");
var labCartes=selCartes?selCartes.closest(".option-icone"):null;
var labSans=selSans?selSans.closest(".option-icone"):null;
var labJoker=joker?joker.closest(".option-cellule-joker"):null;
var icoSA=document.getElementById("icoSA");
if(icoSA&&selSans)icoSA.innerHTML=iconeSA(selSans.value);
if(labCartes)labCartes.classList.toggle("est-choisi",!!selCartes&&selCartes.value!=="32");
if(labSans)labSans.classList.toggle("est-choisi",!!selSans&&(selSans.value!=="auto"||UI.saChoisi===true));
if(labJoker)labJoker.classList.toggle("est-choisi",!!joker&&joker.getAttribute("aria-pressed")==="true");
var bonus=document.getElementById("optionBonus"),labBonus=bonus?bonus.closest(".option-cellule-joker"):null;
if(labBonus)labBonus.classList.toggle("est-choisi",bonus.getAttribute("aria-pressed")==="true");
var carton=document.getElementById("optionCarton"),labCarton=carton?carton.closest(".option-cellule-joker"):null;
if(labCarton)labCarton.classList.toggle("est-choisi",carton.getAttribute("aria-pressed")==="true");
}
function indiquerVide(){
var h='<p class="info-vide" role="status">'+TR("empty.table",{menu:TR("nav.jeu")})+'</p>';
var t=app.querySelector("table");
if(t)t.insertAdjacentHTML("afterend",h);else app.insertAdjacentHTML("beforeend",h);
}
function syncSaisieDraft(){
try{
if(!S||!S.joueurs||S.joueurs.length<3)return;
if(UI.screen!=="partie"&&UItab!=="saisie")return;
// Ne pas resynchroniser si les champs de saisie ne sont pas affichés
if(!document.getElementById("a0")&&!document.getElementById("p0"))return;
var tour=S.tours?S.tours.length:0;
if(UI.saisieTour===undefined||UI.saisieTour===null)UI.saisieTour=tour;
// Nouveau tour : ne pas réinjecter d'anciennes valeurs
if(UI.saisieTour!==tour){
UI.saisieTour=tour;
if(S.phase==="paris"){S.paris=[];S.plis=[]}
return;
}
var meta=typeof gameMeta==="function"?gameMeta():null;
var n=meta&&meta.n?meta.n:S.joueurs.length;
var k,inp,raw,v;
if(S.phase==="paris"){
if(!Array.isArray(S.paris))S.paris=[];
for(k=0;k<n;k++){
inp=document.getElementById("a"+k);
if(!inp)continue;
raw=String(inp.value||"");
if(raw===""){S.paris[k]="";continue}
v=parseInt(raw,10);
S.paris[k]=isNaN(v)?raw:v;
}
}else if(S.phase==="plis"){
if(!Array.isArray(S.plis))S.plis=[];
for(k=0;k<n;k++){
inp=document.getElementById("p"+k);
if(!inp)continue;
raw=String(inp.value||"");
if(raw===""){S.plis[k]="";continue}
v=parseInt(raw,10);
S.plis[k]=isNaN(v)?raw:v;
}
}
}catch(e){}
}
function setApp(h){if(app._h===h&&app.firstChild)return;app.innerHTML=h;app._h=h}
function setSimu(el,h){if(el._h===h&&el.firstChild)return false;el.innerHTML=h;el._h=h;return true}
function safeRender(opts){
try{
var skip=opts&&opts.skipSync;
if(!skip){syncSaisieDraft();try{save()}catch(e){}}
render();
}catch(err){
console.error(err);
app._h=null;app.innerHTML='<p class="err">'+TR("err.render")+'</p><div class="btns"><button type="button" id="forceNew">'+TR("btn.newGame")+'</button></div>';
}
}
function render(){
render0();

}
function render0(){
lireCfg();
majTitre();
requestAnimationFrame(majOptionsChoisies);
if(!S.joueurs||S.joueurs.length<3){
UI.screen="selection";
if(UItab==="aide"){viewAide();majNav();return}
if(UItab==="reglages"){viewReglages();majNav();return}
if(UI.navManuel&&UItab==="resultats"){viewResultats();indiquerVide();majNav();return}
if(UI.navManuel&&UItab==="saisie"){viewPartie();indiquerVide();majNav();return}
UItab="config";
viewSelection();majNav();return;
}
UI.screen="partie";
if(UItab==="config"){viewSelection();majNav();return}
if(UItab==="resultats"){viewResultats();majNav();return}
if(UItab==="aide"){viewAide();majNav();return}
if(UItab==="reglages"){viewReglages();majNav();return}
viewPartie();majNav();
}
function partieActive(){try{if(!partieEnCours())return false;var m=gameMeta();return !(m&&m.nbTours>0&&S.tours&&S.tours.length>=m.nbTours)}catch(e){return false}}
function majNav(){
document.body.setAttribute("data-page",UItab);var pa=partieActive();
var boutons=document.querySelectorAll(".app-nav button");
for(var i=0;i<boutons.length;i++){
var b=boutons[i],tab=b.getAttribute("data-tab");
b.classList.toggle("active",tab===UItab);if(tab==="saisie")b.classList.toggle("encours",pa);
b.setAttribute("aria-current",tab===UItab?"page":"false");
}
/* Thème page/rubriques géré globalement par appliquerTheme() */
if(typeof appliquerTheme==="function")appliquerTheme();
}
/* ---------- SELECTION ---------- */
function majReinit(){
var b=document.querySelector(".reinit-btn");if(!b)return;
function v(id){var e=document.getElementById(id);return e?e.value:""}
function p(id){var e=document.getElementById(id);return !!(e&&e.getAttribute("aria-pressed")==="true")}
var a=UI.ordreSelection.length>0||v("typeCartes")!=="32"||v("modeSansAtout")!=="auto"||(UI.plafond>0)||p("optionJoker")||p("optionBonus")||p("optionCarton")||v("noms")!=="";
b.classList.toggle("actif",a);
}
function compacterCartes(){
var s=document.getElementById("typeCartes");if(!s||s._cc)return;s._cc=1;
var o=s.options,i;
for(i=0;i<o.length;i++)o[i].setAttribute("data-long",o[i].text);
function court(){for(var k=0;k<o.length;k++)o[k].text=o[k].value}
function long(){for(var k=0;k<o.length;k++)o[k].text=o[k].getAttribute("data-long")}
court();
s.addEventListener("mousedown",long);
s.addEventListener("touchstart",long,{passive:true});
s.addEventListener("focus",long);
s.addEventListener("keydown",long);
s.addEventListener("change",court);
s.addEventListener("blur",court);
}
function deplacerBoutonsSim(){
var t=document.getElementById("simTitre"),bl=document.querySelector(".bloc-simulation");
if(!t||!bl||t.parentNode.classList.contains("sim-titre-ligne"))return;
var bs=["load-game","open-gains","reinit-selection"].map(function(a){return bl.querySelector('button[data-action="'+a+'"]')}).filter(Boolean);
if(!bs.length)return;
var w=document.createElement("div");w.className="sim-titre-ligne";
var g=document.createElement("div");g.className="btns-grille";
t.parentNode.insertBefore(w,t);w.appendChild(t);w.appendChild(g);
bs.forEach(function(x){g.appendChild(x)});
}
function viewSelection(){
var parts=[];
parts.push(blocInfosPartie(gameMeta(),true,undefined,undefined,true));
parts.push('<div class="bloc-simulation">');
parts.push('<h2 id="simTitre" class="bloc-simulation-titre">'+TR("sim.titre")+'</h2>');
parts.push('<div id="simuEtages" class="selected-count" aria-live="polite"></div>');
parts.push('<div class="joueurs-selectionnes" id="joueursSelectionnes" role="list" aria-labelledby="selTitre"></div>');
parts.push('<div class="options-ligne">');
parts.push('<label class="option-compacte option-icone option-cartes" style="display:none" title="'+TR("cfg.jeu")+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg" viewBox="0 0 24 24" width="22" height="22" focusable="false"><rect x="5" y="3.5" width="10" height="14" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="9" y="6.5" width="10" height="14" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></span><select id="typeCartes" name="typeCartes" aria-label="'+TR("cfg.cards.aria")+'">');
for(var i=0;i<OPTIONS_CARTES.length;i++){
var o=OPTIONS_CARTES[i];
parts.push('<option value="'+o[0]+'"'+(o[0]===32?' selected':'')+'>'+TR("cards."+o[0])+'</option>');
}
parts.push('</select></label>');
parts.push('<label class="option-compacte option-icone" style="display:none" title="'+TR("cfg.sa")+'"><span class="ico-btn" id="icoSA" aria-hidden="true"></span><select id="modeSansAtout" name="modeSansAtout" aria-label="'+TR("cfg.sa.aria")+'">');
parts.push('<option value="auto" title="'+TR("cfg.sa.auto")+'">1</option>');
parts.push('<option value="none" title="'+TR("cfg.sa.none")+'">0</option>');
parts.push('<option value="each" title="'+TR("cfg.sa.each")+'">*</option>');
parts.push('<option value="perso" title="'+TR("cfg.sa.perso")+'">#</option>');
parts.push('</select></label>');
parts.push('<button type="button" class="sec charger-btn" data-action="load-game" title="'+esc(TR("load.game"))+'" aria-label="'+esc(TR("load.game"))+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg" viewBox="0 0 24 24" width="22" height="22" focusable="false" aria-hidden="true"><path d="M3.5 7A1.5 1.5 0 0 1 5 5.5h4l2 2.5h8A1.5 1.5 0 0 1 20.5 9.5V17.5A1.5 1.5 0 0 1 19 19H5A1.5 1.5 0 0 1 3.5 17.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg></span></button>');
parts.push('<button type="button" class="sec gains-btn'+(JSON.stringify(normGains(GAINS))!==JSON.stringify(GAINS_DEF)?' actif':'')+'" data-action="open-gains" title="'+TR("set.gains")+'" aria-label="'+TR("set.gains")+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg ico-gear" viewBox="0 0 24 24" width="22" height="22" focusable="false" aria-hidden="true"><path d="M10.08 5.06 L10.33 2.55 L13.67 2.55 L13.92 5.06 L15.55 5.73 L17.51 4.14 L19.86 6.49 L18.27 8.45 L18.94 10.08 L21.45 10.33 L21.45 13.67 L18.94 13.92 L18.27 15.55 L19.86 17.51 L17.51 19.86 L15.55 18.27 L13.92 18.94 L13.67 21.45 L10.33 21.45 L10.08 18.94 L8.45 18.27 L6.49 19.86 L4.14 17.51 L5.73 15.55 L5.06 13.92 L2.55 13.67 L2.55 10.33 L5.06 10.08 L5.73 8.45 L4.14 6.49 L6.49 4.14 L8.45 5.73Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span></button>');
parts.push('<button type="button" class="sec reinit-btn" data-action="reinit-selection" title="'+TR("cfg.reinit")+'" aria-label="'+TR("cfg.reinit")+'"><span class="ico-btn" aria-hidden="true">↺</span></button>');
parts.push('');
parts.push('</div>');
parts.push('<div class="options-bonus" style="display:none" aria-hidden="true">');
parts.push('<label class="option-cellule-joker option-bonus-txt" title="'+TR("cfg.joker")+'"><button type="button" id="optionJoker" class="option-toggle" data-action="toggle-joker" aria-label="'+TR("cfg.joker.aria")+'" aria-pressed="false" tabindex="-1"></button></label>');
parts.push('<label class="option-cellule-joker option-bonus-txt" title="'+TR("cfg.bonus")+'"><button type="button" id="optionBonus" class="option-toggle" data-action="toggle-bonus" aria-label="'+TR("cfg.bonus.aria")+'" aria-pressed="false" tabindex="-1"></button></label>');
parts.push('<label class="option-cellule-joker option-bonus-txt" title="'+TR("cfg.carton")+'"><button type="button" id="optionCarton" class="option-toggle" data-action="toggle-carton" aria-label="'+TR("cfg.carton.aria")+'" aria-pressed="false" tabindex="-1"></button></label>');
parts.push('</div>');
parts.push('</div>');
parts.push('<div class="bloc-simulation bloc-joueurs">');
parts.push('<h2 id="selTitre" role="button" tabindex="0" aria-expanded="true" aria-controls="listeJoueurs"><span class="ico-h" aria-hidden="true"><svg class="ico-svg ico-users" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><circle cx="9" cy="8.2" r="3.1" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.6 19.4c.8-3.2 2.9-4.8 5.4-4.8s4.6 1.6 5.4 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M16.2 5.7a3 3 0 0 1 0 5.6M17.6 14.9c2 .5 3.2 2 3.7 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span> '+TR("cfg.select")+'<span class="ico-h fleche-bas" aria-hidden="true" style="margin-left:6px"><svg class="ico-svg" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="btn-l44 btn-rond" data-action="restaurer-base" role="button" tabindex="0" aria-label="'+TR("sel.restorebase")+'" title="'+TR("sel.restorebase")+'"><b>L44</b></span><span class="btn-l44 btn-l4l btn-rond" data-action="restaurer-l4l" role="button" tabindex="0" aria-label="Ajouter la liste L4L" title="Ajouter la liste L4L"><b>L4L</b></span><span class="ajout-plus btn-rond" data-action="toggle-ajout" role="button" tabindex="0" aria-expanded="false" aria-controls="ajoutBas" aria-label="'+TR("cfg.add.aria")+'"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></span><span class="desel-tout btn-rond" data-action="vider-liste" role="button" tabindex="0" aria-label="'+TR("sel.clearlist")+'" title="'+TR("sel.clearlist")+'"><svg viewBox="0 0 24 24" width="16" height="16" focusable="false" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="#d32f2f" stroke-width="2.6" stroke-linecap="round"/></svg></span><span class="liste-chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M12 4v15M6 13l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></span></h2>');
parts.push('<div class="ajout-bas" id="ajoutBas"><div class="ajout-joueur"><input id="noms" name="noms" placeholder="'+TR("cfg.add.placeholder")+'" autocomplete="off" aria-label="'+TR("cfg.add.name")+'"><button type="button" class="sec" data-action="ajouter-joueur" aria-label="'+TR("cfg.add.aria")+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg ico-user-plus" viewBox="0 0 24 24" width="26" height="26" focusable="false"><circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.8 18.5c0-2.9 2.3-5.2 5.2-5.2s5.2 2.3 5.2 5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M17.5 10.5v6M14.5 13.5h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span></button></div><div class="ajout-joueur"><label for="importJoueurs" class="file-label" id="importJoueursLabel">'+TR("cfg.import")+'</label><input type="file" id="importJoueurs" accept=".txt,.csv,text/plain,text/csv" aria-label="'+TR("cfg.import")+'" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0" onchange="majLibelleImport(this)"><button type="button" class="sec" data-action="importer-joueurs" aria-label="'+TR("cfg.import.btn")+'" style="min-height:44px"><span class="ico-btn ico-btn-duo" aria-hidden="true"><svg class="ico-svg ico-import-file" viewBox="0 0 24 24" width="30" height="30" focusable="false"><path d="M14 3.5H7.5A1.5 1.5 0 0 0 6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V7.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 3.5V7.5H18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.5 11.5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M9.3 14.3l2.2 2.2 2.2-2.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="ico-svg ico-users-plus" viewBox="0 0 24 24" width="30" height="30" focusable="false"><circle cx="7.8" cy="7.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M2.8 18c0-2.6 2.1-4.6 5-4.6s5 2 5 4.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="14.8" cy="8.2" r="2.1" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12.7 13.5c1.4-.6 3-.4 4.2.5 1.1.9 1.7 2.2 1.7 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M20.4 9.9v4.2M18.3 12h4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span></button></div></div>');
parts.push('<div class="joueurs-liste" id="listeJoueurs" role="group" aria-labelledby="selTitre"></div>');
parts.push('</div>');
setApp(parts.join(""));
deplacerBoutonsSim();
compacterCartes();
var nmI=document.getElementById("noms");if(nmI&&!nmI._mr){nmI._mr=1;nmI.addEventListener("input",majReinit)}
appliquerCfg();
// Restaurer la sélection depuis la partie en cours si la sélection est vide
if((!UI.ordreSelection||UI.ordreSelection.length===0)&&S&&S.joueurs&&S.joueurs.length>=3){
UI.ordreSelection=S.joueurs.slice();
for(var ri=0;ri<S.joueurs.length;ri++){
if(LISTE_JOUEURS.indexOf(S.joueurs[ri])<0)LISTE_JOUEURS.push(S.joueurs[ri]);
}
}
UI.dragNom=null;
updateSelectionLists();
updateSimu();
majOptionsChoisies();
}
function updateSelectionLists(){
var dispo=LISTE_JOUEURS.filter(function(nom){return UI.ordreSelection.indexOf(nom)<0});
var h=[],i,nom;
for(i=0;i<dispo.length;i++){
nom=dispo[i];
h.push('<button type="button" class="joueur-puce" data-action="toggle-joueur" data-nom="'+esc(nom)+'" aria-label="'+TR("cfg.pick",{nom:esc(nom)})+'">'+esc(nom)+'</button>');
}
var liste=document.getElementById("listeJoueurs");
if(liste)liste.innerHTML=h.join("");
var bdg=document.getElementById("listeBadge");if(bdg)bdg.textContent=UI.ordreSelection.length+"/"+LISTE_JOUEURS.length;var dtl=document.querySelector("#selTitre .desel-tout");if(dtl){var nVide=LISTE_JOUEURS.some(function(n){return UI.ordreSelection.indexOf(n)<0});dtl.classList.toggle("inactif",!nVide);dtl.setAttribute("aria-disabled",nVide?"false":"true")}var rb4l=document.querySelector("#selTitre .btn-l4l");if(rb4l){var m4=LISTE_L4L.some(function(n){return LISTE_JOUEURS.indexOf(n)<0});rb4l.classList.toggle("inactif",!m4);rb4l.setAttribute("aria-disabled",m4?"false":"true")}var rb44=document.querySelector("#selTitre .btn-l44");if(rb44){var manque=LISTE_BASE.some(function(n){return LISTE_JOUEURS.indexOf(n)<0});rb44.classList.toggle("inactif",!manque);rb44.setAttribute("aria-disabled",manque?"false":"true")}
var stt=document.getElementById("selTitre");if(stt)stt.setAttribute("aria-expanded",document.body.classList.contains("liste-pliee")?"false":"true");
var hs=[];
if(!UI.ordreSelection.length){
hs.push('<span class="small">'+TR("cfg.none")+'</span>');
}else{
for(i=0;i<UI.ordreSelection.length;i++){
nom=UI.ordreSelection[i];
hs.push('<span class="sel-joueur'+(i===0?' sel-joueur-premier':'')+'" role="listitem" data-nom="'+esc(nom)+'" aria-label="'+TR("cfg.player",{i:i+1,nom:esc(nom)})+''+(i===0?TR("cfg.firstDealer"):'')+(UI.ordreSelection.length>=3&&i===UI.ordreSelection.length-2?" ("+TR("role.cuts")+")":'')+(UI.ordreSelection.length>=3&&i===UI.ordreSelection.length-1?" ("+TR("role.deals")+")":'')+'">');
hs.push('<span class="sel-nom'+(i===0?' sel-premier':'')+'">'+(i===0?'<span class="role-ico role-ico-start" title="'+TR("role.starts")+'" aria-label="'+TR("role.starts")+'"><svg class="ico-svg" viewBox="0 0 24 24" width="16" height="16" focusable="false" aria-hidden="true"><path d="M7 4.5 L19 12 L7 19.5 Z" fill="none" stroke="#66bb6a" stroke-width="2.2" stroke-linejoin="round"/></svg></span>':'')+esc(nom)+'</span>');
var roles="";
if(roles)hs.push('<span class="sel-roles">'+roles+'</span>');
hs.push('<span class="sel-actions">');
hs.push('<button type="button" class="ordre-btn" data-action="move" data-dir="-1" data-nom="'+esc(nom)+'" aria-label="'+TR("cfg.up",{nom:esc(nom)})+'" '+(i===0?"disabled":"")+'>▲</button>');
hs.push('<button type="button" class="ordre-btn" data-action="move" data-dir="1" data-nom="'+esc(nom)+'" aria-label="'+TR("cfg.down",{nom:esc(nom)})+'" '+(i===UI.ordreSelection.length-1?"disabled":"")+'>▼</button>');
hs.push('<button type="button" class="retirer" data-action="remove" data-nom="'+esc(nom)+'" aria-label="'+TR("cfg.remove",{nom:esc(nom)})+'">×</button>');
hs.push('</span>');
hs.push('</span>');
}
}
var sel=document.getElementById("joueursSelectionnes");
if(sel){
sel.innerHTML=hs.join("");
var nS=UI.ordreSelection.length;
sel.classList.toggle("sel-anneau",nS>0);
if(nS>0){
var puces=[].slice.call(sel.querySelectorAll(".sel-joueur")),w;
sel.innerHTML="";
var sens=(UI.cfg&&UI.cfg.sens===-1)?-1:1;var centreSvg=(sens<0?'<svg class="ico-svg" viewBox="0 0 24 24" width="28" height="28" focusable="false" aria-hidden="true"><path d="M5.5 6.8 V13 A7 7 0 0 0 12.5 20 A7 7 0 0 0 19.5 13 V12 A7 7 0 0 0 12.5 5 H11 M14 2.5 L11 5 L14 7.5" fill="none" stroke="#facc15" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.17 2.48Q2.7 1.6 3.70 1.60L7.30 1.60Q8.3 1.6 7.83 2.48L5.97 5.92Q5.5 6.8 5.03 5.92Z" fill="none" stroke="#66bb6a" stroke-width="1" stroke-linejoin="round"/></svg>':'<svg class="ico-svg" viewBox="0 0 24 24" width="28" height="28" focusable="false" aria-hidden="true"><path d="M8.4 5 H12.5 A7 7 0 0 1 19.5 12 V13 A7 7 0 0 1 12.5 20 A7 7 0 0 1 5.5 13 M3 16 L5.5 13 L8 16" fill="none" stroke="#facc15" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.20 3.20Q3.2 2.2 4.08 2.67L7.52 4.53Q8.4 5 7.52 5.47L4.08 7.33Q3.2 7.8 3.20 6.80Z" fill="none" stroke="#66bb6a" stroke-width="1" stroke-linejoin="round"/></svg>');
function nbCentre(){return '<span class="centre-nb" aria-hidden="true">'+UI.ordreSelection.length+"</span>"}
function poser(p,r0,c0){p.style.gridRow=r0;p.style.gridColumn=c0;sel.appendChild(p)}
function centre(r0,c0){var z=document.createElement("button");z.type="button";z.className="anneau-centre"+(sens<0?" anti":"");z.setAttribute("data-action","inverser-sens");z.setAttribute("aria-label",TR("cfg.sens"));z.title=TR("cfg.sens");z.style.gridRow=r0;z.style.gridColumn=c0;z.innerHTML=centreSvg+nbCentre();sel.appendChild(z)}
if(nS<=2){
sel.style.gridTemplateColumns="repeat("+nS+",minmax(0,1fr))";
sel.style.gridTemplateRows="";sel.style.gridAutoRows="";
for(var u=0;u<nS;u++)poser(puces[u],"1",String(u+1));
}else if(nS===3){
sel.style.gridTemplateColumns="minmax(0,1fr) minmax(0,1fr)";
sel.style.gridTemplateRows="";sel.style.gridAutoRows="minmax(52px,auto)";
poser(puces[0],"1","1 / span 2");
poser(puces[sens<0?2:1],"3","1");puces[sens<0?2:1].style.justifySelf="center";
poser(puces[sens<0?1:2],"3","2");puces[sens<0?1:2].style.justifySelf="center";
centre("2","1 / span 2");
}else if(nS===4){
/* Côte à côte sur lignes 1 et 3 (50 % chacune) ; bouton sens seul sur ligne 2 */
sel.style.gridTemplateColumns="minmax(0,1fr) minmax(0,1fr)";
sel.style.gridTemplateRows="";sel.style.gridAutoRows="minmax(52px,auto)";
poser(puces[0],"1","1");puces[0].style.justifySelf="center";
poser(puces[sens<0?3:1],"1","2");puces[sens<0?3:1].style.justifySelf="center";
poser(puces[2],"3","2");puces[2].style.justifySelf="center";
poser(puces[sens<0?1:3],"3","1");puces[sens<0?1:3].style.justifySelf="center";
centre("2","1 / span 2");
}else{
var nT=Math.min(3,Math.ceil((nS-2)/2)),nB=Math.min(3,nS-2-nT);if((nS-nT-nB)%2===1&&nB>1)nB--;var nRest=nS-nT-nB,nR=Math.ceil(nRest/2),nL=nRest-nR,H=Math.max(nR,nL,1),ordP=sens<0?[puces[0]].concat(puces.slice(1).reverse()):puces,qi=0,k0;
function pl2(p,r0,c0,coupe,rap){if(coupe)p.classList.add("nom-coupe");if(rap){p.style.justifySelf=c0<3?"end":(c0>3?"start":"center");if(c0===3&&rap>1){p.style.justifySelf="stretch";p.style.width="100%"}}p.style.gridRow=r0+" / span 2";p.style.gridColumn=c0+" / span 2";sel.appendChild(p)}
sel.style.gridTemplateColumns="repeat(6,minmax(0,1fr))";
sel.style.gridTemplateRows="repeat("+(2*H+4)+",minmax(24px,auto))";
sel.style.gridAutoRows="";
for(k0=0;k0<nT;k0++){var pp=ordP[qi++];pl2(pp,1,(4-nT)+2*k0,nT===3,(nS===5&&nT===2)?0:nT);if(nS===5&&nT===2)pp.style.justifySelf=k0===0?"start":"end"}
for(k0=0;k0<nR;k0++)pl2(ordP[qi++],3+(H-nR)+2*k0,5,false);
for(k0=0;k0<nB;k0++)pl2(ordP[qi++],2*H+3,(4-nB)+2*(nB-1-k0),nB===3,nB);
for(k0=0;k0<nL;k0++)pl2(ordP[qi++],3+(H-nL)+2*(nL-1-k0),1,false);
w=document.createElement("button");w.type="button";w.className="anneau-centre"+(sens<0?" anti":"");w.setAttribute("data-action","inverser-sens");w.setAttribute("aria-label",TR("cfg.sens"));w.title=TR("cfg.sens");
w.style.gridColumn="3 / span 2";w.style.gridRow="3 / span "+(2*H);
w.innerHTML=centreSvg+nbCentre();sel.appendChild(w);
}
}
}
var sz=document.getElementById("joueursSelectionnes");if(sz){var ob=sz.querySelector(".desel-sel");if(ob)ob.parentNode.removeChild(ob);if(UI.ordreSelection.length>0){var bz=document.createElement("button");bz.type="button";bz.className="desel-sel btn-rond";bz.setAttribute("data-action","desel-sel");bz.setAttribute("aria-label",TR("sel.clear"));bz.title=TR("sel.clear");bz.innerHTML='<svg viewBox="0 0 24 24" width="14" height="14" focusable="false" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';sz.appendChild(bz)}}
updateSimu();
}
function boutonBonusIco(act,key,ic,v,id){
var e=document.getElementById(id),o=!!(e&&e.getAttribute("aria-pressed")==="true");
return '<button type="button" class="bonus-ico" data-action="'+act+'"'+(o?'':' data-off="1"')+' aria-pressed="'+o+'" aria-label="'+esc(TR(key+".aria"))+'" title="'+esc(TR(key))+'"><span class="col">'+ic+'<span class="cv">'+v+'</span></span></button>';
}
function plafondE0(){
var n=UI.ordreSelection.length;if(n<3)return 0;
var sel=document.getElementById("typeCartes"),jk=document.getElementById("optionJoker"),md=document.getElementById("modeSansAtout");
var C=(sel?parseInt(sel.value,10):32)+nbJokerEl();
var m=Math.floor((C-1)/n);if(m<1)return 0;
return Math.floor(C/n);
}
function boutonPlafondIco(e){
var e0=plafondE0(),cap=UI.plafond||0,act=cap>0&&cap<e0;
return '<button type="button" class="bonus-ico" data-action="cycle-plafond" aria-pressed="'+act+'" aria-label="'+esc(TR("cfg.plafond.aria"))+'" title="'+esc(TR("cfg.plafond")+" : "+e)+'"><span class="col">'+IC_ETAGE+'<span class="cv">'+e+'</span></span></button>';
}
function boutonCartesIco(C){
return '<button type="button" class="bonus-ico" data-action="cycle-cartes" aria-pressed="'+(C!==32)+'" aria-label="'+esc(TR("cfg.cards.aria"))+'" title="'+esc(TR("cards."+C))+'"><span class="col">'+icoCarte()+'<span class="cv">'+C+'</span></span></button>';
}
function saKSim(n){return Math.min(Math.max(2,UI.saNb||2),Math.max(2,n-1))}
function boutonSAIco(){
var s=document.getElementById("modeSansAtout"),m=s?s.value:"auto";
var v=m==="each"?String(UI.ordreSelection.length):(m==="perso"?String(saKSim(UI.ordreSelection.length)):(m==="none"?"0":"1")),o=m!=="auto"||UI.saChoisi===true;
return '<button type="button" class="bonus-ico" data-action="cycle-sa"'+(v==="0"?' data-off="1"':'')+' aria-pressed="'+o+'" aria-label="'+esc(TR("cfg.sa.aria"))+'" title="'+esc(TR("cfg.sa")+" : "+TR("cfg.sa."+m))+'"><span class="col">'+icoSAinfo(m)+'<span class="cv">'+v+'</span></span></button>';
}
function boutonJokerIco(){var n=nbJokerEl();var ico=(n>=2&&typeof IC_JOKER2!=="undefined")?IC_JOKER2:IC_JOKER;return boutonBonusIco("toggle-joker","cfg.joker",ico,"+"+n,"optionJoker")}
function boutonsBonusSimu(avecJoker){
return (avecJoker?'<span class="grp">'+boutonJokerIco()+'</span><span class="grp">'+boutonSAIco()+'</span>':"")+'<span class="grp">'+boutonBonusIco("toggle-bonus","cfg.bonus",IC_BONUS,"+"+((GAINS&&GAINS.bonus)||1),"optionBonus")+boutonBonusIco("toggle-carton","cfg.carton",IC_CARTON,libCarton((GAINS&&GAINS.carton)||1),"optionCarton")+'</span>';
}
function updateSimu(){
var el=document.getElementById("simuEtages");
if(!el)return;
lireCfg();
majReinit();
var n=UI.ordreSelection.length;
var sel=document.getElementById("typeCartes");
var C=sel?parseInt(sel.value,10):32;
var Caff=C;
C=C+nbJokerEl();
var cleP=n+"|"+C;if(UI.cleP!==undefined&&UI.cleP!==cleP&&UI.plafond){UI.plafond=0;lireCfg()}UI.cleP=cleP;
var blocSim=el.closest?el.closest(".bloc-simulation"):null;
if(blocSim)blocSim.classList.toggle("pret",n>=3);
if(n<3){var sh0='<div class="simu-tours simu-resultat" style="flex-wrap:wrap"><div class="simu-detail"><div class="ico-ligne bonus-ligne" role="group">'+boutonsBonusSimu(true)+'</div></div>'+'<div class="demarrer-ligne"><button type="button" id="go" class="btn-commencer logo-btn" data-action="start" disabled aria-disabled="true" title="'+TR("cfg.play")+'" aria-label="'+TR("cfg.play")+'">'+logoBtn(TR("cfg.play"))+'</button></div><p class="ordre-hint" style="flex:0 0 100%;margin:0;text-align:center">'+TR("cfg.min3")+'</p></div>';setSimu(el,sh0);return}
var m=Math.floor((C-1)/n);
var modeEl=document.getElementById("modeSansAtout");
var mode=modeEl?modeEl.value:"auto";
var sa=(mode==="each"||mode==="perso")?"each":(mode==="auto"?"one":"none");
var nbSAs=mode==="perso"?saKSim(n):n;
var saSize=Math.floor(C/n);
if(sa==="none")m=saSize;
var e0Simu=(sa==="none"?m:saSize),capSimu=UI.plafond||0,plafAct=capSimu>0&&capSimu<e0Simu;
if(plafAct){m=Math.min(m,capSimu);saSize=Math.min(saSize,capSimu)}
var meta={n:n,C:C,m:m,sa:sa,saSize:saSize,nbTours:0};
if(m>0){
if(sa==="none")meta.nbTours=2*m-1;
else if(sa==="each")meta.nbTours=m+nbSAs+saSize-1;
else meta.nbTours=m+saSize;
}
var nJok=nbJokerEl();var avecJoker=nJok>0;
var bonusEl=document.getElementById("optionBonus");
var avecBonus=!!(bonusEl&&bonusEl.getAttribute("aria-pressed")==="true");
var cartonEl=document.getElementById("optionCarton");
var avecCarton=!!(cartonEl&&cartonEl.getAttribute("aria-pressed")==="true");
var h='<div class="simu-tours simu-resultat">';
var extraSim=0;
var txtSimu=TR("simu.base",{n:n,C:Caff})+(avecJoker?TR("simu.avecJoker")+(nJok>1?" ×"+nJok:""):TR("simu.sansJoker"))+(avecBonus?TR("simu.bonus"):"")+(avecCarton?TR("simu.carton"):"")+(sa==="none"?'':TR("simu.sep1")+TRN("simu.saTours",(sa==="each"?nbSAs:1)+extraSim))+TR("simu.sep2")+TRN("simu.etages",(sa==="none"?m:saSize))+(extraSim?TR("simu.extra"):'');
h+='<div class="simu-detail ico-ligne avec-entetes" role="group" style="color:#66bb6a" aria-label="'+esc(txtSimu)+'" title="'+esc(txtSimu)+'">'+entetesSimu(infoIcones(n,Caff,false,false,(sa==="none"?m:saSize),(sa==="each"?nbSAs:(sa==="none"?0:1))+extraSim,true,mode,false,GAINS.bonus,GAINS.carton,boutonJokerIco(),boutonSAIco(),boutonPlafondIco((sa==="none"?m:saSize)),boutonCartesIco(Caff))+boutonsBonusSimu(false))+'</div>';
h+='<div class="demarrer-ligne"><button type="button" id="go" class="btn-commencer logo-btn" data-action="start" title="'+TR("cfg.play")+'" aria-label="'+TR("cfg.play")+'">'+logoBtn(TR("cfg.play"))+'</button></div>';
h+='</div>';
setSimu(el,h);
}
