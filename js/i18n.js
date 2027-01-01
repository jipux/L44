/* =============================================================================
ASCENSEUR — organisation interne (fichier unique autonome)
-----------------------------------------------------------------------------
Sections numérotées dans l'ordre où elles apparaissent dans le fichier :
1. I18N — dictionnaires, helpers de traduction (dont rang ordinal)
2. CORE — logique métier pure (scores, méta de partie, tours, étages, classements), sans DOM
3. ÉTAT — constantes, variables d'état (S, UI), chargement / sauvegarde
4. UI — rendu (view*, build*, mises à jour visuelles, synchronisation du paramétrage)
5. DATA / TRAITEMENT — export CSV/JSON, joueurs
6. APP — orchestration et événements (actions de partie, navigation)
7. BOOT — thème, thème (appliquerTheme), plein écran, chargement, service worker
============================================================================= */
/* ===== 1. I18N =====
Pour ajouter une langue : copier un bloc de I18N, le traduire, puis l'ajouter à LANGS. */
/* Version technique : APP_CODE = code applicatif ; APP_VERSION = majeur.mineur.itération (3e bloc incrémenté à chaque itération) */
var APP_CODE="L44",APP_VERSION="1.0.208",APP_VER=APP_CODE+"-"+APP_VERSION,APP_VER_COURT=APP_CODE+"-"+APP_VERSION.split(".").slice(0,2).join(".");
document.title="Ascenseur ("+APP_VER+")";
(function(){var h=document.getElementById("titreApp");if(h)h.insertAdjacentHTML("beforeend",'<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap"> ('+APP_VER+')</span>')})();
var LS_DERN={};
(function(){try{["asc","ascHisto","ascHistoMarq","ascJoueursPerso"].forEach(function(k){var v=localStorage.getItem(k);if(v&&v.indexOf('"Bethany"')>=0)localStorage.setItem(k,v.split('"Bethany"').join('"Béthanie"'))})}catch(e){}})();
function lsSet(k,v){if(LS_DERN[k]===v)return;localStorage.setItem(k,v);LS_DERN[k]=v}
var I18N={};(function(){var q=document.querySelectorAll("script[data-dico]");for(var i=0;i<q.length;i++){(function(code,el){var c;Object.defineProperty(I18N,code,{enumerable:true,get:function(){return c||(c=JSON.parse(el.textContent))}})})(q[i].getAttribute("data-dico"),q[i])}})();
function enregistrerDico(){var X=window.__DICO_EXT;if(!X)return;for(var k in X)(function(c,v){Object.defineProperty(I18N,c,{enumerable:true,configurable:true,get:function(){return v}})})(k,X[k])}
enregistrerDico();
var LANGS={"fr":{nom:"Français",locale:"fr-FR",html:"fr",flag:"<svg viewBox=\"0 0 3 2\" width=\"22\" height=\"15\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"1\" height=\"2\" fill=\"#0055A4\"/><rect x=\"1\" width=\"1\" height=\"2\" fill=\"#fff\"/><rect x=\"2\" width=\"1\" height=\"2\" fill=\"#EF4135\"/><rect width=\"3\" height=\"2\" fill=\"none\" stroke=\"rgba(128,128,128,.6)\" stroke-width=\".06\"/></svg>"},"en-GB":{nom:"English (UK)",locale:"en-GB",html:"en-GB",flag:"<svg viewBox=\"0 0 60 40\" width=\"22\" height=\"15\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"60\" height=\"40\" fill=\"#012169\"/><path d=\"M0,0 60,40M60,0 0,40\" stroke=\"#fff\" stroke-width=\"7\"/><path d=\"M0,0 60,40M60,0 0,40\" stroke=\"#C8102E\" stroke-width=\"2.5\"/><path d=\"M30,0v40M0,20h60\" stroke=\"#fff\" stroke-width=\"12\"/><path d=\"M30,0v40M0,20h60\" stroke=\"#C8102E\" stroke-width=\"7\"/></svg>"},"es":{nom:"Español",locale:"es-ES",html:"es",flag:"<svg viewBox=\"0 0 3 2\" width=\"22\" height=\"15\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"3\" height=\"2\" fill=\"#AA151B\"/><rect y=\".5\" width=\"3\" height=\"1\" fill=\"#F1BF00\"/><rect width=\"3\" height=\"2\" fill=\"none\" stroke=\"rgba(128,128,128,.6)\" stroke-width=\".06\"/></svg>"},"ja":{nom:"日本語",locale:"ja-JP",html:"ja",flag:"<svg viewBox=\"0 0 3 2\" width=\"22\" height=\"15\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"3\" height=\"2\" fill=\"#fff\"/><circle cx=\"1.5\" cy=\"1\" r=\".6\" fill=\"#BC002D\"/><rect width=\"3\" height=\"2\" fill=\"none\" stroke=\"rgba(128,128,128,.6)\" stroke-width=\".06\"/></svg>"},"kab":{nom:"ⵜⴰⵇⴱⴰⵢⵍⵉⵜ",locale:"fr-FR",html:"kab",flag:"<svg viewBox=\"0 0 3 2\" width=\"22\" height=\"15\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"3\" height=\".667\" fill=\"#1e6fc0\"/><rect y=\".667\" width=\"3\" height=\".667\" fill=\"#2e9a3e\"/><rect y=\"1.333\" width=\"3\" height=\".667\" fill=\"#f2c500\"/><path d=\"M1.5 .6v.8M1.25 .5l.25.3.25-.3M1.25 1.5l.25-.3.25.3\" fill=\"none\" stroke=\"#d4202a\" stroke-width=\".11\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect width=\"3\" height=\"2\" fill=\"none\" stroke=\"rgba(128,128,128,.6)\" stroke-width=\".06\"/></svg>"},"ru":{nom:"Русский",locale:"ru-RU",html:"ru",flag:"<svg viewBox=\"0 0 3 2\" width=\"22\" height=\"15\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"3\" height=\".667\" fill=\"#ffffff\"/><rect y=\".667\" width=\"3\" height=\".667\" fill=\"#0039a6\"/><rect y=\"1.333\" width=\"3\" height=\".667\" fill=\"#d52b1e\"/><rect width=\"3\" height=\"2\" fill=\"none\" stroke=\"rgba(128,128,128,.6)\" stroke-width=\".06\"/></svg>"},"el":{nom:"Ελληνικά",locale:"el-GR",html:"el",flag:"<svg viewBox=\"0 0 3 2\" width=\"22\" height=\"15\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"3\" height=\"2\" fill=\"#0d5eaf\"/><rect y=\"0.222\" width=\"3\" height=\".223\" fill=\"#ffffff\"/><rect y=\"0.667\" width=\"3\" height=\".223\" fill=\"#ffffff\"/><rect y=\"1.111\" width=\"3\" height=\".223\" fill=\"#ffffff\"/><rect y=\"1.556\" width=\"3\" height=\".223\" fill=\"#ffffff\"/><rect width=\"1.112\" height=\"1.112\" fill=\"#0d5eaf\"/><rect x=\".445\" width=\".222\" height=\"1.112\" fill=\"#ffffff\"/><rect y=\".445\" width=\"1.112\" height=\".222\" fill=\"#ffffff\"/><rect width=\"3\" height=\"2\" fill=\"none\" stroke=\"rgba(128,128,128,.6)\" stroke-width=\".06\"/></svg>"},"zh":{nom:"中文",locale:"zh-CN",html:"zh",flag:"<svg viewBox=\"0 0 3 2\" width=\"22\" height=\"15\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"3\" height=\"2\" fill=\"#de2910\"/><polygon points=\"0.500,0.200 0.567,0.407 0.785,0.407 0.609,0.535 0.676,0.743 0.500,0.615 0.324,0.743 0.391,0.535 0.215,0.407 0.433,0.407\" fill=\"#ffde00\"/><polygon points=\"0.914,0.251 0.962,0.197 0.925,0.134 0.991,0.163 1.039,0.108 1.033,0.180 1.100,0.209 1.029,0.225 1.022,0.297 0.985,0.235\" fill=\"#ffde00\"/><polygon points=\"1.101,0.414 1.166,0.382 1.156,0.310 1.207,0.362 1.272,0.330 1.238,0.395 1.288,0.447 1.217,0.434 1.183,0.499 1.173,0.427\" fill=\"#ffde00\"/><polygon points=\"1.104,0.673 1.176,0.670 1.196,0.600 1.221,0.668 1.294,0.666 1.237,0.710 1.262,0.779 1.201,0.738 1.144,0.783 1.164,0.713\" fill=\"#ffde00\"/><polygon points=\"0.922,0.838 0.990,0.863 1.035,0.806 1.032,0.879 1.100,0.905 1.030,0.924 1.026,0.996 0.987,0.936 0.916,0.955 0.962,0.898\" fill=\"#ffde00\"/><rect width=\"3\" height=\"2\" fill=\"none\" stroke=\"rgba(128,128,128,.6)\" stroke-width=\".06\"/></svg>"},"it":{nom:"Italiano",locale:"it-IT",html:"it",flag:"<svg viewBox=\"0 0 3 2\" width=\"22\" height=\"15\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"1\" height=\"2\" fill=\"#009246\"/><rect x=\"1\" width=\"1\" height=\"2\" fill=\"#fff\"/><rect x=\"2\" width=\"1\" height=\"2\" fill=\"#CE2B37\"/><rect width=\"3\" height=\"2\" fill=\"none\" stroke=\"rgba(128,128,128,.6)\" stroke-width=\".06\"/></svg>"},"de":{nom:"Deutsch",locale:"de-DE",html:"de",flag:"<svg viewBox=\"0 0 5 3\" width=\"22\" height=\"13\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"5\" height=\"1\" fill=\"#000\"/><rect y=\"1\" width=\"5\" height=\"1\" fill=\"#D00\"/><rect y=\"2\" width=\"5\" height=\"1\" fill=\"#FFCE00\"/><rect width=\"5\" height=\"3\" fill=\"none\" stroke=\"rgba(128,128,128,.6)\" stroke-width=\".08\"/></svg>"},"pt":{nom:"Português",locale:"pt-PT",html:"pt",flag:"<svg viewBox=\"0 0 3 2\" width=\"22\" height=\"15\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"1.2\" height=\"2\" fill=\"#006600\"/><rect x=\"1.2\" width=\"1.8\" height=\"2\" fill=\"#FF0000\"/><circle cx=\"1.2\" cy=\"1\" r=\".35\" fill=\"#FFCC00\"/><rect width=\"3\" height=\"2\" fill=\"none\" stroke=\"rgba(128,128,128,.6)\" stroke-width=\".06\"/></svg>"}};
var LANG="fr";
try{var _lg=localStorage.getItem("ascLang");if(_lg&&I18N[_lg])LANG=_lg;}catch(e){}
function LOCALE(){return LANGS[LANG].locale}
function TR(cle,vars){
var s=I18N[LANG][cle];if(s===undefined)s=I18N.fr[cle];if(s===undefined)return cle;
if(vars)s=s.replace(/\{(\w+)\}/g,function(m,k){return vars[k]!==undefined?vars[k]:m});
return s;
}
function TRN(cle,n,vars){vars=vars||{};vars.n=n;return TR(cle+(n>1?"_n":"_1"),vars)}
function TRL(cle){return I18N[LANG][cle]||I18N.fr[cle]||[]}
function appliquerLangue(){
document.documentElement.setAttribute("lang",LANGS[LANG].html);
var i,els=document.querySelectorAll("[data-i18n]");
for(i=0;i<els.length;i++)els[i].textContent=TR(els[i].getAttribute("data-i18n"));
els=document.querySelectorAll("[data-i18n-aria]");
for(i=0;i<els.length;i++)els[i].setAttribute("aria-label",TR(els[i].getAttribute("data-i18n-aria")));
els=document.querySelectorAll("[data-i18n-title]");
for(i=0;i<els.length;i++)els[i].setAttribute("title",TR(els[i].getAttribute("data-i18n-title")));
if(window.majLibellesTheme)window.majLibellesTheme();
}
var _chLg=null;
function chargerLangue(code,cb){
if(_chLg===code)return;_chLg=code;
var s=document.createElement("script");s.src="lang/"+code+".js";
s.onload=function(){_chLg=null;enregistrerDico();if(I18N[code])cb()};
s.onerror=function(){_chLg=null;if(s.parentNode)s.parentNode.removeChild(s)};
document.head.appendChild(s);
}
function changerLangue(code){
if(!LANGS[code])return;
if(!I18N[code]){chargerLangue(code,function(){changerLangue(code)});return}
LANG=code;
try{lsSet("ascLang",code)}catch(e){}
appliquerLangue();
if(LISTE_JOUEURS&&LISTE_JOUEURS.length)LISTE_JOUEURS=trierJoueurs(LISTE_JOUEURS);memoriserJoueurs();
safeRender();
}
function libSens(s){return s==="montée"?TR("sens.montee"):s==="descente"?TR("sens.descente"):TR("sens.sansAtout")}
function majLibelleImport(inp){
var l=document.getElementById("importJoueursLabel");
if(l){l.textContent=inp.files&&inp.files.length?inp.files[0].name:TR("cfg.import");l.title=l.textContent;l.classList.toggle("a-fichier",!!(inp.files&&inp.files.length));}
}
var DEC_VIRG={fr:1,es:1,kab:1,ru:1,el:1};
function decSep(){return DEC_VIRG[LANG]?",":"."}
function optJour(m){return LANG==="kab"?{day:"2-digit",month:"2-digit",year:"numeric"}:{day:"numeric",month:m,year:"numeric"}}
var ORD_P=function(r){return r+".º"},ORD={fr:function(r){return r===1?"1er":r+"e"},es:ORD_P,it:ORD_P,pt:ORD_P,de:function(r){return r+"."},ja:function(r){return r+"位"},kab:function(r){return "ⵡⵉⵙ "+r},ru:function(r){return r+"-е"},el:function(r){return r+"ος"},zh:function(r){return "第"+r+"名"}};
function rangOrdinal(r){var f=ORD[LANG];if(f)return f(r);var c=r%100,u=r%10;return r+((c>=11&&c<=13)?"th":u===1?"st":u===2?"nd":u===3?"rd":"th")}
