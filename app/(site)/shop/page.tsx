import Link from "next/link";
import House from "../components/House";
import { Arrow } from "../components/Identity";

export default function Chapter(){
 return <House><section className="inner chapter"><div className="art" aria-hidden="true"/><article>
   <div className="label">Chapter 01 &nbsp; / &nbsp; 08</div>
   <h1>After<i>glow</i></h1>
   <p>The First Wing unfolds in eight chapters. Each opens with a single piece, revealed for the first time on the day it goes on sale.</p>
   <div className="step"><span>Release date</span><span>To be announced</span></div>
   <Link className="action" href="/join">Join the list <Arrow/></Link>
 </article></section></House>;
}
