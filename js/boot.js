/* Bouton thème clair/sombre (déplacé depuis I18N : dépend de UIDark défini dans ÉTAT) */
(function(){
var btn=document.getElementById("themeToggle");
var meta=document.getElementById("metaThemeColor");
function applyIcon(){
var light=!UIDark;
btn.innerHTML=light?'<svg class="ico-svg ico-moon" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>':'<svg class="ico-svg ico-sun" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></g></svg>';
btn.setAttribute("aria-label",light?TR("theme.toDark"):TR("theme.toLight"));
btn.setAttribute("aria-pressed",UIDark?"true":"false");
if(meta)meta.setAttribute("content",UIDark?"#040404":"#161614");
}
window.majLibellesTheme=applyIcon;
applyIcon();
window.basculerSombre=function(){
window._sombreInit=1;UIDark=!UIDark;
try{lsSet("ascSombre",UIDark?"1":"0")}catch(e){}
appliquerTheme();
safeRender();
};
btn.addEventListener("click",window.basculerSombre);
})();
/* ===== 7. BOOT ===== */
function appliquerTheme(){
var themes=["bordeaux-vert","vert-bordeaux","gris-clair-fonce","gris-fonce-clair","bleu","bordeaux-bleu","bleu-bordeaux","vert-minuit","bordeaux-minuit","sable-ocean-pins","sable-pins-ocean","bleu-vert","vert-bleu"];
try{
var p=localStorage.getItem("ascThemeAffichage");
if(p){UITheme=(themes.indexOf(p)>=0)?p:"bleu"}
}catch(e){}
if(themes.indexOf(UITheme)<0)UITheme="bleu";
for(var i=0;i<themes.length;i++){
var on=UITheme===themes[i];
document.body.classList.toggle("theme-"+themes[i],on);
try{document.documentElement.classList.toggle("theme-"+themes[i],on)}catch(e){}
}
var fb=["bleu","vert-minuit","bordeaux-minuit"].indexOf(UITheme)>=0;document.body.classList.toggle("tm-a",!fb);document.body.classList.toggle("tm-b",fb);try{document.documentElement.classList.toggle("tm-a",!fb);document.documentElement.classList.toggle("tm-b",fb)}catch(e){}
if(!window._sombreInit){window._sombreInit=1;try{UIDark=localStorage.getItem("ascSombre")==="1"}catch(e){}}
document.body.classList.toggle("theme-sombre",UIDark);
try{document.documentElement.classList.toggle("theme-sombre",UIDark)}catch(e){}
if(window.majLibellesTheme)window.majLibellesTheme();
}
async function lireListeTxt(url){
var r=await fetch(url,{cache:"no-cache"});if(!r.ok)throw new Error(url);
var t=await r.text(),o=[];
t.split("\n").forEach(function(l){l=l.trim();if(l&&l.charAt(0)!=="#")o.push(l)});
return o;
}
async function chargerJoueurs(){
if(!window.JOUEURS_INLINE&&/^https?:$/.test(location.protocol)&&typeof fetch==="function"){
try{var a1=await lireListeTxt("data/joueurs/L44.txt");if(a1.length)LISTE_JOUEURS_DEFAUT=a1}catch(e){}
try{var a2=await lireListeTxt("data/joueurs/L4L.txt");if(a2.length)LISTE_L4L=a2}catch(e){}
}
var base=LISTE_JOUEURS_DEFAUT;
LISTE_BASE=base.map(function(n){return String(n).trim()}).filter(Boolean);
var masque=false;try{masque=localStorage.getItem("ascBaseVide")==="1"}catch(e){}
var tous=masque?[]:LISTE_BASE.slice(),persos=[];
try{persos=JSON.parse(localStorage.getItem("ascJoueursPerso")||"[]")}catch(e){}
var RETIRES=["djida","marc-antoine"],avant=persos.length;
persos=persos.filter(function(x){return RETIRES.indexOf(String(x).trim().toLowerCase())<0});
if(persos.length!==avant){try{lsSet("ascJoueursPerso",JSON.stringify(persos))}catch(e){}}
for(var k=0;k<persos.length;k++)if(tous.indexOf(persos[k])<0)tous.push(persos[k]);
LISTE_JOUEURS=trierJoueurs(tous);
bindGlobal();
safeRender();
}
var fullscreenToggle=document.getElementById("fullscreenToggle");
function majBoutonPleinEcran(){
var actif=!!(document.fullscreenElement||document.webkitFullscreenElement);
fullscreenToggle.setAttribute("aria-pressed",actif?"true":"false");
try{document.querySelectorAll("[data-proxy=fullscreenToggle]").forEach(function(b){b.setAttribute("aria-pressed",actif?"true":"false")})}catch(e){}
fullscreenToggle.innerHTML=actif?'<svg class="ico-svg ico-close" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>':'<svg class="ico-svg ico-expand" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
try{document.querySelectorAll("[data-proxy=fullscreenToggle]").forEach(function(b){b.innerHTML=fullscreenToggle.innerHTML.replace(/class="ico-svg/g,'class="ico-inl ico-svg')})}catch(e){}
}
var fsOcc=false;
function basculerPleinEcran(ev){
if(ev){try{ev.preventDefault()}catch(e0){}}
if(fsOcc)return;
fsOcc=true;setTimeout(function(){fsOcc=false},700);
var doc=document.documentElement,pr=null;
try{
if(document.fullscreenElement||document.webkitFullscreenElement){
if(document.exitFullscreen)pr=document.exitFullscreen();
else if(document.webkitExitFullscreen)pr=document.webkitExitFullscreen();
}else{
if(doc.requestFullscreen)pr=doc.requestFullscreen({navigationUI:"hide"});
else if(doc.webkitRequestFullscreen)pr=doc.webkitRequestFullscreen();
}
}catch(e){}
if(pr&&typeof pr.catch==="function")pr.catch(function(){});
}
if(fullscreenToggle&&!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen)){fullscreenToggle.style.display="none"}
if(fullscreenToggle){
fullscreenToggle.addEventListener("click",basculerPleinEcran);
var fsRaf=0;function majFsDiffere(){if(fsRaf)return;fsRaf=requestAnimationFrame(function(){fsRaf=0;majBoutonPleinEcran()})}
document.addEventListener("fullscreenchange",majFsDiffere);
document.addEventListener("webkitfullscreenchange",majFsDiffere);
majBoutonPleinEcran();
}
var appToggle=document.getElementById("appToggle");
var ICO_PHONE="<svg class=\"ico-svg ico-phone\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" focusable=\"false\" aria-hidden=\"true\"><rect x=\"6.5\" y=\"2.5\" width=\"11\" height=\"19\" rx=\"2.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M10.5 19h3\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>",ICO_MONITOR="<svg class=\"ico-svg ico-monitor\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" focusable=\"false\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"4\" width=\"19\" height=\"12.5\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M9 20.5h6M12 16.5v4\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" fill=\"none\"/></svg>";
function majIconeApp(){appToggle.innerHTML=document.body.classList.contains("app-mode")?ICO_PHONE:ICO_MONITOR}
document.addEventListener("click",function(ev){var m=ev.target.closest?ev.target.closest("[data-appmode]"):null;if(m){if(document.body.classList.contains("app-mode")!==(m.getAttribute("data-appmode")==="1"))appToggle.click();return}var b=ev.target.closest?ev.target.closest("[data-proxy]"):null;if(!b)return;var c=document.getElementById(b.getAttribute("data-proxy"));if(c)c.click()});
appToggle.addEventListener("click",function(){var on=document.body.classList.toggle("app-mode");majIconeApp();try{if(UItab==="reglages")safeRender()}catch(e){}appToggle.setAttribute("aria-pressed",on?"true":"false");try{lsSet("ascAppMode",on?"1":"0")}catch(e){}});
try{if(localStorage.getItem("ascAppMode")==="1"){document.body.classList.add("app-mode");appToggle.setAttribute("aria-pressed","true")}}catch(e){}
majIconeApp();
var tvToggle=document.getElementById("tvToggle");
function majTv(){var rs=document.documentElement.style;if(!document.body.classList.contains("tv-mode")){rs.removeProperty("--tvz");rs.removeProperty("--tvw");return}var w=window.innerWidth||360,h=window.innerHeight||640,z=Math.max(1,Math.min(3.2,Math.min(w/440,h/760)));rs.setProperty("--tvz",z.toFixed(3));rs.setProperty("--tvw",Math.floor(Math.min(560,w/z))+"px")}
function setTv(on,sauver,rendre){document.body.classList.toggle("tv-mode",on);document.documentElement.classList.toggle("tv-mode",on);tvToggle.setAttribute("aria-pressed",on?"true":"false");majTv();if(sauver){try{lsSet("ascTvMode",on?"1":"0")}catch(e){}}if(rendre){try{safeRender()}catch(e){}}}
tvToggle.addEventListener("click",function(){setTv(!document.body.classList.contains("tv-mode"),true,true)});
window.addEventListener("resize",majTv);window.addEventListener("orientationchange",majTv);
(function(){var pref=null;try{pref=localStorage.getItem("ascTvMode")}catch(e){}var tvUA=/Android.*(\bTV\b|AFT|BRAVIA|SHIELD)|SmartTV|GoogleTV|Tizen|Web0S/i.test(navigator.userAgent||"");if(pref==="1"||(pref===null&&tvUA))setTv(true,false,false)})();
function majPastillesNav(){
try{
var meta=gameMeta(),ok=!!(S&&S.joueurs&&S.joueurs.length>=3&&meta.nbTours>0),enC=ok&&S.tours.length<meta.nbTours,fin=ok&&S.tours.length>=meta.nbTours;
function pas(tab,cls,on){
var b=document.querySelector('.app-nav [data-tab="'+tab+'"]');if(!b)return;
var ico=b.querySelector(".ico"),p=b.querySelector(".pastille");
if(!on){if(p)p.remove();return}
if(!ico)return;
if(p&&p.classList.contains(cls))return;
if(p)p.remove();
p=document.createElement("span");p.className="pastille "+cls;p.setAttribute("aria-hidden","true");ico.appendChild(p);
}
pas("config","pastille-verte",!enC);
pas("resultats","pastille-jaune",fin);
}catch(e){}
}
var _renderOrig=render;
render=function(){var r=_renderOrig.apply(this,arguments);majPastillesNav();return r};
appliquerLangue();
appliquerTheme();
loadState();
chargerJoueurs();
(function(){
var tm=null,x0=0,y0=0,sup=false,menu=null;
function fermer(){if(menu){menu.remove();menu=null}}
var SELB='[data-action="cycle-cartes"],[data-action="cycle-sa"],[data-action="cycle-plafond"],[data-action="toggle-joker"]';
function ouvrir(btn){
var pl=btn.getAttribute("data-action")==="cycle-plafond";
var jk=btn.getAttribute("data-action")==="toggle-joker";
var sa=btn.getAttribute("data-action")==="cycle-sa";
var sel=(pl||jk)?{}:document.getElementById(sa?"modeSansAtout":"typeCartes");if(!sel)return;
var nj=UI.ordreSelection.length;
fermer();
menu=document.createElement("div");menu.className="menu-cartes";menu.setAttribute("role","listbox");
var items=[],cur=sel.selectedIndex<0?"auto":sel.value;
if(jk){
var nJ=nbJokerEl();
for(var q2=0;q2<=2;q2++)items.push({l:TR("cfg.joker")+" : "+(q2?"+"+q2:"0"),v:q2,s:q2===nJ,jk:true});
}else if(pl){
var e0=plafondE0(),cap=UI.plafond||0,eC=(cap>0&&cap<e0)?cap:e0;
for(var q=e0;q>=1;q--)items.push({l:String(q),v:q,s:q===eC,pl:true});
}else if(sa){
for(var k=2;k<=nj-1;k++)items.push({l:TR("cfg.sa.perso")+" — "+TRN("simu.saTours",k),v:"perso",k:k,s:cur==="perso"&&saKSim(nj)===k});
}else{
for(var i=0;i<sel.options.length;i++)items.push({l:TR("cards."+sel.options[i].value),v:sel.options[i].value,s:i===sel.selectedIndex});
}
items.forEach(function(it){
var b=document.createElement("button");b.type="button";b.setAttribute("role","option");
b.setAttribute("aria-selected",it.s?"true":"false");if(it.s)b.className="sel";b.textContent=it.l;
b.addEventListener("click",function(e){e.stopPropagation();if(it.jk){var bJ=document.getElementById("optionJoker");if(bJ){bJ.setAttribute("data-n",String(it.v));bJ.setAttribute("aria-pressed",it.v>0?"true":"false")}updateSimu();fermer();return}if(it.pl){UI.plafond=(it.v>=plafondE0())?0:it.v;updateSimu();fermer();return}sel.value=it.v;if(sa){UI.saChoisi=true;if(it.k)UI.saNb=it.k}majOptionsChoisies();updateSimu();fermer()});
menu.appendChild(b)});
document.body.appendChild(menu);
var r=btn.getBoundingClientRect(),m=menu.getBoundingClientRect(),vw=window.innerWidth,vh=window.innerHeight;
var l=Math.max(8,Math.min(r.left+r.width/2-m.width/2,vw-m.width-8));
var tp=r.bottom+6;if(tp+m.height>vh-8)tp=Math.max(8,r.top-m.height-6);
menu.style.left=l+"px";menu.style.top=tp+"px";menu.style.maxHeight=(vh-16)+"px";
var s=menu.querySelector(".sel");if(s&&s.scrollIntoView)s.scrollIntoView({block:"nearest"});
}
document.addEventListener("pointerdown",function(e){
if(menu&&!(e.target.closest&&e.target.closest(".menu-cartes")))fermer();
var b=e.target.closest&&e.target.closest(SELB);
if(!b)return;
x0=e.clientX;y0=e.clientY;clearTimeout(tm);
tm=setTimeout(function(){tm=null;sup=true;ouvrir(b)},500);
},true);
document.addEventListener("pointermove",function(e){
if(tm&&(Math.abs(e.clientX-x0)>10||Math.abs(e.clientY-y0)>10)){clearTimeout(tm);tm=null}
},true);
function fin(){if(tm){clearTimeout(tm);tm=null}if(sup)setTimeout(function(){sup=false},400)}
document.addEventListener("pointerup",fin,true);
document.addEventListener("pointercancel",fin,true);
document.addEventListener("click",function(e){
if(sup&&e.target.closest&&e.target.closest(SELB)){e.preventDefault();e.stopPropagation();sup=false}
},true);
document.addEventListener("contextmenu",function(e){
if(e.target.closest&&e.target.closest(SELB))e.preventDefault();
},true);
document.addEventListener("keydown",function(e){if(e.key==="Escape")fermer()});
window.addEventListener("resize",fermer);
})();
