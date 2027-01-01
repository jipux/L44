/* ===== 3. ÉTAT — constantes, état (S, UI), persistance ===== */
var LISTE_JOUEURS=[];
var LISTE_BASE=[];
/* Liste de base des joueurs, intégrée au fichier (aucun fichier externe) */
var LISTE_JOUEURS_DEFAUT=["Jean-Marie","Odile","Jean-Pascal","Julien","Alexandre","Martin","Dominique","Martine F.","Marie-Claire","Emmanuel","Alexine","Héléna","Antonin","François","Régine","Christine","Nicolas","Elsa","Julie","Martine D.","Jean-Michel","Marie","Benoît D.","Benoît L.","Sirius","Béthanie"];
var OPTIONS_CARTES=[[20],[24],[28],[32],[36],[40],[44],[48],[52]];
var GAINS=(function(){try{return normGains(JSON.parse(localStorage.getItem("ascGains")||"null"))}catch(e){return normGains(null)}})();
function memoriserGains(){try{lsSet("ascGains",JSON.stringify(GAINS))}catch(e){}}
var S={joueurs:[],typeCartes:32,tours:[],parisParTour:[],plisParTour:[],phase:"paris",paris:[],plis:[],dateDebut:null,cumuls:null};
var UI={plafond:0,screen:null,ordreSelection:[],dragNom:null,lastParisVis:"",lastPlisVis:"",bound:false};
UI.cfg={ordre:[],cartes:"32",mode:"auto",saChoisi:false,plafond:0,joker:false,bonus:false,carton:false,noms:"",sens:1};
try{var _cfg=JSON.parse(localStorage.getItem("ascCfg")||"null");if(_cfg&&typeof _cfg==="object"){
if(Array.isArray(_cfg.ordre))UI.cfg.ordre=_cfg.ordre.filter(function(x){return typeof x==="string"});
if(typeof _cfg.cartes==="string")UI.cfg.cartes=_cfg.cartes;
if(_cfg.mode==="none"||_cfg.mode==="each"||_cfg.mode==="perso")UI.cfg.mode=_cfg.mode;UI.cfg.saNb=(typeof _cfg.saNb==="number"&&_cfg.saNb>=1)?Math.floor(_cfg.saNb):0;UI.saNb=UI.cfg.saNb;
UI.cfg.saChoisi=_cfg.saChoisi===true;UI.cfg.plafond=(typeof _cfg.plafond==="number"&&_cfg.plafond>=1)?Math.floor(_cfg.plafond):0;UI.plafond=UI.cfg.plafond;UI.cfg.sens=_cfg.sens===-1?-1:1;UI.cfg.joker=(_cfg.joker===2?2:(_cfg.joker===true||_cfg.joker===1?1:0));UI.cfg.bonus=_cfg.bonus===true;UI.cfg.carton=_cfg.carton===true;
if(typeof _cfg.noms==="string")UI.cfg.noms=_cfg.noms;
}}catch(e){}
function save(){
try{lsSet("asc",JSON.stringify({
joueurs:S.joueurs,typeCartes:S.typeCartes,tours:S.tours,parisParTour:S.parisParTour,
plisParTour:S.plisParTour,phase:S.phase,paris:S.paris,plis:S.plis,dateDebut:S.dateDebut,numJour:S.numJour||0,optionSansAtout:S.optionSansAtout,nbSansAtout:S.nbSansAtout||0,optionJoker:S.optionJoker,optionBonus:S.optionBonus===true,optionCarton:S.optionCarton===true,plafond:S.plafond||0,gains:S.gains
}))}catch(e){}
archiverSiTerminee();
}
function loadState(){
try{
var r=localStorage.getItem("asc");
if(r)S=normalizeState(JSON.parse(r));
else S=normalizeState({});
}catch(e){S=normalizeState({})}
if(S.tours.length)recomputeCumuls();
}
var UImode="etage";
var UItab="saisie";
var UITheme="bleu";var UIDark=false;
var UIAideOpen={};
try{localStorage.removeItem("ascAideOpen")}catch(e){}
try{var tb=localStorage.getItem("ascTab");if(tb==="config"||tb==="saisie"||tb==="resultats"||tb==="aide"||tb==="reglages")UItab=tb}catch(e){}
try{var m=localStorage.getItem("ascMode2");if(m==="detail"||m==="score"||m==="etage")UImode=m}catch(e){}
var app=document.getElementById("app");
var soustitre=document.getElementById("soustitre");
