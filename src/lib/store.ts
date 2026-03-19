"use client";
export interface Post{id:string;author:string;category:string;content:string;reactions:number;replies:number;timestamp:string}
export interface BorrowItem{id:string;name:string;owner:string;category:string;available:boolean}
const CATS=["Borrow/Lend","Recommendations","Hire Local","Events","Ask Neighbors","Free Stuff"];
export { CATS };
const demoPosts:Post[]=[
  {id:"p1",author:"Sarah M.",category:"Borrow/Lend",content:"Anyone have a pressure washer I could borrow this weekend? Happy to return it Monday!",reactions:3,replies:2,timestamp:new Date(Date.now()-3600000).toISOString()},
  {id:"p2",author:"Mike T.",category:"Recommendations",content:"Best pizza within 10 minutes? Just moved here and need the local intel 🍕",reactions:8,replies:5,timestamp:new Date(Date.now()-7200000).toISOString()},
  {id:"p3",author:"Lisa K.",category:"Events",content:"Block party on Oak Street this Saturday! Starting at 4pm. Bring a dish to share! 🎉",reactions:12,replies:4,timestamp:new Date(Date.now()-14400000).toISOString()},
  {id:"p4",author:"Tom R.",category:"Hire Local",content:"Need someone to help move a couch Saturday morning. $50 for about an hour. My back isn't what it used to be 😅",reactions:2,replies:3,timestamp:new Date(Date.now()-28800000).toISOString()},
  {id:"p5",author:"Jenny A.",category:"Free Stuff",content:"Free bookshelf on my porch — first come first served! Solid wood, just redecorating. 📚",reactions:6,replies:2,timestamp:new Date(Date.now()-43200000).toISOString()},
];
export function getPosts():Post[]{if(typeof window==="undefined")return demoPosts;try{const saved=JSON.parse(localStorage.getItem("nb_posts")||"[]");return[...saved,...demoPosts]}catch{return demoPosts}}
export function addPost(p:Post){if(typeof window==="undefined")return;const posts=JSON.parse(localStorage.getItem("nb_posts")||"[]");posts.unshift(p);localStorage.setItem("nb_posts",JSON.stringify(posts.slice(0,50)))}
export function getNeighborhood():string{if(typeof window==="undefined")return"";return localStorage.getItem("nb_hood")||""}
export function setNeighborhood(n:string){if(typeof window!=="undefined")localStorage.setItem("nb_hood",n)}
export function getUserName():string{if(typeof window==="undefined")return"";return localStorage.getItem("nb_name")||""}
export function setUserName(n:string){if(typeof window!=="undefined")localStorage.setItem("nb_name",n)}
