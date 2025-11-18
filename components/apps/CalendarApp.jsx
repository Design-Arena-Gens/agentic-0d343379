"use client";
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, format, isSameMonth, isSameDay } from 'date-fns';
import { useState } from 'react';

export default function CalendarApp(){
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState(()=>{ if(typeof window==='undefined') return []; try{ return JSON.parse(localStorage.getItem('events')||'[]'); }catch{ return []; } });
  const addEvent = ()=>{ const title = prompt('Event title'); const date = prompt('YYYY-MM-DD'); if(title&&date){ const e = { id: Date.now(), title, date }; setEvents([...events, e]); localStorage.setItem('events', JSON.stringify([...events, e])); } };

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, {weekStartsOn:1});
  const endDate = endOfWeek(monthEnd, {weekStartsOn:1});
  const rows = [];
  let day = startDate;
  while(day <= endDate){
    const days = [];
    for(let i=0;i<7;i++){
      const d = day;
      days.push(d);
      day = addDays(day,1);
    }
    rows.push(days);
  }
  return (
    <div className="w-full h-full p-3 flex flex-col">
      <div className="flex items-center justify-between">
        <div className="text-xl font-semibold">{format(currentDate,'MMMM yyyy')}</div>
        <div className="flex gap-2">
          <button className="px-2 py-1 bg-white/10 rounded" onClick={()=>setCurrentDate(addDays(currentDate,-30))}>{'<'}</button>
          <button className="px-2 py-1 bg-white/10 rounded" onClick={()=>setCurrentDate(new Date())}>Today</button>
          <button className="px-2 py-1 bg-white/10 rounded" onClick={()=>setCurrentDate(addDays(currentDate,30))}>{'>'}</button>
          <button className="px-2 py-1 bg-white/10 rounded" onClick={addEvent}>Add Event</button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-2 mt-3 text-sm">
        {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=> <div key={d} className="text-center opacity-70">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-2 mt-2 flex-1">
        {rows.flat().map((d, idx)=>{
          const dayEvents = events.filter(e=> e.date===format(d,'yyyy-MM-dd'));
          return (
            <div key={idx} className={`border border-white/10 rounded p-1 ${!isSameMonth(d, currentDate)?'opacity-50':''}`}>
              <div className={`text-xs ${isSameDay(d,new Date())?'text-emerald-300':''}`}>{format(d,'d')}</div>
              <div className="space-y-1 mt-1">
                {dayEvents.map(ev=> <div key={ev.id} className="text-[11px] bg-emerald-500/20 rounded px-1">{ev.title}</div>)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
