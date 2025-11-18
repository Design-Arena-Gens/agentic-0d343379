"use client";
import { useSystemStore } from '../lib/store';

export default function NotificationCenter(){
  const { notifications, removeNotification } = useSystemStore();
  return (
    <div className="fixed right-3 top-10 z-50 flex flex-col gap-2">
      {notifications.map(n=> (
        <div key={n.id} className="glass text-white rounded-lg px-4 py-3 w-80 shadow-lg" onClick={()=>removeNotification(n.id)}>
          <div className="font-medium">{n.title}</div>
          <div className="text-sm opacity-80">{n.message}</div>
        </div>
      ))}
    </div>
  );
}
