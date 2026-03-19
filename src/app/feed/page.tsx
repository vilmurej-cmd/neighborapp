"use client";import { motion } from "framer-motion";import { ArrowLeft, Heart, MessageCircle, Plus, ThumbsUp } from "lucide-react";import Link from "next/link";import { useEffect, useState } from "react";import { addPost, CATS, getNeighborhood, getPosts, getUserName, type Post } from "@/lib/store";
const catEmojis:Record<string,string>={"Borrow/Lend":"🔧","Recommendations":"⭐","Hire Local":"🧑‍🔧","Events":"🎉","Ask Neighbors":"❓","Free Stuff":"🎁"};
export default function FeedPage(){
  const[posts,setPosts]=useState<Post[]>([]);const[showNew,setShowNew]=useState(false);const[newCat,setNewCat]=useState("Ask Neighbors");const[newContent,setNewContent]=useState("");const[filter,setFilter]=useState("All");
  useEffect(()=>{setPosts(getPosts())},[]);
  const createPost=()=>{if(!newContent.trim())return;const p:Post={id:`p-${Date.now()}`,author:getUserName()||"You",category:newCat,content:newContent,reactions:0,replies:0,timestamp:new Date().toISOString()};addPost(p);setPosts(getPosts());setShowNew(false);setNewContent("")};
  const filtered=filter==="All"?posts:posts.filter(p=>p.category===filter);
  return(<div className="min-h-screen bg-[#1A1510]"><div className="max-w-lg mx-auto px-4 py-6">
    <div className="flex items-center justify-between mb-4"><Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm"><ArrowLeft size={16}/>Back</Link><button onClick={()=>setShowNew(true)} className="px-3 py-1.5 rounded-lg teal-gradient text-white text-sm font-bold flex items-center gap-1"><Plus size={14}/>Post</button></div>
    <h1 className="text-2xl font-black mb-4">{getNeighborhood()||"Neighborhood"} Feed</h1>
    <div className="flex gap-1.5 overflow-x-auto mb-4 pb-1">{["All",...CATS].map(c=>(<button key={c} onClick={()=>setFilter(c)} className={`px-2.5 py-1 rounded-lg text-[10px] font-medium whitespace-nowrap transition-all ${filter===c?"teal-gradient text-white":"glass text-gray-400"}`}>{c}</button>))}</div>
    {showNew&&<motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} className="glass rounded-xl p-4 mb-4 space-y-3">
      <div className="flex flex-wrap gap-1.5">{CATS.map(c=>(<button key={c} onClick={()=>setNewCat(c)} className={`px-2 py-1 rounded-lg text-[10px] font-medium ${newCat===c?"teal-gradient text-white":"glass text-gray-400"}`}>{catEmojis[c]} {c}</button>))}</div>
      <textarea value={newContent} onChange={e=>setNewContent(e.target.value)} placeholder="What's happening in the neighborhood?" rows={3} className="w-full px-3 py-2 rounded-xl bg-[#211C15] border border-[#3C2D1E] text-sm focus:outline-none focus:border-[#0D9488] resize-none"/>
      <div className="flex gap-2"><button onClick={()=>setShowNew(false)} className="flex-1 py-2 rounded-lg glass text-sm">Cancel</button><button onClick={createPost} disabled={!newContent.trim()} className="flex-1 py-2 rounded-lg teal-gradient text-white text-sm font-bold disabled:opacity-30">Post</button></div>
    </motion.div>}
    <div className="space-y-3">{filtered.map((p,i)=>(<motion.div key={p.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.03}} className="glass rounded-xl p-4">
      <div className="flex items-center gap-2 mb-2"><span className="text-xs px-2 py-0.5 rounded-full" style={{backgroundColor:"rgba(13,148,136,0.1)",color:"#0D9488"}}>{catEmojis[p.category]} {p.category}</span><span className="text-xs text-gray-500 ml-auto">{p.author}</span></div>
      <p className="text-sm text-gray-300 mb-3">{p.content}</p>
      <div className="flex items-center gap-4"><button className="flex items-center gap-1 text-xs text-gray-500 hover:text-[#0D9488]"><ThumbsUp size={12}/>{p.reactions}</button><button className="flex items-center gap-1 text-xs text-gray-500 hover:text-[#0D9488]"><MessageCircle size={12}/>{p.replies}</button></div>
    </motion.div>))}</div>
  </div></div>);
}
