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
  <details name="afterglow-faq" open><summary>When does Afterglow launch?</summary><p>The date is still to be announced. We’ll email the list first, with the time and instructions for priority access.</p></details>
  <details name="afterglow-faq"><summary>What does priority access include?</summary><p>You’ll get an earlier opportunity to buy and an exclusive offer before public sales open. Joining is free and does not reserve a chain.</p></details>
  <details name="afterglow-faq"><summary>When can I see the chain?</summary><p>The full design, dimensions and price will be available on launch day, before you decide whether to buy.</p></details>
  <div className="sub"><Link href="/join" className="action">Join the list <Arrow/></Link><Link href="/about#chapters" className="textlink">All chapters <Arrow/></Link></div>
 </section></House>;
}
