"use client";
import { useState } from 'react';
import { useSystemStore } from '../../lib/store';

export default function Finder(){
  const { vfsList, vfsWriteFile, vfsMkdir } = useSystemStore();
  const [cwd, setCwd] = useState('/Documents');
  const items = vfsList(cwd);
  return (
    <div className="w-full h-full flex">
      <div className="w-48 border-r border-white/10 p-2 space-y-1">
        {['/','/Documents','/Pictures','/Downloads'].map(p=> (
          <button key={p} onClick={()=>setCwd(p)} className={`w-full text-left px-2 py-1 rounded ${cwd===p?'bg-white/10':''}`}>{p.replace('/','Macintosh HD/')}</button>
        ))}
        <div className="pt-2 text-xs text-white/60">Actions</div>
        <button className="text-sm px-2 py-1 hover:bg-white/10 rounded" onClick={()=>{ const name = prompt('Folder name'); if(name) vfsMkdir((cwd==='/'?'':cwd)+ '/'+name); }}>New Folder</button>
        <button className="text-sm px-2 py-1 hover:bg-white/10 rounded" onClick={()=>{ const name = prompt('File name'); if(name) vfsWriteFile((cwd==='/'?'':cwd)+ '/'+name, ''); }}>New File</button>
      </div>
      <div className="flex-1 p-3 grid grid-cols-4 gap-3 overflow-auto">
        {items.map(it=> (
          <div key={it.path} className="glass rounded p-3 hover:bg-white/10 cursor-pointer">
            <div className="font-medium text-sm truncate">{it.name}</div>
            <div className="text-xs opacity-60">{it.type}</div>
          </div>
        ))}
        {items.length===0 && <div className="text-white/50">Empty</div>}
      </div>
    </div>
  );
}
