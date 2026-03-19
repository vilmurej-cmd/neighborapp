"use client";import { motion } from "framer-motion";import { ArrowRight, Home, Users } from "lucide-react";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#1A1510]">
  <section className="relative min-h-screen flex flex-col items-center justify-center px-4">
    <div className="absolute inset-0"><div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full blur-[120px]" style={{backgroundColor:"rgba(13,148,136,0.06)"}}/></div>
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="relative z-10 text-center max-w-lg">
      <motion.div className="text-6xl mb-6 inline-block" animate={{y:[0,-6,0]}} transition={{duration:3,repeat:Infinity}}>🏘️</motion.div>
      <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4"><span className="teal-text">NEIGHBOR</span></h1>
      <p className="text-xl text-gray-400 mb-3">Your neighborhood, connected.</p>
      <p className="text-sm text-gray-500 mb-10">Not Nextdoor. Not toxic. Just neighbors helping neighbors.</p>
      <Link href="/setup" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl teal-gradient text-white font-bold text-lg hover:opacity-90 transition-all group">Join Your Neighborhood <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link>
    </motion.div>
  </section>
  <section className="py-20 px-4 text-center">
    <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">{["🔧 Borrow","⭐ Recommend","🧑‍🔧 Hire Local","🎉 Events","❓ Ask","🎁 Free Stuff"].map(f=>(<span key={f} className="px-3 py-1.5 rounded-full glass text-xs font-medium">{f}</span>))}</div>
  </section>
  <footer className="border-t border-[#3C2D1E30] py-8 px-4 text-center"><p className="text-xs text-gray-500">A <a href="https://vilmureventures.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0D9488] transition-colors">Vilmure Ventures</a> App</p></footer>
</div>);}
