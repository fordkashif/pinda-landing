import { NextResponse } from "next/server";

type Enquiry = {
  name?: unknown;
  biz?: unknown;
  phone?: unknown;
  email?: unknown;
  type?: unknown;
  products?: unknown;
  qty?: unknown;
  note?: unknown;
  website?: unknown; // honeypot
};

const PRODUCTS = ["Raw peanuts", "Raw cashews", "Roasted and flavoured", "Mixed nuts"];

const clean = (v: unknown, max = 200) =>
  typeof v === "string" ? v.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Enquiry;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Something went wrong. Try again." }, { status: 400 });
  }

  // Bots fill the hidden field. Pretend it worked.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const biz = clean(body.biz, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const type = clean(body.type, 40);
  const qty = clean(body.qty, 40);
  const note = clean(body.note, 1000);
  const products = Array.isArray(body.products)
    ? body.products.filter((p): p is string => typeof p === "string" && PRODUCTS.includes(p))
    : [];

  if (!name) return NextResponse.json({ error: "add your name first" }, { status: 400 });
  if (!phone && !email)
    return NextResponse.json({ error: "add a phone or email so we can reach you" }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ error: "that email doesn't look right" }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO || "info@pindafoods.com";
  const from = process.env.ENQUIRY_FROM || "Pinda Foods <orders@pindafoods.com>";
  if (!key) {
    // Not set up yet: the page falls back to opening the visitor's email app.
    return NextResponse.json({ error: "email not configured" }, { status: 503 });
  }

  const text = [
    `Name: ${name}`,
    `Business: ${biz || "-"}`,
    `Phone / WhatsApp: ${phone || "-"}`,
    `Email: ${email || "-"}`,
    `For: ${type || "-"}`,
    `Interested in: ${products.join(", ") || "-"}`,
    `Quantity: ${qty || "-"}`,
    `Notes: ${note || "-"}`,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email || undefined,
      subject: `Pinda order slip from ${name}${biz ? ` (${biz})` : ""}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "could not send" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
