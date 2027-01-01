/* ===== 2. CORE — logique métier (aucun DOM) ===== */
var GAINS_DEF={bonus:1,pli:1,carton:1};
var GAINS_CHOIX={bonus:[1,2,5],pli:[1,2,5],carton:[1,2,5,"x2"]};
function normGains(g){
var r={},k;
if(!g||typeof g!=="object")g={};
for(k in GAINS_DEF){
if(k==="carton"&&g[k]==="x2")r[k]="x2";
else r[k]=(GAINS_CHOIX[k].indexOf(g[k])>=0||g[k]===10)?g[k]:GAINS_DEF[k];
}
return r;
}
function gainsActifs(){return(typeof S==="object"&&S&&S.gains)?S.gains:GAINS_DEF}
function libCarton(v){return v==="x2"?"×2":("+"+(parseInt(v,10)||1))}
function montantCarton(scoreBase){
var c=gainsActifs().carton;
if(c==="x2")return scoreBase|0;
var n=parseInt(c,10);
return (isFinite(n)&&n>0)?n:0;
}
function scoreTour(a,p){
var g=gainsActifs();
if(a===p)return a*g.pli+((typeof S==="object"&&S&&S.optionBonus===true)?g.bonus:0);
return -Math.abs(a-p)*g.pli;
}
function cartonsTour(paris,plis,nbCartes,g){
g=g||gainsActifs();
var r=[];
if(g.carton===0||g.carton==="0"||!paris||!plis||!(typeof S==="object"&&S&&S.optionCarton===true))return r;
if(g.carton!=="x2"&&!(parseInt(g.carton,10)>0))return r;
for(var k=0;k<paris.length;k++){
if(nbCartes>0&&parseInt(paris[k],10)===nbCartes&&parseInt(plis[k],10)===nbCartes)r.push(k);
}
return r;
}
function listeValeurs(nbCartes,interdit){
var vals=[];
for(var v=0;v<=nbCartes;v++){if(v!==interdit)vals.push(v)}
return vals.join(", ");
}
function ecartType(v){
if(!v.length)return 0;
var m=v.reduce(function(s,x){return s+x},0)/v.length;
return Math.sqrt(v.reduce(function(s,x){return s+(x-m)*(x-m)},0)/v.length);
}
function trierJoueurs(liste){
return liste.slice().sort(function(a,b){return a.localeCompare(b,LOCALE(),{sensitivity:"base"})});
}
function classements(cumuls){
var n=cumuls.length,idx=cumuls.map(function(c,i){return{c:c,i:i}}).sort(function(a,b){return b.c-a.c||a.i-b.i});
var ranks=new Array(n),r=1;
for(var k=0;k<n;k++){
if(k>0&&idx[k].c<idx[k-1].c)r=k+1;
ranks[idx[k].i]=r;
}
return ranks;
}
/* --- Règles du jeu : méta-données de la partie, tours, étages, espérance --- */
function normalizeState(s){
if(!s||typeof s!=="object")s={};
if(!Array.isArray(s.joueurs))s.joueurs=[];
if(!Array.isArray(s.tours))s.tours=[];
if(!Array.isArray(s.parisParTour))s.parisParTour=[];
if(!Array.isArray(s.plisParTour))s.plisParTour=[];
if(!Array.isArray(s.paris))s.paris=[];
if(!Array.isArray(s.plis))s.plis=[];
if(s.phase!=="plis")s.phase="paris";
if(typeof s.typeCartes!=="number"||s.typeCartes<20||s.typeCartes>52||s.typeCartes%4!==0)s.typeCartes=32;
if(!s.dateDebut)s.dateDebut=null;s.numJour=(typeof s.numJour==="number"&&s.numJour>=1)?Math.floor(s.numJour):0;
if(s.optionSansAtout!=="none"&&s.optionSansAtout!=="each"&&s.optionSansAtout!=="perso")s.optionSansAtout="auto";s.nbSansAtout=(typeof s.nbSansAtout==="number"&&s.nbSansAtout>=1)?Math.floor(s.nbSansAtout):0;
s.plafond=(typeof s.plafond==="number"&&s.plafond>=1&&s.plafond<=60)?Math.floor(s.plafond):0;
s.optionBonus=(s.optionBonus===true||s.optionBonus==="true"||s.optionBonus===1||s.optionBonus==="avec");
s.optionCarton=(s.optionCarton===true||s.optionCarton==="true"||s.optionCarton===1||s.optionCarton==="avec");
s.optionJoker=(s.optionJoker===2||s.optionJoker==="2"||s.optionJoker==="avec2")?"avec2":(s.optionJoker===true||s.optionJoker==="true"||s.optionJoker===1||s.optionJoker==="1"||s.optionJoker==="oui"||s.optionJoker==="avec")?"avec":"sans";
s.gains=normGains(s.gains);
s.cumuls=null;
return s;
}
function recomputeCumuls(){
var n=S.joueurs.length;
var cum=S.joueurs.map(function(){return 0});
var all=[];
for(var t=0;t<S.tours.length;t++){
for(var i=0;i<n;i++)cum[i]+=(S.tours[t][i]||0);
all.push(cum.slice());
}
S.cumuls=all;
}
function nbJokerEl(){var b=document.getElementById("optionJoker");if(!b)return 0;var n=parseInt(b.getAttribute("data-n"),10);if(isNaN(n))n=b.getAttribute("aria-pressed")==="true"?1:0;return n===2?2:(n===1?1:0)}
function nbJokerS(v){return v==="avec2"?2:(v==="avec"?1:0)}
function gameMeta(){
var n=S.joueurs.length,C=S.typeCartes+nbJokerS(S.optionJoker);
var m=Math.floor((C-1)/n);
var sap=true;
var mode=S.optionSansAtout||"auto";
var sa=(mode==="each"||mode==="perso")?"each":(mode==="auto"?"one":"none");
var nbSA=mode==="perso"?Math.min(Math.max(2,S.nbSansAtout||2),Math.max(2,n-1)):n;
var saSize=Math.floor(C/n);
if(sa==="none")m=saSize;
var capP=S.plafond||0;
if(capP>0&&capP<(sa==="none"?m:saSize)){m=Math.min(m,capP);saSize=Math.min(saSize,capP)}
var extraSansAtout=0;
var nbTours=0;
if(m>0){
if(sa==="none")nbTours=2*m-1;
else if(sa==="each")nbTours=m+nbSA+saSize-1;
else nbTours=m+saSize+extraSansAtout;
}
return {
n:n,C:C,m:m,sansAtoutPossible:sap,mode:mode,sa:sa,nbSA:nbSA,saSize:saSize,extraSansAtout:extraSansAtout,
etageMax:sa==="none"?m:saSize,
nbTours:nbTours
};
}
function cartesTour(meta,t){
if(t<meta.m)return t+1;
if(meta.sa==="one"&&t===meta.m)return meta.saSize;
if(meta.sa==="one"&&meta.extraSansAtout&&t===meta.m+1)return meta.n-1;
if(meta.sa==="each"&&t>=meta.m&&t<meta.m+meta.nbSA)return meta.saSize;
if(meta.sa==="none")return 2*meta.m-1-t;
if(meta.sa==="each")return meta.m+meta.nbSA+meta.saSize-1-t;
return meta.m+meta.saSize+meta.extraSansAtout-t;
}
function sensTour(meta,t){
if(meta.sa==="one"&&t===meta.m)return"sans atout";
if(meta.sa==="one"&&meta.extraSansAtout&&t===meta.m+1)return"sans atout";
if(meta.sa==="each"&&t>=meta.m&&t<meta.m+meta.nbSA)return"sans atout";
return t<meta.m?"montée":"descente";
}
function ordre(meta,t){
return S.joueurs.map(function(_,i){return (i+t)%meta.n});
}
function esperanceTotale(meta,jusqua){
var sp=0,se=0;
for(var i=0;i<jusqua;i++){
sp+=S.parisParTour[i].reduce(function(a,b){return a+b},0);
se+=cartesTour(meta,i);
}
return se>0?sp/se:null;
}
function partieEnCours(){
try{
if(!S||!S.joueurs||S.joueurs.length<3)return false;
// Partie démarrée (même terminée) : tours joués, ou phase de saisie, ou date de début
if(S.tours&&S.tours.length>0)return true;
if(S.dateDebut)return true;
if(S.paris&&S.paris.length>0)return true;
if(S.plis&&S.plis.length>0)return true;
if(S.phase==="plis")return true;
// phase paris seule ne suffit pas si aucune vraie partie n'a démarré
if(S.phase==="paris"&&S.dateDebut)return true;
var m=gameMeta();
return !!(m&&m.nbTours>0&&S.tours&&S.tours.length>0&&S.tours.length<=m.nbTours);
}catch(e){return false}
}
function partieAEcraser(){
try{
if(!S||!S.joueurs||S.joueurs.length<3)return false;
return !!(partieEnCours()||(S.tours&&S.tours.length>0)||S.dateDebut);
}catch(e){return false}
}
