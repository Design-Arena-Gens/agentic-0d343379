"use client";
import { useState, useEffect } from 'react';

export default function MailApp(){
  const [folders, setFolders] = useState({ Inbox: [], Sent: [], Drafts: []});
  const [current, setCurrent] = useState('Inbox');
  const [selected, setSelected] = useState(null);
  useEffect(()=>{ try{ const raw = localStorage.getItem('mail'); if(raw) setFolders(JSON.parse(raw)); }catch{} },[]);
  useEffect(()=>{ localStorage.setItem('mail', JSON.stringify(folders)); },[folders]);
  const compose = ()=>{
    const to = prompt('To:'); const subject = prompt('Subject:'); const body = prompt('Body:');
    if(to){ const msg = { id: Date.now(), to, subject, body, date: new Date().toISOString()};
      setFolders({...folders, Sent: [msg, ...folders.Sent]});
    }
  };
  const currentList = folders[current]||[];
  return (
    <div className="w-full h-full flex">
      <div className="w-40 border-r border-white/10 p-2 space-y-1">
        {Object.keys(folders).map(f=> <button key={f} onClick={()=>setCurrent(f)} className={`w-full text-left px-2 py-1 rounded ${current===f?'bg-white/10':''}`}>{f}</button>)}
        <button className="mt-2 px-2 py-1 bg-white/10 rounded" onClick={compose}>Compose</button>
      </div>
      <div className="w-72 border-r border-white/10 p-2 overflow-auto">
        {currentList.map(m=> (
          <button key={m.id} onClick={()=>setSelected(m)} className="block w-full text-left px-2 py-1 rounded hover:bg-white/10">
            <div className="text-sm font-medium truncate">{m.subject||'(no subject)'}</div>
            <div className="text-xs opacity-70 truncate">To: {m.to}</div>
          </button>
        ))}
        {currentList.length===0 && <div className="text-white/50">No messages</div>}
      </div>
      <div className="flex-1 p-4">
        {selected? (
          <div>
            <div className="text-xl font-semibold">{selected.subject}</div>
            <div className="text-sm opacity-70">To: {selected.to}</div>
            <div className="mt-4 whitespace-pre-wrap">{selected.body}</div>
          </div>
        ): <div className="text-white/50">Select a message</div>}
      </div>
    </div>
  );
}
