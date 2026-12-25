import { Resend } from "resend";
import { normalizeWhatsAppNumber, sendQueryAcknowledgement } from "@/lib/sandeshSetu";
import { queryEmail } from "@/lib/queryEmail";

// The enquiry form on /book (header and menu "Send a Query" buttons).
// 1. Sends the person a WhatsApp acknowledgement through SandeshSetu, quoting
//    their one-line query. Notes are never sent on WhatsApp.
// 2. Emails the lead, notes included, to the team (with whether the WhatsApp went out).
// The request succeeds when the team email is sent; a WhatsApp failure is
// logged and reported but never loses the lead.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = clean(body.name, 100);
  const phone = clean(body.phone, 30);
  const organization = clean(body.organization, 150);
  const message = clean(body.message, 120).replace(/\s+/g, " ");
  const notes = clean(body.notes, 2000);
  const source = clean(body.source, 100) || "Book page";

  // Honeypot: real people never fill the hidden "website" field.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  if (!name || !phone || !message) {
    return Response.json(
      { error: "Please add your name, WhatsApp number and query." },
      { status: 400 }
    );
  }
  const whatsappNumber = normalizeWhatsAppNumber(phone);
  if (!whatsappNumber) {
    return Response.json(
      { error: "Please enter a valid WhatsApp number, with country code if outside India." },
      { status: 400 }
    );
  }

  const wa = await sendQueryAcknowledgement({ phone: whatsappNumber, name, query: message });
  if (!wa.success) console.error("SandeshSetu send failed:", wa.status, wa.error);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return Response.json({ error: "Email is not configured." }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  const to = process.env.CONTACT_TO_EMAIL || "softlesweb@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "SoftLes Website <onboarding@resend.dev>";

  const email = queryEmail({
    name,
    whatsappNumber,
    organization,
    message,
    notes,
    source,
    whatsappSent: wa.success,
  });

  try {
    const { error } = await resend.emails.send({
      from,
      to: [to],
      subject: email.subject,
      html: email.html,
      text: email.text,
    });
    if (error) {
      console.error("Resend error:", error);
      // The person already has our WhatsApp reply, so the lead isn't lost.
      if (wa.success) return Response.json({ ok: true, whatsapp: true });
      return Response.json({ error: "Failed to send. Please try again." }, { status: 502 });
    }
  } catch (e) {
    console.error("Resend exception:", e);
    if (wa.success) return Response.json({ ok: true, whatsapp: true });
    return Response.json({ error: "Failed to send. Please try again." }, { status: 500 });
  }

  return Response.json({ ok: true, whatsapp: wa.success });
}

function clean(value, max) {
  return String(value ?? "").trim().slice(0, max);
}
