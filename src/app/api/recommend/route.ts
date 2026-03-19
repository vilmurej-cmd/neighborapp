import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{category,neighborhood}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:600,response_format:{type:"json_object"},
      messages:[{role:"system",content:`Generate 5 realistic local business recommendations for a ${category} in ${neighborhood||"a friendly neighborhood"}. Return JSON: {"recommendations":[{"name":"","description":"","why_locals_love":"","rating":4.5}]}`},
        {role:"user",content:`Best ${category} spots nearby.`}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={recommendations:[]}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({recommendations:[]});}
}
