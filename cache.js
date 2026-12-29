/* Puka Lite · optional persistent compressed terrain cache and standalone grid reader. MIT. */
(() => {
  'use strict';
  const limit = 64 * 1024 * 1024, database = 'puka-terrain-deflate-v1';
  const counts = {hits:0, misses:0, writes:0, evictions:0, invalid:0};
  const manifestID = key => {
    const id = window.TileIDs?.[key];
    return typeof id === 'string' && /^[a-f0-9]{64}$/i.test(id) ? id.toLowerCase() : '';
  };
  const bytesOf = s => {
    if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s);
    const raw = atob(s), out = new Uint8Array(raw.length);
    for (let i=0; i<out.length; i++) out[i]=raw.charCodeAt(i);
    return out;
  };
  const base64Of = data => {
    if (data.toBase64) return data.toBase64();
    let raw='';
    for (let i=0;i<data.length;i+=16384)
      raw += String.fromCharCode(...data.subarray(i,i+16384));
    return btoa(raw);
  };
  async function verify(key, s) {
    const id=manifestID(key);
    if (!id || typeof s!=='string' || !s || s.length%4 || s.length>Math.ceil(limit/3)*4) return false;
    try {
      const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
      return id===Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
    } catch { return false; }
  }

  let connection;
  function open() {
    if (connection) return connection;
    connection = new Promise(resolve=>{
      let answered=false;
      const answer = db=>{
        if(answered){db?.close();return;}
        answered=true;clearTimeout(timer);resolve(db);
      };
      const timer=setTimeout(()=>answer(null),1500);
      try {
        if(!window.crypto?.subtle || !window.indexedDB) return answer(null);
        const req=indexedDB.open(database,1);
        req.onupgradeneeded=()=>{
          req.result.createObjectStore('meta',{keyPath:'key'});
          req.result.createObjectStore('data');
        };
        req.onsuccess=()=>{
          const db=req.result;
          db.onversionchange=()=>{ db.close(); connection=null; };
          db.onclose=()=>{ connection=null; };
          answer(db);
        };
        req.onerror=req.onblocked=()=>answer(null);
      } catch { answer(null); }
    });
    return connection;
  }

  // Keep WebCrypto work outside IDB transactions. All state changes, including
  // concurrent inserts from different tabs, use one read/write transaction.
  async function transact(write, work) {
    const db=await open();
    if(!db)return null;
    return new Promise(resolve=>{
      let tx,result=null;
      const timer=setTimeout(fail,3000);
      function fail(){ try{tx?.abort();}catch{} finish(null); }
      function finish(value){clearTimeout(timer);resolve(value);}
      try {
        tx=db.transaction(['meta','data'],write?'readwrite':'readonly');
        tx.onabort=()=>finish(null);
        tx.oncomplete=()=>finish(result);
        work(tx.objectStore('meta'), tx.objectStore('data'), v=>{result=v;});
      } catch { fail(); }
    });
  }
  function touch(key,id,remove=false) {
    return transact(true,(meta,data,done)=>{
      meta.get(key).onsuccess=event=>{
        const row=event.target.result;
        if(row?.id!==id)return;
        if(remove){meta.delete(key);data.delete(key);}
        else {row.time=Date.now();meta.put(row);}
        done(true);
      };
    });
  }
  async function get(key) {
    const id=manifestID(key);
    if(id) {
      const entry=await transact(false,(meta,data,done)=>{
        const a=meta.get(key), b=data.get(key);
        b.onsuccess=()=>done({row:a.result,bytes:b.result});
      });
      if(entry?.row){
        const {row,bytes}=entry;
        try {
          if(row.id===id && bytes instanceof Uint8Array && bytes.byteLength===row.bytes && row.bytes<=limit){
            const s=base64Of(bytes);
            if(await verify(key,s)){
              counts.hits++;
              void touch(key,id);
              return s;
            }
          }
        }catch{}
        counts.invalid++;
        await touch(key,row.id,true);
      }
    }
    counts.misses++;
    return null;
  }
  async function put(key,s) {
    const id=manifestID(key);
    if(!id || !(await verify(key,s)) || manifestID(key)!==id)return false;
    let bytes;
    try { bytes=bytesOf(s); } catch {return false;}
    if(!bytes.length || bytes.length>limit)return false;
    const n=await transact(true,(meta,data,done)=>{
      meta.getAll().onsuccess=event=>{
        const rows=event.target.result.filter(r=>r.key!==key).sort((a,b)=>a.time-b.time);
        let total=rows.reduce((v,r)=>v+r.bytes,bytes.length), evicted=0;
        for(const row of rows){
          if(total<=limit)break;
          total-=row.bytes;
          meta.delete(row.key); data.delete(row.key); evicted++;
        }
        data.put(bytes,key);
        meta.put({key,id,bytes:bytes.length,time:Date.now()});
        done(evicted);
      };
    });
    if(n===null)return false;
    counts.writes++;counts.evictions+=n;return true;
  }
  async function stats() {
    const rows=await transact(false,(meta,data,done)=>{
      meta.getAll().onsuccess=event=>done(event.target.result);
    });
    return {available:rows!==null,bytes:rows?.reduce((n,r)=>n+r.bytes,0)||0,
            count:rows?.length||0,limit,...counts};
  }
  function clear(){
    return transact(true,(meta,data,done)=>{meta.clear();data.clear();done(true);});
  }
  window.TileStore=Object.freeze({get,put,verify,stats,clear,limit});

  // Standalone use on a separate page. No Three.js or game bootstrap required.
  async function decodeRegion(meta,s) {
    const {w,h,west,south,dx,dy,scale=1,nodata=-32768}=meta;
    if(meta.projection===3996 || !(w>1 && h>1 && dx>0 && dy>0))
      throw Error('Expected a geographic region grid');
    const stream=new Blob([bytesOf(s)]).stream().pipeThrough(new DecompressionStream('deflate'));
    const raw=new Uint8Array(await new Response(stream).arrayBuffer()), n=w*h;
    if(raw.length!==2*n)throw Error('Regional tile size mismatch');
    const z=new Int16Array(n);
    for(let i=0;i<n;i++){
      const b=raw[i]|(raw[i+n]<<8);
      z[i]=(b>>>1)^-(b&1);
      if(i%w)z[i]+=z[i-1];
    }
    for(let i=w;i<n;i++)z[i]+=z[i-w];
    function elevation(lat,lon){
      const x=(lon-west)/dx, y=(lat-south)/dy;
      if(!(x>=-1e-8 && x<=w-1+1e-8 && y>=-1e-8 && y<=h-1+1e-8))return NaN;
      const i=Math.min(w-2,x|0),j=Math.min(h-2,y|0), k=j*w+i;
      const a=z[k],b=z[k+1],c=z[k+w],d=z[k+w+1];
      if(a===nodata||b===nodata||c===nodata||d===nodata)return NaN;
      const u=x-i,v=y-j;
      return ((a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v)*scale;
    }
    return {meta,w,h,z,elevation};
  }
  function scriptPayload(key,url) {
    return new Promise((resolve,reject)=>{
      if('PukaTile' in window) return reject(Error('PukaTile already registered'));
      const script=document.createElement('script');
      let payload;
      function finish(){
        script.remove();delete window.PukaTile;
        if(payload)resolve(payload);
        else reject(Error('Region unavailable: '+key));
      }
      window.PukaTile=(k,s)=>{if(k===key)payload=s;};
      script.src=url;
      script.onerror=script.onload=finish;
      document.head.append(script);
    });
  }
  let queue=Promise.resolve();
  async function loadRegion(meta,url='data/regions/'+meta.key+'.js') {
    const {key}=meta;
    let s=await get(key);
    const fromCache=!!s;
    if(!s){
      const pending=queue.then(()=>scriptPayload(key,url));
      queue=pending.then(()=>{},()=>{});
      s=await pending;
      if(window.TileIDs && !(await verify(key,s)))throw Error('Region checksum mismatch: '+key);
    }
    const grid=await decodeRegion(meta,s);
    if(!fromCache && manifestID(key))void put(key,s);
    return grid;
  }
  window.PukaGrid=Object.freeze({decodeRegion,loadRegion});
})();
