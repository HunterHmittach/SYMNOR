"use client";
import { useState,useRef } from "react";
import Link from "next/link";
import House from "../components/House";
import { Arrow, SymnorSymbol } from "../components/Identity";

export default function Story(){
 const [turned,turn]=useState(false);
 const study=useRef<HTMLElement>(null);
 return <House>
  <section className="inner story">
   <figure className="city"><figcaption>Amsterdam &nbsp; / &nbsp; The Netherlands</figcaption></figure>
   <article className="copy"><div className="label">The story</div><h1>A symphony<br/> <i>of light.</i></h1>
    <p>In Amsterdam, a single lit window can leave a line of gold across an entire canal. That small change in the way we see a familiar street is where our story begins.</p>
    <p>The name SYMNOR brings together <i>symphony</i> and <i>nour</i>, the Arabic word for light.</p>
    <button className="textlink" onClick={()=>study.current?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}>Discover the signature <span>↓</span></button>
   </article>
  </section>
  <section className="paper" ref={study}>
   <div className="study">
    <button className="draft" aria-label="Turn the SYMNOR signature" aria-pressed={turned} onClick={()=>turn(v=>!v)}><SymnorSymbol/></button>
    <button className="rotate" onClick={()=>turn(v=>!v)}>{turned?"Return to the original":"Turn the mark"}</button>
   </div>
   <article><div className="label">The signature</div><h2>One line.<br/><i>Two letters.</i></h2>
    <p>It started with a pencil and a four-point star. Follow the curve inside it to find the S. Turn the drawing a quarter turn and the same line becomes an N.</p>
    <p>We look for that second reading in every piece. A different angle. A detail you feel before you see it.</p>
   </article>
  </section>
  <section className="end"><div><div className="label">The First Wing</div><h2>One piece <i>at a time.</i></h2></div><Link className="action" href="/shop">Explore Chapter 01 <Arrow/></Link></section>
 </House>;
}
