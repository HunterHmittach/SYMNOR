import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { Resend } from "resend";
import db from "@/lib/supabase-admin";
import { SUPPORT_SENDER, SUPPORT_EMAIL } from "@/lib/symnor-email";

export const runtime = "nodejs";
const limits = new Map<string,number[]>();
function tooMany(req:Request) {
  const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "local";
  const now=Date.now();
  const recent=(limits.get(ip)||[]).filter(time=>now-time<60000);
  if(recent.length>=10)return true;
  if(limits.size>5000)limits.clear();
  limits.set(ip,[...recent,now]);
  return false;
}
const accepted=()=>NextResponse.json({joined:true});
const fail=(status:number)=>NextResponse.json({joined:false},{status});
export async function POST(req:Request){
  if(!req.headers.get("content-type")?.startsWith("application/json") || Number(req.headers.get("content-length"))>2048)return fail(400);
  if(req.headers.get("sec-fetch-site")==="cross-site")return fail(403);
  if(tooMany(req))return fail(429);
  const input=await req.json().catch(()=>null);
  if(typeof input?.email!=="string"||typeof input?.name!=="string")return fail(400);
  if(input.company)return accepted();
  const email=input.email.trim().toLowerCase(),name=input.name.trim();
  if(name.length<2||name.length>80||email.length>254||!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email))return fail(400);
  try{
    const previous=await db.from("access_requests").select("email").eq("email",email).limit(1);
    if(previous.error)return fail(503);
    if(previous.data.length)return accepted();
    const {error}=await db.from("access_requests").insert({name,email});
    if(error)return error.code==="23505"?accepted():fail(503);
  }catch{return fail(503)}
  const subject="You’re on the Afterglow list";
  const message="You’ll have priority access to Afterglow, the first chain in The First Wing, and an exclusive offer before the public release. We’ll email you the date, your access details and the offer when they’re ready.";
  const note="Joining does not reserve a piece. If you did not sign up or want to leave the list, reply to this email.";
  try{
    const key=process.env.RESEND_API_KEY?.trim();
    if(!key)throw new Error();
    const result=await new Resend(key).emails.send({
      from:SUPPORT_SENDER,to:[email],replyTo:SUPPORT_EMAIL,subject,
      text:["SYMNOR",subject,message,note].join("\n\n"),
      html:'<div style="background:#15110e;color:#f8efdf;padding:40px 8%;font:16px/1.65 Arial"><div style="letter-spacing:5px;color:#ebc08a">SYMNOR</div><h1 style="font:38px Georgia">'+subject+'</h1><p>'+message+'</p><p style="color:#c6bbb1;font-size:13px">'+note+'</p></div>'
    },{idempotencyKey:"afterglow-"+createHash("sha256").update(email).digest("hex")});
    if(result.error||!result.data?.id)throw new Error();
  }catch{
    console.error("Afterglow signup saved but confirmation not accepted by mail service");
    return NextResponse.json({joined:true,deliveryDelayed:true});
  }
  return accepted();
}
