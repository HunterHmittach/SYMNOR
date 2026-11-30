import { NextResponse } from "next/server";
import { Resend } from "resend";

const TOPICS = new Set(["General", "Orders", "Press & partnerships"]);

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Please send valid form data." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { success: false, error: "Please send valid form data." },
      { status: 400 },
    );
  }

  const values = body as Record<string, unknown>;
  if (
    typeof values.name !== "string" ||
    typeof values.email !== "string" ||
    typeof values.message !== "string"
  ) {
    return NextResponse.json(
      { success: false, error: "Please complete your name, email address and message." },
      { status: 400 },
    );
  }

  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const topic = typeof values.topic === "string" ? values.topic : "General";

  if (
    !name ||
    name.length > 80 ||
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+$/.test(email) ||
    !message ||
    message.length > 5000 ||
    !TOPICS.has(topic)
  ) {
    return NextResponse.json(
      { success: false, error: "Please check your name, email address, topic and message." },
      { status: 400 },
    );
  }

  const idempotencyKey = req.headers.get("Idempotency-Key")?.trim();
  if (idempotencyKey && idempotencyKey.length > 256) {
    return NextResponse.json(
      { success: false, error: "Please refresh the page and submit your message again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("SYMNOR contact form is missing RESEND_API_KEY.");
    return NextResponse.json(
      { success: false, error: "The contact form is temporarily unavailable. Please email symnorofficial@gmail.com." },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send(
      {
        from: process.env.CONTACT_FROM_EMAIL?.trim() || "SYMNOR <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL?.trim() || "symnorofficial@gmail.com",
        replyTo: email,
        subject: `SYMNOR — ${topic}`,
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
      },
      idempotencyKey ? { idempotencyKey } : undefined,
    );

    if (error || !data?.id) {
      console.error("SYMNOR contact email was rejected.", error?.name);
      return NextResponse.json(
        { success: false, error: "Your message could not be submitted. Please try again or email symnorofficial@gmail.com." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    console.error("SYMNOR contact email request failed.");
    return NextResponse.json(
      { success: false, error: "We could not confirm your submission. Please try again or email symnorofficial@gmail.com." },
      { status: 502 },
    );
  }
}



