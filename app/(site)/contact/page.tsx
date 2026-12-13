"use client";
import {useRef,useState,type FormEvent} from "react";
import { SUPPORT_EMAIL } from "@/lib/symnor-email";
import Link from "next/link";
import House from "../components/House";
import { Arrow } from "../components/Identity";
const TOPICS = [
  { value: "General", title: "General enquiries", description: "Questions about SYMNOR and The First Wing." },
  { value: "Orders", title: "Orders & care", description: "Help with an order, delivery, return or garment care." },
  { value: "Press & partnerships", title: "Press & partnerships", description: "Editorial requests and creative collaborations." },
] as const;
type ContactTopic = (typeof TOPICS)[number]["value"];
export default function ContactPage() {
  const [selectedTopic, setSelectedTopic] = useState<ContactTopic>("General");
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "sent">("idle");
  const [requestError, setRequestError] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const pendingRef = useRef(false);
  const requestRef = useRef<{ payload: string; key: string } | null>(null);
  function startAnotherMessage() {
    requestRef.current = null;
    setSubmitState("idle");
    setRequestError("");
    window.requestAnimationFrame(() => nameRef.current?.focus());
  }

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim();
    const message = String(values.get("message") || "").trim();
    if (!name || !email || !message) {
      setRequestError("Please complete your name, email address and message.");
      return;
    }

    const payload = JSON.stringify({ name, email, topic: selectedTopic, message });
    if (requestRef.current?.payload !== payload) {
      requestRef.current = { payload, key: `symnor-contact-${crypto.randomUUID()}` };
    }

    pendingRef.current = true;
    setSubmitState("sending");
    setRequestError("");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25_000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": requestRef.current.key,
        },
        body: payload,
        signal: controller.signal,
      });
      const result: { success?: boolean; error?: string } | null = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        setRequestError(typeof result?.error === "string"
          ? result.error
          : "We could not confirm your submission. Please try again.");
        setSubmitState("idle");
        return;
      }
      setSubmitState("sent");
      requestRef.current = null;
      window.requestAnimationFrame(() => successRef.current?.focus({ preventScroll: true }));
    } catch {
      setRequestError("We could not confirm your submission. Please try again.");
      setSubmitState("idle");
    } finally {
      window.clearTimeout(timeout);
      pendingRef.current = false;
    }
  }

 return <House><section className="inner formpage">
  <div className="city" aria-hidden="true"/>
  <article className="copy"><div className="label">SYMNOR &nbsp; / &nbsp; Amsterdam</div><h1>Get in <i>touch.</i></h1>
   <p>For questions about a piece, an order or the house, write to us here.</p>
   <details><summary>When does Chapter 01 open?</summary><p>We’ll announce the date on the waiting list. <Link href="/join"><u>Join the list</u></Link></p></details>
   <details><summary>Can I reserve a piece?</summary><p>The waiting list is for launch announcements. It doesn’t reserve a piece.</p></details>
   <a className="textlink" href={"mailto:"+SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
  </article>
  {submitState==="sent"?<div ref={successRef} tabIndex={-1} role="status"><h2>Message sent.</h2><p>Thank you for getting in touch.</p><button className="textlink" onClick={startAnotherMessage}>Send another message <Arrow/></button></div>:
  <form onSubmit={submitMessage} aria-busy={submitState==="sending"}>
   <label>Name<input name="name" ref={nameRef} placeholder="Your name" required autoComplete="name" maxLength={80}/></label>
   <label>Email address<input name="email" type="email" placeholder="you@example.com" required autoComplete="email" maxLength={254}/></label>
   <label>Subject<select name="topic" value={selectedTopic} onChange={(event)=>setSelectedTopic(event.target.value as ContactTopic)}>
    {TOPICS.map(topic=><option key={topic.value} value={topic.value}>{topic.title}</option>)}
   </select></label>
   <label>Message<textarea rows={3} name="message" maxLength={5000} placeholder="How can we help?" required/></label>
   {requestError&&<p role="alert">{requestError}</p>}
   <button className="action" disabled={submitState==="sending"}>{submitState==="sending"?"Sending…":"Send message"} <Arrow/></button>
  </form>}
 </section></House>;
}
