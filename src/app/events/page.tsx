"use client";import { ArrowLeft, Calendar } from "lucide-react";import Link from "next/link";
const events=[{name:"Block Party — Oak Street",date:"Saturday, Mar 22",time:"4:00 PM",rsvps:24},{name:"Community Garden Cleanup",date:"Sunday, Mar 23",time:"9:00 AM",rsvps:8},{name:"Neighborhood Watch Meeting",date:"Monday, Mar 24",time:"7:00 PM",rsvps:15}];
export default function EventsPage(){return(<div className="min-h-screen bg-[#1A1510]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/feed" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-6"><ArrowLeft size={16}/>Feed</Link>
  <h1 className="text-2xl font-black mb-6">Events</h1>
  <div className="space-y-3">{events.map(e=>(<div key={e.name} className="glass rounded-xl p-4">
    <p className="font-bold text-sm mb-1">{e.name}</p>
    <p className="text-xs text-gray-400 mb-2"><Calendar size={10} className="inline mr-1"/>{e.date} at {e.time}</p>
    <div className="flex items-center justify-between"><span className="text-xs text-gray-500">{e.rsvps} going</span><button className="px-3 py-1.5 rounded-lg teal-gradient text-white text-xs font-bold">RSVP</button></div>
  </div>))}</div>
</div></div>);}
