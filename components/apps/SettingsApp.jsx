"use client";
import { useSystemStore } from '../../lib/store';

export default function SettingsApp(){
  const { settings, setSetting } = useSystemStore(s=>({ settings: s.settings, setSetting: s.setSetting }));
  return (
    <div className="w-full h-full flex">
      <div className="w-48 border-r border-white/10 p-2 space-y-1 text-sm">
        <div className="opacity-70">Display</div>
        <div className="opacity-70">Sound</div>
        <div className="opacity-70">Network</div>
        <div className="opacity-70">Users</div>
        <div className="opacity-70">Accessibility</div>
        <div className="opacity-70">System Update</div>
      </div>
      <div className="flex-1 p-4 space-y-6">
        <section>
          <div className="font-semibold">Display</div>
          <div className="mt-2">Brightness</div>
          <input type="range" min={0.5} max={1.5} step={0.01} value={settings.brightness} onChange={e=>setSetting('brightness', parseFloat(e.target.value))} />
          <div className="mt-2">Wallpaper</div>
          <div className="flex gap-2 mt-1">
            {['/wallpapers/ventura.jpg','/wallpapers/monterey.jpg'].map(w=>(
              <button key={w} onClick={()=>setSetting('wallpaper', w)} className={`w-24 h-14 bg-cover bg-center rounded ${settings.wallpaper===w?'ring-2 ring-emerald-400':''}`} style={{backgroundImage:`url(${w})`}}/>
            ))}
          </div>
        </section>
        <section>
          <div className="font-semibold">Sound</div>
          <div className="mt-2">Volume</div>
          <input type="range" min={0} max={1} step={0.01} value={settings.soundVolume} onChange={e=>setSetting('soundVolume', parseFloat(e.target.value))} />
        </section>
        <section>
          <div className="font-semibold">Accessibility</div>
          <div className="mt-2">Text scale</div>
          <input type="range" min={0.8} max={1.4} step={0.05} value={settings.textScale} onChange={e=>setSetting('textScale', parseFloat(e.target.value))} />
        </section>
      </div>
    </div>
  );
}
