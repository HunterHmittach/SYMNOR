"use client";
import {useState,useRef,type FormEvent} from "react";

import Link from "next/link";
import House from "../components/House";
import { Arrow } from "../components/Identity";

export default function Join(){
  const [requestSent, setRequestSent] = useState(false);
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [delayed,setDelayed]=useState(false);
  const pendingRef = useRef(false);
  async function submitAccessRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim().toLowerCase();

    if (name.length < 2 || !email) {
      setRequestError("Please enter your name and email address.");
      return;
    }

    pendingRef.current = true;
    setRequestLoading(true);
    setRequestError("");

    try {
      const response=await fetch("/api/afterglow",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,company:values.get("company")})});
      const result=await response.json();
      if(!response.ok || !result.joined){
        setRequestError(response.status===429?"Please wait a minute and try again.":"We could not save your request. Check your details and retry.");
        return;
      }
      setDelayed(Boolean(result.deliveryDelayed));
      setRequestSent(true);
    } catch {
      setRequestError("We could not connect. Check your connection and try again.");
    } finally {
      pendingRef.current = false;
      setRequestLoading(false);
    }
  }

 return <House><section className="inner formpage signup">
  <div className="art" aria-hidden="true"/>
  <article className="copy"><div className="label">The First Wing &nbsp; / &nbsp; 01</div><h1>Join <i>the list.</i></h1>
   <p>Get priority access to Afterglow before the public release, plus an exclusive launch offer for the list.</p>
   <Link href="/shop" className="textlink">About the release <Arrow/></Link>
  </article>
  {requestSent?<div role="status"><h2>You’re on the list.</h2><p>You’ll get priority access and an exclusive offer before the public release. We’ll send the details by email.{delayed && " Your place is saved, but we couldn’t send your confirmation. Please contact us if you need help."}</p><Link className="textlink" href="/about">Read our story <Arrow/></Link></div>:
  <form onSubmit={submitAccessRequest} aria-busy={requestLoading}>
   <h2>Priority access</h2><input hidden name="company" tabIndex={-1} autoComplete="off"/>
   <label>First name<input name="name" autoComplete="given-name" required minLength={2} maxLength={80} placeholder="Your name"/></label>
   <label>Email address<input name="email" type="email" required autoComplete="email" maxLength={254} placeholder="you@example.com"/></label>
   {requestError&&<p role="alert">{requestError}</p>}
   <button className="action" disabled={requestLoading}>{requestLoading?"Joining…":"Join the list"} <Arrow/></button>
   <small>By joining, you agree to receive Afterglow access and offer emails from SYMNOR. Reply to opt out. No piece is reserved.</small>
  </form>}
 </section></House>;
}
