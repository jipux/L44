/* ===== 5. DATA / TRAITEMENT (export, joueurs) ===== */
function exportCSV(){
var meta=gameMeta(),t=S.tours.length,lignes=[];
lignes.push(TR("csv.floor")+";"+S.joueurs.join(";"));
for(var k=0;k<t;k++){
var row=[cartesTour(meta,k)];
for(var i=0;i<S.joueurs.length;i++)row.push(S.tours[k][i]||0);
lignes.push(row.join(";"));
}
if(t>0){
lignes.push("");
lignes.push(TR("csv.total")+";"+S.cumuls[t-1].join(";"));
}
telecharger(nomFichier("csv"),"\ufeff"+lignes.join("\r\n"),"text/csv;charset=utf-8");
}
function sauvegarderPartie(){
var d=new Date(),p=function(x){return String(x).padStart(2,"0")};
var data={application:"Ascenseur",type:"sauvegarde",version:APP_VER,sauvegardeLe:d.toISOString(),joueurs:S.joueurs,typeCartes:S.typeCartes,tours:S.tours,parisParTour:S.parisParTour,plisParTour:S.plisParTour,phase:S.phase,paris:S.paris,plis:S.plis,dateDebut:S.dateDebut,optionSansAtout:S.optionSansAtout,nbSansAtout:S.nbSansAtout||0,optionJoker:S.optionJoker,optionBonus:S.optionBonus===true,optionCarton:S.optionCarton===true,plafond:S.plafond||0,gains:S.gains};
var nom="ascenseur-sauvegarde-"+d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+"-"+p(d.getHours())+"h"+p(d.getMinutes())+".json";
telecharger(nom,JSON.stringify(data,null,2),"application/json");
}
function chargerPartie(){
var inp=document.createElement("input");inp.type="file";inp.accept=".json,application/json";
inp.onchange=function(){
var f=inp.files&&inp.files[0];if(!f)return;
var r=new FileReader();
r.onload=function(){
var o=null;
try{o=JSON.parse(String(r.result||""))}catch(e){o=null}
if(!o||typeof o!=="object"||o.application!=="Ascenseur"||!Array.isArray(o.joueurs)||o.joueurs.length<3||!Array.isArray(o.tours)){alert(TR("load.err"));return}
if(partieEnCours()&&!confirm(TR("load.confirm")))return;
S=normalizeState(o);UI.simBonus=null;UI.simCarton=null;
recomputeCumuls();
UItab="saisie";UI.navManuel=false;
memoTab()
save();safeRender();
};
r.onerror=function(){alert(TR("imp.readErr"))};
r.readAsText(f,"UTF-8");
};
inp.click();
}
function exportJSON(){
var data={application:"Ascenseur",version:APP_VER,date:S.dateDebut,joueurs:S.joueurs,typeCartes:S.typeCartes,optionSansAtout:S.optionSansAtout,nbSansAtout:S.nbSansAtout||0,optionJoker:S.optionJoker,optionBonus:S.optionBonus===true,optionCarton:S.optionCarton===true,plafond:S.plafond||0,gains:S.gains,tours:S.tours,parisParTour:S.parisParTour,plisParTour:S.plisParTour,cumuls:S.cumuls};
telecharger(nomFichier("json"),JSON.stringify(data,null,2),"application/json");
}
function partagerResume(){
var texte=resumeTexte();
if(navigator.share){navigator.share({title:TR("share.title"),text:texte}).catch(function(){})}
else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(texte).then(function(){alert(TR("copied"))}).catch(function(){})}
else{alert(texte)}
}
function copierResume(){
var texte=resumeTexte();
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(texte).then(function(){alert(TR("copied"))}).catch(function(){alert(texte)})}
else{alert(texte)}
}
function composerApropos(corps,html){
var k=corps.length;
for(var i=0;i<corps.length;i++){if(String(corps[i]).indexOf("<details")===0){k=i;break}}
var tete=corps.slice(0,k),queue=corps.slice(k),txt=tete.join("");
var mc=txt.match(/(?:&nbsp;|\s)(\d{4})(?:&nbsp;|\s)+([^<]+)</),ms=txt.match(/href="https?:\/\/([^"\/]+)/);
var synth=[];
if(mc)synth.push("© "+mc[1]+" "+mc[2].trim());
var aut='<details class=\"aide-sous\"><summary><span>'+TR("aide.auteur")+'</span>'+(synth.length?'<span class="aide-synth">'+synth.join(" · ")+'</span>':"")+'</summary>'+tete.join("")+'</details>';
var gi=-1;
for(var g=0;g<queue.length;g++){if(String(queue[g]).indexOf("<details")===0&&/GPL/i.test(String(queue[g+1]||""))){gi=g;break}}
queue=queue.map(function(x,j){
x=String(x);
if(x.indexOf("<details")===0){
var rest=queue.slice(j+1).join(""),mg=rest.match(/GPL\s?v?(\d)/i);
var sy=j===gi?"GNU GPL v"+(mg?mg[1]:"3"):(/github\.com/.test(String(queue[j+1]||""))?"github.com/jipux/L44":"");
x=x.replace(/<summary>([^<]*)<\/summary>/,function(a,t){return "<summary><span>"+t+"</span>"+(sy?'<span class="aide-synth">'+sy+"</span>":"")+"</summary>"});
}
return x;
});
return [aut,html].concat(queue);
}
function notesDeVersion(){
return ['<p><b>'+APP_VERSION+'</b> <span class="aide-date">('+TR("nv.date")+')</span></p><ul><li>'+TR("nv.body")+'</li></ul>','<p>'+TR("nv.mail")+'<a href="mailto:jipux@linuxmail.org">jipux@linuxmail.org</a></p>'];
}
function buildContenuApropos(){
var notesV=notesDeVersion();
var mv=String(notesV[0]||"").match(/<b>([^<]+)<\/b>\s*<span[^>]*>\(([^)]+)\)/);
var mver=[0,APP_VER_COURT],synthNotes=mver?'<span class="aide-synth">'+mver[1]+'</span>':(mv?'<span class="aide-synth">'+mv[1]+" · "+mv[2]+'</span>':"");
var notesOuv=!!UIAideOpen["notes"];
var sousNotes='<section class="aide-sous synth-d"><button type="button" class="aide-titre aide-sous-titre" data-action="toggle-aide" data-key="notes" aria-expanded="'+(notesOuv?"true":"false")+'" aria-controls="aide-notes"><span class="aide-titre-gauche"><span>'+TR("aide.notes")+'</span>'+synthNotes+'</span><span class="aide-chevron" aria-hidden="true">'+(notesOuv?"▴":"▾")+'</span></button>'+(notesOuv?'<div class="aide-contenu" id="aide-notes">'+notesV.slice(0,1).join("")+'</div>':"")+'</section>';
var corpsA=TRL("aide.apropos.body").slice(),ik=-1;for(var ci=0;ci<corpsA.length;ci++){var sx=String(corpsA[ci]);if(sx.indexOf("<details")===0)break;if(sx.indexOf("<h3>")===0)ik=ci}
if(ik>=0&&notesV[1]){var ia=ik+1;while(ia<corpsA.length&&String(corpsA[ia]).indexOf("<details")!==0&&String(corpsA[ia]).indexOf("<p>")===0)ia++;corpsA.splice(ia,0,notesV[1])}
return composerApropos(corpsA,sousNotes).join('').replace(/<details class="aide-sous"/g,'<details class="aide-sous synth-d"');
}
function blocSynthAide(){try{var m=gameMeta();return blocInfosPartie(m,true,undefined,undefined,true)}catch(e){}return ""}
function viewAide(){
var parts=[];
parts.push(blocSynthAide());
parts.push('<div class="aide-entete">');
parts.push('<h2><span class="ico-h" aria-hidden="true"><svg class="ico-svg ico-help" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.6 9.3A2.5 2.5 0 0 1 14.4 10c0 1.7-2.4 1.9-2.4 3.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17" r="1.1" fill="currentColor"/></svg></span> '+TR("aide.title")+'</h2>');
parts.push('<div class="aide-logo" id="aideLogo" role="button" tabindex="0" aria-pressed="'+(aideLogoGrand?'true':'false')+'" aria-label="Logo" onclick="basculerLogoAide()" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();basculerLogoAide()}"></div>');
parts.push('</div>');
function aideIco(svg){return String(svg||"").replace(/width="30" height="30"/g,'width="20" height="20"').replace(/width="22" height="22"/g,'width="20" height="20"').replace(/width="26" height="26"/g,'width="20" height="20"')}
function aidePref(p,ico){return String(p||"").replace(/^<p>/,'<p><span class="ico-inline" aria-hidden="true">'+ico+'</span>')}
var iUsers=aideIco(IC_USERS),iCartes=aideIco(icoCarte()),iJoker=aideIco(IC_JOKER),iBonus=iconeContratSvg(20),iCarton=aideIco(IC_CARTON),iEtage=aideIco(IC_ETAGE),iSA=aideIco(IC_SANSATOUT),iEtoile=etoileCartonSvg(20),iJoker2=(typeof IC_JOKER2!=="undefined")?aideIco(IC_JOKER2):"",iSAv=["auto","none","each","perso"].map(function(m){return aideIco(icoSAinfo(m))}).join("");
function symAide(c){return '<span style="display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;font-size:16px;font-weight:600;line-height:1">'+c+'</span>'}
var iStart=symAide('▶');
var iPencil=symAide('<span class="ico-crayon-gauche">&#9998;</span>');
var iDetail=symAide('☰');
var iScore=symAide('#');
var iCumul=symAide('+');
var iModes=symAide('⊞');
var iRank='<svg class="ico-svg" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><circle cx="12" cy="9" r="5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.6 13.2L7 21l5-2.6 5 2.6-1.6-7.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>';
var bodyRegles=TRL("aide.regles.body").map(function(p,i){
if(i===0)return aidePref(p,iCartes);
if(i===1)return aidePref(p,iEtage+iSA);
if(i===2)return aidePref(p,iStart);
if(i===3)return aidePref(p,iPencil);
if(i===4)return aidePref(p,iPencil);
if(i===5)return aidePref(p,iBonus);
if(i===6)return aidePref(p,iBonus);
if(i===7)return aidePref(p,iRank);
return p;
}).concat([
'<p><span class="ico-inline" aria-hidden="true">'+iJoker+'</span><b>'+TR("cfg.joker")+' :</b> '+TR("aide.joker")+'</p>',
'<p><span class="ico-inline" aria-hidden="true">'+iBonus+'</span><b>'+TR("cfg.bonus")+' :</b> '+TR("aide.bonus")+'</p>',
'<p><span class="ico-inline" aria-hidden="true">'+iCarton+'</span><b>'+TR("cfg.carton")+' :</b> '+TR("aide.carton")+'</p>'
]);
var bodyPrep=TRL("aide.preparation.body").map(function(p,i){
if(i===0)return aidePref(p,iUsers);
if(i===1)return aidePref(p,iCartes+iJoker+iJoker2+iBonus+iCarton);
if(i===2)return aidePref(p,iStart+iEtage+iSAv);
return p;
});
var iRejouer=symAide('⟳');
var bodyIcones=['<h3>'+TR("aide.ic.synth")+'</h3>',
aidePref(TR("aide.ic.users"),iUsers),
aidePref(TR("aide.ic.cards"),iCartes),
aidePref(TR("aide.ic.joker"),iJoker+iJoker2),
aidePref(TR("aide.ic.floor"),iEtage),
aidePref(TR("aide.ic.sa"),iSAv),
aidePref(TR("aide.ic.bonus"),iBonus),
aidePref(TR("aide.ic.carton"),iCarton),
aidePref(TR("aide.ic.btns"),iRejouer),
aidePref(TR("aide.ic.long"),symAide('☝'))];
bodyIcones=bodyIcones.map(function(h,i){h=h.replace('class="ico-inline"','class="ico-inline ico-x16"');if(i>=2&&i<=7)h=h.replace('</span><b>','</span><span class="doigt-aide" aria-hidden="true">(<span class="doigt-g">☝</span>)</span><b>');return h});
var bodySaisie=TRL("aide.saisie.body").map(function(p,i){
if(i===0)return aidePref(p,iPencil);
if(i===1)return aidePref(p,symAide('|'));
if(i===2)return aidePref(p,iPencil+iBonus+iEtoile);
return p;
}).concat(['<p><span class="ico-inline" aria-hidden="true">'+iBonus+iEtoile+'</span>'+TR("aide.comm")+'</p>']);
bodySaisie=bodySaisie.map(function(h){return h.replace('class="ico-inline"','class="ico-inline ico-x16"')});
bodyPrep=bodyPrep.map(function(h){return h.replace('class="ico-inline"','class="ico-inline ico-x16"')});
bodyRegles=bodyRegles.map(function(h){return h.replace('class="ico-inline"','class="ico-inline ico-x16"')});
var rl=TRL("aide.resultats.body");
var bodyRes=rl.map(function(p,i){
var k=(rl.length<8&&i===4)?7:i;
return aidePref(p,[iBonus,iCumul,iRank,symAide('↕'),iModes,iDetail,iScore,iEtage][k]);
}).concat(TRL("aide.stats.body").filter(function(x){return x}).map(function(p,i){
if(i<4)p=p.replace(/^<p><b>(?:Σ|\|Δ\||σ|Ε)\s*—\s*/,'<p><b>');
var ic=[symAide('Σ'),symAide('|Δ|'),symAide('σ'),symAide('Ε'),symAide('ΣΕ'),iRank+symAide('↕')][i];
return ic?aidePref(p,ic):p;
}));
bodyRes=bodyRes.map(function(h){return h.replace('class="ico-inline"','class="ico-inline ico-x16"')});
var sections=[
["regles",TR("aide.regles"),bodyRegles,"?"],
["preparation",TR("aide.preparation"),bodyPrep,'<span class="ico-nav-cartes"><span class="role-ico-cards"><span class="carte carte-1"></span><span class="carte carte-2"></span><span class="carte carte-3"></span></span></span>'],
["icones",TR("aide.icones"),bodyIcones,"◈"],
["saisie",TR("aide.saisie"),bodySaisie,'<span class="ico-crayon-gauche">&#9998;</span>'],
["resultats",TR("aide.rs"),bodyRes,"▤"],
];
(function(){var vu=false;sections.forEach(function(x){if(UIAideOpen[x[0]]){if(vu)UIAideOpen[x[0]]=false;else vu=true}})})();
for(var i=0;i<sections.length;i++){
var s=sections[i],ouvert=!!UIAideOpen[s[0]];
parts.push('<section class="aide-bloc aide-pliable'+(ouvert?' aide-ouvert':'')+'">');
parts.push('<button type="button" class="aide-titre" data-action="toggle-aide" data-key="'+s[0]+'" aria-expanded="'+(ouvert?'true':'false')+'" aria-controls="aide-'+s[0]+'"><span class="aide-titre-gauche"><span class="ico-h" aria-hidden="true">'+s[3]+'</span><span class="aide-sep" aria-hidden="true">&gt;</span><span>'+s[1]+'</span></span><span class="aide-chevron" aria-hidden="true">'+(ouvert?'▴':'▾')+'</span></button>');
if(ouvert){
parts.push('<div class="aide-contenu" id="aide-'+s[0]+'">'+s[2].join('')+'</div>');
}
parts.push('</section>');
}
setApp(parts.join(""));
ajusterLogo();
}
var logoCompteur=0;
function tailleTexteLogo(s){var w=0;for(var i=0;i<s.length;i++)w+=s.charCodeAt(i)>0x2000?1:0.62;return Math.max(48,Math.min(120,Math.floor(440/Math.max(1,w))))}
function libEnCours(){var M={"fr":"En cours","en-GB":"In progress","es":"En curso","ja":"進行中","kab":"En cours","ru":"Идёт","el":"Σε εξέλιξη","zh":"进行中","it":"In corso","de":"Läuft","pt":"Em curso"};return M[LANG]||M.fr}
var SVG_LOGO1="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" role=\"img\" aria-label=\"Logo à une carte\" focusable=\"false\"><defs><radialGradient id=\"lgA_tapis1\" gradientUnits=\"userSpaceOnUse\" cx=\"256\" cy=\"215\" r=\"384\"><stop offset=\"0\" stop-color=\"#1f7a43\"/><stop offset=\".6\" stop-color=\"#166534\"/><stop offset=\"1\" stop-color=\"#0e4a26\"/></radialGradient><filter id=\"lgA_ombre1\" x=\"-30%\" y=\"-30%\" width=\"165%\" height=\"165%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"8\" flood-opacity=\".4\"/></filter><g id=\"lgA_pile1\"><rect x=\"12\" y=\"62\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#ebe5d9\" stroke-width=\"2\"/><rect x=\"10\" y=\"60\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#cfc7b8\" stroke-width=\"2\"/><rect x=\"8\" y=\"58\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#ebe5d9\" stroke-width=\"2\"/><rect x=\"6\" y=\"56\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#cfc7b8\" stroke-width=\"2\"/><rect x=\"4\" y=\"54\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#ebe5d9\" stroke-width=\"2\"/><rect x=\"2\" y=\"52\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#cfc7b8\" stroke-width=\"2\"/></g></defs><rect width=\"512\" height=\"512\" rx=\"96\" fill=\"url(#lgA_tapis1)\"/><rect x=\"10\" y=\"10\" width=\"492\" height=\"492\" rx=\"88\" fill=\"none\" stroke=\"#86efac\" stroke-width=\"5\"/><g transform=\"translate(0 26)\"><g stroke=\"#052e16\" stroke-width=\"3\"><g transform=\"translate(306 190) scale(1.3) translate(-146 -180)\"><g filter=\"url(#lgA_ombre1)\"><g transform=\"rotate(-3 146 180)\"><use href=\"#lgA_pile1\" x=\"56\"/><rect x=\"56\" y=\"50\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#fff\"/><defs><radialGradient id=\"lgA_gdos01\" cx=\"50%\" cy=\"42%\" r=\"75%\"><stop offset=\"0\" stop-color=\"#b13552\"/><stop offset=\".55\" stop-color=\"#7a1f33\"/><stop offset=\"1\" stop-color=\"#47101e\"/></radialGradient></defs><rect x=\"64\" y=\"58\" width=\"164\" height=\"244\" rx=\"11\" fill=\"url(#lgA_gdos01)\" stroke=\"none\"/><defs><path id=\"lgA_r01\" d=\"M78 62H214A10 10 0 0 1 224 72V288A10 10 0 0 1 214 298H78A10 10 0 0 1 68 288V72A10 10 0 0 1 78 62Z\"/><path id=\"lgA_d001\" d=\"M146 80L208 180L146 280L84 180Z\"/><path id=\"lgA_d011\" d=\"M146 124L180.72 180L146 236L111.28 180Z\"/><path id=\"lgA_d021\" d=\"M146 146L167.07999999999998 180L146 214L124.92 180Z\"/></defs><g data-t=\"1\" font-family=\"'Avenir Next',Avenir,Futura,-apple-system,system-ui,Roboto,'Helvetica Neue',Arial,sans-serif\" font-size=\"10\" font-weight=\"900\" stroke-width=\".6\" stroke-linejoin=\"round\" fill-opacity=\".95\"><text stroke=\"#f3e3cf\" fill=\"#f3e3cf\" dy=\"3.5\"><textPath href=\"#lgA_r01\" textLength=\"807\" lengthAdjust=\"spacing\">L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44</textPath></text><text stroke=\"#e0b4a8\" fill=\"#e0b4a8\" dy=\"3.5\"><textPath href=\"#lgA_d001\" textLength=\"471\" lengthAdjust=\"spacing\">L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44L44</textPath></text><text stroke=\"#e0b4a8\" fill=\"#e0b4a8\" dy=\"3.5\"><textPath href=\"#lgA_d011\" textLength=\"264\" lengthAdjust=\"spacing\">L44L44L44L44L44L44L44L44L44L44L44L44L44L44</textPath></text><text stroke=\"#e0b4a8\" fill=\"#e0b4a8\" dy=\"3.5\"><textPath href=\"#lgA_d021\" textLength=\"160\" lengthAdjust=\"spacing\">L44L44L44L44L44L44L44L44</textPath></text></g></g></g></g></g><g transform=\"translate(306 190) scale(1.3) translate(-256 -190)\"><g><g stroke-linecap=\"round\" fill=\"none\"><path d=\"M263 118L249 252\" stroke=\"#052e16\" stroke-opacity=\"0.5\" stroke-width=\"24\" transform=\"translate(4 6)\"/><path d=\"M263 118L249 252\" stroke=\"#3a0d18\" stroke-opacity=\"0.6\" stroke-width=\"42\"/><path d=\"M263 118L249 252\" stroke=\"#f6e7c8\" stroke-opacity=\"0.9\" stroke-width=\"31\"/><path d=\"M263 118L249 252\" stroke=\"#2b1608\" stroke-width=\"26\"/><path d=\"M263 118L249 252\" stroke=\"#b9873a\" stroke-width=\"20\"/><path d=\"M263 118L249 252\" stroke=\"#e8c27a\" stroke-width=\"14\"/><path d=\"M263 118L249 252\" stroke=\"#fff3d0\" stroke-opacity=\"0.55\" stroke-width=\"4\" transform=\"translate(-3 -1)\"/></g><circle cx=\"263\" cy=\"118\" r=\"24\" fill=\"#fff1c2\" stroke=\"#2b1608\" stroke-width=\"2\"/><circle cx=\"263\" cy=\"118\" r=\"19\" fill=\"#ff4d2e\" stroke=\"#450a0a\" stroke-width=\"3\"/><circle cx=\"257\" cy=\"112\" r=\"5.5\" fill=\"#fff\" fill-opacity=\".65\"/></g></g><g transform=\"translate(100 200) scale(1.3) translate(-100 -200)\"><g><g stroke-linecap=\"round\" fill=\"none\"><path d=\"M100 140L114 274\" stroke=\"#052e16\" stroke-opacity=\"0.5\" stroke-width=\"24\" transform=\"translate(4 6)\"/><path d=\"M100 140L114 274\" stroke=\"#3a0d18\" stroke-opacity=\"0.6\" stroke-width=\"42\"/><path d=\"M100 140L114 274\" stroke=\"#f6e7c8\" stroke-opacity=\"0.9\" stroke-width=\"31\"/><path d=\"M100 140L114 274\" stroke=\"#2b1608\" stroke-width=\"26\"/><path d=\"M100 140L114 274\" stroke=\"#b9873a\" stroke-width=\"20\"/><path d=\"M100 140L114 274\" stroke=\"#e8c27a\" stroke-width=\"14\"/><path d=\"M100 140L114 274\" stroke=\"#fff3d0\" stroke-opacity=\"0.55\" stroke-width=\"4\" transform=\"translate(-3 -1)\"/></g><circle cx=\"100\" cy=\"140\" r=\"24\" fill=\"#fff1c2\" stroke=\"#2b1608\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"140\" r=\"19\" fill=\"#ff4d2e\" stroke=\"#450a0a\" stroke-width=\"3\"/><circle cx=\"94\" cy=\"134\" r=\"5.5\" fill=\"#fff\" fill-opacity=\".65\"/></g></g></g><text x=\"256\" y=\"460\" text-anchor=\"middle\" font-family=\"'Avenir Next',Avenir,Futura,-apple-system,system-ui,Roboto,'Helvetica Neue',Arial,sans-serif\" font-size=\"78\" font-weight=\"700\" letter-spacing=\"2\" fill=\"#fff\">Ascenseur</text></svg>";
var SVG_LOGO2="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" role=\"img\" aria-label=\"Logo à deux cartes\" focusable=\"false\"><defs><radialGradient id=\"lgB_tapis2\" gradientUnits=\"userSpaceOnUse\" cx=\"256\" cy=\"215\" r=\"384\"><stop offset=\"0\" stop-color=\"#1f7a43\"/><stop offset=\".6\" stop-color=\"#166534\"/><stop offset=\"1\" stop-color=\"#0e4a26\"/></radialGradient><filter id=\"lgB_ombre2\" x=\"-30%\" y=\"-30%\" width=\"165%\" height=\"165%\"><feDropShadow dx=\"5\" dy=\"8\" stdDeviation=\"8\" flood-opacity=\".4\"/></filter><g id=\"lgB_pile2\"><rect x=\"12\" y=\"62\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#ebe5d9\" stroke-width=\"2\"/><rect x=\"10\" y=\"60\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#cfc7b8\" stroke-width=\"2\"/><rect x=\"8\" y=\"58\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#ebe5d9\" stroke-width=\"2\"/><rect x=\"6\" y=\"56\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#cfc7b8\" stroke-width=\"2\"/><rect x=\"4\" y=\"54\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#ebe5d9\" stroke-width=\"2\"/><rect x=\"2\" y=\"52\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#cfc7b8\" stroke-width=\"2\"/></g></defs><rect width=\"512\" height=\"512\" rx=\"96\" fill=\"url(#lgB_tapis2)\"/><rect x=\"10\" y=\"10\" width=\"492\" height=\"492\" rx=\"88\" fill=\"none\" stroke=\"#86efac\" stroke-width=\"5\"/><g transform=\"translate(0 26)\"><g stroke=\"#052e16\" stroke-width=\"3\"><g filter=\"url(#lgB_ombre2)\"><g transform=\"rotate(-3 146 180)\"><use href=\"#lgB_pile2\" x=\"56\"/><rect x=\"56\" y=\"50\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#fff\"/><defs><radialGradient id=\"lgB_gdos02\" cx=\"50%\" cy=\"42%\" r=\"75%\"><stop offset=\"0\" stop-color=\"#1e40af\"/><stop offset=\".55\" stop-color=\"#14308f\"/><stop offset=\"1\" stop-color=\"#0b1840\"/></radialGradient></defs><rect x=\"64\" y=\"58\" width=\"164\" height=\"244\" rx=\"11\" fill=\"url(#lgB_gdos02)\" stroke=\"none\"/><defs><path id=\"lgB_r02\" d=\"M78 62H214A10 10 0 0 1 224 72V288A10 10 0 0 1 214 298H78A10 10 0 0 1 68 288V72A10 10 0 0 1 78 62Z\"/><path id=\"lgB_d002\" d=\"M146 80L208 180L146 280L84 180Z\"/><path id=\"lgB_d012\" d=\"M146 124L180.72 180L146 236L111.28 180Z\"/><path id=\"lgB_d022\" d=\"M146 146L167.07999999999998 180L146 214L124.92 180Z\"/></defs><g data-t=\"1\" font-family=\"'Avenir Next',Avenir,Futura,-apple-system,system-ui,Roboto,'Helvetica Neue',Arial,sans-serif\" font-size=\"10\" font-weight=\"900\" stroke-width=\".6\" stroke-linejoin=\"round\" fill-opacity=\".95\"><text stroke=\"#dbeafe\" fill=\"#dbeafe\" dy=\"3.5\"><textPath href=\"#lgB_r02\" textLength=\"807\" lengthAdjust=\"spacing\">AlexandreAlexineAntoninBenoîtDBenoîtLBéthanieChristineDominiqueElsaEmmanuelFrançoisHélénaJeanMarieJeanMichelJeanPascalJulieJulien</textPath></text><text stroke=\"#bfdbfe\" fill=\"#bfdbfe\" dy=\"3.5\"><textPath href=\"#lgB_d002\" textLength=\"471\" lengthAdjust=\"spacing\">AlexandreAlexineAntoninBenoîtDBenoîtLBéthanieChristineDominiqueElsaEmmanuel</textPath></text><text stroke=\"#bfdbfe\" fill=\"#bfdbfe\" dy=\"3.5\"><textPath href=\"#lgB_d012\" textLength=\"264\" lengthAdjust=\"spacing\">AlexandreAlexineAntoninBenoîtDBenoîtL</textPath></text><text stroke=\"#bfdbfe\" fill=\"#bfdbfe\" dy=\"3.5\"><textPath href=\"#lgB_d022\" textLength=\"160\" lengthAdjust=\"spacing\">AlexandreAlexineAntonin</textPath></text></g></g></g><g filter=\"url(#lgB_ombre2)\"><g transform=\"rotate(2.5 366 180)\"><use href=\"#lgB_pile2\" x=\"276\"/><rect x=\"276\" y=\"50\" width=\"180\" height=\"260\" rx=\"18\" fill=\"#fff\"/><defs><radialGradient id=\"lgB_gdos12\" cx=\"50%\" cy=\"42%\" r=\"75%\"><stop offset=\"0\" stop-color=\"#1e40af\"/><stop offset=\".55\" stop-color=\"#14308f\"/><stop offset=\"1\" stop-color=\"#0b1840\"/></radialGradient></defs><rect x=\"284\" y=\"58\" width=\"164\" height=\"244\" rx=\"11\" fill=\"url(#lgB_gdos12)\" stroke=\"none\"/><defs><path id=\"lgB_r12\" d=\"M298 62H434A10 10 0 0 1 444 72V288A10 10 0 0 1 434 298H298A10 10 0 0 1 288 288V72A10 10 0 0 1 298 62Z\"/><path id=\"lgB_d102\" d=\"M366 80L428 180L366 280L304 180Z\"/><path id=\"lgB_d112\" d=\"M366 124L400.72 180L366 236L331.28 180Z\"/><path id=\"lgB_d122\" d=\"M366 146L387.08 180L366 214L344.92 180Z\"/></defs><g data-t=\"1\" font-family=\"'Avenir Next',Avenir,Futura,-apple-system,system-ui,Roboto,'Helvetica Neue',Arial,sans-serif\" font-size=\"10\" font-weight=\"900\" stroke-width=\".6\" stroke-linejoin=\"round\" fill-opacity=\".95\"><text stroke=\"#dbeafe\" fill=\"#dbeafe\" dy=\"3.5\"><textPath href=\"#lgB_r12\" textLength=\"807\" lengthAdjust=\"spacing\">AlexandreAlexineAntoninBenoîtDBenoîtLBéthanieChristineDominiqueElsaEmmanuelFrançoisHélénaJeanMarieJeanMichelJeanPascalJulieJulien</textPath></text><text stroke=\"#bfdbfe\" fill=\"#bfdbfe\" dy=\"3.5\"><textPath href=\"#lgB_d102\" textLength=\"471\" lengthAdjust=\"spacing\">AlexandreAlexineAntoninBenoîtDBenoîtLBéthanieChristineDominiqueElsaEmmanuel</textPath></text><text stroke=\"#bfdbfe\" fill=\"#bfdbfe\" dy=\"3.5\"><textPath href=\"#lgB_d112\" textLength=\"264\" lengthAdjust=\"spacing\">AlexandreAlexineAntoninBenoîtDBenoîtL</textPath></text><text stroke=\"#bfdbfe\" fill=\"#bfdbfe\" dy=\"3.5\"><textPath href=\"#lgB_d122\" textLength=\"160\" lengthAdjust=\"spacing\">AlexandreAlexineAntonin</textPath></text></g></g></g></g><g><g stroke-linecap=\"round\" fill=\"none\"><path d=\"M160 115L132 245M355 115L377 245M190 349L322 349\" stroke=\"#052e16\" stroke-opacity=\"0.5\" stroke-width=\"24\" transform=\"translate(4 6)\"/><path d=\"M160 115L132 245M355 115L377 245M190 349L322 349\" stroke=\"#3a0d18\" stroke-opacity=\"0.6\" stroke-width=\"42\"/><path d=\"M160 115L132 245M355 115L377 245M190 349L322 349\" stroke=\"#f6e7c8\" stroke-opacity=\"0.9\" stroke-width=\"31\"/><path d=\"M160 115L132 245M355 115L377 245M190 349L322 349\" stroke=\"#2b1608\" stroke-width=\"26\"/><path d=\"M160 115L132 245M355 115L377 245M190 349L322 349\" stroke=\"#b9873a\" stroke-width=\"20\"/><path d=\"M160 115L132 245M355 115L377 245M190 349L322 349\" stroke=\"#e8c27a\" stroke-width=\"14\"/><path d=\"M160 115L132 245M355 115L377 245M190 349L322 349\" stroke=\"#fff3d0\" stroke-opacity=\"0.55\" stroke-width=\"4\" transform=\"translate(-3 -1)\"/></g><circle cx=\"160\" cy=\"115\" r=\"24\" fill=\"#fff1c2\" stroke=\"#2b1608\" stroke-width=\"2\"/><circle cx=\"160\" cy=\"115\" r=\"19\" fill=\"#ff4d2e\" stroke=\"#450a0a\" stroke-width=\"3\"/><circle cx=\"154\" cy=\"109\" r=\"5.5\" fill=\"#fff\" fill-opacity=\".65\"/><circle cx=\"355\" cy=\"115\" r=\"24\" fill=\"#fff1c2\" stroke=\"#2b1608\" stroke-width=\"2\"/><circle cx=\"355\" cy=\"115\" r=\"19\" fill=\"#ff4d2e\" stroke=\"#450a0a\" stroke-width=\"3\"/><circle cx=\"349\" cy=\"109\" r=\"5.5\" fill=\"#fff\" fill-opacity=\".65\"/><circle cx=\"322\" cy=\"349\" r=\"24\" fill=\"#fff1c2\" stroke=\"#2b1608\" stroke-width=\"2\"/><circle cx=\"322\" cy=\"349\" r=\"19\" fill=\"#ff4d2e\" stroke=\"#450a0a\" stroke-width=\"3\"/><circle cx=\"316\" cy=\"343\" r=\"5.5\" fill=\"#fff\" fill-opacity=\".65\"/></g></g><text x=\"256\" y=\"460\" text-anchor=\"middle\" font-family=\"'Avenir Next',Avenir,Futura,-apple-system,system-ui,Roboto,'Helvetica Neue',Arial,sans-serif\" font-size=\"78\" font-weight=\"700\" letter-spacing=\"2\" fill=\"#fff\">Ascenseur</text></svg>";
var _cMini={},_cBtn={};
function logoMini(lib){var k=lib||"";var s=_cMini[k];if(s)return s;s=SVG_LOGO2.replace(/<g data-t="1"[\s\S]*?<\/g>/g,"").replace(/<path id="lgB_[rd][^"]*"[^>]*\/>/g,"").split("lgB_").join("lgM_").replace("<svg ",'<svg data-mini="1" ');if(lib)s=s.replace(">Ascenseur<",">"+esc(lib)+"<").replace('font-size="78"','font-size="'+Math.round(tailleTexteLogo(lib)*100/88)+'"').replace('aria-label="Logo à deux cartes"','aria-label="'+esc(lib)+'"');return _cMini[k]=s}
function logoBtn(lib){var s=_cBtn[lib];if(s)return s;s=SVG_LOGO1.split("lgA_").join("lgBt_").replace(">Ascenseur<",">"+esc(lib)+"<").replace('font-size="78"','font-size="'+tailleTexteLogo(lib)+'"').replace('y="460"','y="480"').replace('aria-label="Logo à une carte"','aria-label="'+esc(lib)+'"');return _cBtn[lib]=s}
try{localStorage.removeItem("ascL44d")}catch(e){}
var aideLogoGrand=0;
function basculerLogoAide(n){aideLogoGrand=aideLogoGrand?0:(n||1);var b=document.getElementById("aideLogo");if(b)b.setAttribute("aria-pressed",aideLogoGrand?"true":"false");ajusterLogo()}
var _lg={k:"",t:0};
function ajusterLogo(){
var box=document.getElementById("aideLogo");
if(!box)return;
var k=[aideLogoGrand,UItab,window.innerWidth,window.innerHeight,(app._h||"").indexOf('id="aideLogo"')].join("|"),t;
if(_lg.k===k){t=_lg.t}else{
var nav=document.querySelector(".app-nav");
box.style.height="0px";box.innerHTML="";
var haut=box.getBoundingClientRect().top+(window.pageYOffset||0);
var libre=(window.innerHeight||600)-(nav?nav.offsetHeight:0)-haut-16;
var larg=Math.max(64,(app&&app.clientWidth)||(window.innerWidth||360));
var lb=box.getBoundingClientRect().width||larg;
t=aideLogoGrand?Math.floor(Math.max(64,lb-16)):Math.floor(Math.max(64,Math.min(libre,larg,120)));
_lg={k:k,t:t}}
box.style.height=t+"px";
box.innerHTML=((aideLogoGrand?1:0)^(UItab==="reglages"?1:0))?SVG_LOGO2:SVG_LOGO1;
var s=box.firstChild;
if(s){s.style.width=t+"px";s.style.height=t+"px";s.style.marginRight=aideLogoGrand?"8px":""}
}
var _rzL=0;window.addEventListener("resize",function(){if(_rzL)return;_rzL=requestAnimationFrame(function(){_rzL=0;if(document.getElementById("aideLogo"))ajusterLogo()})});
var ICO_PLI='<svg class="ico-info ico-svg" viewBox="0 0 24 24" width="30" height="30" focusable="false"><rect x="6" y="5" width="13" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.5 18V5.5a2 2 0 0 1 2-2H16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function icoGain(c){return c==="pli"?ICO_PLI:(c==="bonus"?IC_BONUS:IC_CARTON)}
function gainsGroupe(cle,libelle,aide,fmt){
var h='<div class="g-ligne" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin:10px 0 4px"><p style="margin:0"><b><span class="g-ico" aria-hidden="true">'+icoGain(cle)+'</span>'+libelle+'</b></p>';
h+='<div class="palette-liste" role="group" aria-label="'+libelle.replace(/"/g,'&quot;')+'" style="display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px;margin:0 0 0 auto">';
GAINS_CHOIX[cle].forEach(function(v){
var actif=GAINS[cle]===v;
h+='<button type="button" class="palette-btn'+(actif?' palette-active':'')+'" data-action="set-gain" data-key="'+cle+'" data-val="'+v+'" aria-pressed="'+(actif?'true':'false')+'" '+(v==="x2"?' title="'+esc(TR("g.carton.x2"))+'"':'')+' style="flex:0 0 auto;min-width:26px;justify-content:center;text-align:center;padding:4px 6px;font-size:.85em">'+fmt(v)+'</button>';
});
h+='</div></div>';
if(aide)h+='<p class="small">'+aide+'</p>';
return h;
}
function viewGains(){
var plus=function(v){return"+"+v},brut=function(v){return String(v)},cart=function(v){return v==="x2"?"×2":(v>0?"+"+v:TR("g.none"))};
return '<p>'+TR("set.gains.help")+'</p>'
+gainsGroupe("pli",TR("g.pli"),"",brut)
+gainsGroupe("bonus",TR("g.bonus"),"",plus)
+gainsGroupe("carton",TR("g.carton"),TR("g.carton.note"),cart)
+'<p class="small">'+TR("g.pli.help")+'</p>'
;
}
function regSec(parts,key,icone,titre,contenu,attrs,synth){
var ouvert=!!UIAideOpen[key];
parts.push('<section class="aide-bloc aide-pliable'+(ouvert?' aide-ouvert':'')+'"'+(attrs||'')+'>');
parts.push('<button type="button" class="aide-titre" data-action="toggle-aide" data-key="'+key+'" aria-expanded="'+(ouvert?'true':'false')+'" aria-controls="aide-'+key+'"><span class="aide-titre-gauche"><span class="ico-h" aria-hidden="true">'+icone+'</span><span class="aide-sep" aria-hidden="true">&gt;</span><span>'+titre+'</span>'+(synth?'<span class="aide-synth">'+synth+'</span>':'')+'</span><span class="aide-chevron" aria-hidden="true">'+(ouvert?'▴':'▾')+'</span></button>');
if(ouvert)parts.push('<div class="aide-contenu" id="aide-'+key+'">'+contenu+'</div>');
parts.push('</section>');
}
function regSub(parts,key,icone,titre,contenu,attrs,synth){
var ouvert=!!UIAideOpen[key];
parts.push('<section class="aide-sous"'+(attrs||'')+'><button type="button" class="aide-titre" data-action="toggle-aide" data-key="'+key+'" aria-expanded="'+(ouvert?'true':'false')+'" aria-controls="aide-'+key+'"><span class="aide-titre-gauche"><span class="ico-h" aria-hidden="true">'+icone+'</span><span>'+titre+'</span>'+(synth?'<span class="aide-synth">'+synth+'</span>':'')+'</span><span class="aide-chevron" aria-hidden="true">'+(ouvert?'▴':'▾')+'</span></button>');
if(ouvert)parts.push('<div class="aide-contenu" id="aide-'+key+'">'+contenu+'</div>');
parts.push('</section>');
}
function viewReglages(){
var parts=[];
(function(){var ks=["r-lang","r-theme","r-gains","r-display","apropos"],vu=false;ks.forEach(function(k){if(UIAideOpen[k]){if(vu)UIAideOpen[k]=false;else vu=true}})})();
parts.push(blocSynthAide());
parts.push('<div class="aide-entete">');
parts.push('<h2><span class="ico-h" aria-hidden="true"><svg class="ico-svg ico-gear" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path d="M10.08 5.06 L10.33 2.55 L13.67 2.55 L13.92 5.06 L15.55 5.73 L17.51 4.14 L19.86 6.49 L18.27 8.45 L18.94 10.08 L21.45 10.33 L21.45 13.67 L18.94 13.92 L18.27 15.55 L19.86 17.51 L17.51 19.86 L15.55 18.27 L13.92 18.94 L13.67 21.45 L10.33 21.45 L10.08 18.94 L8.45 18.27 L6.49 19.86 L4.14 17.51 L5.73 15.55 L5.06 13.92 L2.55 13.67 L2.55 10.33 L5.06 10.08 L5.73 8.45 L4.14 6.49 L6.49 4.14 L8.45 5.73Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span> '+TR("set.title")+'</h2>');
parts.push('<div class="aide-logo" id="aideLogo" role="button" tabindex="0" aria-pressed="'+(aideLogoGrand?'true':'false')+'" aria-label="Logo" onclick="basculerLogoAide()" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();basculerLogoAide()}"></div>');
parts.push('</div>');
var c=[];
c.push('<p>'+TR("set.lang.help")+'</p>');
c.push('<div class="palette-liste" role="group" aria-label="'+TR("set.lang")+'">');
for(var code in LANGS){
c.push('<button type="button" class="palette-btn'+(LANG===code?' palette-active':'')+'" data-action="set-lang" data-lang="'+code+'" aria-pressed="'+(LANG===code?'true':'false')+'"><span class="palette-icon" aria-hidden="true">'+LANGS[code].flag+'</span>'+LANGS[code].nom+'</button>');
}
c.push('</div>');
regSec(parts,"r-lang",'<svg class="ico-svg" viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9S14.6 18.4 12 21c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',TR("set.lang"),c.join(''),'',LANGS[LANG]?'<span aria-hidden="true" style="font-size:.85em;margin-inline-end:.35em">'+LANGS[LANG].flag+'</span>'+esc(LANGS[LANG].nom):'');
var c=[];
c.push('<p>'+TR("set.theme.help")+'</p>');
var themes=[
["bordeaux-vert",TR("theme.bordeaux-vert"),"#8a0b29","Ma"],
["vert-bordeaux",TR("theme.vert-bordeaux"),"#10492a","LP"],
["gris-clair-fonce",TR("theme.gris-clair-fonce"),"#4a4a46","Pl"],
["gris-fonce-clair",TR("theme.gris-fonce-clair"),"#1a1a18","LC"],
["bleu",TR("theme.bleu"),"#0b1f3f","Ca"],
["bordeaux-bleu",TR("theme.bordeaux-bleu"),"#6c1c32","Ly"],
["bleu-bordeaux",TR("theme.bleu-bordeaux"),"#112f63","Pa"],
["vert-minuit",TR("theme.vert-minuit"),"#0b3f2d","SE"],
["bordeaux-minuit",TR("theme.bordeaux-minuit"),"#3f0b1f","Bx"],
["sable-ocean-pins",TR("theme.sable-ocean-pins"),"#0f4a63","So"],
["sable-pins-ocean",TR("theme.sable-pins-ocean"),"#1d4a36","Ar"],
["bleu-vert",TR("theme.bleu-vert"),"#112f63","Gr"],
["vert-bleu",TR("theme.vert-bleu"),"#0b361e","LR"]
];
themes.sort(function(a,b){return String(a[1]).localeCompare(String(b[1]),LOCALE(),{sensitivity:"base"})});
c.push('<div class="palette-liste"><button type="button" class="palette-btn'+(UIDark?' palette-active':'')+'" data-action="toggle-dark" role="switch" aria-checked="'+(UIDark?'true':'false')+'"><span class="palette-icon">'+(document.getElementById("themeToggle")?document.getElementById("themeToggle").innerHTML:"◐")+'</span>'+TR("set.dark")+' : '+(UIDark?'ON':'OFF')+'</button></div>');
c.push('<div class="palette-liste">');
for(var i=0;i<themes.length;i++){
var p=themes[i],actif=UITheme===p[0];
c.push('<button type="button" class="palette-btn'+(actif?' palette-active':'')+'" data-action="set-theme" data-theme-aff="'+p[0]+'"><span class="palette-icon" style="color:'+p[2]+'">'+p[3]+'</span>'+p[1]+'</button>');
}
c.push('</div>');
regSec(parts,"r-theme",'<span style="font-size:1.45em;line-height:1;display:inline-block">◐</span>',TR("set.theme"),c.join(''),'',(function(){return '<span aria-hidden="true" style="display:inline-flex;vertical-align:-5px;margin-inline-end:.35em">'+(UIDark?"<svg class=\"ico-svg\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" focusable=\"false\" aria-hidden=\"true\"><path d=\"M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/></svg>":"<svg class=\"ico-svg\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" focusable=\"false\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6\"/></g></svg>")+'</span>'+(UIDark?'<i>'+esc(TR("theme."+UITheme))+'</i>':esc(TR("theme."+UITheme)))})());
regSec(parts,"r-gains",'±',TR("set.gains"),viewGains(),' id="blocGains"',(function(){var g=(typeof GAINS==="object"&&GAINS)?GAINS:gainsActifs(),c=g.carton;var gi=function(k){return '<span class="g-ico" aria-hidden="true">'+icoGain(k)+'</span>'},sp='<span class="g-sep" aria-hidden="true">/</span>';return gi("pli")+g.pli+sp+gi("bonus")+"+"+g.bonus+sp+gi("carton")+(c==="x2"?"x2":(parseInt(c,10)>0?"+"+parseInt(c,10):"0"))})());
var c=[];
var sunI=(document.getElementById("themeToggle")||{}).innerHTML||"",togI=(typeof ICO_MONITOR!=="undefined"?ICO_MONITOR+" / "+ICO_PHONE:"");
function inl(s){return String(s).replace(/class="ico-svg/g,'class="ico-inl ico-svg')}
function inlBtn(s,cible,lib){return '<button type="button" class="ico-act" data-proxy="'+cible+'" aria-label="'+esc(lib)+'" aria-pressed="'+((cible==="appToggle"?document.body.classList.contains("app-mode"):(document.body.classList.contains("theme-sombre")||document.documentElement.classList.contains("theme-sombre")))?"true":"false")+'" title="'+esc(lib)+'">'+inl(s)+'</button>'}
c.push('<p>'+TR("set.display.help").replace(/\uD83D\uDCF1/g,(function(){var mob=document.body.classList.contains("app-mode");function bm(v,ico,lib,on){return '<button type="button" class="ico-act" data-appmode="'+v+'" aria-label="'+lib+'" aria-pressed="'+(on?'true':'false')+'" title="'+lib+'">'+inl(ico)+'</button>'}return bm("1",ICO_PHONE,"Mobile",mob)+bm("0",ICO_MONITOR,"Desktop",!mob)})()).replace(/\u2600\uFE0F?/g,inlBtn(sunI,"themeToggle",TR("theme.title")))+'</p>');
var tvOn=document.body.classList.contains("tv-mode"),fsEl=document.getElementById("fullscreenToggle"),fsOn=!!(document.fullscreenElement||document.webkitFullscreenElement);
c.push('<p><button type="button" class="ico-act" data-proxy="tvToggle" aria-label="'+esc(TR("tv.toggle"))+'" aria-pressed="'+(tvOn?'true':'false')+'" title="'+esc(TR("tv.toggle"))+'"><b>TV</b></button> '+esc(TR("tv.toggle"))+'</p>');
if(fsEl)c.push('<p><button type="button" class="ico-act" data-proxy="fullscreenToggle" aria-label="'+esc(TR("fs.aria"))+'" aria-pressed="'+(fsOn?'true':'false')+'" title="'+esc(TR("fs.aria"))+'">'+inl(fsEl.innerHTML)+'</button> '+esc(TR("fs.aria"))+'</p>');
regSec(parts,"r-display",(typeof ICO_MONITOR!=="undefined"?ICO_MONITOR:'▭'),TR("set.display"),c.join(''),'',(function(){var mob=document.body.classList.contains("app-mode");return '<span aria-hidden="true" style="display:inline-flex;vertical-align:-5px;margin-inline-end:.35em">'+(typeof ICO_MONITOR!=="undefined"?(mob?ICO_PHONE:ICO_MONITOR):"")+'</span>'+(mob?"Mobile":"Desktop")+(document.body.classList.contains("tv-mode")?" · TV":"")})());
regSec(parts,"apropos",'&#8505;',TR("aide.apropos"),buildContenuApropos(),'',(function(){return APP_VER_COURT})());
setApp(parts.join("").replace(/<section class="aide-bloc aide-pliable/g,'<section class="aide-bloc aide-pliable synth-d'));
ajusterLogo();
}
