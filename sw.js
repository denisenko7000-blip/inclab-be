const version="7ac618684636b675";
const release=17;
const sizes={
  "art/1.webp": 101524,
  "art/10.webp": 83024,
  "art/11.webp": 79954,
  "art/12.webp": 87100,
  "art/13.webp": 92726,
  "art/14.webp": 85784,
  "art/15.webp": 93040,
  "art/16.webp": 84124,
  "art/17.webp": 93738,
  "art/18.webp": 83570,
  "art/2.webp": 85188,
  "art/3.webp": 104162,
  "art/4.webp": 87642,
  "art/5.webp": 77696,
  "art/6.webp": 76190,
  "art/7.webp": 81668,
  "art/8.webp": 94054,
  "art/9.webp": 68656,
  "art/icon192.png": 5765,
  "art/icon512.png": 20015,
  "art/read.webp": 267250,
  "family-book.webp": 616210,
  "fonts/OFL-caveat.txt": 4385,
  "fonts/OFL-fraunces.txt": 4391,
  "fonts/OFL-lora.txt": 4423,
  "fonts/OFL-nunito.txt": 4385,
  "fonts/caveat.woff": 128740,
  "fonts/fraunces7.woff2": 21436,
  "fonts/lora.woff": 56380,
  "fonts/nunito4.woff": 46084,
  "fonts/nunito7.woff": 45612,
  "inc-17.js": 791821,
  "inc-3.css": 22855,
  "index.html": 61394,
  "kersttocht/Bronnen.txt": 3666,
  "kersttocht/geluid-01.mp3": 56885,
  "kersttocht/geluid-02.mp3": 95337,
  "kersttocht/geluid-03.mp3": 132954,
  "kersttocht/geluid-04.mp3": 229920,
  "kersttocht/geluid-05.mp3": 166390,
  "kersttocht/geluid-06.mp3": 244549,
  "kersttocht/geluid-07.mp3": 163047,
  "kersttocht/geluid-08.mp3": 75693,
  "kersttocht/geluid-09.mp3": 165972,
  "kersttocht/geluid-10.mp3": 172242,
  "kersttocht/geluid-11.mp3": 198991,
  "kersttocht/geluid-12.mp3": 221979,
  "kersttocht/geluid-13.mp3": 63990,
  "kersttocht/geluid-14.mp3": 161793,
  "kersttocht/geluid-15.mp3": 193140,
  "kersttocht/geluid-16.mp3": 194394,
  "kersttocht/geluid-17.mp3": 191468,
  "kersttocht/geluid-18.mp3": 125848,
  "kersttocht/geluid-19.mp3": 129610,
  "kersttocht/geluid-20.mp3": 90322,
  "kersttocht/geluid-21.mp3": 111638,
  "kersttocht/geluid-22.mp3": 191886,
  "kersttocht/geluid-23.mp3": 182691,
  "kersttocht/geluid-24.mp3": 110384,
  "kersttocht/geluid-25.mp3": 310168,
  "kersttocht/geluid-26.mp3": 129192,
  "kersttocht/geluid-27.mp3": 249982,
  "kersttocht/geluid-28.mp3": 146328,
  "kersttocht/geluid-29.mp3": 728545,
  "kersttocht/geluid-30.mp3": 97244,
  "kersttocht/geluid-31.mp3": 126946,
  "kersttocht/geluid-32.mp3": 126946,
  "kersttocht/geluid-33.mp3": 126946,
  "kersttocht/refrein.mp3": 538688,
  "kersttocht/viaggio-17.js": 95724,
  "manifest.webmanifest": 304,
  "mark.svg": 541,
  "professional.html": 34977
};
const prefix='inclab-main-',name=prefix+version;
const base=self.registration.scope;
const url=file=>new URL(file,base).href;
const names=Object.keys(sizes);
async function fill(){
 const cache=await caches.open(name),todo=names.slice();
 async function one(){
  while(todo.length){
   const f=todo.shift(), r=await fetch(f==='index.html'?base+'?incOffline='+release:f==='professional.html'?url(f)+'?incOffline='+release:url(f),{cache:'no-store'});
   if(!r.ok||r.status!==200)throw Error(f);
   const length=(await r.clone().arrayBuffer()).byteLength;
   if(!length||((f.endsWith('.js')||f.endsWith('.mp3'))&&length!==sizes[f]))throw Error(f);
   if(f.endsWith('.html')&&!(await r.clone().text()).includes('name="inclab-release" content="'+release+'"'))throw Error(f);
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
 if(q.mode==='navigate'&&(f==='index.html'||f==='professional.html'))e.respondWith(navigate(q,f));
 else if(names.includes(f))e.respondWith(serve(q,f));
});
