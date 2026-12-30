const version="49945eeaa6e2da35";
const release=17;
const sizes={
  "Bronnen.txt": 3666,
  "Draaiboek-de.pdf": 84931,
  "Draaiboek-en.pdf": 64546,
  "Draaiboek-fr.pdf": 67129,
  "Draaiboek-it.pdf": 58630,
  "Draaiboek-ru.pdf": 77283,
  "Draaiboek.pdf": 84839,
  "Haltekaarten-de.pdf": 80028,
  "Haltekaarten-en.pdf": 59497,
  "Haltekaarten-fr.pdf": 61510,
  "Haltekaarten-it.pdf": 54788,
  "Haltekaarten-ru.pdf": 70073,
  "Haltekaarten.pdf": 81328,
  "OFL-fraunces.txt": 4391,
  "OFL-nunito.txt": 4385,
  "app-13.js": 28075,
  "fraunces7.woff2": 21436,
  "geluid-01.mp3": 56885,
  "geluid-02.mp3": 95337,
  "geluid-03.mp3": 132954,
  "geluid-04.mp3": 229920,
  "geluid-05.mp3": 166390,
  "geluid-06.mp3": 244549,
  "geluid-07.mp3": 163047,
  "geluid-08.mp3": 75693,
  "geluid-09.mp3": 165972,
  "geluid-10.mp3": 172242,
  "geluid-11.mp3": 198991,
  "geluid-12.mp3": 221979,
  "geluid-13.mp3": 63990,
  "geluid-14.mp3": 161793,
  "geluid-15.mp3": 193140,
  "geluid-16.mp3": 194394,
  "geluid-17.mp3": 191468,
  "geluid-18.mp3": 125848,
  "geluid-19.mp3": 129610,
  "geluid-20.mp3": 90322,
  "geluid-21.mp3": 111638,
  "geluid-22.mp3": 191886,
  "geluid-23.mp3": 182691,
  "geluid-24.mp3": 110384,
  "geluid-25.mp3": 310168,
  "geluid-26.mp3": 129192,
  "geluid-27.mp3": 249982,
  "geluid-28.mp3": 146328,
  "geluid-29.mp3": 728545,
  "geluid-30.mp3": 97244,
  "geluid-31.mp3": 126946,
  "geluid-32.mp3": 126946,
  "geluid-33.mp3": 126946,
  "index.html": 16976,
  "kerst-180.png": 10197,
  "kerst-192.png": 10948,
  "kerst-512.png": 30508,
  "kerst.svg": 1286,
  "manifest.json": 583,
  "nunito4.woff2": 16492,
  "nunito7.woff2": 16416,
  "player-17.js": 30168,
  "refrein.mp3": 538688,
  "stijl-3.css": 19240,
  "tocht-3.js": 68801,
  "viaggio-17.js": 95724,
  "winter.svg": 6043
};
const prefix='ph1-kersttocht-',name=prefix+version;
const base=self.registration.scope;
const url=file=>new URL(file,base).href;
const names=Object.keys(sizes);
async function fill(){
 const cache=await caches.open(name),todo=names.slice();
 async function one(){
  while(todo.length){
   const f=todo.shift(), r=await fetch(f==='index.html'?base+'?incOffline='+release:url(f),{cache:'no-store'});
   if(!r.ok||r.status!==200)throw Error(f);
   const length=(await r.clone().arrayBuffer()).byteLength;
   if(!length||((f.endsWith('.js')||f.endsWith('.mp3'))&&length!==sizes[f]))throw Error(f);
   if(f==='index.html'&&!(await r.clone().text()).includes('name="inclab-release" content="'+release+'"'))throw Error(f);
   await cache.put(url(f),r);
  }
 }
 await Promise.all(Array.from({length:5},one));
 await self.skipWaiting();
}
self.addEventListener('install',e=>e.waitUntil(fill()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('message',e=>{
 if(e.data==='controle'||e.data==='inclab-release')e.waitUntil((async()=>{
  const keys=new Set((await (await caches.open(name)).keys()).map(q=>q.url));
  let ok=names.every(f=>keys.has(url(f)));
  if(!ok){try{await fill();ok=true}catch{}}
  e.ports[0].postMessage(e.data==='controle'?ok:ok&&release);
 })());
});
async function navigate(request,f){
 try{
   const fromNetwork=await fetch(request,{cache:'no-store'});
   if(fromNetwork.ok||fromNetwork.type==='opaqueredirect')return fromNetwork;
 }catch{}
 const cached=await (await caches.open(name)).match(url(f));
 if(!cached)return Response.error();
 const headers=new Headers(cached.headers);
 for(const key of ['content-length','content-encoding','transfer-encoding','location'])headers.delete(key);
 return new Response(await cached.arrayBuffer(),{status:200,headers});
}
async function serve(request,f){
 const cache=await caches.open(name);
 let r=await cache.match(url(f));
 if(!r){
  r=await fetch(url(f));
  if(r.ok&&r.status===200)await cache.put(url(f),r.clone());
 }
 const range=request.headers.get('range');
 if(!range)return r;
 const m=/^bytes=(\d*)-(\d*)$/.exec(range);
 if(!m)return r;
 const data=await r.arrayBuffer(),n=data.byteLength;
 const a=m[1]?Number(m[1]):Math.max(0,n-Number(m[2]));
 const b=m[1]&&m[2]?Math.min(Number(m[2]),n-1):n-1;
 if(a>b||a>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(data.slice(a,b+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type'),'Content-Range':'bytes '+a+'-'+b+'/'+n,'Accept-Ranges':'bytes','Content-Length':String(b-a+1)}});
}
self.addEventListener('fetch',e=>{
 const q=e.request;
 if(q.method!=='GET'||!q.url.startsWith(base))return;
 const f=q.url.slice(base.length).split('?')[0]||'index.html';
 if(f==='version.json')return;
 if(q.mode==='navigate'&&f==='index.html')e.respondWith(navigate(q,f));
 else if(names.includes(f))e.respondWith(serve(q,f));
});
