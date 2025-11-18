"use client";
import { useSystemStore } from '../lib/store';
import { Clock } from 'lucide-react';

export default function MenuBar(){
  const { openApp, showSpotlight, setShowSpotlight } = useSystemStore(s=>({
    openApp: s.openApp,
    showSpotlight: s.ui.showSpotlight,
    setShowSpotlight: s.setShowSpotlight
  }));
  const time = new Date().toLocaleString([], {hour: '2-digit', minute:'2-digit'});
  return (
    <div className="fixed top-0 left-0 right-0 h-8 glass text-white flex items-center justify-between px-3 z-40">
      <div className="flex items-center gap-3 text-sm">
        <button className="font-semibold" onClick={()=>openApp('finder')}>?</button>
        <button onClick={()=>openApp('finder')}>Finder</button>
        <button onClick={()=>openApp('safari')}>Safari</button>
        <button onClick={()=>openApp('notes')}>Notes</button>
        <button onClick={()=>openApp('settings')}>System Settings</button>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <button className="px-2 py-0.5 rounded hover:bg-white/10" onClick={()=>setShowSpotlight(!showSpotlight)}>Spotlight</button>
        <div className="flex items-center gap-1 opacity-80"><Clock size={14}/><span>{time}</span></div>
      </div>
    </div>
  );
}
