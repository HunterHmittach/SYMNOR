"use client";
import { useState } from "react";
import Link from "next/link";
import House from "../components/House";
import { Arrow, SymnorSymbol } from "../components/Identity";
export default function Story(){
 const [turned,turn]=useState(false);
 const [chapter,choose]=useState(1);
 return <House>
  <section className="prologue">
   <div><div className="label">The story &nbsp; / &nbsp; Amsterdam</div>
   <h1>A symphony<br/><i>of light.</i></h1>
   <p>We drew a four-point star on paper. Then we turned the page sideways. A second letter appeared inside the first.</p>
   <p>SYMNOR takes its name from <i>symphony</i> and <i>nour</i>, the Arabic word for light.</p>
   <a className="textlink" href="#chapters">Explore the eight chapters &nbsp; ↓</a></div>
   <div className="study">
    <button className="draft" aria-label="Turn the SYMNOR signature" aria-pressed={turned} onClick={()=>turn(v=>!v)}><SymnorSymbol/></button>
    <button className="rotate" onClick={()=>turn(v=>!v)}>{turned?"N / Return to S":"S / Turn to reveal N"}</button>
   </div>
  </section>
  <section className="leaf">
    <div className="label">The first collection</div>
    <h2>One piece <i>at a time.</i></h2>
    <p>What would you keep wearing long after the day you bought it? We kept coming back to the same answer. A chain you put on in the morning and reach for without thinking the next day.</p>
    <p>That’s where The First Wing begins. We’ll introduce each of its eight pieces separately, giving every one its own story and release day.</p>
  </section>
  <section className="chapters" id="chapters">
   <div className="label">The First Wing &nbsp; / &nbsp; Release calendar</div>
   <h2>Eight <i>chapters.</i></h2>
   <div className="sequence">{Array.from({length:8},(_,i)=><button type="button" key={i} aria-label={"Chapter 0"+(i+1)+(i?", locked":", upcoming")} onClick={()=>choose(i+1)} aria-pressed={chapter===i+1}>0{i+1}{i===0?<SymnorSymbol/>:<svg viewBox="0 0 16 18" fill="none" stroke="currentColor" aria-hidden="true"><rect x="3" y="8" width="10" height="8" rx="1"/><path d="M5 8V5a3 3 0 0 1 6 0v3"/></svg>}</button>)}</div>
   <div className="entry" aria-live="polite">
    <div><div className="label">Chapter 0{chapter} &nbsp; / &nbsp; {chapter===1?"Upcoming":"Locked"}</div><h3>{chapter===1?"Afterglow":"Unrevealed"}</h3></div>
    <div>{chapter===1?<><p>Our first chain. Release date to be announced.</p><Link className="textlink" href="/shop">Discover Afterglow <Arrow/></Link></>:<><p>Chapter 0{chapter} follows Chapter 0{chapter-1}. Its design stays hidden until its own release day.</p><button className="textlink" onClick={()=>choose(1)}>Back to Afterglow <Arrow/></button></>}</div>
   </div>
  </section>
 </House>;
}
