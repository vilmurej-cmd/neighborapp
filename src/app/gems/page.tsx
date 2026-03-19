"use client";import { motion } from "framer-motion";import { ArrowLeft, Star } from "lucide-react";import Link from "next/link";import { useState } from "react";import { getNeighborhood } from "@/lib/store";
export default function GemsPage(){
  const[recs,setRecs]=useState<any[]>([]);const[loading,setLoading]=useState(false);const[cat,setCat]=useState("Restaurants");
  const search=async()=>{setLoading(true);try{const res=await fetch("/api/recommend",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category:cat,neighborhood:getNeighborhood()})});const data=await res.json();setRecs(data.recommendations||[])}catch{}finally{setLoading(false)}};
  return(<div className="min-h-screen bg-[#1A1510]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/feed" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Feed</Link>
    <h1 className="text-2xl font-black mb-4">Local Gems</h1>
    <div className="flex gap-2 mb-4 flex-wrap">{["Restaurants","Coffee","Services","Shopping","Parks"].map(c=>(<button key={c} onClick={()=>setCat(c)} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${cat===c?"teal-gradient text-white":"glass text-gray-400"}`}>{c}</button>))}</div>
    <button onClick={search} disabled={loading} className="w-full py-3 rounded-xl teal-gradient text-white font-bold mb-6 disabled:opacity-50">{loading?"Finding...":"Find Local Gems"}</button>
    <div className="space-y-3">{recs.map((r:any,i:number)=>(<motion.div key={i} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.1}} className="glass rounded-xl p-4">
      <div className="flex items-center justify-between mb-1"><p className="font-bold text-sm">{r.name}</p><div className="flex items-center gap-1"><Star size={12} style={{color:"#0D9488"}} fill="#0D9488"/><span className="text-xs">{r.rating}</span></div></div>
      <p className="text-xs text-gray-400 mb-1">{r.description}</p><p className="text-xs" style={{color:"#0D9488"}}>{r.why_locals_love}</p>
    </motion.div>))}</div>
  </div></div>);
}
