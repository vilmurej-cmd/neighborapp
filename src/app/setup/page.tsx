"use client";import { ArrowRight } from "lucide-react";import { useRouter } from "next/navigation";import { useState } from "react";import { setNeighborhood, setUserName } from "@/lib/store";
export default function SetupPage(){
  const router=useRouter();const[name,setName]=useState("");const[hood,setHood]=useState("");
  const save=()=>{if(!name)return;setUserName(name);setNeighborhood(hood);router.push("/feed")};
  return(<div className="min-h-screen bg-[#1A1510] flex items-center justify-center px-4"><div className="max-w-sm w-full space-y-5">
    <div className="text-center"><span className="text-4xl block mb-3">🏘️</span><h1 className="text-2xl font-black">Join Your Neighborhood</h1></div>
    <div><p className="text-xs text-gray-400 mb-1">Your first name</p><input value={name} onChange={e=>setName(e.target.value)} placeholder="Sarah" className="w-full px-4 py-2.5 rounded-xl bg-[#211C15] border border-[#3C2D1E] text-sm focus:outline-none focus:border-[#0D9488]"/></div>
    <div><p className="text-xs text-gray-400 mb-1">Neighborhood or ZIP</p><input value={hood} onChange={e=>setHood(e.target.value)} placeholder="Oak Park / 49127" className="w-full px-4 py-2.5 rounded-xl bg-[#211C15] border border-[#3C2D1E] text-sm focus:outline-none focus:border-[#0D9488]"/></div>
    <button onClick={save} disabled={!name} className="w-full py-3.5 rounded-xl teal-gradient text-white font-bold text-lg disabled:opacity-30 flex items-center justify-center gap-2">Enter Neighborhood <ArrowRight size={20}/></button>
  </div></div>);
}
