'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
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
icons.push('🚂');
let haltes,refrein,t,tracks,pages;
function updateStatus(){
 $('#offline').innerHTML=(state==='offline'?svg('cloud'):'')+t[state];
}
function localise(){
 ({haltes,refrein,t}=languages[lang]);
 tracks=[journeyModes[lang][2],...haltes.flatMap(h=>h.sounds),{nl:'De kersttrein',en:'Christmas train',fr:'Le train de Noël',ru:'Рождественский поезд'}[lang]];
 $('#library-home').href='../?lang='+lang+'#feestdagen';
 try{localStorage.setItem('inclab.lang',JSON.stringify(lang))}catch{}
 pages=['route','wave','checklist','book','print'].map((icon,i)=>[icon,t.tabs[i],t.short[i]]);
 document.documentElement.lang={nl:'nl-BE',fr:'fr-BE',ru:'ru',en:'en-GB'}[lang];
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
 '<details class="bridge" open><summary>'+svg('music')+'<span>'+t.bridge+'</span>'+svg('down')+'</summary><div><p>'+t.sing+'</p>'+
 '<div class="between">'+player(0)+'<button class="secondary" data-ring>🔔 '+t.ring+'</button></div></div></details>';
 const picker='<label class="select"><span>'+t.route+'</span>'+svg('down')+'<select aria-label="'+t.choose+'">'+haltes.map((h,i)=>'<option value="'+i+'" '+(step===i?'selected':'')+'>'+num(i+1)+' · '+h.title+'</option>').join('')+'</select></label>';
 return '<div class="layout"><aside class="card side" aria-label="'+t.route+'"><div class="route-title"><h2>'+t.route+'</h2><span>'+(step+1)+' / 10</span>'+picker+'</div><progress aria-label="'+t.progress+'" value="'+(step+1)+'" max="10"></progress>'+route()+'</aside>'+
 '<article class="card halt"><div class="hero"><div class="kicker">'+t.step+' '+num(step+1)+' '+t.of+' 10</div><h2 tabindex="-1">'+h.title+'</h2><div class="read">'+svg('book')+t.read+'</div>'+poem(h.verse)+'</div>'+
 '<div class="inside"><section class="task"><h3>'+h.focus+'</h3>'+(h.track?'<div class="sounds">'+player(h.track)+'</div>':'')+'</section>'+
 item('heart',t.action,h.exercise)+item('eyes',t.watch,h.watch)+between+'</div>'+jumps()+'</article></div>';
}
function intro(title,line){return '<div class="intro"><h2 tabindex="-1">'+title+'</h2><p>'+line+'</p></div>'}
function soundboard(){
 return intro(t.board,t.boardDesc)+'<div class="collection">'+haltes.map((h,i)=>'<section class="card group"><h3><span class="nr">'+num(i+1)+'</span>'+h.title+'</h3>'+buttons(h)+'</section>').join('')+'</div>';
}
function materials(){
 let k=0;
 function tick(x){
  const n=k++;
  return '<label class="tick"><input type="checkbox" data-item="'+n+'" '+(saved[list[n]]?'checked':'')+'><span>'+x+'</span></label>';
 }
 return intro(t.tabs[2],t.r2+' '+t.r3)+
 '<div class="card checklist-head"><div><b id="check-count" role="status"></b><progress id="bar" max="'+list.length+'" aria-label="'+t.tabs[2]+'"></progress><p id="save-note"></p></div><button class="secondary" id="reset">'+t.reset+'</button></div>'+
 '<div class="collection">'+haltes.map((h,i)=>h.track?'':'<section class="card group"><h3><span class="nr">'+num(i+1)+'</span>'+pic(emblem[i])+h.title+'</h3>'+tick(h.primary)+'</section>').join('')+'</div>';
}
function guide(){
 const card=x=>'<section class="card group">'+x+'</section>',h=x=>'<h3>'+x+'</h3>',p=x=>'<p>'+x+'</p>';
 const points=(key,tag='ul')=>'<'+tag+'>'+[1,2,3,4].map(n=>'<li>'+t[key+n]+'</li>').join('')+'</'+tag+'>';
 return intro(t.guide,t.intro)+'<div class="guide">'+card(h(t.who)+p(t.audience)+h(t.goals)+points('goal'))+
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
 if(d.track!==undefined)play(Number(d.track));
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
async function checkOffline(){
 const slot=$('#offline'), retry=$('#retry');
 retry.hidden=true;
 try{
  if(!('serviceWorker' in navigator))throw Error();
  const reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
  const active=reg;
  if(!active.active)await new Promise((ok,no)=>{const w=reg.installing||reg.waiting;if(!w)return no();w.addEventListener('statechange',()=>{if(w.state==='activated')ok();if(w.state==='redundant')no()});setTimeout(no,90000)});
  if(reg.installing&&!active.active)throw Error();
  const ok=await new Promise(resolve=>{
   const channel=new MessageChannel();
   const timeout=setTimeout(()=>resolve(false),8000);
   channel.port1.onmessage=event=>{clearTimeout(timeout);resolve(event.data)};
   active.active.postMessage('controle',[channel.port2]);
  });
  if(!ok)throw Error();
  state='offline';updateStatus();
 }catch{
  state='fail';updateStatus();
  retry.hidden=false;
 }
}
$('#retry').onclick=()=>location.reload();
window.addEventListener('online',checkOffline);
checkOffline();
