import Link from "next/link";
import House from "./components/House";
import { Arrow } from "./components/Identity";

export default function Home(){
 return <House home>
  <section className="hero">
   <div className="art" aria-hidden="true"/>
   <div className="copy">
    <div className="label">The First Wing &nbsp; / &nbsp; Chapter 01</div>
    <h1>After<i>glow</i></h1>
    <p>The first piece will be revealed on launch day.</p>
    <div className="sub"><Link className="action" href="/join">Join the list <Arrow/></Link><Link className="textlink" href="/about">Our story</Link></div>
   </div>
  </section>
 </House>;
}
