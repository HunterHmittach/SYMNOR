"use client";
import {useState} from "react";
import Link from "next/link";
import House from "../components/House";
import { Arrow } from "../components/Identity";
export default function Chapter(){
 return <House>
 <section className="orbit">
  <article>
   <div className="label">The First Wing &nbsp; / &nbsp; Chapter 01</div>
   <h1>After<i>glow</i></h1>
   <p>Afterglow is the first piece in The First Wing, our debut collection. A silver chain, individually numbered from 1/100 to 100/100.</p>
   <p>We’ll reveal the design on launch day. Join the list for priority access and an exclusive offer before the public release.</p>
   <Link className="action" href="/join">Join the list <Arrow/></Link>
   <a className="textlink" href="#edition">Inside the edition &nbsp; ↓</a>
  </article>
  <div className="night"><div className="eclipse" aria-hidden="true"><span/></div>
   <blockquote>“Long after a star has faded, its light travels on.”</blockquote>
  </div>
 </section>
 <section className="leaf" id="edition">
  <div className="label">The edition &nbsp; / &nbsp; 100 available at launch</div>
  <h2>It starts <i>at zero.</i></h2>
  <p>One chain stays in the SYMNOR archive. It carries the number 0/100 and the letter N, for <i>nulla</i>. It sits outside the hundred pieces offered for sale.</p>
  <p>Each of the hundred carries its own number. The words you read above are engraved deep into the silver, so you can trace the inscription with your fingertips.</p>
 </section>
 <section className="chapters answers">
  <div className="label">Before the release</div><h2>Good to <i>know.</i></h2>
  <ReleaseQuestions/>
  <div className="sub"><Link href="/join" className="action">Join the list <Arrow/></Link><Link href="/about#chapters" className="textlink">All chapters <Arrow/></Link></div>
 </section></House>;
}

const questions=[
  [
    "When does Afterglow launch?",
    "The date is still to be announced. We’ll email the list first, with the time and instructions for priority access."
  ],
  [
    "What does priority access include?",
    "You’ll get an earlier opportunity to buy and an exclusive offer before public sales open. Joining is free and does not reserve a chain."
  ],
  [
    "When can I see the chain?",
    "The full design, dimensions and price will be available on launch day, before you decide whether to buy."
  ]
];

function ReleaseQuestions(){
 const [active,setActive]=useState<number|null>(0);
 return <div className="release-faq">
  {questions.map(([question,answer],index)=>{
   const open=active===index;
   const id="release-answer-"+index;
   return <div key={id} className="release-item">
    <h3><button type="button" aria-expanded={open} aria-controls={id}
     onClick={()=>setActive(current=>current===index?null:index)}>
     {question}<span aria-hidden="true"/>
    </button></h3>
    <div id={id} aria-hidden={!open} className="release-panel">
     <div><p>{answer}</p></div>
    </div>
   </div>
  })}
  <style>{`
   .house .release-faq{overflow-anchor:none;--ease:cubic-bezier(.3,0,.2,1)}
   .house .release-item{border-top:1px solid var(--hair)}
   .house .release-item h3{font:400 clamp(17px,1.4vw,24px)/1.45 var(--dm),Arial,sans-serif;letter-spacing:normal}
   .house .release-item button{display:flex;width:100%;align-items:center;justify-content:space-between;text-align:left;gap:22px;padding:22px 0;transition:color .25s ease}
   .house .release-item button[aria-expanded=true]{color:#f3d9b3}
   .house .release-item button span{width:16px;height:16px;flex:none;display:grid;place-items:center;color:var(--gold)}
   .house .release-item button span:before,.house .release-item button span:after{content:"";grid-area:1/1;width:100%;height:1px;background:currentColor}
   .house .release-item button span:after{transform:rotate(90deg);transition:transform .36s var(--ease)}
   .house .release-item button[aria-expanded=true] span:after{transform:rotate(0)}
   .house .release-panel{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .38s var(--ease),opacity .16s ease}
   .house .release-panel[aria-hidden=false]{grid-template-rows:1fr;opacity:1;transition:grid-template-rows .38s var(--ease),opacity .26s ease .08s}
   .house .release-panel>div{min-height:0;overflow:hidden}
   .house .release-panel p{margin:0;padding:0 0 26px;line-height:1.6}
  `}</style>
 </div>;
}
