import type { ReactNode } from "react";
import Link from "next/link";
import { SymnorSymbol } from "./Identity";

export default function House({children,home=false}:{children:ReactNode;home?:boolean}){
 return <div className={"house page-view"+(home?" home-view":"")}>
  <main className="page">{children}</main>
  <footer><Link href="/" aria-label="SYMNOR Amsterdam"><SymnorSymbol/> Amsterdam</Link><div className="no">01 / 08 <b/></div></footer>
 </div>
}
