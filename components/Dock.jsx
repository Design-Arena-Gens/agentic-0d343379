"use client";
import { useSystemStore } from '../lib/store';
import { Folder, Globe, StickyNote, CalendarDays, Mail, Images, TerminalSquare, Settings } from 'lucide-react';

const items = [
  { id:'finder', icon: Folder, label:'Finder' },
  { id:'safari', icon: Globe, label:'Safari' },
  { id:'notes', icon: StickyNote, label:'Notes' },
  { id:'calendar', icon: CalendarDays, label:'Calendar' },
  { id:'mail', icon: Mail, label:'Mail' },
  { id:'photos', icon: Images, label:'Photos' },
  { id:'terminal', icon: TerminalSquare, label:'Terminal' },
  { id:'settings', icon: Settings, label:'Settings' },
];

export default function Dock(){
  const openApp = useSystemStore(s=>s.openApp);
  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 glass rounded-2xl px-3 py-2 shadow-dock backdrop-blur-md z-40">
      <div className="flex items-end gap-3">
        {items.map(it=>{
          const Icon = it.icon;
          return (
            <button key={it.id} onClick={()=>openApp(it.id)} className="text-white hover:scale-110 transition-transform flex flex-col items-center">
              <span className="p-3"><Icon/></span>
              <span className="text-[10px] opacity-80">{it.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
