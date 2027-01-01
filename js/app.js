/* ---------- EVENT DELEGATION ---------- */
/* ===== 6. APP — orchestration & événements ===== */
function commencerAvec(nom){
var i=UI.ordreSelection.indexOf(nom);
if(i<=0)return;
UI.ordreSelection=UI.ordreSelection.slice(i).concat(UI.ordreSelection.slice(0,i));
updateSelectionLists();
}
function moveJoueur(nom,dir){
var i=UI.ordreSelection.indexOf(nom);
if(i<0)return;
var j=i+dir;
if(j<0||j>=UI.ordreSelection.length)return;
var tmp=UI.ordreSelection[i];UI.ordreSelection[i]=UI.ordreSelection[j];UI.ordreSelection[j]=tmp;
updateSelectionLists();
}
function askConfirm(message, onYes, okLabel){
try{
var prev=document.getElementById("ascConfirmOverlay");
if(prev&&prev.parentNode)prev.parentNode.removeChild(prev);
}catch(e){}
var ov=document.createElement("div");
ov.id="ascConfirmOverlay";
ov.className="asc-confirm-overlay";
ov.setAttribute("role","dialog");
ov.setAttribute("aria-modal","true");
var box=document.createElement("div");
box.className="asc-confirm-box";
var p=document.createElement("p");
p.textContent=message;
box.appendChild(p);
var actions=document.createElement("div");
actions.className="asc-confirm-actions";
var btnCancel=document.createElement("button");
btnCancel.type="button";
btnCancel.className="asc-confirm-cancel";
btnCancel.textContent=TR("confirm.cancel")||"Annuler";
var btnOk=document.createElement("button");
btnOk.type="button";
btnOk.className="asc-confirm-ok";
btnOk.textContent=okLabel||TR("confirm.ok")||"OK";
function close(){try{if(ov.parentNode)ov.parentNode.removeChild(ov)}catch(e){}}
btnCancel.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();close()});
btnOk.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();close();try{onYes()}catch(err){try{alert(err&&err.message?err.message:err)}catch(e2){}}});
ov.addEventListener("click",function(e){if(e.target===ov){e.preventDefault();close()}});
actions.appendChild(btnCancel);
actions.appendChild(btnOk);
box.appendChild(actions);
ov.appendChild(box);
document.body.appendChild(ov);
try{btnOk.focus()}catch(e){}
}
function startPartie(){
try{
var checks=UI.ordreSelection.slice();
// Si aucune sélection mais une partie existe, reprendre ses joueurs
if(checks.length<3&&S&&S.joueurs&&S.joueurs.length>=3){
checks=S.joueurs.slice();
UI.ordreSelection=checks.slice();
}
var nomsEl=document.getElementById("noms");
var libres=(nomsEl?nomsEl.value:"").trim().split(/\s+/).filter(Boolean);
var l=checks.concat(libres.filter(function(n){return checks.indexOf(n)<0}));
var typeEl=document.getElementById("typeCartes");
var cType=typeEl?parseInt(typeEl.value,10):parseInt(UI.cfg.cartes,10);
if(!isFinite(cType)||cType<20)cType=32;
var modeEl=document.getElementById("modeSansAtout");
var mode=modeEl?modeEl.value:(UI.cfg.mode||"auto");
if(l.length<3){alert(TR("cfg.alert.min3"));return}
function lancer(){
archiverSiTerminee();
if(nomsEl){nomsEl.value=""}
var jokEl=document.getElementById("optionJoker");
var bonEl=document.getElementById("optionBonus");
var carEl=document.getElementById("optionCarton");
var nJk=jokEl?nbJokerEl():(UI.cfg.joker|0);
var avecBonus=bonEl?(bonEl.getAttribute("aria-pressed")==="true"):!!UI.cfg.bonus;
var avecCarton=carEl?(carEl.getAttribute("aria-pressed")==="true"):!!UI.cfg.carton;
S={joueurs:l,typeCartes:cType,tours:[],parisParTour:[],plisParTour:[],phase:"paris",paris:[],plis:[],dateDebut:new Date().toISOString(),numJour:prochainNumJour(),cumuls:[],optionSansAtout:mode,nbSansAtout:UI.saNb||0,optionJoker:nJk>1?"avec2":(nJk>0?"avec":"sans"),optionBonus:!!avecBonus,optionCarton:!!avecCarton,plafond:UI.plafond||0,gains:normGains(GAINS)};UI.simBonus=null;UI.simCarton=null;
UI.ordreSelection=l.slice();
UI.saisieTour=0;
lireCfg();
UItab="saisie";
UI.navManuel=false;
memoTab()
save();
safeRender();
}
// Proposer une nouvelle partie si une partie existe déjà
if(typeof partieAEcraser==="function"?partieAEcraser():(typeof partieEnCours==="function"&&partieEnCours())){
askConfirm(TR("confirm.new"),lancer);
return;
}
lancer();
}catch(err){
try{alert(TR("err.render")+"\n"+(err&&err.message?err.message:err))}catch(e2){}
}
}
function rejouerMemePartie(){
if(!S||!S.joueurs||S.joueurs.length<3){alert(TR("cfg.alert.noPrev"));return}
archiverSiTerminee();
S={joueurs:S.joueurs.slice(),typeCartes:S.typeCartes,tours:[],parisParTour:[],plisParTour:[],phase:"paris",paris:[],plis:[],dateDebut:new Date().toISOString(),numJour:prochainNumJour(),cumuls:[],optionSansAtout:S.optionSansAtout,nbSansAtout:S.nbSansAtout||0,optionJoker:S.optionJoker,optionBonus:S.optionBonus===true,optionCarton:S.optionCarton===true,plafond:S.plafond||0,gains:normGains(GAINS)};UI.simBonus=null;UI.simCarton=null;
UItab="saisie";
memoTab()
save();
safeRender();
}
var LISTE_L4L=["Michel","Claire","Rémi","Marion","Matthew","Ludivine","Luc","Oscar","Louise","Margot","Élise","Simon","Mathilde","MarionL","Hubert","Sabine","Isabelle","Christophe","Cédric","Madeleine","Florence","Graham","Nolan","Loris","Léane","Vitali","Jeannelle","Félix","Stéphanie"];
function ajouterL4L(){var manque=LISTE_L4L.filter(function(n){return LISTE_JOUEURS.indexOf(n)<0});if(!manque.length)return;LISTE_JOUEURS=trierJoueurs(LISTE_JOUEURS.concat(manque));memoriserJoueurs();updateSelectionLists()}
function restaurerBase(){var manque=LISTE_BASE.filter(function(n){return LISTE_JOUEURS.indexOf(n)<0});if(!manque.length)return;LISTE_JOUEURS=trierJoueurs(LISTE_JOUEURS.concat(manque));try{lsSet("ascBaseVide","0")}catch(e){}memoriserJoueurs();updateSelectionLists()}
function effacerListe(){var selo=UI.ordreSelection;if(!LISTE_JOUEURS.some(function(n){return selo.indexOf(n)<0}))return;if(!confirm(TR("sel.clearlist.confirm")))return;LISTE_JOUEURS=LISTE_JOUEURS.filter(function(n){return selo.indexOf(n)>=0});try{lsSet("ascBaseVide","1")}catch(e){}if(UI.cfg){UI.cfg.ordre=UI.ordreSelection.slice();memoCfg()}memoriserJoueurs();updateSelectionLists()}
function effacerSelection(){UI.ordreSelection=[];if(UI.cfg){UI.cfg.ordre=[];memoCfg()}updateSelectionLists()}
function basculeAjout(){ var op=document.body.classList.toggle("ajout-ouvert"); var b=document.querySelector("#selTitre .ajout-plus"); if(b)b.setAttribute("aria-expanded",op?"true":"false"); if(op){var inp=document.getElementById("noms"); if(inp){try{inp.focus()}catch(e){}}} }
function memoCfg(){try{lsSet("ascCfg",JSON.stringify(UI.cfg))}catch(e){}}
function memoTab(){try{lsSet("ascTab",UItab)}catch(e){}}
function reinitCfg(){UI.saChoisi=false;UI.plafond=0;UI.saNb=0;UI.cfg.saNb=0;UI.cfg.cartes="32";UI.cfg.mode="auto";UI.cfg.saChoisi=false;UI.cfg.plafond=0;UI.cfg.joker=0;UI.cfg.bonus=false;UI.cfg.carton=false}
function basculerOption(id){var b=document.getElementById(id);if(b){b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")==="true"?"false":"true");majOptionsChoisies();updateSimu()}}
function basculerSim(k){var K=k==="b"?"simBonus":"simCarton",s=k==="b"?S.optionBonus:S.optionCarton,n=!simOpt()[k];UI[K]=(n===(s===true))?null:n;safeRender()}
function stepBtns(id,off){
var o=off?" disabled":"";
return '<span class="step-btns"><button type="button" class="step-btn" tabindex="-1" data-action="step" data-target="'+id+'" data-delta="1" aria-label="+1"'+o+'>&#9650;</button><button type="button" class="step-btn" tabindex="-1" data-action="step" data-target="'+id+'" data-delta="-1" aria-label="-1"'+o+'>&#9660;</button></span>';
}
function onStepClick(btn){
var inp=document.getElementById(btn.getAttribute("data-target"));
if(!inp||inp.disabled)return;
var dl=parseInt(btn.getAttribute("data-delta"),10)||0,raw=String(inp.value||"").replace(/\D/g,""),v=raw===""?(dl>0?1:0):parseInt(raw,10)+dl;
if(v<0)v=0;if(v>99)v=99;
inp.value=String(v);
inp.dispatchEvent(new Event("input",{bubbles:true}));
}
document.addEventListener("keydown",function(ev){var t=ev.target;if((ev.key==="Enter"||ev.key===" ")&&t&&t.getAttribute&&t.getAttribute("role")==="button"&&(t.classList.contains("histo-ico")||t.classList.contains("bonus-ico"))){ev.preventDefault();t.click()}});
function onAppClick(e){
var t=e.target;
if(t.closest){
var btn=t.closest("[data-action]");
if(btn){
var act=btn.getAttribute("data-action");
if(act==="step"){onStepClick(btn);return}
if(act==="desel-sel"){effacerSelection();return}
if(act==="vider-liste"){effacerListe();return}
if(act==="restaurer-base"){restaurerBase();return}
if(act==="restaurer-l4l"){ajouterL4L();return}
if(act==="toggle-ajout"){basculeAjout();return}
if(act==="set-lang"){var lg=btn.getAttribute("data-lang");if(lg)changerLangue(lg);return}
if(act==="open-gains"){UIAideOpen["r-gains"]=true;try{lsSet("ascAideOpen",JSON.stringify(UIAideOpen))}catch(e){}UI.navManuel=true;UItab="reglages";memoTab();safeRender();var bg=document.getElementById("blocGains");if(bg&&bg.scrollIntoView)bg.scrollIntoView({block:"start"});return}
if(act==="set-gain"){var gk=btn.getAttribute("data-key"),raw=btn.getAttribute("data-val"),gv=(raw==="x2")?"x2":parseInt(raw,10);if(GAINS_CHOIX[gk]&&GAINS_CHOIX[gk].indexOf(gv)>=0){GAINS[gk]=gv;GAINS=normGains(GAINS);memoriserGains();safeRender()}return}
if(act==="toggle-dark"){window.basculerSombre();return}
if(act==="set-theme"){var th=btn.getAttribute("data-theme-aff");if(th){UITheme=th;try{lsSet("ascThemeAffichage",th)}catch(e){}if(typeof appliquerTheme==="function")appliquerTheme();safeRender()}return}
if(act==="partager-graphe"){partagerGraphe(btn);return}
if(act==="import-histo"){importerHisto();return}
if(act==="export-histo"){var hh=lireHisto(),dn=new Date(),pz=function(x){return String(x).padStart(2,"0")};telecharger("ascenseur-historique-"+pz(dn.getDate())+"-"+pz(dn.getMonth()+1)+"-"+dn.getFullYear()+".json",JSON.stringify({application:"Ascenseur",version:APP_VER,type:"historique",exporte:dn.toISOString(),nbParties:hh.length,parties:hh},null,2),"application/json");return}
if(act==="suppr-histo"){var sd=btn.getAttribute("data-d");askConfirm(TR("hi.confDel"),function(){var hs=lireHisto().filter(function(x){return x.d!==sd});lsSet("ascHisto",JSON.stringify(hs));if(UI.histoOuvert===sd)UI.histoOuvert=null;safeRender()},TR("hi.delBtn"));return}
if(act==="vider-histo"){askConfirm(TR("hi.confClear"),function(){lsSet("ascHisto","[]");UI.histoOuvert=null;safeRender()},TR("hi.clearBtn"));return}
if(act==="toggle-histo"){var hd=btn.getAttribute("data-d");UI.histoOuvert=(UI.histoOuvert===hd)?null:hd;safeRender();animChevron("data-d",hd);return}
if(act==="toggle-aide"){var cle=btn.getAttribute("data-key");if(cle){var ouvrir=!UIAideOpen[cle];if(ouvrir&&!btn.classList.contains("aide-sous-titre")){var frs=document.querySelectorAll("#app .aide-titre[data-key]:not(.aide-sous-titre)");for(var fi=0;fi<frs.length;fi++){var fk=frs[fi].getAttribute("data-key");if(fk&&fk!==cle)UIAideOpen[fk]=false}}UIAideOpen[cle]=ouvrir;try{lsSet("ascAideOpen",JSON.stringify(UIAideOpen))}catch(e){}safeRender();animChevron("data-key",cle)}return}
if(act==="set-tab"){var tab=btn.getAttribute("data-tab");if(tab==="config"||tab==="saisie"||tab==="resultats"||tab==="aide"||tab==="reglages"){try{syncSaisieDraft();save()}catch(e){}UI.navManuel=true;UItab=tab;memoTab();safeRender()}return}
if(btn.disabled&&(act==="export-csv"||act==="export-json"||act==="copy-resume"||act==="share-resume"))return;
if(act==="export-csv"){exportCSV();return}
if(act==="export-json"){exportJSON();return}
if(act==="save-game"){sauvegarderPartie();return}
if(act==="load-game"){chargerPartie();return}
if(act==="copy-resume"){copierResume();return}
if(act==="share-resume"){partagerResume();return}
if(act==="set-mode"){var mode=btn.getAttribute("data-mode");if(mode==="detail"||mode==="score"||mode==="etage"){UImode=mode;try{lsSet("ascMode2",UImode)}catch(e){}safeRender()}return}
if(act==="start"){startPartie();return}
if(act==="importer-joueurs"){
var champFichier=document.getElementById("importJoueurs");
if(!champFichier||!champFichier.files||!champFichier.files.length){alert(TR("imp.noFile"));return}
var fichier=champFichier.files[0];
var lecteur=new FileReader();
lecteur.onload=function(){
var contenu=String(lecteur.result||"");
var noms=contenu.split(/[\r\n,;]+/).map(function(x){return x.trim()}).filter(Boolean);
var ajoutes=0;
for(var vi=0;vi<noms.length;vi++){
var nom=noms[vi];
if(LISTE_JOUEURS.indexOf(nom)<0){LISTE_JOUEURS.push(nom);ajoutes++}
}
LISTE_JOUEURS=trierJoueurs(LISTE_JOUEURS);memoriserJoueurs();
champFichier.value="";
updateSelectionLists();
alert(ajoutes===1?TR("imp.one"):TR("imp.many",{n:ajoutes}));
};
lecteur.onerror=function(){alert(TR("imp.readErr"))};
lecteur.readAsText(fichier,"UTF-8");
return;
}
if(act==="ajouter-joueur"){
var champ=document.getElementById("noms");
var valeurs=(champ?champ.value:"").trim().split(/\s+/).filter(Boolean);
if(!valeurs.length)return;
for(var vi=0;vi<valeurs.length;vi++){
var nom=valeurs[vi];
if(LISTE_JOUEURS.indexOf(nom)<0)LISTE_JOUEURS.push(nom);
if(UI.ordreSelection.indexOf(nom)<0)UI.ordreSelection.push(nom);
}
LISTE_JOUEURS=trierJoueurs(LISTE_JOUEURS);memoriserJoueurs();
if(champ)champ.value="";
updateSelectionLists();
return;
}
if(act==="toggle-joueur"){
var nom=btn.getAttribute("data-nom");
var i=UI.ordreSelection.indexOf(nom);
if(i>=0)UI.ordreSelection.splice(i,1);
else UI.ordreSelection.push(nom);
updateSelectionLists();
return;
}
if(act==="cycle-plafond"){var e0P=plafondE0();if(e0P>1){var cP=UI.plafond||0,eP=(cP>0&&cP<e0P)?cP:e0P;UI.plafond=(eP>1)?eP-1:0;updateSimu()}return}
if(act==="cycle-cartes"){var sCa=document.getElementById("typeCartes");if(sCa){sCa.selectedIndex=(sCa.selectedIndex+1)%sCa.options.length;majOptionsChoisies();updateSimu()}return}
if(act==="cycle-sa"){var sSA=document.getElementById("modeSansAtout");if(sSA){var oSA=["auto","each","none"];sSA.value=oSA[(oSA.indexOf(sSA.value)+1)%3];UI.saChoisi=true;majOptionsChoisies();updateSimu()}return}
if(act==="toggle-bonus"||act==="toggle-carton"){basculerOption(act==="toggle-bonus"?"optionBonus":"optionCarton");return}
if(act==="sim-bonus"||act==="sim-carton"){basculerSim(act==="sim-bonus"?"b":"c");return}
if(act==="toggle-joker"){var b=document.getElementById("optionJoker");var on=b&&b.getAttribute("aria-pressed")==="true";if(b){var nn=(nbJokerEl()+1)%3;b.setAttribute("data-n",String(nn));b.setAttribute("aria-pressed",nn>0?"true":"false");var e=b.querySelector(".option-toggle-etat");}updateSimu();return}
if(act==="inverser-sens"){
var os=UI.ordreSelection;
if(os.length>=3){UI.ordreSelection=[os[0]].concat(os.slice(1).reverse());UI.cfg.sens=-(UI.cfg.sens||1);memoCfg();updateSelectionLists()}
return;
}
if(act==="reinit-selection"){
UI.ordreSelection=[];
reinitCfg();UI.cfg.noms="";UI.cfg.ordre=[];UI.cfg.sens=1;
memoCfg()
viewSelection();
return;
}
if(act==="remove"){
var nom=btn.getAttribute("data-nom");
var i=UI.ordreSelection.indexOf(nom);
if(i>=0){UI.ordreSelection.splice(i,1);updateSelectionLists()}
return;
}
if(act==="move"){
moveJoueur(btn.getAttribute("data-nom"),parseInt(btn.getAttribute("data-dir"),10));
return;
}
if(act==="undo"){
if(S.tours.length){var dpu=S.parisParTour.pop()||[],dlu=S.plisParTour.pop()||[];S.tours.pop();recomputeCumuls();S.paris=dpu;S.plis=dlu;S.phase="plis";UI.garderPlis=true}
else{S.phase="paris";S.paris=[];S.plis=[]}
UI.saisieTour=S.tours.length;save();safeRender({skipSync:true});return;
}
if(act==="reset"){
if(S.tours.length){
var dernierParis=S.parisParTour.pop()||[];
S.tours.pop();S.plisParTour.pop();
S.paris=dernierParis.map(function(v){return v===""?"":String(v)});
S.plis=[];S.phase="paris";recomputeCumuls();
}else{
S.phase="paris";S.paris=[];S.plis=[];
}
save();safeRender();return;
}
if(act==="new"){
if(!confirm(TR("confirm.new")))return;
S=normalizeState({});UI.simBonus=null;UI.simCarton=null;reinitCfg();memoCfg();UItab="config";UI.navManuel=false;memoTab();save();safeRender();return;
}
if(act==="edit-tour"){ouvrirEditTour(parseInt(btn.getAttribute("data-t"),10));return}
if(act==="edit-tour-ok"){validerEditTour();return}
if(act==="edit-tour-cancel"){fermerEditTour();return}
if(act==="mod-plis"){if(!S.tours.length)return;if(!confirm(TR("confirm.modplis")))return;var dpp=S.parisParTour.pop()||[],dll=S.plisParTour.pop()||[];S.tours.pop();recomputeCumuls();S.paris=dpp;S.plis=dll;S.phase="plis";UI.saisieTour=S.tours.length;save();safeRender({skipSync:true});return}
if(act==="ok-paris"){validerParis();return}
if(act==="ok-plis"){validerPlis();return}
if(act==="mod-paris"){
var plisActuels=[],k,meta=gameMeta();
for(k=0;k<meta.n;k++){
var v=document.getElementById("p"+k).value;
plisActuels.push(v===""?"":parseInt(v,10));
}
S.plis=plisActuels;S.phase="paris";save();safeRender();return;
}
}
if(t.id==="forceNew"){
try{(delete LS_DERN["asc"],localStorage.removeItem("asc"))}catch(err){}
location.reload();
}
}
}
function onAppChange(e){
var t=e.target;
if(!t)return;
if(t.matches&&t.matches('input[type="checkbox"][data-action="add-joueur"]')){
if(t.checked){
var nom=t.value;
if(UI.ordreSelection.indexOf(nom)<0)UI.ordreSelection.push(nom);
updateSelectionLists();
}
return;
}
if(t.id==="modeSansAtout")UI.saChoisi=true;
if(t.id==="typeCartes"||t.id==="modeSansAtout"||t.id==="optionJoker"){majOptionsChoisies();updateSimu();return}
}
function onAppInput(e){
var t=e.target;
if(!t||!t.id)return;
if(t.id==="noms"){lireCfg();return}
if(t.getAttribute&&t.getAttribute("inputmode")==="numeric"&&/\D/.test(t.value))t.value=t.value.replace(/\D/g,"");
if(t.id.charAt(0)==="a"&&S.phase==="paris"){
var k=parseInt(t.getAttribute("data-k"),10);
if(!Array.isArray(S.paris))S.paris=[];
if(!isNaN(k)){
var rawA=String(t.value||"");
if(rawA==="")S.paris[k]="";
else{var vA=parseInt(rawA,10);S.paris[k]=isNaN(vA)?rawA:vA}
}
updateParisUI();
var meta=gameMeta();
if(!isNaN(k)&&k<meta.n-1){
var v=t.value===""?NaN:parseInt(t.value,10);
if(!isNaN(v)&&v>=0&&v<=cartesTour(meta,S.tours.length)&&t.value.length>=1){
var next=document.getElementById("a"+(k+1));
if(next)next.focus();
}
}
return;
}
if(t.id.charAt(0)==="p"&&S.phase==="plis"){
var k2=parseInt(t.getAttribute("data-k"),10);
if(!Array.isArray(S.plis))S.plis=[];
if(!isNaN(k2)){
var rawP=String(t.value||"");
if(rawP==="")S.plis[k2]="";
else{var vP=parseInt(rawP,10);S.plis[k2]=isNaN(vP)?rawP:vP}
}
updatePlisUI();
var meta2=gameMeta();
var nb2=cartesTour(meta2,S.tours.length);
var somme2=0,depasse=false;
for(var j=0;j<meta2.n;j++){
var rj=document.getElementById("p"+j).value;
if(rj==="")continue;
var vj=parseInt(rj,10);
if(isNaN(vj)||vj<0)continue;
somme2+=vj;
if(somme2>nb2){depasse=true;break}
}
if(!depasse&&!isNaN(k2)&&k2<meta2.n-1){
var v2=t.value===""?NaN:parseInt(t.value,10);
if(!isNaN(v2)&&v2>=0&&v2<=nb2&&t.value.length>=1){
var next2=document.getElementById("p"+(k2+1));
if(next2)next2.focus();
}
}
}
}
/* drag & drop selection (delegation-ish) */
function chipsSel(){return Array.prototype.slice.call(document.querySelectorAll("#joueursSelectionnes .sel-joueur"))}
function chipDe(nom){var l=chipsSel();for(var i=0;i<l.length;i++)if(l[i].getAttribute("data-nom")===nom)return l[i];return null}
function chipProche(x,y){
var l=chipsSel(),best=null,bd=1e9;
for(var i=0;i<l.length;i++){
var r=l[i].getBoundingClientRect(),dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom),d=Math.sqrt(dx*dx+dy*dy);
if(d<bd){bd=d;best=l[i]}
}
return bd<=16?best:null;
}
function infoDepot(el,x,y,from){
var seq=UI.ordreSelection,n=seq.length,k=seq.indexOf(el.getAttribute("data-nom")),i=seq.indexOf(from);
if(k<0||i<0)return null;
var r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,apres;
if(n<3)apres=x>=cx;
else{var nx=chipDe(seq[(k+1)%n]);if(!nx)return null;var nr=nx.getBoundingClientRect();apres=((x-cx)*(nr.left+nr.width/2-cx)+(y-cy)*(nr.top+nr.height/2-cy))>=0}
var gap=k+(apres?1:0),nb=null;
if(apres){if(k+1<n||n>=3)nb=chipDe(seq[(k+1)%n])}else{if(k>0||n>=3)nb=chipDe(seq[(k-1+n)%n])}
return {gap:gap,noop:(gap===i||gap===i+1),el:el,nb:nb,apres:apres};
}
function ligneDepot(info){
var L=document.getElementById("ligneDepot"),cs=chipsSel();
for(var q=0;q<cs.length;q++)cs[q].classList.remove("drop-voisin");
if(info&&!info.noop){info.el.classList.add("drop-voisin");if(info.nb)info.nb.classList.add("drop-voisin")}
if(!info||info.noop){if(L)L.style.display="none";return}
if(!L){L=document.createElement("div");L.id="ligneDepot";L.style.cssText="position:fixed;z-index:9998;pointer-events:none;background:var(--blue);border-radius:5px;box-shadow:0 0 0 2px #fff,0 0 14px 4px var(--blue)";document.body.appendChild(L)}
var a=info.el.getBoundingClientRect(),T=8,x,y,w,h;
if(!info.nb){x=(info.apres?a.right+1:a.left-1-T);y=a.top;w=T;h=a.height}
else{
var b=info.nb.getBoundingClientRect(),dx=(b.left+b.width/2)-(a.left+a.width/2),dy=(b.top+b.height/2)-(a.top+a.height/2);
if(Math.abs(dx)>=Math.abs(dy)){
var gx=dx>0?b.left-a.right:a.left-b.right;
x=gx>0?(dx>0?(a.right+b.left)/2:(a.left+b.right)/2):((a.left+a.width/2+b.left+b.width/2)/2);x-=T/2;
y=Math.max(a.top,b.top);h=Math.min(a.bottom,b.bottom)-y;if(h<8){y=a.top;h=a.height}w=T;
}else{
var gy=dy>0?b.top-a.bottom:a.top-b.bottom;
y=gy>0?(dy>0?(a.bottom+b.top)/2:(a.top+b.bottom)/2):((a.top+a.height/2+b.top+b.height/2)/2);y-=T/2;
x=Math.max(a.left,b.left);w=Math.min(a.right,b.right)-x;if(w<8){x=a.left;w=a.width}h=T;
}
}
if(w<h){y=a.top;h=a.height}else{x=a.left;w=a.width}
var vert=w<h,P=function(d){return '<svg viewBox="0 0 14 14" width="31" height="31" style="position:absolute;overflow:visible;filter:drop-shadow(0 0 3px var(--blue))" aria-hidden="true"><path d="'+d+'" fill="var(--blue)" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>'};
L.innerHTML=vert?'<span style="position:absolute;left:-13px;top:-34px">'+P("M1 2L13 2L7 12Z")+'</span><span style="position:absolute;left:-13px;bottom:-34px">'+P("M1 12L13 12L7 2Z")+'</span>':'<span style="position:absolute;top:-13px;left:-34px">'+P("M2 1L2 13L12 7Z")+'</span><span style="position:absolute;top:-13px;right:-34px">'+P("M12 1L12 13L2 7Z")+'</span>';
L.style.left=x+"px";L.style.top=y+"px";L.style.width=w+"px";L.style.height=h+"px";L.style.display="block";
}
var CROIX=null;
function majCroix(x,y,on){
if(!on){if(CROIX&&CROIX.parentNode)CROIX.parentNode.removeChild(CROIX);CROIX=null;return}
if(!CROIX){
CROIX=document.createElement("div");
CROIX.setAttribute("aria-hidden","true");
CROIX.style.cssText="position:fixed;pointer-events:none;z-index:10000;width:84px;height:84px;filter:drop-shadow(0 2px 6px rgba(0,0,0,.5))";
CROIX.innerHTML='<svg viewBox="0 0 24 24" width="84" height="84" focusable="false"><path d="M4 4L20 20M20 4L4 20" fill="none" stroke="#dc2626" stroke-width="4.2" stroke-linecap="round"/></svg>';
document.body.appendChild(CROIX);
}
CROIX.style.left=(x-42)+"px";CROIX.style.top=(y-130)+"px";
}
function horsBlocSimu(x,y){
var b=document.querySelector(".bloc-simulation");
if(!b)return false;
var r=b.getBoundingClientRect();
return x<r.left||x>r.right||y<r.top||y>r.bottom;
}
function retirerSelection(nom){
var i=UI.ordreSelection.indexOf(nom);
if(i>=0){UI.ordreSelection.splice(i,1);updateSelectionLists()}
}
function deposer(from,info){
if(!info||info.noop)return;
var seq=UI.ordreSelection,i=seq.indexOf(from),g=info.gap;
if(i<0)return;
seq.splice(i,1);if(g>i)g--;seq.splice(g,0,from);
updateSelectionLists();
}
function onDragStart(e){
var el=e.target.closest&&e.target.closest(".sel-joueur");
if(!el)return;
UI.dragNom=el.getAttribute("data-nom");
el.classList.add("dragging");
try{e.dataTransfer.setData("text/plain",UI.dragNom);e.dataTransfer.effectAllowed="move"}catch(err){}
}
function onDragEnd(e){
var el=e.target.closest&&e.target.closest(".sel-joueur");
if(el)el.classList.remove("dragging");
var nomDrag=UI.dragNom;
majCroix(0,0,false);
UI.dragNom=null;ligneDepot(null);
if(nomDrag&&(e.clientX||e.clientY)&&horsBlocSimu(e.clientX,e.clientY))retirerSelection(nomDrag);
}
function onDragOver(e){
if(UI.dragNom)majCroix(e.clientX,e.clientY,horsBlocSimu(e.clientX,e.clientY));
var el=e.target.closest&&e.target.closest(".sel-joueur");
if(!el)el=chipProche(e.clientX,e.clientY);
if(!el||!UI.dragNom)return;
e.preventDefault();
ligneDepot(infoDepot(el,e.clientX,e.clientY,UI.dragNom));
}
function onDragLeave(e){}
function onDrop(e){
var el=e.target.closest&&e.target.closest(".sel-joueur");
if(!el)el=chipProche(e.clientX,e.clientY);
if(!el)return;
e.preventDefault();
var from=UI.dragNom||(e.dataTransfer&&e.dataTransfer.getData("text/plain"));
var info=from?infoDepot(el,e.clientX,e.clientY,from):null;
ligneDepot(null);
deposer(from,info);
}
var PT=null;
function ptNettoyer(){
if(PT&&PT.lp){clearTimeout(PT.lp);PT.lp=null}
document.removeEventListener("pointermove",onPtrMove);document.removeEventListener("pointerup",onPtrUp);document.removeEventListener("pointercancel",onPtrCancel);
if(PT){if(PT.ghost&&PT.ghost.parentNode)PT.ghost.parentNode.removeChild(PT.ghost);if(PT.el)PT.el.classList.remove("dragging")}
ligneDepot(null);majCroix(0,0,false);
if(PT&&PT.stopC){var hc=PT.stopC;setTimeout(function(){document.removeEventListener("click",hc,true)},80)}
PT=null;
}
function ptCible(e){
var u=document.elementFromPoint(e.clientX,e.clientY),c=u&&u.closest?u.closest("#joueursSelectionnes .sel-joueur"):null;
return c||chipProche(e.clientX,e.clientY);
}
function onPtrDown(e){
if(e.button>0)return;
var el=e.target.closest&&e.target.closest("#joueursSelectionnes .sel-joueur");
if(!el)return;
if(PT)ptNettoyer();
PT={nom:el.getAttribute("data-nom"),el:el,x:e.clientX,y:e.clientY,on:false,id:e.pointerId,ghost:null,lp:null};
if(e.target.closest&&e.target.closest(".sel-nom")){var nomLP=PT.nom;PT.lp=setTimeout(function(){if(!PT||PT.on)return;PT.lp=null;ptNettoyer();commencerAvec(nomLP)},500)}
document.addEventListener("pointermove",onPtrMove);document.addEventListener("pointerup",onPtrUp);document.addEventListener("pointercancel",onPtrCancel);
}
function onPtrMove(e){
if(!PT||e.pointerId!==PT.id)return;
if(!PT.on){
if(Math.abs(e.clientX-PT.x)+Math.abs(e.clientY-PT.y)<5)return;
PT.on=true;if(PT.lp){clearTimeout(PT.lp);PT.lp=null}PT.el.classList.add("dragging");
PT.stopC=function(ev){ev.stopPropagation();ev.preventDefault()};document.addEventListener("click",PT.stopC,true);
var r=PT.el.getBoundingClientRect(),g=PT.el.cloneNode(true);
g.style.cssText="position:fixed;pointer-events:none;z-index:9999;opacity:.85;margin:0;width:"+r.width+"px;height:"+r.height+"px;box-shadow:0 4px 14px rgba(0,0,0,.4)";
document.body.appendChild(g);PT.ghost=g;PT.w=r.width;PT.h=r.height;
}
if(e.cancelable)e.preventDefault();
PT.ghost.style.left=(e.clientX-PT.w/2)+"px";PT.ghost.style.top=(e.clientY-PT.h/2)+"px";
var hors=horsBlocSimu(e.clientX,e.clientY);
majCroix(e.clientX,e.clientY,hors);
var c=hors?null:ptCible(e);
ligneDepot(c?infoDepot(c,e.clientX,e.clientY,PT.nom):null);
}
function onPtrUp(e){
if(!PT||e.pointerId!==PT.id)return;
var from=PT.nom,sortie=PT.on&&horsBlocSimu(e.clientX,e.clientY),c=PT.on&&!sortie?ptCible(e):null,info=c?infoDepot(c,e.clientX,e.clientY,from):null;
ptNettoyer();
if(sortie){retirerSelection(from);return}
deposer(from,info);
}
function onPtrCancel(e){if(PT&&e.pointerId===PT.id)ptNettoyer()}
function bindGlobal(){
if(UI.bound)return;
UI.bound=true;
document.addEventListener("click",onAppClick);
app.addEventListener("change",onAppChange);
app.addEventListener("input",onAppInput);
app.addEventListener("click",function(e){
var t=e.target;if(!t||!t.closest)return;
if(t.closest("button,a,input,select,textarea,label,[data-action]"))return;
var b=t.closest(".stats-bloc.partie-en-cours");
if(!b||b.classList.contains("score-title")||b.classList.contains("bloc-tour")||UItab==="saisie")return;
UI.navManuel=true;UItab="saisie";memoTab();safeRender();
});
function numChamp(t){return t&&t.tagName==="INPUT"&&t.getAttribute("inputmode")==="numeric"}
function finTexte(t){try{var l=t.value.length;t.setSelectionRange(l,l)}catch(_){}}
app.addEventListener("focusin",function(e){var t=e.target;if(numChamp(t)){finTexte(t);setTimeout(function(){if(document.activeElement===t)finTexte(t)},0)}});
app.addEventListener("pointerup",function(e){var t=e.target;if(numChamp(t)){finTexte(t);setTimeout(function(){if(document.activeElement===t)finTexte(t)},0)}});
app.addEventListener("click",function(e){var t=e.target;if(numChamp(t))finTexte(t)});
app.addEventListener("pointerdown",onPtrDown);
app.addEventListener("contextmenu",function(e){if(e.target.closest&&e.target.closest("#joueursSelectionnes .sel-nom"))e.preventDefault()});
app.addEventListener("dragstart",onDragStart);
app.addEventListener("dragend",onDragEnd);
app.addEventListener("dragover",onDragOver);
app.addEventListener("dragleave",onDragLeave);
app.addEventListener("drop",onDrop);
}
function memoriserJoueurs(){
try{
var masq=false;try{masq=localStorage.getItem("ascBaseVide")==="1"}catch(e){}
var persos=masq?LISTE_JOUEURS.slice():LISTE_JOUEURS.filter(function(n){return LISTE_BASE.indexOf(n)<0});
lsSet("ascJoueursPerso",JSON.stringify(persos));
}catch(e){}
}
