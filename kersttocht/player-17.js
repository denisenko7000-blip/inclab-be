'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const educator=(()=>{
 const notes={
  "3": {
    "steps": [
      1,
      8
    ],
    "ru": [
      "Помочь ребёнку узнавать переход между остановками и влиять на ход поездки.",
      "Поздоровайтесь по имени. После первой остановки включите припев, сделайте паузу и дважды позвоните.",
      "Перед открытием коробки остановитесь. Предложите выбор «открыть» или «ехать дальше» и дождитесь сигнала.",
      "Для короткой поездки возьмите две любимые остановки. Если звон слишком резкий, скажите «поехали» тихим голосом.",
      "Как ребёнок реагирует на паузу перед звонком? Чем показывает, что хочет задержаться или продолжить?"
    ],
    "nl": [
      "Het kind de overgang tussen haltes laten herkennen en mee laten beslissen over de reis.",
      "Begroet het kind bij naam. Speel na de eerste halte het refrein, wacht even en bel twee keer.",
      "Wacht voor je de doos opent. Bied de keuze ‘openmaken’ of ‘verder rijden’ en wacht op een teken.",
      "Kies voor een korte rit twee favoriete haltes. Klinkt de bel te scherp? Zeg dan zachtjes ‘we vertrekken’.",
      "Hoe reageert het kind op de stilte voor de bel? Hoe geeft het aan dat het wil blijven of verdergaan?"
    ],
    "en": [
      "Help the child recognise transitions between stops and have a say in the journey.",
      "Greet the child by name. After the first stop, play the chorus, pause and ring twice.",
      "Pause before opening the box. Offer “open it” or “ride on” and wait for a signal.",
      "For a short trip, choose two favourite stops. If the bell sounds too sharp, say “off we go” softly.",
      "How does the child respond to the pause before the bell? How do they signal a wish to stay or move on?"
    ],
    "fr": [
      "Aider l’enfant à reconnaître le passage d’un arrêt à l’autre et à décider de la suite du voyage.",
      "Saluez l’enfant par son prénom. Après le premier arrêt, lancez le refrain, marquez une pause puis sonnez deux fois.",
      "Avant d’ouvrir la boîte, proposez « on ouvre » ou « on repart » et attendez un signe.",
      "Pour un trajet court, choisissez deux arrêts préférés. Si le son de la cloche est trop vif, dites doucement « on repart ».",
      "Comment l’enfant réagit-il au silence avant la cloche ? Comment indique-t-il son envie de rester ou de repartir ?"
    ]
  }
};
 notes[3].de=['Das Kind erkennt Übergänge und entscheidet über den Verlauf der Reise mit.','Begrüße das Kind mit Namen. Spiele nach der ersten Station das Lied, warte kurz und lass die Glocke zweimal klingen.','Warte vor dem Öffnen der Schachtel. Frage „Aufmachen oder weiterfahren?“ und lass Zeit für ein Zeichen.','Wähle für eine kurze Reise zwei Lieblingsstationen. Ist das Klingeln zu schrill, sage leise „Wir fahren los“.','Wie reagiert das Kind auf die Pause vor dem Klingeln? Wie zeigt es, ob es bleiben oder weiterfahren möchte?'];
 notes[3].it=["Riconoscere il ritornello e scegliere una fermata da ripetere.","Saluta il bambino per nome. Fai sentire la campanella a volume basso e aspetta.","Presenta la scatola chiusa. Proponi prima una superficie piana, poi un angolo.","Se la campanella è troppo intensa, sussurra «si parte».","Come indica che desidera restare alla fermata?"];
 const labels={it:["Per chi accompagna","Obiettivo","Due proposte","Materiali","Adattamento","Cosa osservare","Scheda","Fermata","Chiudi","Stampa la guida","Per questo suono","Per questo oggetto","Riproduci il suono piano e attendi prima di ripetere.","Nomina e offri l’oggetto. Lascia che il bambino decida se toccarlo.","Per concludere","Quale momento vorresti ripetere?"],
 de:['Für Begleitpersonen','Ziel','Zwei Aufgaben','Material','Anpassung','Worauf achten?','Folie','Station','Schließen','Karte drucken','Zu diesem Klang','Warte auf ein Zeichen.','Lass Zeit zum Erkunden.','Abschluss','Verabschiede dich in Ruhe.'],
  nl:['Voor begeleiders','Doel','Twee opdrachten','Benodigdheden','Aanpassing','Waar let je op?','Dia','Halte','Sluiten','Kaart afdrukken','Bij dit geluid','Bij dit voorwerp','Laat het geluid één keer zacht horen. Wacht tot het stil is en bied een herhaling aan.','Benoem het voorwerp en bied het binnen bereik aan. Laat het kind beslissen of het wil voelen.','Rond af','Welk moment zou je de volgende keer herhalen?'],
  en:['For educators','Aim','Two activities','Materials','Adaptation','What to notice','Slide','Stop','Close','Print notes','For this sound','For this object','Play the sound softly once. Wait for silence before offering a repeat.','Name the object and offer it within reach. Let the child decide whether to touch it.','To finish','Which moment would you repeat next time?'],
  fr:['Pour les accompagnants','Objectif','Deux activités','Matériel','Adaptation','Que remarquer ?','Diapo','Arrêt','Fermer','Imprimer la fiche','Pour ce son','Pour cet objet','Faites écouter le son une fois à faible volume. Attendez le silence avant de proposer de recommencer.','Nommez l’objet et placez-le à portée de main. Laissez l’enfant décider de le toucher ou non.','Pour terminer','Quel moment aimeriez-vous reprendre la prochaine fois ?'],
  ru:['Для педагога','Цель','Две задачи','Материалы','Как адаптировать','Что заметить','Слайд','Остановка','Закрыть','Печать карточки','Работа со звуком','Работа с предметом','Тихо включите запись один раз. Дождитесь тишины и предложите повторить.','Назовите предмет и предложите его в пределах досягаемости. Оставьте ребёнку выбор, прикасаться ли к нему.','Завершение','Какой момент стоит повторить в следующий раз?']
 };
 const clean=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const sheet=document.createElement('dialog');
 sheet.id='teacherCard';sheet.setAttribute('aria-labelledby','teacherTitle');
 document.body.appendChild(sheet);
 const symbol='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="15" height="18" rx="3"/><rect x="9" y="2" width="7" height="4" rx="1" fill="white"/><path d="M9 11h7M9 15h7M9 18h4"/></svg>';
 function button(locale){return '<button class="teacherButton" type="button" aria-haspopup="dialog" aria-controls="teacherCard" data-educator>'+symbol+'<span>'+labels[locale][0]+'</span></button>'}
 function markup({locale,id,name,items,stage}){
   const u=labels[locale],n=notes[id], [aim,one,two,adapt,watch]=n[locale];
   const block=(label,content,cls='')=>'<section class="teachBlock '+cls+'"><h3>'+clean(label)+'</h3><p>'+clean(content)+'</p></section>';
   const stepName=(number)=>u[id===3?7:6]+' '+number;
   const task=(i,x)=>'<li><b>'+stepName(n.steps[i])+'</b> '+clean(x)+'</li>';
   let focus='';
   if(stage){
    if(stage.done)focus=block(u[13],u[14],'teachFocus');
    else{
     const tip=stage.watch||u[stage.sound?11:12];
     focus=block(stepName(stage.num)+' · '+stage.title, tip,'teachFocus');
    }
   }
   return '<div class="teacherBar"><span>'+symbol+u[0]+'</span><button type="button" data-teach-close autofocus aria-label="'+clean(u[8])+'"><span aria-hidden="true">×</span></button></div>'+
     '<div class="teacherBody"><h2 id="teacherTitle">'+clean(name)+'</h2>'+focus+block(u[1],aim)+
     '<section class="teachBlock"><h3>'+u[2]+'</h3><ol>'+task(0,one)+task(1,two)+'</ol></section>'+
     block(u[3],items.join(' · '))+block(u[4],adapt)+block(u[5],watch,'teachObserve')+
     '<div class="teacherButtons"><button type="button" data-teach-print>'+u[9]+'</button><button type="button" data-teach-close>'+u[8]+'</button></div></div>'
 }
 function open(data){
  if(sheet.open)return;
  sheet.innerHTML=markup(data);
  sheet.showModal();sheet.scrollTop=0;
 }
 function close(){if(sheet.open)sheet.close()}
 sheet.addEventListener('click',e=>{
   if(e.target.closest('[data-teach-close]'))close();
   if(e.target.closest('[data-teach-print]')){
    const copy=document.createElement('div');copy.className='teacherPaper';copy.innerHTML=sheet.innerHTML;
    document.body.appendChild(copy);document.body.classList.add('teacherPrinting');
    try{window.print()}finally{copy.remove();document.body.classList.remove('teacherPrinting')}
   }
 });
 window.addEventListener('hashchange',close);
 return {button,open,close,isOpen:()=>sheet.open};
})();

const svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const pic=s=>'<span class="pic" aria-hidden="true">'+s+'</span>';
const num=n=>String(n).padStart(2,'0');
const emblem=['🔔','🧣','❄️','🛷','🌲','🍊','☕','🎁','⭐','🔥'];
const icons=['🎶','🔔','🧥','🧣','🌬️','👣','❄️','🐎','🐴','🔔','🛷','🐦','🌲','🦉','🪵','🛍️','⛪','🎄','💧','☕','🥄','📜','🎁','🎼','🎐','🎶','✨','🔥','🕰️','🌙'];
const langKey='kersttocht.ph1.language';
let lang='nl',state='loading';
try{let preferred=localStorage.getItem(langKey);if(Object.hasOwn(languages,preferred))lang=preferred}catch{}
const queryLang=new URLSearchParams(location.search).get('lang');
if(Object.hasOwn(languages,queryLang)){lang=queryLang;try{localStorage.setItem(langKey,lang)}catch{}}

const sceneMix={it:["Uccelli tra le foglie","Passi e sonagli","L’orologio accanto al camino"],de:['Vögel im Laub','Schritte und Schlittenglocken','Uhr am Kamin'],nl:['Vogels tussen de bladeren','Voetstappen en sleebellen','De klok bij de haard'],en:['Birds in the leaves','Footsteps and sleigh bells','Clock by the fire'],fr:['Oiseaux dans le feuillage','Pas et grelots','Horloge près du feu'],ru:['Птицы в листве','Шаги и бубенцы','Часы у камина']};
const mixTitle={it:"Tre paesaggi sonori",de:'Drei Klangbilder',nl:'Drie klankscènes',en:'Three soundscapes',fr:'Trois ambiances sonores',ru:'Три звуковые сцены'};
const trainKit={it:"Sciarpa, asciugamano piegato come redini, mandarino o palla morbida, scatola da scarpe e coperta.",de:'Schal, gefaltetes Handtuch als Zügel, Mandarine oder großer weicher Ball, Schuhkarton und Decke.',nl:'Een sjaal, een opgevouwen handdoek als teugel, een mandarijn of een grote zachte bal, een schoenendoos en een deken.',en:'A scarf, a folded towel for reins, a mandarin or large soft ball, a shoebox and a blanket.',fr:'Une écharpe, une serviette pliée pour les rênes, une mandarine ou une grosse balle souple, une boîte à chaussures et une couverture.',ru:'Шарф, сложенное полотенце вместо вожжей, мандарин или большой мягкий мяч, коробка из-под обуви и плед.'};
const trainNext={it:"Dopo la pausa proponi",de:'Nach einer Pause anbieten',nl:'Na de stilte kun je dit aanbieden',en:'After a pause, offer',fr:'Après une pause, proposez',ru:'После паузы можно предложить'};
const trainProp=(hs,i,l)=>hs[i].track?trainNext[l]+' · '+hs[i+1].primary:hs[i].primary;
icons.push('🚂','🌳','🛷','🕰️');
let haltes,refrein,t,tracks,pages;
function updateStatus(){
 $('#offline').innerHTML=(state==='offline'?svg('cloud'):'')+t[state];
}
function localise(){
 ({haltes,refrein,t}=languages[lang]);
 tracks=[journeyModes[lang][2],...haltes.flatMap(h=>h.sounds),{it:'Treno di Natale',de:'Weihnachtszug',nl:'De kersttrein',en:'Christmas train',fr:'Le train de Noël',ru:'Рождественский поезд'}[lang],...sceneMix[lang]];
 $('#library-home').href='../?lang='+lang+'#feestdagen';
 try{localStorage.setItem('inclab.lang',JSON.stringify(lang))}catch{}
 pages=['route','wave','checklist','book','print'].map((icon,i)=>[icon,t.tabs[i],t.short[i]]);
 document.documentElement.lang={nl:'nl-BE',fr:'fr-BE',ru:'ru',en:'en-GB',de:'de-DE',it:'it-IT'}[lang];
 $('#lang').value=lang;
 const aria=(s,v)=>$(s).setAttribute('aria-label',v);
 aria('#lang',t.language);aria('#tabs',t.nav);aria('.mix',t.controls);aria('.close',t.close);
 $('h1').textContent=t.brand;$('.skip').textContent=t.jump;
 $('.chorus span').textContent=journeyModes[lang][2]+' · 0:27';$('.volume label span').textContent=t.volume;
 $('#silence').innerHTML=svg('stop')+t.stop;
 $('#install').innerHTML=svg('download')+t.install;$('#retry').textContent=t.retry;
 $('#info-title').textContent=t.install;
 $$('#info p').forEach((el,i)=>el.innerHTML=['<b>Android</b><br>'+t.android,'<b>iPhone / iPad</b><br>'+t.ios,t.first][i]);
 $('#info .primary').textContent=t.ok;$('#clear-title').textContent=t.confirm;
 $('#clear p').textContent=t.clear;$('#clear .secondary').textContent=t.cancel;$('#clear .primary').textContent=t.reset;
 $('#tabs').innerHTML=pages.map(([icon,title,small],i)=>'<button data-page="'+i+'">'+svg(icon)+'<span class="long">'+title+'</span><span class="short">'+small+'</span></button>').join('');
 updateStatus();
}
const main=$('main'), slider=$('#slider'), statusText=$('#a11y');
let page=0, step=0;
const storageKey='kersttocht.ph1.materialen.1';
let saved={},storageOK=true;
try{saved=JSON.parse(localStorage.getItem(storageKey))||{}}catch{storageOK=false}
const list=languages.nl.haltes.filter(h=>!h.track).map(h=>h.primary);
function storeList(){
 try {localStorage.setItem(storageKey,JSON.stringify(saved));storageOK=true}catch{storageOK=false}
}
function paintList(){
 let count=list.filter(x=>saved[x]).length;
 $('#check-count').textContent=count+' '+t.of+' '+list.length+' '+t.ready;
 $('#bar').value=count;
 $('#reset').disabled=!count;
 $('#save-note').textContent=storageOK?t.save:t.noSave;
}
$('#clear').addEventListener('close',e=>{
 if(e.target.returnValue==='ja'){
  saved={}; storeList();
  $$('[data-item]').forEach(x=>x.checked=false);
  paintList();
 }
});
/* One user gesture opens the audio context, also in standalone mode on iOS. */
let ctx,master,playing=null,serial=0,selected=-1,readyAfter=0;
const buffers=new Map();
function showPlaying(id=-1){
 selected=id;
 $$('[data-track]').forEach(b=>{
  const active=Number(b.dataset.track)===id;
  b.setAttribute('aria-pressed',String(active));
  b.querySelector('.state use').setAttribute('href',active?'#wave':'#play');
 });
}
function silence(announce=false){
 ++serial;
 if(playing){
  const {source,gain}=playing,t=ctx.currentTime;
  playing=null;
  gain.gain.cancelScheduledValues(t);
  gain.gain.setTargetAtTime(0,t,.016);
  readyAfter=t+.09;
  source.stop(readyAfter);
 }
 showPlaying();
 $('#audio-error').textContent='';
 statusText.textContent=announce?t.stopped:'';
}
function setLevel(){
 const v=Number(slider.value);
 $('#level').textContent=v+'%';
 slider.setAttribute('aria-valuetext',v+'%');
 slider.style.setProperty('--pos',v+'%');
 if(master) master.gain.setTargetAtTime(v/100,ctx.currentTime,.038);
}
slider.oninput=setLevel;
slider.value=20;setLevel();
$('#silence').onclick=()=>silence(true);
window.addEventListener('pagehide',()=>silence());
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')silence(true)});
async function play(id){
 const repeat=selected===id;
 silence(repeat);
 if(repeat)return;
 const token=serial;
 showPlaying(id);
 try{
  if(!ctx){
   ctx=new (window.AudioContext||window.webkitAudioContext)();
   master=ctx.createGain();master.gain.value=Number(slider.value)/100;
   master.connect(ctx.destination);
  }
  if(ctx.state!=='running')await ctx.resume();
  if(token!==serial)return;
  if(!buffers.has(id)){
   const response=await fetch(id===0?'refrein.mp3':'geluid-'+num(id)+'.mp3');
   if(!response.ok)throw Error('audio');
   const b=await ctx.decodeAudioData(await response.arrayBuffer());
   if(token!==serial)return;
   if(buffers.size>=6)buffers.delete(buffers.keys().next().value);
   buffers.set(id,b);
  }
  if(token!==serial||document.hidden)return;
  const source=ctx.createBufferSource(),gain=ctx.createGain();
  source.buffer=buffers.get(id);
  source.connect(gain);gain.connect(master);
  const startTime=Math.max(ctx.currentTime,readyAfter);
  gain.gain.value=0;gain.gain.setTargetAtTime(1,startTime,.032);
  source.onended=()=>{
   source.disconnect();gain.disconnect();
   if(playing?.source===source){playing=null;showPlaying();statusText.textContent=t.ended}
  };
  source.start(startTime);playing={source,gain,id};
  statusText.textContent=t.heard+' '+tracks[id]+'.';
 } catch(e){
  if(token!==serial)return;
  silence();$('#audio-error').textContent=t.error;
 }
}
const player=(id)=>'<button data-track="'+id+'" class="sound" aria-pressed="false">'+pic(icons[id])+'<span>'+(id===0?journeyModes[lang][2]+' · 0:27':tracks[id])+'</span><span class="state">'+svg('play')+'</span></button>';
function buttons(h){return '<div class="sounds">'+(h===haltes[0]?player(30):'')+h.sounds.map(s=>player(tracks.indexOf(s))).join('')+'</div>'}
function poem(rows){return '<p class="verse">'+rows.join('<br>')+'</p>'}
function item(icon,title,body){return '<div class="detail">'+svg(icon)+'<div><h3>'+title+'</h3><p>'+body+'</p></div></div>'}
function route(){
 return '<ol class="route">'+haltes.map((h,i)=>'<li><button data-step="'+i+'"'+(step===i?' aria-current="step"':'')+'><span class="nr">'+num(i+1)+'</span>'+pic(emblem[i])+'<span>'+h.title+'</span></button></li>').join('')+'</ol>';
}
function jumps(){
 return '<div class="jumps"><button class="secondary prev" data-step="'+(step-1)+'" '+(!step?'disabled':'')+'>'+svg('arrow')+t.prev+'</button><span class="steps">'+(step+1)+' / 10</span><button class="primary" data-step="'+((step+1)%10)+'">'+(step===9?svg('route')+t.start:t.next+svg('arrow'))+'</button></div>';
}
function journey(){
 const h=haltes[step];
 const between=step===9?item('heart',t.finish,t.bye):
 '<details class="bridge" open><summary>'+svg('music')+'<span>'+t.bridge+'</span>'+svg('down')+'</summary><div><p>'+t.sing+'</p>'+(['de','it'].includes(lang)?poem(refrein):'')+
 '<div class="between">'+player(0)+'<button class="secondary" data-ring>🔔 '+t.ring+'</button></div></div></details>';
 const picker='<label class="select"><span>'+t.route+'</span>'+svg('down')+'<select aria-label="'+t.choose+'">'+haltes.map((h,i)=>'<option value="'+i+'" '+(step===i?'selected':'')+'>'+num(i+1)+' · '+h.title+'</option>').join('')+'</select></label>';
 return '<div class="layout"><aside class="card side" aria-label="'+t.route+'"><div class="route-title"><h2>'+t.route+'</h2><span>'+(step+1)+' / 10</span>'+picker+'</div><progress aria-label="'+t.progress+'" value="'+(step+1)+'" max="10"></progress>'+route()+'</aside>'+
 '<article class="card halt"><div class="hero"><div class="kicker">'+t.step+' '+num(step+1)+' '+t.of+' 10</div><h2 tabindex="-1">'+h.title+'</h2><div class="read">'+svg('book')+t.read+'</div>'+poem(h.verse)+'</div>'+
 '<div class="inside">'+educator.button(lang)+'<section class="task"><h3>'+h.focus+'</h3>'+(h.track?'<div class="sounds">'+player(h.track)+'</div>':'')+'</section>'+
 (h.track?'<p><b>'+trainProp(haltes,step,lang)+'</b></p>':'')+item('heart',t.action,h.exercise)+item('eyes',t.watch,h.watch)+between+'<details class="bridge"><summary>'+t.tabs[1]+'</summary>'+bonus()+'<button class="secondary" data-page="1">'+t.board+'</button></details></div>'+jumps()+'</article></div>';
}
function intro(title,line){return '<div class="intro"><h2 tabindex="-1">'+title+'</h2><p>'+line+'</p></div>'}
function bonus(){return '<section class="card group"><h3>'+mixTitle[lang]+'</h3><div class="sounds">'+[31,32,33].map(player).join('')+'</div></section>'}
function soundboard(){
 return intro(t.board,t.boardDesc)+bonus()+'<div class="collection">'+haltes.map((h,i)=>'<section class="card group"><h3><span class="nr">'+num(i+1)+'</span>'+h.title+'</h3>'+buttons(h)+'</section>').join('')+'</div>';
}
function materials(){
 let k=0;
 function tick(x){
  const n=k++;
  return '<label class="tick"><input type="checkbox" data-item="'+n+'" '+(saved[list[n]]?'checked':'')+'><span>'+x+'</span></label>';
 }
 return intro(t.tabs[2],t.r2+' '+t.r3+' '+trainKit[lang])+
 '<div class="card checklist-head"><div><b id="check-count" role="status"></b><progress id="bar" max="'+list.length+'" aria-label="'+t.tabs[2]+'"></progress><p id="save-note"></p></div><button class="secondary" id="reset">'+t.reset+'</button></div>'+
 '<div class="collection">'+haltes.map((h,i)=>h.track?'':'<section class="card group"><h3><span class="nr">'+num(i+1)+'</span>'+pic(emblem[i])+h.title+'</h3>'+tick(h.primary)+'</section>').join('')+'</div>';
}
function guide(){
 const card=x=>'<section class="card group">'+x+'</section>',h=x=>'<h3>'+x+'</h3>',p=x=>'<p>'+x+'</p>';
 const points=(key,tag='ul')=>'<'+tag+'>'+[1,2,3,4].map(n=>'<li>'+t[key+n]+'</li>').join('')+'</'+tag+'>';
 return intro(t.guide,t.intro)+educator.button(lang)+'<div class="guide">'+card(h(t.who)+p(t.audience)+h(t.goals)+points('goal'))+
 card(h(t.prep)+p(t.prepare)+p(t.test)+'<div class="actions"><button class="secondary" data-page="2">'+svg('checklist')+t.tabs[2]+'</button><button class="secondary" data-page="1">'+svg('wave')+t.tabs[1]+'</button></div>'+h(t.routine)+points('r','ol')+h(t.chorus)+poem(refrein)+p(t.nine))+
 card(h(t.blind)+points('b')+h(t.emb)+points('e'))+
 card(h(t.usage)+p(t.how)+p(t.how2)+p(t.how3)+'<div class="actions"><button class="primary" data-page="0">'+t.go+svg('arrow')+'</button><button class="secondary" data-install>'+t.install+'</button></div><p><a href="Bronnen.txt" hreflang="nl">'+t.sources+' (NL)</a></p>')+'</div>';
}
function printPage(){
 return intro(t.printTitle,journeyModes[lang][5]+' '+t.printDesc)+'<div class="collection print">'+[['Draaiboek',t.full,t.fullDesc],['Haltekaarten',t.cards,t.cardDesc]].map(([file,title,desc])=>{
 const href=file+(lang==='nl'?'':'-'+lang)+'.pdf';
 return '<section class="card group">'+svg('document')+'<h3>'+title+'</h3><p>'+desc+'</p><div class="actions"><a href="'+href+'" target="_blank" rel="noopener" class="primary" aria-label="'+t.open+' · '+title+'">'+svg('document')+t.open+'</a><button class="secondary" data-print="'+href+'" aria-label="'+t.print+' · '+title+'">'+svg('print')+t.print+'</button></div><a class="savepdf" href="'+href+'" download>'+svg('download')+t.download+'</a></section>';
 }).join('')+'</div><p class="tip">'+t.tip+'</p><p id="print-message" role="status"></p>';
}
function render(focus=true){
 $$('#tabs button').forEach((el,i)=>i===page?el.setAttribute('aria-current','page'):el.removeAttribute('aria-current'));
 $('.chorus').disabled=page===0&&step===9;
 main.innerHTML=[journey,soundboard,materials,guide,printPage][page]();
 if(page===2)paintList();
 document.title=(page?pages[page][1]:haltes[step].title)+' · '+t.brand+' · IncLab';
 if(focus){
  const heading=$('.hero h2, .intro h2');
  heading.focus({preventScroll:true});
  window.scrollTo(0,0);
 }
}
function navigate(to,n=step){
 if(n<0||n>9)return;
 silence();step=n;page=to;render();
}
function printPDF(url){
 silence();
 const help=$('#print-message');
 help.textContent=t.printHelp;
 if(/iPad|iPhone|Android/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)){
  window.open(url,'_blank','noopener');return;
 }
 $('#print-frame')?.remove();
 const f=document.createElement('iframe');f.id='print-frame';f.title=t.printTitle;f.src=url;
 f.onload=()=>{try{f.contentWindow.print()}catch{help.textContent=t.printHelp}};
 document.body.append(f);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const d=b.dataset;
 if(d.educator!==undefined){
  silence();
  const h=haltes[step];
  educator.open({locale:lang,id:3,name:t.brand,items:haltes.filter(x=>!x.track).map(x=>x.primary),stage:page===0?{num:step+1,title:h.title,watch:h.watch}:null})
 }
 else if(d.track!==undefined)play(Number(d.track));
 else if(d.step!==undefined)navigate(0,Number(d.step));
 else if(d.page!==undefined)navigate(Number(d.page));
 else if(d.ring!==undefined)play(1);
 else if(d.print)printPDF(d.print);
 else if(b.id==='reset'){$('#clear').returnValue='';$('#clear').showModal()}
 else if(b.id==='install'||d.install!==undefined)$('#info').showModal();
});
main.addEventListener('change',e=>{
 if(e.target.matches('select'))navigate(0,Number(e.target.value));
 if(e.target.matches('[data-item]')){
  saved[list[Number(e.target.dataset.item)]]=e.target.checked;
  storeList();paintList();
 }
});
$('#lang').addEventListener('change',e=>{
 const expanded=$('.bridge')?.open;
 silence();lang=e.target.value;history.replaceState(null,'','?lang='+lang);
 try{localStorage.setItem(langKey,lang)}catch{}
 localise();render(false);
 if(expanded&&$('.bridge'))$('.bridge').open=true;
});
localise();render(false);
// The release marker is deliberately outside both service worker caches.
function keepIncLabCurrent({busy, reportOffline}){
 const release=Number(document.querySelector('meta[name="inclab-release"]').content);
 const local=new URL('./',location.href);
 let sw;
 try{sw=navigator.serviceWorker}catch{}
 const checkEvery=5*60*1000;
 let request=null, moving=false, pending=false, lastCheck=0, retryAt=0;
 const canonical=new URL(location.href);
 // Avoid a refresh loop even when storage is disabled and a CDN node is behind.
 const attempt=canonical.searchParams.get('incUpdate');
 if(attempt && /^\d+-\d+$/.test(attempt)){
  const [target,at]=attempt.split('-').map(Number);
  if(target<=release){
   canonical.searchParams.delete('incUpdate');
   history.replaceState(history.state,'',canonical.href);
  }else retryAt=Math.min(at+60000,Date.now()+60000);
 }
 function readyForReload(){
  return !document.hidden && !busy() && !document.querySelector('dialog[open]') &&
   !document.querySelector('[aria-pressed="true"][data-audio],[aria-pressed="true"][data-track]') &&
   !document.activeElement?.matches('input,textarea,[contenteditable="true"]');
 }
 async function check(){
  if(document.hidden||moving||Date.now()<retryAt)return;
  if(request)return request;
  lastCheck=Date.now();
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),9000);
  request=(async()=>{
   try{
    const marker=new URL('version.json',local);
    marker.searchParams.set('t',String(lastCheck));
    const r=await fetch(marker,{cache:'no-store',signal:controller.signal,redirect:'error'});
    if(!r.ok)return;
    const remote=(await r.json()).version;
    if(!Number.isSafeInteger(remote))return;
    pending=remote>release;
    if(!pending||!readyForReload())return;
    // Keep the requested language, route, and all user preferences.
    const dest=new URL(location.href);
    dest.searchParams.set('incUpdate',remote+'-'+Date.now());
    moving=true;
    location.replace(dest.href);
   }catch{ /* Stay on the working page when offline or during an incomplete deploy. */ }
   finally{clearTimeout(timer);request=null}
  })();
  return request;
 }
 function onReturn(){if(!document.hidden)check()}
 function afterActivity(){if(pending && readyForReload())check()}
 window.addEventListener('pageshow',onReturn);
 window.addEventListener('online',onReturn);
 document.addEventListener('visibilitychange',onReturn);
 window.addEventListener('hashchange',()=>{
  if(pending||Date.now()-lastCheck>30000)check();
 });
 document.addEventListener('close',afterActivity,true);
 document.addEventListener('focusout',()=>{if(pending)setTimeout(afterActivity,0)});
 setInterval(check,checkEvery);
 check();

 // Report offline readiness only after the worker for this exact scope and
 // release has verified its own cache, including on an offline return visit.
 if(!sw||location.protocol!=='https:'){reportOffline(false);return}
 let sequence=0;
 async function status(){
  const id=++sequence;
  try{
   const reg=await sw.getRegistration(local.href);
   if(reg?.scope!==local.href||!reg.active)throw Error();
   const ok=await new Promise(resolve=>{
    const channel=new MessageChannel();
    const done=value=>{clearTimeout(timer);channel.port1.close();resolve(value)};
    const timer=setTimeout(()=>done(false),10000);
    channel.port1.onmessage=e=>done(e.data===release);
    reg.active.postMessage('inclab-release',[channel.port2]);
   });
   if(id===sequence)reportOffline(ok);
  }catch{if(id===sequence)reportOffline(false)}
 }
 const watched=new WeakSet();
 async function register(){
  try{
   const reg=await sw.register('./sw.js',{updateViaCache:'none'});
   const watch=()=>{
    const worker=reg.installing||reg.waiting;
    if(!worker)return;
    worker.addEventListener('statechange',()=>{
     if(['activated','redundant'].includes(worker.state))status();
    });
   };
   if(!watched.has(reg)){
    watched.add(reg);
    reg.addEventListener('updatefound',watch);
    watch();
   }
   if(reg.active||!(reg.installing||reg.waiting))status();
  }catch{status()}
 }
 sw.addEventListener('controllerchange',()=>{status();check()});
 window.addEventListener('online',register);
 register();
}

// The train keeps its current stop in memory. Once an activity starts,
// apply the new release on the next visit instead of losing the stop.
let trainStarted=false;
for(const event of ['pointerdown','keydown','input','click']){
 document.addEventListener(event,()=>{trainStarted=true},{capture:true,once:true});
}
$('#retry').onclick=()=>location.reload();
keepIncLabCurrent({
 busy:()=>trainStarted||page!==0||step!==0||selected!==-1,
 reportOffline:ok=>{state=ok?'offline':'fail';$('#retry').hidden=ok;updateStatus()}
});
