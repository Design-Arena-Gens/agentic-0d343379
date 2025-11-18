"use client";
import { useState, useEffect } from 'react';

export default function Notes(){
  const [notes, setNotes] = useState(()=>{
    if(typeof window==='undefined') return [];
    try{ return JSON.parse(localStorage.getItem('notes')||'[]'); }catch{ return []; }
  });
  const [active, setActive] = useState(null);
  useEffect(()=>{ localStorage.setItem('notes', JSON.stringify(notes)); },[notes]);
  const add = ()=>{ const n = { id: Date.now(), title: 'Untitled', content:'' }; setNotes([n, ...notes]); setActive(n.id); };
  const save = (id, patch)=> setNotes(notes.map(n=> n.id===id? {...n, ...patch}: n));
  const del = (id)=>{ setNotes(notes.filter(n=>n.id!==id)); if(active===id) setActive(null); };
  const current = notes.find(n=>n.id===active) || notes[0];
  return (
    <div className="w-full h-full flex">
      <div className="w-64 border-r border-white/10 p-2 space-y-2">
        <button className="px-2 py-1 bg-white/10 rounded" onClick={add}>New Note</button>
        <div className="space-y-1 overflow-auto max-h-[calc(100%-2rem)]">
          {notes.map(n=> (
            <button key={n.id} className={`w-full text-left px-2 py-1 rounded ${current?.id===n.id?'bg-white/10':''}`} onClick={()=>setActive(n.id)}>
              <div className="font-medium">{n.title}</div>
              <div className="text-xs opacity-70 truncate">{n.content}</div>
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 p-4 flex flex-col">
        {current? (
          <>
            <input className="bg-transparent text-2xl font-semibold outline-none" value={current.title} onChange={e=>save(current.id, { title:e.target.value })}/>
            <textarea className="mt-3 flex-1 bg-transparent outline-none" value={current.content} onChange={e=>save(current.id, { content:e.target.value })} />
            <div className="pt-2">
              <button className="text-red-300" onClick={()=>del(current.id)}>Delete</button>
            </div>
          </>
        ): <div className="p-4 text-white/50">No note selected</div>}
      </div>
    </div>
  );
}
