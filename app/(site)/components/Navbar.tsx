"use client";
import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/app/auth-provider";
import { SymnorSymbol, SymnorWordmark, Arrow } from "./Identity";

export default function Navbar(){
 const pathname=usePathname();
 const {user,loading}=useAuth();
 const drawer=useRef<HTMLDialogElement>(null);
 const account=!loading&&!user?"/login":"/account/entry";
 const overlay=["/","/about","/contact","/login","/join","/shop"].includes(pathname)||pathname.startsWith("/shop/");
 const links=[["/","Home"],["/about","Story"],["/shop","Chapter 01"],["/contact","Contact"],[account,"Account"]];
 function item([href,label]:string[]){
   const active=pathname===href||(href==="/shop"&&pathname.startsWith("/shop/"))||(href===account&&pathname.startsWith("/account"));
   return <Link key={href} href={href} prefetch={href===account?false:undefined} aria-current={active?"page":undefined} onClick={()=>drawer.current?.close()}>{label}</Link>;
 }
 return <div className={overlay?"house":"house solid"}>
  <header>
   <nav className="row" aria-label="Primary">{links.slice(1,3).map(item)}</nav>
   <Link href="/" className="logo" aria-label="SYMNOR home"><SymnorSymbol/><SymnorWordmark/></Link>
   <nav className="row" aria-label="Secondary">{links.slice(3).map(item)}<button className="menu" type="button" aria-label="Menu" aria-haspopup="dialog" onClick={()=>drawer.current?.showModal()}/></nav>
  </header>
  <dialog ref={drawer} aria-label="Navigation" onClick={e=>{if(e.target===e.currentTarget)drawer.current?.close()}}>
   <div className="menuhead"><SymnorSymbol/><button type="button" aria-label="Close menu" onClick={()=>drawer.current?.close()}>×</button></div>
   <nav>{links.map(item)}</nav>
   <Link href="/join" className="action" onClick={()=>drawer.current?.close()}>Join the list <Arrow/></Link>
  </dialog>
 </div>;
}
