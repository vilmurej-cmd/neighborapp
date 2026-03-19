"use client";import { ArrowLeft, Wrench } from "lucide-react";import Link from "next/link";
const items=[{name:"Pressure Washer",owner:"Mike T.",cat:"Tools",dist:"2 blocks"},{name:"Stand Mixer",owner:"Lisa K.",cat:"Kitchen",dist:"3 blocks"},{name:"Camping Tent",owner:"Tom R.",cat:"Sports",dist:"1 block"},{name:"Folding Table",owner:"Jenny A.",cat:"Party",dist:"4 blocks"},{name:"Drill Set",owner:"Sarah M.",cat:"Tools",dist:"2 blocks"}];
export default function BorrowPage(){return(<div className="min-h-screen bg-[#1A1510]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/feed" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Feed</Link>
  <h1 className="text-2xl font-black mb-6">Borrow Board</h1>
  <div className="space-y-2">{items.map(i=>(<div key={i.name} className="glass rounded-xl p-4 flex items-center justify-between">
    <div className="flex items-center gap-3"><Wrench size={16} style={{color:"#0D9488"}}/><div><p className="font-bold text-sm">{i.name}</p><p className="text-xs text-gray-500">{i.owner} · {i.dist}</p></div></div>
    <button className="px-3 py-1.5 rounded-lg teal-gradient text-white text-xs font-bold">Request</button>
  </div>))}</div>
</div></div>);}
