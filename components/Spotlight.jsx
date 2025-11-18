"use client";
import { useSystemStore } from '../lib/store';
import Fuse from 'fuse.js';
import { useMemo, useRef, useEffect, useState } from 'react';

export default function Spotlight(){
  const { ui, setShowSpotlight, openApp, apps, searchIndex } = useSystemStore();
  const [q,setQ] = useState('');
  const inputRef = useRef(null);
  useEffect(()=>{ if(ui.showSpotlight) setTimeout(()=>inputRef.current?.focus(),0); },[ui.showSpotlight]);
  const fuse = useMemo(()=> new Fuse(searchIndex, { keys:['type','name','keywords'], includeScore:true, threshold:0.4 }), [searchIndex]);
  const results = q? fuse.search(q).slice(0,8):[];
  if(!ui.showSpotlight) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24" onClick={()=>setShowSpotlight(false)}>
      <div className="w-[640px] glass rounded-xl p-4" onClick={e=>e.stopPropagation()}>
        <input ref={inputRef} value={q} onChange={e=>setQ(e.target.value)} placeholder="Search apps, files, settings" className="w-full bg-transparent outline-none text-white text-lg"/>
        <div className="mt-3 divide-y divide-white/10">
          {results.map(r=>{
            const item = r.item;
            return (
              <button key={item.id} className="w-full text-left py-2 text-white/90 hover:bg-white/10 px-2 rounded"
                onClick={()=>{ if(item.type==='app') openApp(item.appId); setShowSpotlight(false); }}>
                {item.name}
              </button>
            );
          })}
          {q && results.length===0 && <div className="text-white/60 p-2">No results</div>}
        </div>
      </div>
    </div>
  );
}
