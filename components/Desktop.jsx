"use client";
import MenuBar from './MenuBar';
import Dock from './Dock';
import WindowManager from './WindowManager';
import Spotlight from './Spotlight';
import NotificationCenter from './NotificationCenter';
import { useSystemStore } from '../lib/store';

export default function Desktop(){
  const wallpaper = useSystemStore(s=>s.settings.wallpaper);
  return (
    <div className="w-screen h-screen relative overflow-hidden select-none" style={{backgroundImage:`url(${wallpaper})`, backgroundSize:'cover', backgroundPosition:'center'}}>
      <MenuBar/>
      <WindowManager/>
      <Dock/>
      <Spotlight/>
      <NotificationCenter/>
    </div>
  );
}
