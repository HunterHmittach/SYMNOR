"use client";
import {useState,useRef,type FormEvent} from "react";
import supabase from "@/lib/supabase";
import Link from "next/link";
import House from "../components/House";
import { Arrow } from "../components/Identity";

export default function Join(){
  const [requestSent, setRequestSent] = useState(false);
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestError, setRequestError] = useState("");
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
      const { error } = await supabase.from("access_requests").insert({ name, email });
      // Existing requests receive the same acknowledgement.
      if (error && error.code !== "23505") {
        setRequestError("We could not save your request. Please try again.");
        return;
      }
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
   <p>Be the first to hear when Chapter 01 opens. The design stays under wraps until launch day.</p>
   <Link href="/shop" className="textlink">About the release <Arrow/></Link>
  </article>
  {requestSent?<div role="status"><h2>You’re on the list.</h2><p>Thank you for joining us. Watch your inbox for Chapter 01.</p><Link className="textlink" href="/about">Read our story <Arrow/></Link></div>:
  <form onSubmit={submitAccessRequest} aria-busy={requestLoading}>
   <h2>Launch updates</h2>
   <label>First name<input name="name" autoComplete="given-name" required minLength={2} maxLength={80} placeholder="Your name"/></label>
   <label>Email address<input name="email" type="email" required autoComplete="email" maxLength={254} placeholder="you@example.com"/></label>
   {requestError&&<p role="alert">{requestError}</p>}
   <button className="action" disabled={requestLoading}>{requestLoading?"Joining…":"Join the list"} <Arrow/></button>
   <small>By joining, you ask SYMNOR to email you about Chapter 01. Joining the list does not reserve a piece.</small>
  </form>}
 </section></House>;
}
