"use client";

const pics = [
  { id:1, src:'/wallpapers/ventura.jpg' },
  { id:2, src:'/wallpapers/monterey.jpg' },
];

export default function Photos(){
  return (
    <div className="w-full h-full p-3 overflow-auto grid grid-cols-3 gap-3">
      {pics.map(p=> (
        <div key={p.id} className="relative w-full aspect-video rounded overflow-hidden bg-black/20">
          <img src={p.src} alt="photo" className="w-full h-full object-cover" />
        </div>
      ))}
    </div>
  );
}
