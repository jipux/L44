/* ---------- PARTIE ---------- */
var IC_USERS="<svg class=\"ico-info ico-svg ico-users\" viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" focusable=\"false\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"8.2\" r=\"3.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M3.6 19.4c.8-3.2 2.9-4.8 5.4-4.8s4.6 1.6 5.4 4.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M16.2 5.7a3 3 0 0 1 0 5.6M17.6 14.9c2 .5 3.2 2 3.7 4.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>",IC_JOKER="<svg class=\"ico-info ico-svg\" viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" focusable=\"false\"><rect x=\"5.5\" y=\"3.5\" width=\"13\" height=\"17\" rx=\"1.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path class=\"ic-j\" transform=\"translate(11.2 11.6) scale(.8) translate(-11.2 -11.6)\" d=\"M13.8 7.2v6c0 1.9-1.1 3-2.7 3-1.4 0-2.3-.8-2.6-2.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",IC_JOKER2="<svg class=\"ico-info ico-svg ico-joker2\" viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" focusable=\"false\"><rect x=\"5.5\" y=\"3.5\" width=\"13\" height=\"17\" rx=\"1.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path class=\"ic-j2\" transform=\"translate(13.2 13.0) scale(.68) translate(-11.2 -11.6)\" d=\"M13.8 7.2v6c0 1.9-1.1 3-2.7 3-1.4 0-2.3-.8-2.6-2.1\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"1.7\" stroke-opacity=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path class=\"ic-j\" transform=\"translate(9.6 9.2) scale(.8) translate(-11.2 -11.6)\" d=\"M13.8 7.2v6c0 1.9-1.1 3-2.7 3-1.4 0-2.3-.8-2.6-2.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",IC_BONUS="<svg class=\"ico-info ico-svg\" viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" focusable=\"false\"><rect x=\"6\" y=\"5\" width=\"13\" height=\"16\" rx=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M3.5 18V5.5a2 2 0 0 1 2-2H16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path class=\"ic-c\" d=\"M9.2 13.2l2.2 2.4 4.4-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>",IC_ETAGE="<svg class=\"ico-info\" viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" focusable=\"false\" aria-hidden=\"true\"><rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"1.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\"/><path d=\"M6 7.5h12M6 12h12M6 16.5h12\" stroke=\"currentColor\" stroke-width=\"1.4\"/><rect x=\"7.3\" y=\"4.3\" width=\"9.4\" height=\"1.9\" rx=\".4\" fill=\"currentColor\"/></svg>",IC_SANSATOUT="<svg class=\"ico-info\" viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" focusable=\"false\" aria-hidden=\"true\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"5\" width=\"8\" height=\"13\" rx=\"1.5\" transform=\"rotate(-28 12 20)\"/><rect x=\"8\" y=\"5\" width=\"8\" height=\"13\" rx=\"1.5\" transform=\"rotate(28 12 20)\"/><rect x=\"8\" y=\"5\" width=\"8\" height=\"13\" rx=\"1.5\"/></g></svg>";
function icoCarte(){return '<svg class="ico-info ico-svg" viewBox="0 0 24 24" width="30" height="30" focusable="false" aria-hidden="true"><path d="M15 6.5H17.4A1.6 1.6 0 0 1 19 8.1V18.9A1.6 1.6 0 0 1 17.4 20.5H10.6A1.6 1.6 0 0 1 9 18.9V17.5" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="5" y="3.5" width="10" height="14" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>'}
function icoSAinfo(mode){return iconeSA(mode,true).replace('<svg class="ico-svg"','<svg class="ico-info ico-svg"').replace('width="22" height="22"','width="30" height="30"')}
IC_SANSATOUT=icoSAinfo("auto");
var IC_CARTON=IC_BONUS.replace(/<path class="ic-c" d="M9\.2 13\.2[^>]*>/,'<path class="ic-c" d="M12.50 8.90 L13.62 11.86 L16.78 12.01 L14.31 13.99 L15.15 17.04 L12.50 15.30 L9.85 17.04 L10.69 13.99 L8.22 12.01 L11.38 11.86Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>');
function icoJoueursSens(){
var sg=(UI&&UI.cfg&&UI.cfg.sens===-1)?-1:1;
var R=10, A0=154, A1=354, L=4.2, ANG=42, ROT=-12, rad=Math.PI/180;
function X(x){return sg<0?24-x:x}
function P(a){return [12+R*Math.cos(a*rad), 12+R*Math.sin(a*rad)]}
var s=P(A0), e=P(A1), t=(A1+90+ROT)*rad, tx=Math.cos(t), ty=Math.sin(t);
function barbe(g){var b=(180+g*ANG)*rad;
return [e[0]+L*(tx*Math.cos(b)-ty*Math.sin(b)), e[1]+L*(tx*Math.sin(b)+ty*Math.cos(b))]}
var b1=barbe(1), b2=barbe(-1);
function f(p){return X(p[0]).toFixed(2)+" "+p[1].toFixed(2)}
var arc="M"+f(s)+"A"+R+" "+R+" 0 1 "+(sg<0?0:1)+" "+f(e)+"M"+f(b1)+"L"+f(e)+"L"+f(b2);
var st=' fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
return '<svg class="ico-info ico-svg ico-users ico-joueurs" viewBox="0 0 24 24" width="31" height="31" style="overflow:visible" focusable="false" aria-hidden="true">'
+'<path d="'+arc+'"'+st+' stroke-width="1.2"/>'
+'<g transform="translate(12 12) scale(1.3) translate(-12 -12)">'
+'<circle cx="9.9" cy="9.3" r="1.9"'+st+' stroke-width="1.5"/>'
+'<path d="M6.2 16.6c.5-2 2-3.1 3.7-3.1s3.2 1.1 3.7 3.1"'+st+' stroke-width="1.5"/>'
+'<path d="M13.6 7.6a1.9 1.9 0 0 1 0 3.6M14.7 13.7c1.5.4 2.5 1.5 2.9 3"'+st+' stroke-width="1.5"/>'
+'</g></svg>';
}


function infoIcones(n,C,joker,bonus,e,sa,avecPref,mode,carton,bonusVal,cartonVal,jokerHtml,saHtml,etageHtml,cartesHtml){
function col(ic,v){return '<span class="col">'+ic+'<span class="cv">'+v+'</span></span>'}
function grp(h){return '<span class="grp">'+h+'</span>'}
var h="";
if(avecPref){h+=grp(col(icoJoueursSens(),n))+grp((cartesHtml?cartesHtml:col(icoCarte(),C))+(jokerHtml?jokerHtml:(joker?col((joker>=2&&typeof IC_JOKER2!=="undefined"?IC_JOKER2:IC_JOKER),"+"+(joker>1?joker:1)):"")))}
h+=grp((etageHtml?etageHtml:col(IC_ETAGE,e))+(saHtml?saHtml:col(icoSAinfo(mode),(mode==="each"?String(n):(mode==="none"?"0":(mode==="auto"?"1":sa))))));
if(avecPref&&(bonus||carton))h+=grp((bonus?col(IC_BONUS,"+"+(bonusVal||1)):"")+(carton?col(IC_CARTON,libCarton(cartonVal)):""));
return h;
}
function etageRect(nb,sens,meta,sc){
var sa=sens==="sans atout",top=sa||nb===meta.etageMax;
var d=top?"M5 9h14M5 15h14":(sens==="montée"?"M12 20V5M6.5 10.5L12 5l5.5 5.5":"M12 4v15M6.5 13.5L12 19l5.5-5.5");
sc=sc||1;
return '<svg class="ico-svg ico-etage" viewBox="0 0 '+(sa?66:46)+' 24" width="'+Math.round((sa?79:55)*sc)+'" height="'+Math.round(29*sc)+'" focusable="false" aria-hidden="true" style="vertical-align:-6px"><rect x="1" y="1" width="'+(sa?64:44)+'" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="14" y="12.5" text-anchor="middle" dominant-baseline="central" fill="currentColor" font-weight="700" font-family="sans-serif" font-size="'+(String(nb).length>1?12:15)+'">'+nb+'</text><g transform="translate(33 12) scale(.8) translate(-12 -12)"><circle cx="12" cy="12" r="10.4" fill="none" stroke="currentColor" stroke-width="1.7"/><g transform="translate(12 12) scale(.72) translate(-12 -12)"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></g></g>'+(sa?iconeSA("auto",true).replace('<svg ','<svg x="44" y="3" ').replace('width="22" height="22"','width="18" height="18"'):'')+'</svg>';
}
function blocInfosPartie(meta,avecRejouer,avecActions,forceRejouer,compact){
avecActions=true;
var nbSansAtout=meta.sa==="none"?0:(meta.sa==="each"?meta.nbSA:1);
var parts=[];
var enCours=S&&S.joueurs&&S.joueurs.length>=3&&meta.nbTours>0&&S.tours.length<meta.nbTours;
var finie=!!(S&&S.joueurs&&S.joueurs.length>=3&&meta.nbTours>0&&S.tours.length>=meta.nbTours);
var avant=!enCours&&!finie;parts.push('<div class="stats-bloc'+(enCours||avant?' partie-en-cours':'')+(avant?' avant-demarrage':'')+(finie?' partie-finie':'')+(compact&&enCours?' bloc-compact':'')+'">');
var aucuneEnCours=!!avecRejouer&&!enCours;
if(enCours)parts.push('<div class="stats-bloc-titre">'+TR("info.titre.cours")+'<span class="titre-sep" aria-hidden="true">'+logoMini(libEnCours())+'</span><span class="titre-etage">'+etageRect(cartesTour(meta,S.tours.length),sensTour(meta,S.tours.length),meta,.85)+'</span><span class="titre-tour">['+(S.tours.length+1)+'/'+meta.nbTours+']</span></div>');
if(avant)parts.push('<div class="stats-bloc-titre"><span class="titre-sep" aria-hidden="true">'+logoMini(libEnCours())+'</span></div>');
if(enCours&&textePartieDate())parts.push('<div class="stats-date">'+esc(textePartieDate())+'</div>');
var jokerOn=nbJokerS(S.optionJoker),bonusOn=S.optionBonus===true,cartonOn=S.optionCarton===true;
var prefInfo="";
if(S.joueurs&&S.joueurs.length>=3&&!aucuneEnCours){
prefInfo=TR("info.partie",{n:S.joueurs.length})+(bonusOn?TR("info.bonusS"):"")+(cartonOn?TR("info.cartonS"):"")+TR("info.jeu",{C:S.typeCartes})+(jokerOn?TR("info.jokerS")+(jokerOn>1?" ×"+jokerOn:""):"")+TR("info.sep");
}
parts.push('<div style="display:flex;align-items:center;justify-content:space-between;gap:2px;width:100%">');
var choisir=aucuneEnCours||!(S&&S.joueurs&&S.joueurs.length>=3)||!isFinite(meta.etageMax)||!(meta.nbTours>0);
if(choisir)parts.push('<div class="stat stat-choisir">'+TR("info.choose")+'</div>');
else{var txtInfo=prefInfo+TRN("info.floors",nbSansAtout,{e:meta.etageMax});
parts.push('<div class="stat ico-ligne" role="img" aria-label="'+esc(txtInfo)+'" title="'+esc(txtInfo)+'">'+infoIcones(S.joueurs.length,S.typeCartes,jokerOn,bonusOn,meta.etageMax,nbSansAtout,prefInfo!=="",meta.mode,cartonOn,S.gains.bonus,S.gains.carton)+'</div>')}
parts.push('<div class="btns-grille" style="display:grid;grid-template-columns:repeat(2,auto);gap:2px;flex-shrink:0;align-items:center;justify-items:end">');
if(avecRejouer&&S&&S.joueurs&&S.joueurs.length>=3)parts.push('');
if((avecRejouer||forceRejouer)&&S&&S.joueurs&&S.joueurs.length>=3)parts.push('<button type="button" class="sec rejouer-btn" onclick="rejouerMemePartie()" aria-label="'+TR("cfg.replay")+'"><span class="ico-btn" aria-hidden="true">⟳</span></button>');
if(avecActions){
parts.push('<div class="btns" style="margin:0;display:contents" role="group" aria-label="'+TR("game.actions")+'">');
parts.push('<button type="button" class="sec" data-action="load-game" title="'+esc(TR("load.game"))+'" aria-label="'+esc(TR("load.game"))+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="M3.5 7A1.5 1.5 0 0 1 5 5.5h4l2 2.5h8A1.5 1.5 0 0 1 20.5 9.5V17.5A1.5 1.5 0 0 1 19 19H5A1.5 1.5 0 0 1 3.5 17.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg></span></button>');
parts.push('<button type="button" class="sec" data-action="export-csv"'+(S.tours.length?'':' disabled')+' title="'+esc(TR("export.csv"))+'" aria-label="'+esc(TR("export.csv"))+'"><span class="ico-btn" aria-hidden="true"><svg class=\"ico-svg ico-download\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" focusable=\"false\"><path d=\"M12 3.5v11\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\"/><path d=\"M7.8 10.3l4.2 4.2 4.2-4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M4.5 19.5h15\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\"/></svg></span></button>');
parts.push('<button type="button" class="sec" data-action="new" aria-label="'+TR("btn.newGame")+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg ico-plus" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg></span></button>');
parts.push('</div>');
}
parts.push('</div>');
parts.push('</div>');
parts.push('</div>');
return parts.join('');
}
function viewPartie(){
var meta=gameMeta();
var t=S.tours.length;
var ord=ordre(meta,t);
var nbCartes=cartesTour(meta,t);
var restrictionParis=nbCartes>1;
var parts=[],k,idx;
parts.push(blocInfosPartie(meta,false,true,true,true));
if(meta.nbTours>0&&t>=meta.nbTours){
parts.push('<div class="stats-bloc partie-en-cours bloc-tour bloc-fini"><div class="ligne-tour">');
parts.push('<h2 id="etageTitre" style="margin:0;flex:1 1 auto;text-align:center">'+TR("game.over")+'</h2>');
parts.push('<div style="display:flex;gap:8px;flex:0 0 auto"><button type="button" class="sec fini-rejouer" onclick="rejouerMemePartie()" aria-label="'+TR("cfg.replay")+'" title="'+TR("cfg.replay")+'" style="white-space:nowrap;border:2px solid #4ADE80!important"><span class="ico-btn" aria-hidden="true">⟳</span></button><button type="button" class="sec fini-modplis" data-action="mod-plis" aria-label="'+TR("edit.tricks")+'" title="'+TR("edit.tricks")+'" style="white-space:nowrap;border:2px solid #6EA8FF!important"><span class="ico-btn" aria-hidden="true">✎</span></button><button type="button" class="sec fini-undo" data-action="undo" aria-label="'+TR("game.undo")+'" style="white-space:nowrap;border:2px solid #F97316!important"><span class="ico-btn" aria-hidden="true">↩</span></button></div>');
var dateFin=textePartieDate();
parts.push('</div>'+(dateFin?'<div class="ligne-date-fin">'+esc(dateFin)+'</div>':'')+'</div>');
parts.push(scoreDernierTourEtages(meta));
if(!S.cumuls||S.cumuls.length!==S.tours.length)recomputeCumuls();
archiverPartie();
parts.push(buildGraphiqueCumuls(meta,t));
setApp(parts.join(""));
return;
}
parts.push('<div class="stats-bloc partie-en-cours bloc-tour">');
parts.push('<div class="ligne-tour">');
parts.push('<h2 id="etageTitre" style="margin:0;display:flex;align-items:center;gap:6px">'+'<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">'+TR("game.floor",{n:nbCartes,sens:libSens(sensTour(meta,t))}).replace(/\s*[（(][^）)]*[）)]\s*$/,"")+'</span>'+'<svg class="ico-svg ico-etage" viewBox="0 0 '+((sensTour(meta,t)==="sans atout")?66:46)+' 24" width="'+((sensTour(meta,t)==="sans atout")?79:55)+'" height="29" focusable="false" aria-hidden="true"><rect x="1" y="1" width="'+((sensTour(meta,t)==="sans atout")?64:44)+'" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="14" y="12.5" text-anchor="middle" dominant-baseline="central" fill="currentColor" font-weight="700" font-family="sans-serif" font-size="'+(String(nbCartes).length>1?12:15)+'">'+nbCartes+'</text><g transform="translate(33 12) scale(.8) translate(-12 -12)"><circle cx="12" cy="12" r="10.4" fill="none" stroke="currentColor" stroke-width="1.7"/><g transform="translate(12 12) scale(.72) translate(-12 -12)"><path d="'+((sensTour(meta,t)==="sans atout"||nbCartes===meta.etageMax)?"M5 9h14M5 15h14":(sensTour(meta,t)==="montée"?"M12 20V5M6.5 10.5L12 5l5.5 5.5":"M12 4v15M6.5 13.5L12 19l5.5-5.5"))+'" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></g></g>'+((sensTour(meta,t)==="sans atout")?iconeSA("auto",true).replace('<svg ','<svg x="44" y="3" ').replace('width="22" height="22"','width="18" height="18"'):'')+'</svg></h2>');
parts.push('<div class="visuels-etage"><span class="visuel-groupe" aria-hidden="true"><span id="parisVisuels" style="font-style:italic"></span></span><button type="button" class="sec" data-action="undo" aria-label="'+TR("game.undo")+'" style="white-space:nowrap"><span class="ico-btn" aria-hidden="true">↩</span></button><span class="visuel-groupe" aria-hidden="true"><span id="plisVisuels"></span></span></div>');
parts.push('</div>');
parts.push('</div>');
parts.push('<table class="saisie-table" aria-labelledby="etageTitre"><colgroup><col style="width:3.4em"><col><col style="width:3.2em"><col><col style="width:3.2em"></colgroup><thead><tr>');
parts.push('<th scope="col" title="'+TR("th.role.title")+'">'+TR("th.role")+'</th>');
parts.push('<th scope="col">'+TR("th.player")+'</th>');
parts.push('<th scope="col" title="'+TR("th.bids")+'">'+TR("th.bids")+'</th>');
parts.push('<th scope="col" class="saisie-actions-head"><span class="sr-only">'+TR("th.help")+'</span><div class="saisie-actions-btns">'
+((S.phase==="paris"&&S.tours.length>0)?'<button type="button" class="sec saisie-btn-mod" data-action="mod-plis" title="'+TR("edit.tricks")+'" aria-label="'+TR("edit.tricks")+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg ico-edit" viewBox="0 0 24 24" width="16" height="16" focusable="false" aria-hidden="true"><path d="M4 20h4L20 8l-4-4L4 16v4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14.5 5.5 18.5 9.5" stroke="currentColor" stroke-width="1.8"/></svg></span></button>':'<button type="button" class="sec saisie-btn-mod" data-action="mod-paris"'+(S.phase==="paris"?' disabled aria-disabled="true"':'')+' title="'+TR("edit.bids")+'" aria-label="'+TR("edit.bids")+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg ico-edit" viewBox="0 0 24 24" width="16" height="16" focusable="false" aria-hidden="true"><path d="M4 20h4L20 8l-4-4L4 16v4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14.5 5.5 18.5 9.5" stroke="currentColor" stroke-width="1.8"/></svg></span></button>')
+(S.phase==="paris"
?'<button type="button" id="okParis" class="saisie-btn-ok" data-action="ok-paris" disabled aria-label="'+TR("ok.bids")+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg ico-check" viewBox="0 0 24 24" width="16" height="16" focusable="false" aria-hidden="true"><path d="M4.8 12.7l4.4 4.4L19.2 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>'
:'<button type="button" id="okPlis" class="saisie-btn-ok" data-action="ok-plis" disabled aria-label="'+TR("ok.tricks")+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg ico-check" viewBox="0 0 24 24" width="16" height="16" focusable="false" aria-hidden="true"><path d="M4.8 12.7l4.4 4.4L19.2 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>')
+'</div></th>');
parts.push('<th scope="col" title="'+TR("th.tricks")+'">'+TR("th.tricks")+'</th>');
parts.push('</tr></thead><tbody>');
for(k=0;k<meta.n;k++){
idx=ord[k];
var nomJ=esc(S.joueurs[idx]);
var pari=S.paris[k]!==undefined&&S.paris[k]!==""?S.paris[k]:"";
var pli=S.plis[k]!==undefined&&S.plis[k]!==""?S.plis[k]:"";
parts.push('<tr>');
var roleIcon='';
if(k===0)roleIcon='<span class="role-ico role-ico-start" title="'+TR("role.starts")+'" aria-label="'+TR("role.starts")+'">▶</span>';
else if(meta.n>=3&&k===meta.n-2)roleIcon='<span class="role-ico" title="'+TR("role.cuts")+'" aria-label="'+TR("role.cuts")+'"><svg class="ico-svg ico-scissors" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><circle cx="6.5" cy="7" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6.5" cy="17" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.4 8.4 19 17M8.4 15.6 19 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>';
if(k===meta.n-1)roleIcon='<span class="role-ico-cards devant-droite" title="'+TR("role.deals")+'" aria-label="'+TR("role.deals")+'"><span class="carte carte-1"></span><span class="carte carte-2"></span><span class="carte carte-3"></span></span>';
parts.push('<td class="role-col">'+roleIcon+'</td>');
parts.push('<th scope="row"'+(k===0?' class="nom-premier"':'')+' style="white-space:nowrap;font-weight:inherit;text-align:left">'+nomJ+'</th>');
parts.push('<td class="cell-num"><span class="num-step"><input type="text" pattern="[0-9]*" maxlength="2" autocomplete="off" enterkeyhint="next" placeholder="0" id="a'+k+'" data-k="'+k+'" value="'+pari+'" inputmode="numeric" aria-label="'+TR("bid.of",{nom:nomJ})+'"'+(S.phase==="plis"?" disabled":"")+'>'+stepBtns('a'+k,S.phase==="plis")+'</span></td>');
parts.push('<td class="aide-col"><span id="e'+k+'" class="aide small" aria-live="polite"></span><span id="ep'+k+'" class="aide small" aria-live="polite"></span></td>');
parts.push('<td class="cell-num"><span class="num-step"><input type="text" pattern="[0-9]*" maxlength="2" autocomplete="off" enterkeyhint="next" placeholder="0" id="p'+k+'" data-k="'+k+'" value="'+pli+'" inputmode="numeric" aria-label="'+TR("tricks.of",{nom:nomJ})+'"'+(S.phase==="paris"?" disabled":"")+'>'+stepBtns('p'+k,S.phase==="paris")+'</span></td>');
parts.push('</tr>');
}
parts.push('</tbody><tfoot>');
var sigNonEq=restrictionParis?"Σ≠"+nbCartes:"";
parts.push('<tr class="saisie-actions-row"><td></td><td></td><td id="sigNonEqCell" class="'+(restrictionParis?"aide small":"small")+'" aria-live="polite">'+sigNonEq+'</td><td></td><td id="sigEqCell" class="small">Σ='+nbCartes+'</td></tr>');
parts.push('</tfoot></table>');
parts.push('<div id="err" class="err" role="alert" aria-live="assertive"></div>');
if(t>0){parts.push(scoreDernierTourEtages(meta));parts.push(buildGraphiqueCumuls(meta,t));}
setApp(parts.join(""));
UI.lastParisVis="";
UI.lastPlisVis="";
setVisuels(nbCartes);
if(S.phase==="paris")updateParisUI();
else updatePlisUI();
ajusterColJoueur();
requestAnimationFrame(ajusterColJoueur);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ajusterColJoueur);
}
var _cvx=null,_acj={k:"",w:0,set:false};
function ajusterColJoueur(){
try{var tb=document.querySelector("table.saisie-table");if(!tb)return;var cols=tb.querySelectorAll("col");var ths=tb.querySelectorAll("tbody th");if(cols.length<2||!ths.length)return;
var cs=getComputedStyle(ths[0]),font=cs.fontStyle+" "+cs.fontWeight+" "+cs.fontSize+" "+cs.fontFamily,pad=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight),i,noms=[];
for(i=0;i<ths.length;i++)noms.push(ths[i].textContent);
var k=noms.join("\u00a6")+"|"+font+"|"+pad+"|"+window.innerWidth;
if(_acj.k===k){if(_acj.set)cols[1].style.setProperty("width",_acj.w+"px","important");else cols[1].style.removeProperty("width");return}
cols[1].style.removeProperty("width");var maxW=cols[1].getBoundingClientRect().width||ths[0].getBoundingClientRect().width;
if(!_cvx)_cvx=document.createElement("canvas").getContext("2d");var cv=_cvx,w=0;cv.font=font;
for(i=0;i<noms.length;i++)w=Math.max(w,cv.measureText(noms[i]).width+pad);
w=Math.ceil(w+6);var set=w<maxW;_acj={k:k,w:w,set:set};if(set)cols[1].style.setProperty("width",w+"px","important");}catch(e){}
}
var _rzC=0;window.addEventListener("resize",function(){if(_rzC)return;_rzC=requestAnimationFrame(function(){_rzC=0;ajusterColJoueur()})});
function iconeContratSvg(taille,jaune){
return '<svg class="ico-svg ico-contrat" viewBox="0 0 24 24" width="'+taille+'" height="'+taille+'" focusable="false" aria-hidden="true" style="vertical-align:-1px;margin-right:2px"><rect x="6" y="5" width="13" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.5 18V5.5a2 2 0 0 1 2-2H16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path class="ic-c" d="M9.2 13.2l2.2 2.4 4.4-5" fill="none" stroke="#facc15" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function iconeSimComm(ic,actif,cle,taille){
var s=String(ic).replace(/width="\d+" height="\d+"/,'width="'+taille+'" height="'+taille+'"');
return '<span class="bonus-ico" aria-pressed="'+(actif?"true":"false")+'" title="'+TR(cle)+'" style="cursor:default;padding:0;margin-right:3px;vertical-align:-4px;color:inherit">'+s+'</span>';
}
function iconeCartonCommentaire(taille,actif){return iconeSimComm(IC_CARTON,actif,"cfg.carton",taille)}
function etoileCartonSvg(taille){
return '<span title="'+TR("g.carton.title")+'"><svg class="ico-svg ico-star-pleine" viewBox="0 0 24 24" width="'+taille+'" height="'+taille+'" focusable="false" aria-hidden="true"><path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" fill="#facc15" stroke="#facc15" stroke-width="1.7" stroke-linejoin="round"/></svg></span> ';
}
function buildScoreTable(meta,t){
if(!S.cumuls||S.cumuls.length!==S.tours.length)recomputeCumuls();
var parts=[];
parts.push('<div class="score-title stats-bloc partie-en-cours"><h2 style="margin:0">'+(t>0?(function(){var nc=cartesTour(meta,t-1),sn=sensTour(meta,t-1);return '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">'+TR("th.floor")+' '+nc+'</span><svg class="ico-svg ico-etage" viewBox="0 0 '+((sn==="sans atout")?66:46)+' 24" width="'+((sn==="sans atout")?79:55)+'" height="29" focusable="false" aria-hidden="true"><rect x="1" y="1" width="'+((sn==="sans atout")?64:44)+'" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="14" y="12.5" text-anchor="middle" dominant-baseline="central" fill="currentColor" font-weight="700" font-family="sans-serif" font-size="'+(String(nc).length>1?12:15)+'">'+nc+'</text><g transform="translate(33 12) scale(.8) translate(-12 -12)"><circle cx="12" cy="12" r="10.4" fill="none" stroke="currentColor" stroke-width="1.7"/><g transform="translate(12 12) scale(.72) translate(-12 -12)"><path d="'+((sn==="sans atout"||nc===meta.etageMax)?"M5 9h14M5 15h14":(sn==="montée"?"M12 20V5M6.5 10.5L12 5l5.5 5.5":"M12 4v15M6.5 13.5L12 19l5.5-5.5"))+'" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></g></g>'+((sn==="sans atout")?iconeSA("auto",true).replace('<svg ','<svg x="44" y="3" ').replace('width="22" height="22"','width="18" height="18"'):'')+'</svg>'})():TR("res.title"))+'</h2><button type="button" class="sec mode-btn'+(UImode==="etage"?' mode-active':'')+'" data-action="set-mode" data-mode="etage">'+TR("mode.floors")+'</button><button type="button" class="sec mode-btn'+(UImode==="score"?' mode-active':'')+'" data-action="set-mode" data-mode="score">'+TR("mode.score")+'</button><button type="button" class="sec mode-btn'+(UImode==="detail"?' mode-active':'')+'" data-action="set-mode" data-mode="detail">'+TR("mode.detail")+'</button></div>');
parts.push('<div class="score-wrap"><table class="score-table"><thead><tr><th>'+TR("th.floor")+'</th>');
var i,x;
var starterIdx=ordre(meta,t)[0];
for(i=0;i<meta.n;i++)parts.push('<th'+(i===starterIdx?' class="starter"':'')+'>'+esc(S.joueurs[i])+'</th>');
parts.push('<th title="'+TR("th.sum.title")+'">Σ</th><th title="'+TR("th.max.title")+'">|Δ|</th><th title="'+TR("th.sd.title")+'">σ</th><th title="'+TR("th.exp.title")+'">Ε</th></tr></thead><tbody>');
for(x=0;x<meta.nbTours;x++){
if(x>t)break;
var joue=x<S.tours.length,r=joue?S.tours[x]:null;
var cum=joue?S.cumuls[x]:null;
var ranks=joue?classements(cum):null;
var ranksPrev=null;
if(joue&&x>0)ranksPrev=classements(S.cumuls[x-1]);
var st="—",st2="—",st3="—",ct="—",ct2="—",ct3="—",esperance="—",esperanceTot="—";
var c=cartesTour(meta,x);
var cartonsIdx=joue?cartonsTour(S.parisParTour[x],S.plisParTour[x],c,S.gains):[];
if(joue){
st=r.reduce(function(a,b){return a+b},0);
st2=Math.abs(Math.max.apply(null,r)-Math.min.apply(null,r));
st3=ecartType(r).toFixed(1).replace(".",decSep());
ct=cum.reduce(function(a,b){return a+b},0);
ct2=Math.abs(Math.max.apply(null,cum)-Math.min.apply(null,cum));
ct3=ecartType(cum).toFixed(1).replace(".",decSep());
var sp=S.parisParTour[x].reduce(function(a,b){return a+b},0);
esperance=(sp/c).toFixed(1).replace(".",decSep());
var et=esperanceTotale(meta,x+1);
esperanceTot=et!==null?et.toFixed(1).replace(".",decSep()):"—";
}else if(x===t&&S.phase==="paris"){
var spc=S.paris.filter(function(v){return v!==""&&!isNaN(parseInt(v,10))}).reduce(function(a,b){return a+parseInt(b,10)},0);
if(S.paris.filter(function(v){return v!==""}).length)esperance=(spc/c).toFixed(1).replace(".",decSep());
}
var classesLigne=[];
if(x===t)classesLigne.push("en-cours");
var dernierJoue=joue&&x===S.tours.length-1;
if(dernierJoue)classesLigne.push("dernier-joue");
parts.push('<tr'+(classesLigne.length?' class="'+classesLigne.join(" ")+'"':'')+'>');
var lib=String(c);
if(sensTour(meta,x)==="sans atout")lib+=TR("abbr.sa");
else lib+=(x<meta.m?"↑":"↓");
parts.push('<th scope="row"'+(x===t?' class="starter"':'')+'>'+(joue?'<button type="button" class="tour-edit" data-action="edit-tour" data-t="'+x+'" title="'+esc(TR("edit.tour.aria",{n:x+1}))+'" aria-label="'+esc(TR("edit.tour.aria",{n:x+1}))+'">'+lib+'<span class="tour-edit-ico" aria-hidden="true"><svg class="ico-svg ico-edit" viewBox="0 0 24 24" width="14" height="14" focusable="false" aria-hidden="true"><path d="M4 20h4L20 8l-4-4L4 16v4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14.5 5.5 18.5 9.5" stroke="currentColor" stroke-width="1.8"/></svg></span></button>':lib)+'</th>');
var starterIdx=ordre(meta,x)[0];
for(i=0;i<meta.n;i++){
if(!joue){
if(i===starterIdx)parts.push('<td>'+(x===t?'<span class="starter" title="'+TR("starter.title")+'" aria-label="'+TR("starter.title")+'">▶</span>':'<span class="starter" title="'+TR("starter.title")+'" aria-label="'+TR("starter.title")+'">▶</span>')+'</td>');
else parts.push("<td>—</td>");
continue}
var k=ordre(meta,x).indexOf(i);
var pr=(S.parisParTour[x]&&k>=0)?S.parisParTour[x][k]:"?";
var pl=(S.plisParTour[x]&&k>=0)?S.plisParTour[x][k]:"?";
var debutTour=ordre(meta,x)[0]===i;
var plP=pl+"/"+(debutTour?'<span class="starter">'+pr+'</span>':String(pr));
var meilleur=r[i]===Math.max.apply(null,r)&&r[i]>0;
var etCarton=cartonsIdx.indexOf(k)>=0?etoileCartonSvg(18):'';
var scoreAff=etCarton+(meilleur&&!etCarton?'<span style="color:var(--aide)"><svg class="ico-svg ico-star" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg></span> ':'')+'<span class="sc-'+(r[i]>0?"pos":(r[i]<0?"neg":"nul"))+'">'+(r[i]>=0?"+"+r[i]:String(r[i]))+'</span>';
var rg=ranks[i];
var leader=rg===1;
var delta="";
if(ranksPrev){
var prev=ranksPrev[i];
if(prev>rg)delta=' <span class="small" style="color:var(--leader)">▲'+(prev-rg)+"</span>";
else if(prev<rg)delta=' <span class="small" style="color:var(--err)">▼'+(rg-prev)+"</span>";
}
var classementTxt=rangOrdinal(ranks[i])+' <span class="'+(leader?"score-meneur":"")+'">['+cum[i]+"]</span>"+delta;
if(UImode==="score"){
parts.push('<td class="'+(leader?"leader":"")+'"><div class="small">'+etCarton+(dernierJoue?"<b>"+classementTxt+"</b>":classementTxt)+"</div></td>");
}else if(UImode==="etage"){
parts.push('<td class="'+(leader?"leader":"")+'"><span style="white-space:nowrap">'+scoreAff+' <span class="small">'+plP+'</span></span></td>');
}else{
parts.push('<td class="'+(leader?"leader":"")+'"><span style="white-space:nowrap">'+scoreAff+' <span class="small">'+plP+'</span></span><div class="small">'+(dernierJoue?"<b>"+classementTxt+"</b>":classementTxt)+"</div></td>");
}
}
if(UImode==="score"){
parts.push("<td>"+(joue?"<div class=\"small\">"+ct+"</div>":"—")+"</td>");
parts.push("<td>"+(joue?"<div class=\"small\">"+ct2+"</div>":"—")+"</td>");
parts.push("<td>"+(joue?"<div class=\"small\">"+ct3+"</div>":"—")+"</td>");
parts.push("<td>"+(esperanceTot!=="—"?"<div class=\"small\">"+esperanceTot+"</div>":"—")+"</td>");
}else if(UImode==="etage"){
parts.push("<td>"+st+"</td>");
parts.push("<td>"+st2+"</td>");
parts.push("<td>"+st3+"</td>");
parts.push("<td>"+esperance+"</td>");
}else{
parts.push("<td>"+st+(joue?"<div class=\"small\">"+ct+"</div>":"")+"</td>");
parts.push("<td>"+st2+(joue?"<div class=\"small\">"+ct2+"</div>":"")+"</td>");
parts.push("<td>"+st3+(joue?"<div class=\"small\">"+ct3+"</div>":"")+"</td>");
parts.push("<td>"+esperance+(esperanceTot!=="—"?"<div class=\"small\">"+esperanceTot+"</div>":"")+"</td>");
}
parts.push("</tr>");
}
parts.push("</tbody></table></div>");
return parts.join("");
}
function scoreDernierTourEtages(meta){
var t=S.tours.length;
if(t===0)return '';
var x=t-1,r=S.tours[x],cum=S.cumuls[x],ranks=classements(cum),ranksPrev=x>0?classements(S.cumuls[x-1]):null;
var c=cartesTour(meta,x),parts=[],i;
var st=r.reduce(function(a,b){return a+b},0);
var st2=Math.abs(Math.max.apply(null,r)-Math.min.apply(null,r));
var st3=ecartType(r).toFixed(1).replace(".",decSep());
var sp=S.parisParTour[x].reduce(function(a,b){return a+b},0);
var esperance=(sp/c).toFixed(1).replace(".",decSep());
var cartonsIdx=cartonsTour(S.parisParTour[x],S.plisParTour[x],c,S.gains);
var etoileCarton='<svg class="ico-svg ico-star-pleine" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" fill="#facc15" stroke="#facc15" stroke-width="1.7" stroke-linejoin="round"/></svg>',etoileCartonPetite='<svg class="ico-svg ico-star-pleine" viewBox="0 0 24 24" width="18" height="18" focusable="false" aria-hidden="true"><path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" fill="#facc15" stroke="#facc15" stroke-width="1.7" stroke-linejoin="round"/></svg>';
var cartonsNoms=cartonsIdx.map(function(k){return S.joueurs[ordre(meta,x)[k]]});
parts.push('<div class="score-tour-bloc"><h2>'+TR("score.round",{c:c})+(sensTour(meta,x)==="sans atout"?' ('+TR("sens.sansAtout")+')':'')+(cartonsNoms.length?' — '+etoileCarton+' '+TR("g.carton.title")+' : '+esc(cartonsNoms.join(", "))+' ('+libCarton(S.gains.carton)+')':'')+'</h2>');
parts.push('<table class="score-tour-table"><thead><tr><th>'+TR("th.floor")+'</th>');
var starterIdx=ordre(meta,x)[0];
for(i=0;i<meta.n;i++)parts.push('<th'+(i===starterIdx?' class="starter"':'')+'>'+esc(S.joueurs[i])+'</th>');
parts.push('<th title="'+TR("th.sum.round")+'">Σ</th><th title="'+TR("th.max.title")+'">|Δ|</th><th title="'+TR("th.sd.title")+'">σ</th><th title="'+TR("th.exp.title")+'">Ε</th></tr></thead><tbody>');
parts.push('<tr class="dernier-joue">');
var lib=String(c);
if(sensTour(meta,x)==="sans atout")lib+=TR("abbr.sa");
else lib+=(x<meta.m?"↑":"↓");
parts.push('<th scope="row">'+lib+'</th>');
for(i=0;i<meta.n;i++){
var k=ordre(meta,x).indexOf(i);
var pr=S.parisParTour[x][k],pl=S.plisParTour[x][k];
var debutTour=starterIdx===i;
var plP=pl+"/"+(debutTour?'<span class="starter">'+pr+'</span>':String(pr));
var meilleur=r[i]===Math.max.apply(null,r)&&r[i]>0;
var scoreAff=(meilleur&&cartonsIdx.indexOf(k)<0?'<span style="color:var(--aide)"><svg class="ico-svg ico-star" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg></span> ':'')+(r[i]>=0?"+"+r[i]:String(r[i]));
if(cartonsIdx.indexOf(k)>=0)scoreAff='<span title="'+TR("g.carton.title")+'">'+etoileCartonPetite+'</span> '+scoreAff;
var rg=ranks[i],leader=rg===1,delta="";
if(ranksPrev){
var prev=ranksPrev[i];
if(prev>rg)delta=' <span class="small" style="color:var(--leader)">▲'+(prev-rg)+"</span>";
else if(prev<rg)delta=' <span class="small" style="color:var(--err)">▼'+(rg-prev)+"</span>";
}
var classementTxt=rangOrdinal(rg)+' <span class="'+(leader?"score-meneur":"")+'">['+cum[i]+"]</span>"+delta;
parts.push('<td class="'+(leader?"leader":"")+'"><span style="white-space:nowrap">'+scoreAff+' <span class="small">'+plP+'</span></span></td>');
}
parts.push('<td>'+st+'</td><td>'+st2+'</td><td>'+st3+'</td><td>'+esperance+'</td>');
parts.push('</tr></tbody></table></div>');
return parts.join('');
}
var GRAPHE_COULEURS=["#60A5FA","#F97316","#4ADE80","#E5484D","#B14AED","#FACC15","#2DD4BF","#F472B6","#9CA3AF","#A3E635"];




var GRAPHE_TRAITS=["","6 3","2 3","8 3 2 3"];
function simOpt(){
var b=UI.simBonus===true||UI.simBonus===false?UI.simBonus:S.optionBonus===true;
var c=UI.simCarton===true||UI.simCarton===false?UI.simCarton:S.optionCarton===true;
return {b:b,c:c};
}
function cumulsSim(meta,t){
var o=simOpt();
if(o.b===(S.optionBonus===true)&&o.c===(S.optionCarton===true))return S.cumuls;
var g=gainsActifs(),n=S.joueurs.length,cum=S.joueurs.map(function(){return 0}),all=[],x,k;
var cn=parseInt(g.carton,10),cartonOk=g.carton==="x2"||(isFinite(cn)&&cn>0);
for(x=0;x<S.tours.length;x++){
var nc=cartesTour(meta,x),ord=ordre(meta,x);
for(k=0;k<n;k++){
var a=parseInt(S.parisParTour[x][k],10),p=parseInt(S.plisParTour[x][k],10),sc;
if(a===p){sc=a*g.pli+(o.b?g.bonus:0);if(o.c&&cartonOk&&nc>0&&a===nc)sc+=(g.carton==="x2"?sc:cn)}
else sc=-Math.abs(a-p)*g.pli;
cum[ord[k]]+=sc;
}
all.push(cum.slice());
}
return all;
}
function boutonsSimGraphe(enTitre){
var o=simOpt(),g=gainsActifs();
function bt(act,key,ic,val,on){
var s=String(ic).replace(/width="\d+" height="\d+"/,'width="24" height="24"');
var tg=enTitre?'span role="button" tabindex="0"':'button type="button"',tf=enTitre?'span':'button';
return '<'+tg+' class="bonus-ico" data-action="'+act+'"'+(on?'':' data-off="1"')+' aria-pressed="'+on+'" aria-label="'+esc(TR(key))+'" title="'+esc(TR(key))+'"><span class="col">'+s+'<span class="cv">'+val+'</span></span></'+tf+'>';
}
return '<span class="graphe-options" role="group"><span class="graphe-opt">'+bt("sim-bonus","cfg.bonus",IC_BONUS,"+"+(g.bonus||1),o.b)+bt("sim-carton","cfg.carton",IC_CARTON,libCarton(g.carton||1),o.c)+'</span></span>';
}
function libResultatFinal(){return TR("hi.final")}
function buildGraphiqueCumuls(meta,t,hist){
var JOU=S.joueurs,CU;
if(hist){JOU=hist.p;var cr=JOU.map(function(){return 0});CU=hist.t.map(function(r){for(var z=0;z<cr.length;z++)cr[z]+=(r[z]||0);return cr.slice()});if(t<2||!CU.length)return "";}
else{if(!S.cumuls||S.cumuls.length!==S.tours.length)recomputeCumuls();
if(t<2||!S.cumuls.length)return "";
CU=cumulsSim(meta,t);}
var n=JOU.length,W=360,H=254,L=68,R=Math.min(112,Math.max(48,Math.max.apply(null,JOU.map(function(s){return String(s).length}))*7.3+14)),T=14,B=44,i,k,v;
var mn=0,mx=0;
for(k=0;k<CU.length;k++)for(i=0;i<n;i++){v=CU[k][i];if(v<mn)mn=v;if(v>mx)mx=v}
if(mx===mn)mx=mn+1;
var span=mx-mn,step=Math.pow(10,Math.floor(Math.log(span/5)/Math.LN10)),mm=span/5/step;
step*=mm>5?10:(mm>2?5:(mm>1?2:1));
var y0=Math.floor(mn/step)*step,y1=Math.ceil(mx/step)*step;
var N=(meta&&meta.nbTours>0)?Math.max(meta.nbTours,t):t;
var deux=((W-L-R)/Math.max(1,N-1))<(String(N).length*8.8+3);
if(deux)B=60;
function X(j){return L+6+(W-L-R-12)*(j-1)/Math.max(1,N-1)}
function Y(val){return T+(H-T-B)*(1-(val-y0)/(y1-y0))}
var s=['<svg class="graphe-cumuls" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(TR("chart.aria"))+'" focusable="false"><defs><clipPath id="gclip"><rect x="'+L+'" y="'+T+'" width="'+(W-L-R)+'" height="'+(H-T-B)+'"/></clipPath></defs>'];
for(k=1;k<=N;k++)s.push('<line x1="'+X(k).toFixed(1)+'" x2="'+X(k).toFixed(1)+'" y1="'+T+'" y2="'+(H-B)+'" stroke="currentColor" stroke-opacity="'+'.1'+'" stroke-width="1"/>');
var z0=false;
for(v=y0;v<=y1+step/2;v+=step){
if(Math.abs(v)<step/1000){v=0;z0=true;continue}
s.push('<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v).toFixed(1)+'" y2="'+Y(v).toFixed(1)+'" stroke="currentColor" stroke-opacity=".15" stroke-width="1"/>');
}
s.push('<line class="ligne-zero" x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(0).toFixed(1)+'" y2="'+Y(0).toFixed(1)+'" stroke="currentColor" stroke-opacity=".6" stroke-width="1.4"/>');
var etq={},posE=[],qq,ii;
for(ii=0;ii<n;ii++)for(qq=-1;qq<t;qq++){var ve=qq<0?0:CU[qq][ii];etq[ve]=(ve in etq&&etq[ve]!==ii)?-1:ii}
var cles=Object.keys(etq).map(Number).sort(function(a,b){return (a===0?-1:b===0?1:0)||a-b});
function etiq(val,col,op){
var yy=Y(val);
for(var z=0;z<posE.length;z++)if(Math.abs(posE[z]-yy)<9)return;
posE.push(yy);
s.push('<text x="'+(L-6)+'" y="'+(yy+4).toFixed(1)+'" text-anchor="end" font-size="10.5" fill="'+col+'" fill-opacity="'+op+'">'+val+'</text>');
}
var fin={},lv=[];
for(ii=0;ii<n;ii++){var vf=CU[t-1][ii];fin[vf]=(vf in fin&&fin[vf]!==ii)?-1:ii}
Object.keys(fin).map(Number).sort(function(a,b){return b-a}).forEach(function(val){lv.push({val:val,y:Y(val),p:fin[val]})});
if(!(0 in fin)){lv.push({val:0,y:Y(0),p:-2});lv.sort(function(a,b){return b.val-a.val})}
for(qq=1;qq<lv.length;qq++)if(lv[qq].y-lv[qq-1].y<10)lv[qq].y=lv[qq-1].y+10;
lv.forEach(function(e){
posE.push(e.y);
s.push('<text x="'+(L-6)+'" y="'+(e.y+4).toFixed(1)+'" text-anchor="end" font-size="15.5" font-weight="'+(e.p===-2?400:700)+'" fill="'+(e.p>=0?GRAPHE_COULEURS[e.p%GRAPHE_COULEURS.length]:"currentColor")+'"'+(e.p===-2?' fill-opacity=".7"':'')+'>'+e.val+'</text>');
delete etq[e.val];
});
cles=Object.keys(etq).map(Number).sort(function(a,b){return (a===0?-1:b===0?1:0)||a-b});
for(k=1;k<=N;k++){
s.push('<text x="'+X(k).toFixed(1)+'" y="'+(deux&&k%2===1?H-40:H-22)+'" text-anchor="middle" font-size="15.5" fill="currentColor" fill-opacity=".75">'+k+'</text>');
}
for(i=0;i<n;i++){
var colT=GRAPHE_COULEURS[i%GRAPHE_COULEURS.length];
{
var vv=CU[t-1][i];
s.push('<line x1="'+X(1).toFixed(1)+'" x2="'+X(t).toFixed(1)+'" y1="'+Y(vv).toFixed(1)+'" y2="'+Y(vv).toFixed(1)+'" stroke="'+colT+'" stroke-opacity=".45" stroke-width="1.2"/>');
}
}
var ranks=classements(CU[t-1]);
function decChev(vals,i0){
var m=0,pos=0,q2,ref=vals?vals[i0]:0;
for(q2=0;q2<n;q2++){if((vals?vals[q2]:0)===ref){if(q2<i0)pos++;m++}}
return m>1?(pos-(m-1)/2)*3.6:0;
}
for(i=0;i<n;i++){
var pts=[];
for(k=0;k<t;k++)pts.push([X(k+1),Y(CU[k][i])+decChev(CU[k],i)]);
var col=GRAPHE_COULEURS[i%GRAPHE_COULEURS.length],dash=GRAPHE_TRAITS[Math.floor(i/GRAPHE_COULEURS.length)%GRAPHE_TRAITS.length];
var lead=ranks[i]===1;
s.push('<polyline points="'+pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" ")+'" fill="none" stroke="'+col+'" stroke-width="'+(lead?3.2:1.8)+'" stroke-linejoin="round" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'><title>'+esc(JOU[i])+'</title></polyline>');
for(k=0;k<pts.length-1;k++)s.push('<circle cx="'+pts[k][0].toFixed(1)+'" cy="'+pts[k][1].toFixed(1)+'" r="'+(lead?2.8:2.3)+'" fill="'+col+'"/>');
var last=pts[pts.length-1];
s.push('<circle cx="'+last[0].toFixed(1)+'" cy="'+last[1].toFixed(1)+'" r="'+(lead?4:3)+'" fill="'+col+'"/>');
}
s.push('<text x="'+(L-6)+'" y="'+(H-22)+'" text-anchor="end" font-size="15.5" font-weight="600" fill="currentColor" fill-opacity=".8">'+esc(TR("chart.x"))+'</text>');
s.push('<text transform="translate(15 '+((T+H-B)/2).toFixed(1)+') rotate(-90)" text-anchor="middle" font-size="15" font-weight="600" fill="currentColor" fill-opacity=".8">'+esc(TR("chart.y"))+'</text>');
var ordre=[];for(i=0;i<n;i++)ordre.push(i);
var cumT=CU[t-1];
ordre.sort(function(a,b){return cumT[b]-cumT[a]||a-b});
{var el=[],qa;
for(i=0;i<n;i++)el.push({i:i,y:Y(CU[t-1][i])+decChev(CU[t-1],i)});
el.sort(function(p,q2){return p.y-q2.y||p.i-q2.i});
for(qa=1;qa<el.length;qa++)if(el[qa].y-el[qa-1].y<16)el[qa].y=el[qa-1].y+16;
var dep=el.length?el[el.length-1].y-(H-B+4):0;
if(dep>0)for(qa=0;qa<el.length;qa++)el[qa].y-=dep;
for(qa=el.length-2;qa>=0;qa--)if(el[qa+1].y-el[qa].y<16)el[qa].y=el[qa+1].y-16;
el.forEach(function(e){var cl=GRAPHE_COULEURS[e.i%GRAPHE_COULEURS.length];
s.push('<text class="etiq-joueur" x="'+(X(t)+8).toFixed(1)+'" y="'+(e.y+4.8).toFixed(1)+'" font-size="13.5" font-weight="'+(ranks[e.i]===1?700:600)+'" fill="'+cl+'">'+esc(JOU[e.i])+'</text>')})}
s.push('</svg>');

return '<div class="graphe-bloc"><h2>'+(hist?libResultatFinal():TR("chart.title"))+(hist?"":boutonsSimGraphe())+iconePartager(false)+'</h2>'+(hist?synthHisto(hist):'')+s.join("")+'</div>';
}
function buildClassementFinal(meta){
if(!S.cumuls||S.cumuls.length!==S.tours.length)recomputeCumuls();
archiverPartie();
var cum=S.cumuls[S.cumuls.length-1];
var ranks=classements(cum);
var parts=[];
parts.push('<h2>'+TR("rank.final")+textePartieJour()+'</h2>');
parts.push('<table><thead><tr><th>'+TR("th.rank")+'</th><th>'+TR("th.player")+'</th><th>'+TR("th.score")+'</th></tr></thead><tbody>');
var ordIdx=cum.map(function(c,i){return{c:c,i:i}}).sort(function(a,b){return b.c-a.c||a.i-b.i});
for(var k=0;k<ordIdx.length;k++){
var it=ordIdx[k],r=ranks[it.i];
var leader=r===1;
parts.push('<tr'+(leader?' class="leader-row"':'')+'>');
parts.push('<td>'+(leader?'<span class="score-meneur">'+rangOrdinal(r)+'</span>':rangOrdinal(r))+'</td>');
parts.push('<td style="color:'+GRAPHE_COULEURS[it.i%GRAPHE_COULEURS.length]+'!important;font-weight:700">'+esc(S.joueurs[it.i])+'</td>');
parts.push('<td class="'+(leader?'leader':'')+'"><span class="'+(leader?'score-meneur':'')+'">'+(cum[it.i]>=0?'+'+cum[it.i]:String(cum[it.i]))+'</span></td>');
parts.push('</tr>');
}
parts.push('</tbody></table>');
return parts.join('');
}
function setVisuels(nbCartes,sommeParis,sommePlis,sousPari){
sommeParis=sommeParis||0;sommePlis=sommePlis||0;
var pv=visuelParis(nbCartes,sommeParis,sousPari),pl=visuelPlis(nbCartes,sommePlis);
if(pv!==UI.lastParisVis){
var d=document.getElementById("parisVisuels");
if(d)d.innerHTML=pv;
UI.lastParisVis=pv;
}
if(pl!==UI.lastPlisVis){
var d2=document.getElementById("plisVisuels");
if(d2)d2.innerHTML=pl;
UI.lastPlisVis=pl;
}
}
function setInvalid(inp,on){
if(!inp)return;
if(on){inp.classList.add("invalid");inp.style.border="2px solid #c0392b"}
else{inp.classList.remove("invalid");inp.style.border=""}
}
function setAide(el,text,cls,align){
if(!el)return;
el.textContent=text||"";
el.className=((cls||"aide")+" small"+(align?" msg-"+align:""));
}
function updateParisUI(){
var meta=gameMeta();
var t=S.tours.length;
var nbCartes=cartesTour(meta,t);
var restrictionParis=nbCartes>1;
var n=meta.n;
var somme=0,valide=true,tousRemplis=true,k;
for(k=0;k<n;k++){
var inp=document.getElementById("a"+k);
var aide=document.getElementById("e"+k);
if(!inp)continue;
var raw=inp.value,v=raw===""?NaN:parseInt(raw,10);
if(raw==="")tousRemplis=false;
var okLocal=!isNaN(v)&&v>=0&&v<=nbCartes;
if(okLocal)somme+=v;else if(raw!=="")valide=false;
if(raw!==""&&!okLocal){
setInvalid(inp,true);
setAide(aide,TR("msg.range",{n:nbCartes}),"err","paris");
}else{
setInvalid(inp,false);
setAide(aide,okLocal?"":TR("msg.range",{n:nbCartes}),false,"paris");
}
}
var conforme=!restrictionParis||!tousRemplis||somme!==nbCartes;
if(tousRemplis&&restrictionParis&&somme===nbCartes){
conforme=false;
setInvalid(document.getElementById("a"+(n-1)),true);
setAide(document.getElementById("e"+(n-1)),"Σ≠"+nbCartes,"err","paris");
}
// dernier pari hint
if(restrictionParis){
var sommePrev=0,tousPrev=true;
for(k=0;k<n-1;k++){
var raw=document.getElementById("a"+k).value;
if(raw===""){tousPrev=false;break}
var v=parseInt(raw,10);
if(isNaN(v)||v<0||v>nbCartes){tousPrev=false;break}
sommePrev+=v;
}
var interdit=nbCartes-sommePrev;
var aideLast=document.getElementById("e"+(n-1));
var rawLast=document.getElementById("a"+(n-1)).value;
if(tousPrev&&interdit>=0&&interdit<=nbCartes){
if(rawLast==="")setAide(aideLast,"0, 2 ou 3".replace("2 ou 3",listeValeurs(nbCartes,interdit)),false,"paris");
else{
var vLast=parseInt(rawLast,10);
if(!isNaN(vLast)&&vLast===interdit)setAide(aideLast,TR("msg.forbidden",{n:interdit}),"err","paris");
}
}
}
var btn=document.getElementById("okParis");
if(btn)btn.disabled=!(valide&&tousRemplis&&conforme);
var sn=document.getElementById("sigNonEqCell");
if(sn&&restrictionParis){
sn.className=(tousRemplis&&somme===nbCartes)?"err small":"aide small";
}
var se=document.getElementById("sigEqCell");
if(se)se.className="small";
setVisuels(nbCartes,somme,sommeChamps("p",n,nbCartes),tousRemplis&&somme<nbCartes);
}
function updatePlisUI(){
var meta=gameMeta();
var t=S.tours.length;
var nbCartes=cartesTour(meta,t);
var n=meta.n;
// auto-fill last
var vides=[],somme=0,k;
for(k=0;k<n;k++){
var raw=document.getElementById("p"+k).value;
if(raw==="")vides.push(k);
else{
var v=parseInt(raw,10);
if(isNaN(v)||v<0||v>nbCartes){vides=[];break}
somme+=v;
}
}
if(vides.length>0){
var reste=nbCartes-somme;
if(reste===0){
for(var vi=0;vi<vides.length;vi++){
var inpV=document.getElementById("p"+vides[vi]);
if(inpV&&inpV.value===""&&inpV!==document.activeElement)inpV.value="0";
}
}else if(vides.length===1&&reste>=0&&reste<=nbCartes){
var inp=document.getElementById("p"+vides[0]);
if(inp&&inp.value===""&&inp!==document.activeElement)inp.value=String(reste);
}
}
var sommeSaisie=0,qs;
for(qs=0;qs<n;qs++){var vs=parseInt(document.getElementById("p"+qs).value,10);if(!isNaN(vs)&&vs>=0&&vs<=nbCartes)sommeSaisie+=vs}
somme=0;var valide=true,tousRemplis=true,dernierSaisi=-1;
for(k=0;k<n;k++){
var inp=document.getElementById("p"+k),aide=document.getElementById("ep"+k);
var raw=inp.value,v=raw===""?NaN:parseInt(raw,10);
if(raw==="")tousRemplis=false;
var okLocal=!isNaN(v)&&v>=0&&v<=nbCartes;
if(okLocal){somme+=v;dernierSaisi=k}else if(raw!=="")valide=false;
if(raw!==""&&!okLocal){
setInvalid(inp,true);setAide(aide,TR("msg.range",{n:nbCartes}),"err","plis");
}else if(okLocal){
setInvalid(inp,false);
var sc=scoreTour(S.paris[k],v);
var texteAide,classeAide,avecEtoile=false,avecCp=false;
if(S.paris[k]===0&&v===0){
texteAide=TR("msg.zero")+(sc>0?"\n+"+sc:"");
classeAide=(S.optionBonus===true&&sc>0)?"msg-gain":"msg-standard";
}else if(S.paris[k]===nbCartes&&v===nbCartes){
var gcp=(S.optionCarton===true)?montantCarton(sc):0;
if(gcp>0){sc+=gcp;avecEtoile=true}
avecCp=true;
texteAide=TR("msg.perfect")+"\n+"+sc;
classeAide="msg-gain";
}else if(sc>0){
texteAide=TR("msg.good")+"\n+"+sc;
classeAide="msg-gain";
}else{
texteAide=TR("msg.bad")+"\n"+String(sc);
classeAide="msg-perte";
}
setAide(aide,texteAide,classeAide,"plis");
if(avecCp&&S.optionCarton===true&&aide)aide.insertAdjacentHTML("afterbegin",iconeCartonCommentaire(20,avecEtoile));
if(S.paris[k]===v&&S.optionBonus===true&&gainsActifs().bonus>0&&aide)aide.insertAdjacentHTML("afterbegin",iconeSimComm(IC_BONUS,true,"cfg.bonus",20));
}else{
var rp=nbCartes-sommeSaisie,txtV=TR("msg.range",{n:nbCartes});
if(rp>=0&&rp<=nbCartes){
var lv=[],q;for(q=0;q<=rp;q++)lv.push(q);
txtV=lv.length<=5?lv.join(", "):TR("msg.range",{n:rp});
}
setInvalid(inp,false);setAide(aide,txtV,false,"plis");
}
}
var conforme=tousRemplis&&somme===nbCartes;
if(somme>nbCartes){
conforme=false;
var kErr=dernierSaisi>=0?dernierSaisi:n-1;
setInvalid(document.getElementById("p"+kErr),true);
setAide(document.getElementById("ep"+kErr),"Σ>"+nbCartes,"err","plis");
}else if(tousRemplis&&somme!==nbCartes){
conforme=false;
setInvalid(document.getElementById("p"+(n-1)),true);
setAide(document.getElementById("ep"+(n-1)),"Σ="+nbCartes,"err","plis");
}
var btn=document.getElementById("okPlis");
if(btn)btn.disabled=!(valide&&conforme);
var se=document.getElementById("sigEqCell");
if(se)se.className=conforme||!tousRemplis?"aide small":"err small";
var sn=document.getElementById("sigNonEqCell");
if(sn){sn.className="small";}
var parisValides=S.paris||[];var sommeParisValide=0,kp;for(kp=0;kp<parisValides.length;kp++){var vp=parseInt(parisValides[kp],10);if(!isNaN(vp))sommeParisValide+=vp}
setVisuels(nbCartes,sommeChamps("a",n,nbCartes),somme,sommeParisValide<nbCartes);
}
function validerParis(){
var meta=gameMeta();
var nbCartes=cartesTour(meta,S.tours.length);
var n=meta.n,vals=[],k;
for(k=0;k<n;k++){
var v=parseInt(document.getElementById("a"+k).value,10);
if(isNaN(v)||v<0||v>nbCartes)return;
vals.push(v);
}
var somme=vals.reduce(function(a,b){return a+b},0);
if(nbCartes>1&&somme===nbCartes)return;
S.paris=vals;S.phase="plis";S.plis=(UI.garderPlis&&S.plis.length===n)?S.plis:[];UI.garderPlis=false;
UI.saisieTour=S.tours.length;
save();safeRender({skipSync:true});
var premierPli=document.getElementById("p0");
if(premierPli&&!premierPli.disabled)premierPli.focus();
}
function lireEditTour(){var m=document.getElementById("modalTour");if(!m)return null;var x=parseInt(m.getAttribute("data-t"),10),meta=gameMeta(),c=cartesTour(meta,x),pa=[],pl=[],ok=true,sa=0,sp=0,k;
for(k=0;k<meta.n;k++){var a=parseInt(document.getElementById("ma"+k).value,10),p=parseInt(document.getElementById("mp"+k).value,10);
if(isNaN(a)||a<0||a>c||isNaN(p)||p<0||p>c)ok=false;pa.push(a);pl.push(p);sa+=a||0;sp+=p||0}
if(sp!==c)ok=false;if(c>1&&sa===c)ok=false;
return {x:x,c:c,pa:pa,pl:pl,ok:ok,sa:sa,sp:sp}}
function majEditTour(){var r=lireEditTour();if(!r)return;var b=document.getElementById("mtOk"),er=document.getElementById("mtErr"),sa=document.getElementById("mtSa"),sp=document.getElementById("mtSp");
if(b){b.disabled=!r.ok;b.setAttribute("aria-disabled",r.ok?"false":"true")}
if(sa)sa.textContent=r.c>1?"Σ≠"+r.c:"";if(sp)sp.textContent="Σ="+r.c+" ("+r.sp+")";
if(er)er.textContent=r.ok?"":TR("edit.tour.err1",{c:r.c})+(r.c>1?" "+TR("edit.tour.err2",{c:r.c}):"")}
function fermerEditTour(){var m=document.getElementById("modalTour");if(m&&m.parentNode)m.parentNode.removeChild(m);document.body.classList.remove("modal-ouverte")}
function ouvrirEditTour(x){if(!(x>=0&&x<S.tours.length))return;fermerEditTour();var meta=gameMeta(),c=cartesTour(meta,x),ord=ordre(meta,x),h=[],k;
function champ(id,v,lab){return '<input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" autocomplete="off" id="'+id+'" value="'+(v===undefined||v===null?"":v)+'" aria-label="'+lab+'">'}
h.push('<div class="modal-tour" id="modalTour" role="dialog" aria-modal="true" aria-labelledby="mtTitre" data-t="'+x+'"><div class="modal-tour-box"><h2 id="mtTitre">'+TR("edit.tour.title",{n:x+1,c:c})+'</h2>');
h.push('<table class="saisie-table"><thead><tr><th></th><th>'+TR("th.bids")+'</th><th>'+TR("th.tricks")+'</th></tr></thead><tbody>');
for(k=0;k<meta.n;k++){var nom=esc(S.joueurs[ord[k]]);h.push('<tr><th scope="row" style="text-align:left;font-weight:inherit;white-space:nowrap">'+nom+'</th><td class="cell-num">'+champ("ma"+k,S.parisParTour[x][k],TR("bid.of",{nom:nom}))+'</td><td class="cell-num">'+champ("mp"+k,S.plisParTour[x][k],TR("tricks.of",{nom:nom}))+'</td></tr>')}
h.push('</tbody><tfoot><tr><td></td><td class="small" id="mtSa"></td><td class="small" id="mtSp"></td></tr></tfoot></table><div class="err" id="mtErr" role="alert" aria-live="assertive"></div>');
h.push('<div class="modal-tour-btns"><button type="button" class="sec" data-action="edit-tour-cancel">'+TR("edit.tour.cancel")+'</button><button type="button" id="mtOk" data-action="edit-tour-ok">'+TR("edit.tour.save")+'</button></div></div></div>');
var w=document.createElement("div");w.innerHTML=h.join("");var m=w.firstChild;document.body.appendChild(m);document.body.classList.add("modal-ouverte");
m.addEventListener("input",majEditTour);
m.addEventListener("click",function(e){if(e.target===m)fermerEditTour()});
m.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault();fermerEditTour()}else if(e.key==="Enter"&&e.target.tagName==="INPUT"){e.preventDefault();validerEditTour()}});
majEditTour();var f=document.getElementById("ma0");if(f){f.focus();if(f.select)f.select()}}
function validerEditTour(){var r=lireEditTour();if(!r||!r.ok)return;var meta=gameMeta(),ord=ordre(meta,r.x),res=S.joueurs.map(function(){return 0});
ord.forEach(function(idx,k){res[idx]=scoreTour(r.pa[k],r.pl[k])});
cartonsTour(r.pa,r.pl,r.c).forEach(function(k){res[ord[k]]+=montantCarton(res[ord[k]])});
S.parisParTour[r.x]=r.pa;S.plisParTour[r.x]=r.pl;S.tours[r.x]=res;recomputeCumuls();save();fermerEditTour();safeRender({skipSync:true})}
function validerPlis(){
var meta=gameMeta();
var nbCartes=cartesTour(meta,S.tours.length);
var n=meta.n,plis=[],k,ord=ordre(meta,S.tours.length);
for(k=0;k<n;k++){
var v=parseInt(document.getElementById("p"+k).value,10);
if(isNaN(v)||v<0||v>nbCartes)return;
plis.push(v);
}
if(plis.reduce(function(a,b){return a+b},0)!==nbCartes)return;
var r=S.joueurs.map(function(){return 0});
ord.forEach(function(idx,k){r[idx]=scoreTour(S.paris[k],plis[k])});
cartonsTour(S.paris,plis,nbCartes).forEach(function(k){r[ord[k]]+=montantCarton(r[ord[k]])});
S.tours.push(r);
S.parisParTour.push(S.paris);
S.plisParTour.push(plis);
recomputeCumuls();
S.phase="paris";S.paris=[];S.plis=[];
UI.saisieTour=S.tours.length;
save();safeRender({skipSync:true});
var premierPari=document.getElementById("a0");
if(premierPari&&!premierPari.disabled){premierPari.focus();if(premierPari.select)premierPari.select();try{premierPari.setSelectionRange(0,String(premierPari.value).length)}catch(e){}if(premierPari.scrollIntoView)premierPari.scrollIntoView({block:"nearest"})}
}
function buildStatsJoueurs(meta,t){
var n=S.joueurs.length,st=[],i,x,k;
function dec(v){return v.toFixed(1).replace(".",decSep())}
function sg(v){return (v>0?"+":"")+v}
function scoreEtage(o){var sn=sensTour(meta,o.x),lb=o.c+(sn==="sans atout"?TR("abbr.sa"):(o.x<meta.m?"↑":"↓")),lib=esc(TR("stats.at",{s:sg(o.s),c:o.c}));return '<span style="white-space:nowrap" title="'+lib+'" aria-label="'+lib+'">'+sg(o.s)+' ('+lb+')</span>'}
for(i=0;i<n;i++)st.push({ok:0,bid:0,won:0,gap:0,streak:0,cur:0,best:null,worst:null});
for(x=0;x<t;x++){
var ord=ordre(meta,x),c=cartesTour(meta,x);
for(k=0;k<n;k++){
var idx=ord[k],a=parseInt(S.parisParTour[x][k],10),p=parseInt(S.plisParTour[x][k],10),sc=S.tours[x][idx],o=st[idx];
o.bid+=a;o.won+=p;o.gap+=Math.abs(a-p);
if(a===p){o.ok++;o.cur++;if(o.cur>o.streak)o.streak=o.cur}else o.cur=0;
if(!o.best||sc>o.best.s)o.best={s:sc,c:c,x:x};
if(!o.worst||sc<o.worst.s)o.worst={s:sc,c:c,x:x};
}
}
var rows=[
[TR("stats.ok"),function(o){return o.ok+" / "+t}],
[TR("stats.pct"),function(o){return Math.round(100*o.ok/t)+" %"}],
[TR("stats.bid"),function(o){return o.bid}],
[TR("stats.won"),function(o){return o.won}],
[TR("stats.gap"),function(o){return dec(o.gap/t)}],
[TR("stats.streak"),function(o){return o.streak}],
[TR("stats.best"),function(o){return scoreEtage(o.best)}],
[TR("stats.worst"),function(o){return scoreEtage(o.worst)}]
];
var parts=['<h2>'+TR("stats.title")+'</h2><div class="stats-joueurs" style="overflow-x:auto"><table><thead><tr><th></th>'];
for(i=0;i<n;i++)parts.push('<th>'+esc(S.joueurs[i])+'</th>');
parts.push('</tr></thead><tbody>');
rows.forEach(function(r){
parts.push('<tr><th scope="row" style="text-align:left;font-weight:normal">'+r[0]+'</th>');
for(i=0;i<n;i++)parts.push('<td>'+r[1](st[i])+'</td>');
parts.push('</tr>');
});
parts.push('</tbody></table></div>');
return parts.join("");
}
function buildGraphiqueStats(meta,t){
if(t<2)return "";
if(!S.cumuls||S.cumuls.length!==S.tours.length)recomputeCumuls();
var dc=decSep();
function fm(x){if(x===null)return "—";var r=Math.round(x*10)/10;return (Number.isInteger(r)?String(r):r.toFixed(1)).replace(".",dc)}
var ser=[{n:"Σ",c:"#22D3EE",v:[]},{n:"|Δ|",c:"#D97706",v:[]},{n:"σ",c:"#818CF8",v:[]},{n:"Ε",c:"#E11D8F",v:[]}],x,k;
for(x=0;x<t;x++){
var cu=S.cumuls[x];
ser[0].v.push(cu.reduce(function(a,b){return a+b},0));
ser[1].v.push(Math.max.apply(null,cu)-Math.min.apply(null,cu));
ser[2].v.push(ecartType(cu));
ser[3].v.push(S.parisParTour&&S.parisParTour.length>=x+1?esperanceTotale(meta,x+1):null);
}
var N=(meta&&meta.nbTours>0)?Math.max(meta.nbTours,t):t,W=360,H=254,L=68,R=108,T=14,B=44,j;
var deux=((W-L-R)/Math.max(1,N-1))<(String(N).length*8.8+3);
if(deux)B=60;
function X(q){return L+6+(W-L-R-12)*(q-1)/Math.max(1,N-1)}
function Y(f){return T+(H-T-B)*(1-f)}
var s=['<svg class="graphe-cumuls" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(TR("chart2.title"))+'" focusable="false">'];
for(j=1;j<=N;j++)s.push('<line x1="'+X(j).toFixed(1)+'" x2="'+X(j).toFixed(1)+'" y1="'+T+'" y2="'+(H-B)+'" stroke="currentColor" stroke-opacity="'+'.1'+'" stroke-width="1"/>');
for(j=0;j<=4;j++){
s.push('<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(j/4).toFixed(1)+'" y2="'+Y(j/4).toFixed(1)+'" stroke="currentColor" stroke-opacity="'+(j===0?'.55':'.15')+'" stroke-width="'+(j===0?1.2:1)+'"/>');
s.push('<text x="'+(L-6)+'" y="'+(Y(j/4)+4).toFixed(1)+'" text-anchor="end" font-size="15.5" fill="currentColor" fill-opacity=".75">'+(j*25)+' %</text>');
}
for(j=1;j<=N;j++)s.push('<text x="'+X(j).toFixed(1)+'" y="'+(deux&&j%2===1?H-40:H-22)+'" text-anchor="middle" font-size="15.5" fill="currentColor" fill-opacity=".75">'+j+'</text>');
s.push('<text x="'+(L-6)+'" y="'+(H-22)+'" text-anchor="end" font-size="15.5" font-weight="600" fill="currentColor" fill-opacity=".8">'+esc(TR("chart.x"))+'</text>');
s.push('<text transform="translate(15 '+((T+H-B)/2).toFixed(1)+') rotate(-90)" text-anchor="middle" font-size="15" font-weight="600" fill="currentColor" fill-opacity=".8">min – max</text>');
var el=[];
ser.forEach(function(se){
var vals=se.v.filter(function(q){return q!==null});
if(!vals.length)return;
var mn=Math.min.apply(null,vals),mx=Math.max.apply(null,vals);
if(se.n==="Ε")mn=Math.min(mn,0);
if(mx===mn)mx=mn+1;
var pts=[];
for(k=0;k<t;k++)if(se.v[k]!==null)pts.push([X(k+1),Y((se.v[k]-mn)/(mx-mn))]);
s.push('<polyline points="'+pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" ")+'" fill="none" stroke="'+se.c+'" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><title>'+se.n+' ['+fm(mn)+' … '+fm(mx)+']</title></polyline>');
pts.forEach(function(p,q){var h=q===pts.length-1?3.2:2.5;s.push('<rect x="'+(p[0]-h).toFixed(1)+'" y="'+(p[1]-h).toFixed(1)+'" width="'+(2*h)+'" height="'+(2*h)+'" fill="'+se.c+'"/>')});
el.push({y:pts[pts.length-1][1],c:se.c,t:se.n+' '+fm(se.v[t-1]),r:'['+fm(mn)+'…'+fm(mx)+']',x:pts[pts.length-1][0]});
});
el.sort(function(p,q){return p.y-q.y});
for(k=1;k<el.length;k++)if(el[k].y-el[k-1].y<17)el[k].y=el[k-1].y+17;
var dp=el.length?el[el.length-1].y-(H-B-8):0;if(dp>0)el.forEach(function(e){e.y-=dp});
for(k=el.length-2;k>=0;k--)if(el[k+1].y-el[k].y<17)el[k].y=el[k+1].y-17;
if(el.length&&el[0].y<T+8){el[0].y=T+8;for(k=1;k<el.length;k++)if(el[k].y-el[k-1].y<17)el[k].y=el[k-1].y+17}
el.forEach(function(e){s.push('<text class="etiq-stat" x="'+(e.x+8).toFixed(1)+'" y="'+(e.y+4.8).toFixed(1)+'" font-size="13.5" font-weight="700" fill="'+e.c+'">'+e.t+' <tspan font-size="12" font-weight="400" fill="currentColor" fill-opacity=".7">'+e.r+'</tspan></text>')});
s.push('</svg>');
return '<div class="graphe-bloc"><h2>'+TR("chart2.title")+iconePartager(false)+'</h2>'+s.join("")+'</div>';
}

var HISTO_MAX=50;
var _fmtC={};
function fmtD(dt,o){if(isNaN(dt))return "Invalid Date";var L=LOCALE(),k=L+"|"+(o.day||"")+(o.month||"")+(o.year||"")+(o.hour||"")+(o.minute||""),f=_fmtC[k];if(!f)f=_fmtC[k]=new Intl.DateTimeFormat(L,o);return f.format(dt)}
function lireHisto(){try{var h=JSON.parse(localStorage.getItem("ascHisto")||"[]");return Array.isArray(h)?h:[]}catch(e){return[]}}
var _hRaw=null,_hVal=[];
function lireHistoRO(){var r=localStorage.getItem("ascHisto")||"[]";if(r!==_hRaw){_hRaw=r;_hVal=lireHisto()}return _hVal}
function importerHisto(){
var inp=document.createElement("input");inp.type="file";inp.accept=".json,application/json";
inp.onchange=function(){var f=inp.files&&inp.files[0];if(!f)return;var r=new FileReader();
r.onload=function(){
var ok=function(){},arr=null;
try{var o=JSON.parse(String(r.result));arr=Array.isArray(o)?o:(o&&Array.isArray(o.parties)?o.parties:null)}catch(e){arr=null}
var bons=[];
if(arr)arr.forEach(function(e){try{
if(!e||typeof e.d!=="string"||isNaN(new Date(e.d))||!Array.isArray(e.p)||e.p.length<3||e.p.length>20||!Array.isArray(e.t)||e.t.length<1||e.t.length>120)return;
var n=e.p.length;
if(!e.t.every(function(r){return Array.isArray(r)&&r.length===n&&r.every(function(v){return typeof v==="number"&&isFinite(v)})}))return;
bons.push({d:e.d,n:parseInt(e.n,10)||0,w:Array.isArray(e.w)?e.w.map(String):[],s:Number(e.s)||0,j:n,c:cleanHC(e.c),p:e.p.map(String),t:e.t.map(function(r){return r.slice()})})
}catch(x){}});
if(!bons.length){askConfirm(TR("hi.impErr"),ok,TR("confirm.ok"));return}
var h=lireHisto(),nv=bons.filter(function(b){return !h.some(function(x){return x.d===b.d})});
if(!nv.length){askConfirm(TR("hi.impNone"),ok,TR("confirm.ok"));return}
askConfirm(TR("hi.impConf",{n:nv.length}),function(){var m=h.concat(nv);m.sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:0});if(m.length>HISTO_MAX)m=m.slice(0,HISTO_MAX);lsSet("ascHisto",JSON.stringify(m));safeRender()},TR("hi.impBtn"))};
r.readAsText(f)};
inp.click();
}
function archiverPartie(){
  try{
    if(!S||!S.joueurs||S.joueurs.length<3||!S.tours.length)return;
    if(!S.dateDebut){S.dateDebut=new Date().toISOString();save()}
    if(!S.cumuls||S.cumuls.length!==S.tours.length)recomputeCumuls();
    var cum=S.cumuls[S.cumuls.length-1],max=Math.max.apply(null,cum),w=[];
    for(var i=0;i<cum.length;i++)if(cum[i]===max)w.push(S.joueurs[i]);
    var gm=gameMeta(),e={d:S.dateDebut,n:S.numJour||0,w:w,s:max,j:S.joueurs.length,c:{k:S.typeCartes,jk:nbJokerS(S.optionJoker),b:S.optionBonus===true?1:0,ct:S.optionCarton===true?1:0,em:gm.etageMax,sa:gm.sa==="none"?0:(gm.sa==="each"?gm.nbSA:1),m:gm.mode,gb:S.gains.bonus,gc:S.gains.carton},p:S.joueurs.slice(),t:S.tours.map(function(r){return r.slice()})},h=lireHisto(),k=-1,i2,sig=JSON.stringify(e);
    try{if(localStorage.getItem("ascHistoMarq")===sig)return}catch(e3){}
    for(i2=0;i2<h.length;i2++)if(h[i2].d===e.d){k=i2;break}
    if(k>=0){if(JSON.stringify(h[k])===JSON.stringify(e))return;h[k]=e}else h.push(e);
    h.sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:0});
    if(h.length>HISTO_MAX)h=h.slice(0,HISTO_MAX);
    lsSet("ascHisto",JSON.stringify(h));
    try{localStorage.setItem("ascHistoMarq",sig)}catch(e4){}
  }catch(e){}
}
function archiverSiTerminee(){
  try{
    if(!S||!S.joueurs||S.joueurs.length<3||!S.tours||!S.tours.length)return;
    var m=gameMeta();
    if(m&&m.nbTours>0&&S.tours.length>=m.nbTours)archiverPartie();
  }catch(e){}
}
function libHisto(){return TR("hi.title")}
function cleanHC(c){
  if(!c||typeof c!=="object")return undefined;
  var k=Number(c.k),jk=Number(c.jk)||0,em=Number(c.em),sa=Number(c.sa)||0;
  if(!isFinite(k)||k<20||k>52||!isFinite(em)||em<1)return undefined;
  sa=Math.max(0,Math.floor(sa));
  var m=(c.m==="auto"||c.m==="none"||c.m==="each"||c.m==="perso")?c.m:(sa===0?"none":(sa===1?"auto":"each"));
  var gb=parseInt(c.gb,10)||1,gc=c.gc==="x2"?"x2":(parseInt(c.gc,10)||1);
  return {k:k,jk:Math.max(0,Math.min(2,Math.floor(jk))),b:c.b?1:0,ct:c.ct?1:0,em:Math.floor(em),sa:sa,m:m,gb:gb,gc:gc};
}
function descHisto(e){
  var n=e.j||(e.p&&e.p.length)||0;
  if(!n)return "";
  var c=cleanHC(e.c),s=TR("info.partie",{n:n});
  if(!c)return s;
  return s+(c.b?TR("info.bonusS"):"")+(c.ct?TR("info.cartonS"):"")+TR("info.jeu",{C:c.k})+(c.jk?TR("info.jokerS")+(c.jk>1?" ×"+c.jk:""):"")+TR("info.sep")+TRN("info.floors",c.sa,{e:c.em});
}
function synthHisto(e){
  var n=e.j||(e.p&&e.p.length)||0;
  if(!n)return "";
  var c=cleanHC(e.c),d=esc(descHisto(e)),h;
  if(c)h=infoIcones(n,c.k,c.jk,!!c.b,c.em,c.sa,true,c.m,!!c.ct,c.gb,c.gc);
  else h='<span class="grp"><span class="col">'+icoJoueursSens()+'<span class="cv">'+n+'</span></span></span>';
  return '<div class="stat ico-ligne graphe-synth" role="img" aria-label="'+d+'" title="'+d+'">'+h+'</div>';
}
function detailHisto(e){
  var N=e.t.length;
  return '<div class="histo-detail">'+(N>=2?buildGraphiqueCumuls({nbTours:N},N,e).replace(/<h2[^>]*>[\s\S]*?<\/h2>/,""):'')+'</div>';
}
function buildHistorique(){
  var h=lireHistoRO();
  var lx=TR("hi.export"),lv=TR("hi.clear"),li=TR("hi.import");
  var sv=function(pa){return '<svg class="ico-svg" viewBox="0 0 24 24" width="18" height="18" focusable="false" aria-hidden="true"><path d="'+pa+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
  var acts='<span class="histo-acts"><span role="button" tabindex="0" class="histo-ico" data-action="import-histo" aria-label="'+li+'" title="'+li+'">'+sv("M12 15V5M7.5 8.5L12 4l4.5 4.5M5 19h14")+'</span>'+(h.length?'<span role="button" tabindex="0" class="histo-ico" data-action="export-histo" aria-label="'+lx+'" title="'+lx+'">'+sv("M12 4v10M7.5 10.5L12 15l4.5-4.5M5 19h14")+'</span><span role="button" tabindex="0" class="histo-ico" data-action="vider-histo" aria-label="'+lv+'" title="'+lv+'">'+sv("M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5M14 11v5")+'</span>':'')+'</span>';
  var p=[];
  for(var i=0;UIAideOpen["r-histo"]&&i<h.length;i++){
    var e=h[i],dt=new Date(e.d);if(isNaN(dt))continue;
    var ds=fmtD(dt,optJour("short"));
    var ouv=UI.histoOuvert===e.d,det=e.p&&e.t;
    var lsu=TR("hi.delGame");
    p.push('<section class="aide-sous"><button type="button" class="aide-titre aide-sous-titre" data-action="toggle-histo" data-d="'+esc(e.d)+'" aria-expanded="'+(ouv?'true':'false')+'"><span class="aide-titre-gauche"><span>'+esc(ds)+(e.n?'\u00a0#'+e.n:'')+'</span><span class="aide-synth">'+esc((e.w||[]).join(" / "))+' ('+e.s+')</span></span>'+(ouv&&det?iconePartager(true):'')+'<span class="aide-chevron" aria-hidden="true">'+(ouv?'▴':'▾')+'</span></button>'+(ouv?'<div class="aide-contenu">'+(det?detailHisto(e):'')+'<div class="histo-actions"><button type="button" class="sec histo-export" data-action="suppr-histo" data-d="'+esc(e.d)+'">'+lsu+'</button></div></div>':'')+'</section>');
  }
  
  var ico='<svg class="ico-svg" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3.2 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',pp=[];
  regSec(pp,"r-histo",ico,libHisto()+' ('+h.length+')',p.join(''),'',acts);
  return pp.join('');
}
function viewResultats(){
var meta=gameMeta(),t=S.tours.length;
var parts=[];
parts.push(blocInfosPartie(meta,false,true,true,true));
var fini=meta.nbTours>0&&t>=meta.nbTours;
if(!UIAideOpen["r-init"]){var ks=["r-tab","r-rank","r-stats","r-joueurs","r-histo"],dj=false;ks.forEach(function(k){if(UIAideOpen[k])dj=true});if(!dj)UIAideOpen[fini?"r-rank":"r-tab"]=true;UIAideOpen["r-init"]=true}
var sh=function(h){return h.replace(/<h2[^>]*>[\s\S]*?<\/h2>/,"")};
var ic=function(pa){return '<svg class="ico-svg" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="'+pa+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'};
var LS={fr:["Tableau","Statistiques"],"en-GB":["Results table","Statistics"],es:["Tabla de resultados","Estadísticas"],de:["Ergebnistabelle","Statistiken"],it:["Tabella dei risultati","Statistiche"],pt:["Tabela de resultados","Estatísticas"]};
var lt=LS[LANG]||LS["en-GB"];
var pr=[];
var stb=buildScoreTable(meta,t),sk=stb.indexOf('<div class="score-wrap');if(sk<0)sk=0;var dj2=fini?textePartieJour().replace(/<[^>]*>/g,"").replace(/^\s*[–-]\s*/,"").replace(" · ","\u00a0"):"";
var lr=TR("hi.res");
if(dj2){var lp=TR("hi.resOn"),hd=new Date(S.dateDebut),hh=isNaN(hd)?"":" ("+fmtD(hd,{hour:"2-digit",minute:"2-digit"})+")";lr=(lp||lr)+" "+dj2+hh}
var ttl=(stb.slice(0,sk).replace(/<h2[^>]*>[\s\S]*?<\/h2>/,'<h2 class="h2-partie" style="margin:0">'+esc(lr)+"</h2>").replace(/<button[^>]*data-action="set-mode"[\s\S]*?<\/button>/g,""));
var mb=["etage","score","detail"].map(function(m){var lb=TR(m==="etage"?"mode.floors":m==="score"?"mode.score":"mode.detail");return '<span role="button" tabindex="0" class="histo-ico mode-ico'+(UImode===m?' on':'')+'" data-action="set-mode" data-mode="'+m+'" aria-pressed="'+(UImode===m?"true":"false")+'">'+lb+'</span>'}).join("");
regSub(pr,"r-tab",ic("M4 5h16v14H4zM4 10h16M10 5v14"),lt[0],stb.slice(sk),'','<span class="histo-acts">'+mb+'</span>');
if(fini){var cf=buildClassementFinal(meta);regSub(pr,"r-rank",ic("M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"),TR("rank.final"),sh(cf),'')}
var gc=(t>=2&&UIAideOpen["r-scores"])?buildGraphiqueCumuls(meta,t):"";
if(t>=2)regSub(pr,"r-scores",ic("M4 20V4M4 20h16M7 16l4-5 3 3 5-8"),TR("chart.title"),sh(gc),'',boutonsSimGraphe(true)+(gc?iconePartager(true):""));
if(t>0){var gs2="",sj2="",gsx_ok=false;if(UIAideOpen["r-stats"]){var gsx=t>=2?sh(buildGraphiqueStats(meta,t)):"",sjx=sh(buildStatsJoueurs(meta,t)),sst=function(tt,h){return h?'<h3 class="stat-sous">'+esc(tt)+'</h3>'+h:""};gs2=gsx?sst(TR("chart2.title"),gsx):"";gsx_ok=!!gsx;sj2=gsx?sst(TR("stats.title"),sjx):sjx}
regSub(pr,"r-stats",ic("M17 5H7l5.5 7L7 19h10"),lt[1],gs2+sj2,'',gsx_ok?iconePartager(true):'')}
parts.push('<section class="aide-bloc res-groupe'+(UIAideOpen["r-histo"]?'':' aide-ouvert')+'">'+ttl+pr.join("")+'</section>');
parts.push(buildHistorique());
parts.push('<div class="results-actions">');
parts.push('<button type="button" class="sec" data-action="export-csv"'+(fini?'':' disabled')+' aria-label="'+TR("export.csv")+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg ico-download" viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M12 3.5v11" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M7.8 10.3l4.2 4.2 4.2-4.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 19.5h15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></span></button>');
parts.push('<button type="button" class="sec" data-action="export-json"'+(fini?'':' disabled')+' aria-label="'+TR("export.json")+'"><span class="ico-btn" aria-hidden="true">{ }</span></button>');
parts.push('<button type="button" class="sec" data-action="load-game" title="'+esc(TR("load.game"))+'" aria-label="'+esc(TR("load.game"))+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg" viewBox="0 0 24 24" width="22" height="22" focusable="false" aria-hidden="true"><path d="M3.5 7A1.5 1.5 0 0 1 5 5.5h4l2 2.5h8A1.5 1.5 0 0 1 20.5 9.5V17.5A1.5 1.5 0 0 1 19 19H5A1.5 1.5 0 0 1 3.5 17.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg></span></button>');
parts.push('<button type="button" class="sec" data-action="copy-resume"'+(fini?'':' disabled')+' aria-label="'+TR("copy.aria")+'"><span class="ico-btn" aria-hidden="true">⧉</span></button>');
parts.push('<button type="button" class="sec" data-action="share-resume"'+(fini?'':' disabled')+' aria-label="'+TR("share.aria")+'"><span class="ico-btn" aria-hidden="true"><svg class="ico-svg ico-share" viewBox="0 0 24 24" width="20" height="20" focusable="false"><circle cx="18" cy="5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="19" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.3 10.7l7.4-4.3M8.3 13.3l7.4 4.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span></button>');
parts.push('</div>');
setApp(parts.join(""));
}
function animChevron(attr,val){try{var l=document.querySelectorAll("#app .aide-titre");for(var i=0;i<l.length;i++)if(l[i].getAttribute(attr)===val){var c=l[i].querySelector(".aide-chevron");if(c){c.classList.remove("chev-anim");void c.offsetWidth;c.classList.add("chev-anim")}break}}catch(e){}}
function iconePartager(enTitre){
var lb=TR("hi.share");
var tg=enTitre?'span role="button" tabindex="0"':'button type="button"',tf=enTitre?'span':'button';
return (enTitre?'':'<span class="graphe-options">')+'<'+tg+' class="bonus-ico partage-ico" data-action="partager-graphe" aria-label="'+esc(lb)+'" title="'+esc(lb)+'"><svg class="ico-svg" viewBox="0 0 24 24" width="22" height="22" focusable="false" aria-hidden="true"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" fill="currentColor"/></svg></'+tf+'>'+(enTitre?'':'</span>');
}
function partagerGraphe(btn){
try{
var bloc=btn.closest(".graphe-bloc")||btn.closest(".aide-sous")||btn.closest("section.aide-bloc"),svg=bloc&&bloc.querySelector("svg.graphe-cumuls");if(!svg)return;
var vb=svg.viewBox.baseVal,W=vb.width,H=vb.height,HD=62,k=720/W,cs=getComputedStyle(svg);
var xe=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")};
var stat=svg.getAttribute("aria-label")===TR("chart2.title");
var t0=stat?TR("chart2.title"):TR("chart.title"),dl=I18N[LANG],titre=stat?(dl["hi.tStat"]||t0):(dl["hi.tScore"]||"Ascenseur: "+t0.charAt(0).toLowerCase()+t0.slice(1));

var iso=S&&S.dateDebut,num=S&&S.numJour,sec=btn.closest(".aide-sous"),bd=sec&&sec.querySelector("[data-d]");
if(bd){iso=bd.getAttribute("data-d");var hh=lireHisto().filter(function(q){return q.d===iso})[0];num=hh?hh.n:0}
var dt=iso?new Date(iso):null,ligne="";
if(dt&&!isNaN(dt)){
var lp=TR("hi.gameOn");
ligne=(lp?lp+" ":"")+fmtD(dt,optJour("long"))+(num?"\u00a0#"+num:"")+" ("+fmtD(dt,{hour:"2-digit",minute:"2-digit"})+")";
}
var fs=18,cv=document.createElement("canvas").getContext("2d");
while(fs>11){cv.font="700 "+fs+"px "+cs.fontFamily;var w1=cv.measureText(titre).width;cv.font=fs+"px "+cs.fontFamily;if(Math.max(w1,ligne?cv.measureText(ligne).width:0)<=W-28)break;fs-=.5}
var bg=getComputedStyle(document.body).backgroundColor;
if(!bg||bg==="transparent"||/rgba\(0, 0, 0, 0\)/.test(bg))bg=getComputedStyle(document.documentElement).backgroundColor;
if(!bg||bg==="transparent"||/rgba\(0, 0, 0, 0\)/.test(bg))bg=(getComputedStyle(document.body).getPropertyValue("--bg")||"").trim();
if(!bg||!(/^#|^rgb/.test(bg)))bg="#1a1a18";
var ff=String(cs.fontFamily||"sans-serif").replace(/"/g,"'");
var inner=new XMLSerializer().serializeToString(svg).replace(/^<svg[^>]*>/,"").replace(/<\/svg>\s*$/,"");
var syn=bloc.querySelector(".graphe-synth"),sg="",HS=0;
if(syn){try{
var sr=syn.getBoundingClientRect(),gr=svg.getBoundingClientRect(),f=W/(gr.width||W),sc=getComputedStyle(syn).color,sp=[],ox=14,oy=HD+2;
HS=Math.round(sr.height*f+8);
[].forEach.call(syn.querySelectorAll(".grp"),function(g,ix){if(!ix)return;var r=g.getBoundingClientRect();sp.push('<rect x="'+(ox+(r.left-sr.left)*f).toFixed(1)+'" y="'+(oy+(r.top-sr.top)*f).toFixed(1)+'" width="'+(2*f).toFixed(1)+'" height="'+(r.height*f).toFixed(1)+'" fill="'+sc+'"/>')});
[].forEach.call(syn.querySelectorAll("svg"),function(s){var r=s.getBoundingClientRect(),c=s.cloneNode(true);c.setAttribute("x",(ox+(r.left-sr.left)*f).toFixed(1));c.setAttribute("y",(oy+(r.top-sr.top)*f).toFixed(1));c.setAttribute("width",(r.width*f).toFixed(1));c.setAttribute("height",(r.height*f).toFixed(1));c.setAttribute("style","overflow:visible");c.removeAttribute("class");sp.push(new XMLSerializer().serializeToString(c))});
[].forEach.call(syn.querySelectorAll(".cv"),function(s){var r=s.getBoundingClientRect(),fz=parseFloat(getComputedStyle(s).fontSize)||14;sp.push('<text x="'+(ox+(r.left+r.width/2-sr.left)*f).toFixed(1)+'" y="'+(oy+(r.top+r.height/2-sr.top)*f).toFixed(1)+'" text-anchor="middle" dominant-baseline="central" font-size="'+(fz*f).toFixed(1)+'" font-weight="600" fill="'+sc+'">'+xe(s.textContent)+'</text>')});
sg=sp.join("").split("currentColor").join(sc);
}catch(e5){sg="";HS=0}}
var tete='<rect x="0" y="0" width="'+W+'" height="'+(H+HD+HS)+'" fill="'+bg+'"/><text x="14" y="'+(HD-(ligne?38:22))+'" font-size="'+fs+'" font-weight="700" fill="currentColor">'+xe(titre)+'</text>'+(ligne?'<text x="14" y="'+(HD-14)+'" font-size="'+fs+'" fill="currentColor" fill-opacity=".75">'+xe(ligne)+'</text>':'');
var x=('<svg xmlns="http://www.w3.org/2000/svg" width="'+Math.round(W*k)+'" height="'+Math.round((H+HD+HS)*k)+'" viewBox="0 0 '+W+' '+(H+HD+HS)+'" font-family="'+xe(ff)+'">'+tete+sg+'<g transform="translate(0 '+(HD+HS)+')">'+inner+'</g></svg>').split("currentColor").join(cs.color);
var im=new Image();
im.onload=function(){
var c=document.createElement("canvas");c.width=Math.round(W*k);c.height=Math.round((H+HD+HS)*k);
c.getContext("2d").drawImage(im,0,0,c.width,c.height);
c.toBlob(function(b0){
if(!b0)return;
if(b0.type==="image/webp"){fin(b0);return}
c.toBlob(function(b1){fin(b1||b0)},"image/jpeg",0.9);
},"image/webp",0.85);
function fin(b){
var dn=new Date(),pz=function(v){return String(v).padStart(2,"0")},nom="ascenseur-"+(stat?"statistiques":"scores")+"-"+pz(dn.getDate())+"-"+pz(dn.getMonth()+1)+"-"+dn.getFullYear()+(b.type==="image/webp"?".webp":b.type==="image/jpeg"?".jpg":".png");
var f;try{f=new File([b],nom,{type:b.type||"image/png"})}catch(e1){f=null}
if(f&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:"Ascenseur"}).catch(function(){});
else telecharger(nom,b,b.type||"image/png");
}
};
im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(x);
}catch(e){}
}
function telecharger(nom,contenu,type){
var a=document.createElement("a");
a.href=URL.createObjectURL(new Blob([contenu],{type:type}));
a.download=nom;a.click();
setTimeout(function(){URL.revokeObjectURL(a.href)},1000);
}
function nomFichier(ext){
var d=new Date(S.dateDebut||Date.now());
var j=String(d.getDate()).padStart(2,"0"),m=String(d.getMonth()+1).padStart(2,"0"),y=d.getFullYear();
return "ascenseur-"+j+"-"+m+"-"+y+"."+ext;
}
function resumeTexte(){
var meta=gameMeta(),t=S.tours.length;
if(!S.cumuls||S.cumuls.length!==S.tours.length)recomputeCumuls();
var cum=t>0?S.cumuls[t-1]:S.joueurs.map(function(){return 0});
var ranks=classements(cum),lignes=[];
lignes.push("Ascenseur — "+(t>0?TR("res.after",{n:cartesTour(meta,t-1),sens:libSens(sensTour(meta,t-1))}):TR("sum.start")));
for(var i=0;i<S.joueurs.length;i++){
var r=ranks[i];
lignes.push((i+1)+". "+S.joueurs[r]+" — "+cum[r]+" "+(cum[r]===1?TR("pts_1"):TR("pts_n")));
}
return lignes.join("\n");
}
