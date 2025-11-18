"use client";
import { useState } from 'react';

export default function Safari(){
  const [tabs, setTabs] = useState([{ id:1, url:'https://example.com' }]);
  const [active, setActive] = useState(1);
  const addTab = ()=>{ const id = Math.max(...tabs.map(t=>t.id))+1; setTabs([...tabs, {id, url: 'https://example.com'}]); setActive(id); };
  const setUrl = (id, url)=> setTabs(tabs.map(t=> t.id===id? {...t, url: url.startsWith('http')? url: `https://${url}`} : t));
  const close = (id)=>{ const nt = tabs.filter(t=>t.id!==id); setTabs(nt); if(active===id && nt.length) setActive(nt[0].id); };
  const tab = tabs.find(t=>t.id===active);
  return (
    <div className="w-full h-full flex flex-col">
      <div className="h-10 flex items-center gap-2 px-2 border-b border-white/10">
        <div className="flex gap-1 overflow-auto">
          {tabs.map(t=> (
            <button key={t.id} onClick={()=>setActive(t.id)} className={`px-3 py-1 rounded ${t.id===active? 'bg-white/10':''}`}>{new URL(t.url).hostname}<span className="ml-2 opacity-70" onClick={(e)=>{e.stopPropagation(); close(t.id);}}>?</span></button>
          ))}
          <button onClick={addTab} className="px-2">?</button>
        </div>
        <input value={tab?.url||''} onChange={e=>setUrl(active, e.target.value)} onKeyDown={e=> e.key==='Enter' && setUrl(active, e.currentTarget.value)} className="flex-1 bg-white/5 rounded px-2 py-1" placeholder="Enter URL"/>
      </div>
      <div className="flex-1 bg-black">
        {tab && <iframe src={tab.url} className="w-full h-full" sandbox="allow-scripts allow-forms allow-same-origin allow-popups"/>}
      </div>
    </div>
  );
}
