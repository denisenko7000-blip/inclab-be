'use strict';
const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog');
const shapes={
note:'M9 17V5l12-3v13M9 9l12-3M9 17a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0Zm12-2a3.5 2.8 0 1 1-7 0 3.5 2.8 0 1 1 7 0Z',
bell:'M18 9a6 6 0 0 0-12 0c0 5-2 6-3 8h18c-1-2-3-3-3-8Zm-8 11q2 3 4 0M12 3V1',
ear:'M4 10a8 8 0 1 1 13 6c-2 2-1 6-6 6-2 0-4-1-4-4M8 10a4 4 0 1 1 8 0M8 10q5 0 3 5',
touch:'M7 12V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v7-4a1.6 1.6 0 0 1 3.2 0v7c0 9-10 9-13 5l-4-6q-1-3 2-2l2.2 2Z',
book:'M12 6C8 3 4 4 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2v15',
heart:'M20.5 5.5C18 3 14.2 3.5 12 6.4 9.8 3.5 6 3 3.5 5.5.3 8.7 2 13.8 5 16.4l7 5.4 7-5.4c3-2.6 4.7-7.7 1.5-10.9Z',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.3 2.7Q12 12 12 14m0 3h.01',
world:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-5.5 5-5.5 15 0 20 5.5-5 5.5-15 0-20Z',
down:'m6 9 6 6 6-6',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5.5 5.5',
close:'M6 6l12 12M6 18 18 6',
all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
nature:'M4.6 18.5C-1 5 14 8 20 2Q23 24 6 19M3 22 15 11',
day:'M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2Z',
party:'m3 21 5-14 9 9-14 5ZM6 13l5 5M13 8l2-2q2-2 0-4m3 10 2-1q2-1 3 1m-4-5 2-2M9 2l1 1m10 15 1 1',
trip:'M2 20 10 4l5 10 3-5 5 11H2Zm5-10 3 2 3-2',
calm:'M21 14A9.6 9.6 0 0 1 10 3a9.5 9.5 0 1 0 11 11ZM17 2v6m-3-3h6m1 4v2m-1-1h2',
filter:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6v6l4 2',
steps:'M7 6h10a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h10M7 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm15 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
sound:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',
access:'M15 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM3 9q9 3 18 0m-9 2v4m-5 7 5-7 5 7',
print:'M6 9V3h12v6M6 18H2V9h20v9h-4M6 14h12v8H6zM18 11.6h.1',
stop:'M5 5h14v14H5Z',play:'M6 4v16l14-8Z',check:'m4 12 5 5L20 6',
bag:'M4 8h16l1 13H3ZM8 10V6a4 4 0 0 1 8 0v4',
list:'M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1',
volume:'M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
sort:'M4 6h16M4 12h11M4 18h6'
};
const icon=(k,n=21)=>`<svg width="${n}" height="${n}" class="i glyph-${k}" viewBox="0 0 24 24" fill="${['stop','play'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${shapes[k]}"/></svg>`;
const escapeHtml=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let storeOk=true;
function read(key,def){try{return JSON.parse(localStorage.getItem('inclab.'+key))??def}catch{storeOk=false;return def}}
function save(key,v){try{localStorage.setItem('inclab.'+key,JSON.stringify(v))}catch{storeOk=false}}
let lang=new URLSearchParams(location.search).get('lang')||read('lang','nl');
if(!codes.includes(lang))lang='nl';
let L=codes.indexOf(lang), fav=read('favourites',[]), checked=read('sequenceItems',{}),prefs=read('prefs',{}),vol=20;
const t=k=>ui[k][L],ct=()=>languages[lang].t, version=b=>b.versions[L],title=b=>version(b)[0],isTrain=b=>b.id===3;
const cats=['all','nature','day','party','trip','calm'],routes=['verhalen','natuur','dagelijks','feestdagen','avontuur','rust'];
const route=()=>location.hash.slice(1).split('/'), locationId=()=>Number(route()[1]), isFav=()=>route()[0]==='favorieten';
let search='',order='default',time='any',light=false,activeCat='all',source='#verhalen',scrollAt=0,backAt=false,lastCard=0;
function reset(){search='';time='any';light=false;activeCat='all'}
const filterCount=()=>Number(time!=='any')+Number(light);
const cardLink=b=>'#verhaal/'+b.id;
const meta=b=>`<div class="meta"><span>${icon('clock',17)}${isTrain(b)?'25–35':b.time} ${t('minutes')}</span><span>${icon('steps',18)}${isTrain(b)?'10 '+t('stops'):b.plan.length+' '+t('steps')}</span></div>`;
const heart=b=>`<button class="heartBtn" data-love="${b.id}" aria-pressed="${fav.includes(b.id)}" aria-label="${escapeHtml(t(fav.includes(b.id)?'drop':'add')+' · '+title(b))}">${icon('heart',23)}</button>`;
const aboutLabels={ru:'О проекте',en:'About IncLab',nl:'Over IncLab',fr:'À propos'};
function welcome(){main.replaceChildren(document.getElementById('welcome-'+lang).content.cloneNode(true))}
function layout(){
 document.documentElement.lang=locales[L];
 for(const p of ['large','strong','quiet'])document.body.classList.toggle(p,!!prefs[p]);
 $('.skip').textContent=ct().jump;
 document.querySelector('meta[name=description]').content=t('intro');
 $('#top').innerHTML=`<div class="wrap topbar">
 <a class="brand" href="#about" aria-label="IncLab · ${aboutLabels[lang]}"><img src="mark.svg" width="50" height="46" alt="">IncLab</a>
 <nav aria-label="${ct().nav}">
 <a href="#verhalen" data-home ${(!route()[0]||route()[0]==='about'||isFav())?'':'aria-current="page"'}>${icon('book')}${t('stories')}</a>
 <a href="#favorieten" data-library ${isFav()?'aria-current="page"':''}>${icon('heart')}${t('favs')}</a>
 <button data-panel="how">${icon('help')}${t('how')}</button></nav>
 <div class="tools"><button class="circle" aria-label="${t('display')}" title="${t('display')}" data-panel="display">${icon('access',23)}</button>
 <label class="locale">${icon('world',20)}<strong>${lang.toUpperCase()}</strong>${icon('down',16)}
 <select aria-label="${ct().language}" id="language">${codes.map((code,i)=>`<option value="${code}" lang="${code}" ${code===lang?'selected':''}>${['Nederlands','English','Français','Русский'][i]}</option>`).join('')}</select></label></div></div>`;
 $('footer').innerHTML=`<div class="wrap foot"><a class="brand" href="#about" aria-label="IncLab · ${aboutLabels[lang]}"><img alt="" src="mark.svg" width="35" height="33">IncLab</a><a href="#about">${aboutLabels[lang]}</a><span id="offline"></span><button data-panel="how">${t('how')}</button><a href="kersttocht/Bronnen.txt" hreflang="nl" target="_blank" rel="noopener">${t('resources')}</a></div>`;
 showOffline()
}
function chips(){return cats.map((k,i)=>`<button data-cat="${k}" class="chip ${k}" aria-pressed="${k===activeCat}">${icon(k,20)}${t(k)}</button>`).join('')}
function library(){
 const fave=isFav();
 main.innerHTML=`<section class="banner ${fave?'mini':''}"><div class="wrap hero">
 <div class="heroWords">${fave?'':'<div class="hand">'+t('welcome')+'</div>'}
 <h1>${fave?t('favs'):t('title')}</h1>
 <p>${fave?t('saved'):t('intro')}</p>
 <div class="search">${icon('search',24)}<input type="search" autocomplete="off" id="query" aria-label="${t('search')}" placeholder="${t('search')}" value="${escapeHtml(search)}"><button data-clear aria-label="${t('clear')}" ${search?'':'hidden'}>${icon('close')}</button></div></div>
 <img class="heroArt" alt="" src="art/read.webp" fetchpriority="high"></div>
 <svg class="wave" viewBox="0 0 1440 25" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12Q118 -3 237 11T472 12T700 10T920 12T1158 10T1440 12V26H0Z"/></svg></section>
 <div class="wrap collection">
 <div class="bar"><div class="chips">${chips()}</div><button class="extra" data-panel="filter">${icon('filter')}${t('filter')}<span id="nFilters"></span></button></div>
 <div class="titles"><h2 aria-live="polite" id="resultTitle"></h2>
 <label class="sort">${icon('sort',20)}<b id="sortName">${t(order)}</b>${icon('down',16)}
 <select aria-label="${t('sort')}" id="sort">${['default','short','alpha'].map(k=>`<option value="${k}" ${order===k?'selected':''}>${t(k)}</option>`).join('')}</select></label></div>
 <div class="grid" id="cards"></div></div>`;
 $('#query').oninput=e=>{search=e.target.value;fill()};
 $('#sort').onchange=e=>{order=e.target.value;$('#sortName').textContent=t(order);fill()};
 fill()
}
const clean=s=>s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function match(b){
 if(isFav()&&!fav.includes(b.id)||activeCat!=='all'&&b.cat!==activeCat||light&&(b.items.length>2||isTrain(b)))return false;
 if(time!=='any'&&(b.time<=10?'quick':b.time<=15?'medium':'long')!==time)return false;
 const words=[...b.versions.flat(),...ui[b.cat],...[...b.items].flatMap(k=>props[k]),...b.plan.flatMap(([,s])=>s?soundNames[s]:[])]
 if(isTrain(b))words.push(...languages[lang].haltes.flatMap(h=>[h.title,h.materials,...h.sounds]),'kersttocht kerstmis Noël рождество поезд christmas train');
 const text=clean(words.join(' '));return clean(search).split(/\s+/).every(w=>text.includes(w))
}
function fill(){
 const list=books.filter(match);
 if(order==='short')list.sort((a,b)=>a.time-b.time);
 if(order==='alpha')list.sort((a,b)=>title(a).localeCompare(title(b),locales[L]));
 $('#resultTitle').innerHTML=(isFav()?t('favs'):t(activeCat))+' <span>'+list.length+'</span>';
 $('#nFilters').textContent=filterCount()||'';
 $('[data-clear]').hidden=!search;
 document.querySelectorAll('[data-cat]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.cat===activeCat)));
 const noFaves=isFav()&&fav.length===0;
 $('#cards').innerHTML=list.length?list.map((b,i)=>`<article class="card ${b.cat}"><a href="${cardLink(b)}" data-book="${b.id}">
 <div class="cover"><img src="art/${b.id}.webp" width="615" height="402" alt="" loading="${i>5?'lazy':'eager'}"></div>
 <div class="desc"><div class="tag">${icon(b.cat,17)}${t(b.cat)}</div><h3>${title(b)}</h3>${meta(b)}</div></a>${heart(b)}</article>`).join(''):
 `<div class="empty">${icon(noFaves?'heart':'search',38)}<h3>${noFaves?t('empty'):t('nothing')}</h3>${noFaves?'':'<p>'+t('hint')+'</p>'}<button class="primary" ${noFaves?'data-home':'data-reset'}>${t(noFaves?'home':'reset')}</button></div>`
}
function openPanel(p){
 let body='';
 if(p==='how')body=[1,2,3,4].map(i=>'<h3>'+t('intro'+i)+'</h3><p>'+t('body'+i)+'</p>').join('');
 if(p==='display')body=['large','strong','quiet'].map(k=>`<label class="choice"><input type="checkbox" data-setting="${k}" ${prefs[k]?'checked':''}>${t(k)}</label>`).join('')+'<p>'+t('silent')+'</p>';
 if(p==='filter')body=`<form id="filters"><fieldset><legend>${t('duration')}</legend>${['any','quick','medium','long'].map(k=>`<label class="choice"><input type="radio" name="time" value="${k}" ${k===time?'checked':''}>${t(k)}</label>`).join('')}</fieldset>
 <label class="choice"><input type="checkbox" name="light" ${light?'checked':''}>${t('light')}</label>
 <div class="actions"><button type="button" class="second" data-filter-reset>${t('reset')}</button><button type="submit" class="primary">${t('show')}</button></div></form>`;
 dialog.innerHTML=`<div class="dialogHead"><h2 id="modalHeading">${t(p)}</h2><button class="circle" data-close aria-label="${ct().close}">${icon('close')}</button></div>${body}${p!=='filter'?'<button data-close class="primary">'+ct().ok+'</button>':''}`;
 if(p==='filter')$('#filters').onsubmit=e=>{e.preventDefault();const fd=new FormData(e.target);time=fd.get('time');light=fd.has('light');dialog.close();fill()};
 stopAudio();dialog.showModal();dialog.scrollTop=0
}
function details(b){
 const train=isTrain(b),items=train?languages[lang].haltes.filter(h=>!h.track).map(h=>h.primary):Array.from(b.items,k=>props[k][L]);
 const stages=train?languages[lang].haltes.map((h,i)=>[h.verse.join(' '),h.exercise,h.focus]):b.plan.map(([a,s],i)=>[version(b)[i+2],cue[a][L],phase(s)+' · '+objectName(b.plan[i])]);
 const start=train?`<a class="primary" href="kersttocht/?lang=${lang}">${icon('play',18)}${t('board')}</a>`:`<a class="primary" href="#lezen/${b.id}/1">${icon('play',18)}${t('start')}</a>`;
 main.innerHTML=`<div class="wrap inner ${b.cat}">
 <div class="trail"><a href="${source}" data-return>${icon('book')}${t('home')}</a>${heart(b)}</div>
 <section class="feature"><img class="bookArt" src="art/${b.id}.webp" alt=""><div><div class="tag">${icon(b.cat,18)}${t(b.cat)}</div><h1>${title(b)}</h1>${meta(b)}
 <p>${version(b)[1]}</p>${train?'<p>'+t('trainnote')+'</p>':''}<div class="actions">${start}<button data-print class="second">${icon('print')}${t('print')}</button></div>
 <p class="rhythm">${t('rhythm')}</p></div></section>
 <div class="prep"><section class="box"><h2>${icon('bag',25)}${t('items')} <small id="ticks"></small></h2>
 ${items.map((item,i)=>`<label class="choice"><input type="checkbox" data-item="${b.id}.${i}" ${isChecked(b,i)?'checked':''}>${item}</label>`).join('')}
 <button class="textOnly" data-wipe>${t('clear')}</button></section>
 <section class="letter"><h2>${t('greettitle')}</h2><blockquote>${t('greet')}</blockquote><p>${t('tips')}</p><p>${t('wait')}</p><button class="textOnly" data-panel="how">${icon('help')}${t('how')}</button></section></div>
 <details class="box overview"><summary>${t('preview')}</summary>
 ${stages.map(([line,action,focus],i)=>`<section class="part"><h3>${train?languages[lang].haltes[i].title:t('step')+' '+(i+1)} · ${focus}</h3><blockquote>${line}</blockquote><p>${action}</p>${i+1<stages.length?'<small>'+t('chorus')+' · 0:27 · '+t('ring')+'</small>':''}${train?'':`<a href="#lezen/${b.id}/${i+1}">${t('start')} · ${i+1}</a>`}</section>`).join('')}</details>
 <div class="actions bottom">${start}</div></div>`;
 tickCount()
}
function isChecked(b,i){
 if(!isTrain(b))return checked[b.id+'.'+i];
 try{return JSON.parse(localStorage.getItem('kersttocht.ph1.materialen.1')||'{}')[languages.nl.haltes.filter(h=>!h.track).map(h=>h.primary)[i]]}catch{return checked[b.id+'.'+i]}
}
function tickCount(){
 if(!$('#ticks'))return;
 const n=document.querySelectorAll('[data-item]:checked').length;
 $('#ticks').textContent=n+' / '+document.querySelectorAll('[data-item]').length;
 $('[data-wipe]').disabled=!n
}
function tick(el){
 const k=el.dataset.item;
 checked[k]=el.checked;
 save('sequenceItems',checked);
 if(k.startsWith('3.'))try{
 const key='kersttocht.ph1.materialen.1', ls=JSON.parse(localStorage.getItem(key)||'{}');
 ls[languages.nl.haltes.filter(h=>!h.track).map(h=>h.primary)[Number(k.split('.')[1])]]=el.checked;
 localStorage.setItem(key,JSON.stringify(ls))
 }catch{}
 tickCount()
}
let ctx,master,playing,requestId=0;
function stopAudio(){
 requestId++;
 if(playing){let old=playing;playing=null;old.stop()}
 document.querySelectorAll('[data-audio]').forEach(x=>x.setAttribute('aria-pressed','false'));
 if($('#soundErr'))$('#soundErr').textContent=''
}
async function playSound(btn){
 const was=btn.getAttribute('aria-pressed')==='true';
 stopAudio();if(was)return;
 const token=requestId;
 const id=btn.dataset.audio;
 btn.setAttribute('aria-pressed','true');
 try{
  if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=vol/100;master.connect(ctx.destination)}
  if(ctx.state!=='running')await ctx.resume();
  const url=id==='00'?'kersttocht/refrein.mp3':'kersttocht/geluid-'+id.padStart(2,'0')+'.mp3';
  const r=await fetch(url);if(!r.ok)throw Error();
  const audio=await ctx.decodeAudioData(await r.arrayBuffer());
  if(token!==requestId||document.hidden)return;
  const src=ctx.createBufferSource();src.buffer=audio;src.connect(master);src.onended=()=>{src.disconnect();if(src===playing){playing=null;btn.setAttribute('aria-pressed','false')}};
  playing=src;src.start();
 }catch{if(token===requestId){stopAudio();$('#soundErr').textContent=ct().error}}
}
const phase=(sound)=>t(sound?'ear':'touch');
const objectName=([a,s,item])=>s?soundNames[s][L]:props[item][L];
function soundButton(id,label,cls='listen',symbol='sound'){
 return `<button data-audio="${id}" type="button" aria-pressed="false" class="${cls}">${icon(symbol,22)}<span>${label}</span></button>`
}
function audioControls(hasNext){
 return `<div class="audio deck">
 ${hasNext?`<div class="bridgeLine"><div class="bridgeLabel"><b>${t('between')}</b><small>${t('then')}</small></div>
 ${soundButton('00',t('chorus')+' · 0:27','chorus','note')}${soundButton('01',t('ring'),'chime','bell')}</div>`:''}
 <div class="mixer"><label class="volume">${icon('volume')}${ct().volume}<input aria-label="${ct().volume}" type="range" min="0" max="100" step="1" value="${vol}" id="level"><output>${vol}%</output></label>
 <button class="stopBtn" data-stop>${icon('stop',18)}${ct().stop}</button></div>
 <div role="alert" id="soundErr"></div></div>`
}
function stageChoice(b,i){
 const [a,s,item]=b.plan[i];
 return `<a href="#lezen/${b.id}/${i+1}" class="jump ${s?'hearing':'touching'}" aria-label="${escapeHtml(t('step')+' '+(i+1)+' · '+phase(s)+' · '+objectName(b.plan[i]))}" ${i===Number(route()[2])-1?'aria-current="step"':''}>${icon(s?'ear':'touch',18)}${i+1}</a>`
}
function reader(b,index){
 const total=b.plan.length,stage=b.plan[index],done=index>=total;
 const next=index+1<total, hasAudio=stage&&(stage[1]||next);
 main.innerHTML=`<div class="wrap reader ${b.cat}"><div class="trail"><a href="${cardLink(b)}">${icon('close')}${t('exit')}</a><b>${title(b)}</b></div>
 ${done?`<section class="end"><img src="art/${b.id}.webp" width="270" alt=""><h1>${t('bye')}</h1><p>${t('ending')}</p>
 <div class="actions"><a class="primary" data-return href="${source}">${t('home')}</a><a class="second" href="#lezen/${b.id}/1">${t('again')}</a></div></section>`:
 `<div class="progress"><b>${t('step')} ${index+1} ${t('of')} ${total}</b><div>${b.plan.map((_,n)=>stageChoice(b,n)).join('')}</div></div>
 <div class="passage"><img src="art/${b.id}.webp" alt=""><div><span class="tag">${icon('book',18)}${t('read')}</span><h1>${version(b)[index+2]}</h1></div></div>
 <div class="instructions ${stage[1]?'hearing':'touching'}"><div><h2>${icon(stage[1]?'ear':'touch',25)}${phase(stage[1])} · ${objectName(stage)}</h2>
 <p>${stage[1]&&prefs.quiet?t('voiceless'):cue[stage[0]][L]}</p><p class="wait">${t('wait')}</p></div>
 ${stage[1]?soundButton(stage[1],t('audio')):`<div class="requisite">${icon('bag',26)}${objectName(stage)}</div>`}</div>
 ${hasAudio?audioControls(next):''}
 <div class="stepNav"><a class="second" href="${index?'#lezen/'+b.id+'/'+index:cardLink(b)}">${index?t('prev'):t('summary')}</a>
 <a class="primary" href="#lezen/${b.id}/${index+2}">${next?t('go'):t('end')}</a></div>`}</div>`
}
function render(preserve=false){
 stopAudio();if(dialog.open)dialog.close();
 const [path,id,part]=route(),b=books.find(book=>book.id===Number(id));
 const reading=path==='lezen'&&b&&!isTrain(b)&&Number.isInteger(+part)&&part>=1&&part<=b.plan.length+1;
 document.body.classList.toggle('reading',!!reading);
 layout();
 if(!path||path==="about")welcome();
 else if(reading)reader(b,Number(part)-1);
 else if(b&&path==='verhaal')details(b);
 else{
  const c=routes.indexOf(path);
  if(c!==-1)activeCat=cats[c];
  library()
 }
 document.title=(!path||path==="about"?aboutLabels[lang]:b?title(b):isFav()?t('favs'):t('title'))+' · IncLab';
 if(!preserve){
  main.focus({preventScroll:true});window.scrollTo(0,backAt?scrollAt:0);
  if(backAt&&lastCard)$('[data-book="'+lastCard+'"]')?.focus({preventScroll:true});
  backAt=false
 }
}
function go(hash){if(location.hash===hash)render();else location.hash=hash}
function setLang(code){
 if(!codes.includes(code))return;lang=code;L=codes.indexOf(lang);save('lang',lang);
 let url=new URL(location);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
 const y=window.scrollY;render(true);window.scrollTo(0,y);$('#language').focus({preventScroll:true})
}
document.addEventListener('change',e=>{
 let el=e.target;
 if(el.id==='language')setLang(el.value);
 if(el.hasAttribute('data-item'))tick(el);
 if(el.dataset.setting){const p=el.dataset.setting;prefs[p]=el.checked;save('prefs',prefs);document.body.classList.toggle(p,el.checked);if(p==='quiet'&&$('.stepNav'))reader(books.find(b=>b.id===locationId()),Number(route()[2])-1)}
});
document.addEventListener('input',e=>{
 if(e.target.id==='level'){vol=Number(e.target.value);$('output').textContent=vol+'%';if(master)master.gain.setTargetAtTime(vol/100,ctx.currentTime,.025)}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return;
 const d=el.dataset;
 if(d.home!==undefined||d.library!==undefined){e.preventDefault();reset();go(d.library!==undefined?'#favorieten':'#verhalen')}
 if(d.book){source=isFav()?'#favorieten':'#'+routes[cats.indexOf(activeCat)];scrollAt=scrollY;lastCard=+d.book}
 if(d.return!==undefined)backAt=true;
 if(d.cat){activeCat=d.cat;if(!isFav())history.replaceState(null,'','#'+routes[cats.indexOf(d.cat)]);fill()}
 if(d.panel)openPanel(d.panel);
 if(d.close!==undefined)dialog.close();
 if(d.clear!==undefined){$('#query').value=search='';$('#query').focus();fill()}
 if(d.reset!==undefined){reset();if(!isFav())history.replaceState(null,'','#verhalen');library()}
 if(d.filterReset!==undefined){time='any';light=false;dialog.close();fill()}
 if(d.love){
  const n=+d.love, b=books.find(v=>v.id===n);
  fav=fav.includes(n)?fav.filter(x=>x!==n):[...fav,n];save('favourites',fav);
  if(isFav()){fill();$('.heartBtn')?.focus({preventScroll:true})}
  else {el.outerHTML=heart(b);$('[data-love="'+n+'"]')?.focus({preventScroll:true})}
  $('#live').textContent=storeOk?t('favs')+' '+fav.length:t('local')
 }
 if(d.print!==undefined){stopAudio();$('.overview').open=true;window.print()}
 if(d.audio)playSound(el);
 if(d.stop!==undefined)stopAudio();
 if(d.wipe!==undefined)document.querySelectorAll('[data-item]:checked').forEach(n=>{n.checked=false;tick(n)})
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')stopAudio();
 if(!$('.stepNav')||dialog.open||e.target.matches('input,select')||e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.key==='ArrowRight')$('.stepNav .primary').click();
 if(e.key==='ArrowLeft')$('.stepNav .second').click()
});
window.addEventListener('pagehide',stopAudio);
window.addEventListener('pageshow',e=>{if(e.persisted&&locationId()===3)render(true)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAudio()});
window.addEventListener('hashchange',e=>{
 const old=new URL(e.oldURL).hash;
 if(old.startsWith('#verhaal/')&&!/^#(verhaal|lezen)\//.test(location.hash)&&!backAt&&location.hash===source)backAt=true;
 render()
});
let offline=false;
function showOffline(){if($('#offline'))$('#offline').textContent=storeOk?(offline?ct().offline:''):t('local')}
if('serviceWorker' in navigator&&location.protocol==='https:'){
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{offline=true;showOffline()}).catch(()=>{})
}
history.scrollRestoration='manual';
render(true);
