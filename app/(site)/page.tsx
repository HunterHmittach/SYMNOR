import Link from "next/link";
import House from "./components/House";
import { Arrow } from "./components/Identity";
export default function Home(){
 return <House home>
  <section className="hero doorway">
   <div className="art" aria-hidden="true"/>
   <Link href="/shop" className="threshold" aria-label="Enter Afterglow"><span/></Link>
   <div className="copy">
    <div className="label">The First Wing &nbsp; / &nbsp; Chapter 01</div>
    <h1>After<i>glow</i></h1>
    <p>Our first chain. One hundred numbered pieces. <br/>The design will be revealed on launch day.</p>
    <div className="sub"><Link className="action" href="/shop">Explore the chain <Arrow/></Link><Link className="textlink" href="/join">Join the list</Link></div>
   </div>
  </section>
 </House>;
}
