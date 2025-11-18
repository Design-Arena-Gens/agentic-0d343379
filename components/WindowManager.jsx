"use client";
import { useEffect, useRef } from 'react';
import { useSystemStore } from '../lib/store';
import Finder from '../components/apps/Finder';
import Safari from '../components/apps/Safari';
import Notes from '../components/apps/Notes';
import CalendarApp from '../components/apps/CalendarApp';
import MailApp from '../components/apps/MailApp';
import Photos from '../components/apps/Photos';
import TerminalApp from '../components/apps/TerminalApp';
import SettingsApp from '../components/apps/SettingsApp';

const map = {
  finder: Finder,
  safari: Safari,
  notes: Notes,
  calendar: CalendarApp,
  mail: MailApp,
  photos: Photos,
  terminal: TerminalApp,
  settings: SettingsApp,
};

export default function WindowManager(){
  const { windows, focusWindow, moveWindow, resizeWindow, closeWindow, minimizeWindow, maximizeWindow } = useSystemStore();
  const refs = useRef({});

  useEffect(()=>{
    // restore persisted windows
  },[]);

  return (
    <div className="absolute inset-0 pt-8">
      {windows.map(w=>{
        const AppComp = map[w.appId];
        return (
          <Window
            key={w.id}
            win={w}
            onMouseDown={()=>focusWindow(w.id)}
            onMove={(dx,dy)=>moveWindow(w.id, dx, dy)}
            onResize={(dx,dy)=>resizeWindow(w.id, dx, dy)}
            onClose={()=>closeWindow(w.id)}
            onMinimize={()=>minimizeWindow(w.id)}
            onMaximize={()=>maximizeWindow(w.id)}
          >
            <AppComp winId={w.id}/>
          </Window>
        );
      })}
    </div>
  );
}

function Window({win, children, onMouseDown, onMove, onResize, onClose, onMinimize, onMaximize}){
  if (win.minimized) return null;
  const style = { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z };
  return (
    <div className="absolute window-shadow rounded-lg overflow-hidden bg-zinc-900/80 text-white" style={style} onMouseDown={onMouseDown}>
      <div className="titlebar h-8 flex items-center justify-between px-2 cursor-move"
        onMouseDown={(e)=>{
          const startX = e.clientX, startY = e.clientY;
          const onMM = (ev)=>{ onMove(ev.clientX-startX, ev.clientY-startY); };
          const onMU = ()=>{ window.removeEventListener('mousemove', onMM); window.removeEventListener('mouseup', onMU); };
          window.addEventListener('mousemove', onMM);
          window.addEventListener('mouseup', onMU);
        }}
      >
        <div className="flex gap-2">
          <button aria-label="close" className="w-3 h-3 rounded-full bg-red-500" onClick={onClose}></button>
          <button aria-label="min" className="w-3 h-3 rounded-full bg-yellow-400" onClick={onMinimize}></button>
          <button aria-label="max" className="w-3 h-3 rounded-full bg-green-500" onClick={onMaximize}></button>
        </div>
        <div className="text-sm opacity-80 pr-8">{win.title}</div>
        <div />
      </div>
      <div className="w-full h-[calc(100%-2rem)] bg-zinc-900/70">
        {children}
      </div>
      <div className="resize-handle" onMouseDown={(e)=>{
        e.stopPropagation();
        const startX = e.clientX, startY = e.clientY;
        const onMM = (ev)=>{ onResize(ev.clientX-startX, ev.clientY-startY); };
        const onMU = ()=>{ window.removeEventListener('mousemove', onMM); window.removeEventListener('mouseup', onMU); };
        window.addEventListener('mousemove', onMM);
        window.addEventListener('mouseup', onMU);
      }}/>
    </div>
  );
}
