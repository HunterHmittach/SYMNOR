import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Navbar from "./components/Navbar";
import "./house.css";

const body = DM_Sans({ subsets:["latin"], display:"swap", variable:"--dm" });
const display = Cormorant_Garamond({ subsets:["latin"], weight:["400"], style:["normal","italic"], display:"swap", variable:"--cg" });

export default function SiteLayout({children}: {children:ReactNode}) {
 return <div className={body.variable+" "+display.variable}><Navbar />{children}</div>;
}
