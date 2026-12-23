import { Resend } from "resend";
import { normalizeWhatsAppNumber, sendQueryAcknowledgement } from "@/lib/sandeshSetu";

// Quick-query pop-up (header button, /query link, QR code).
// 1. Sends the person a WhatsApp acknowledgement through SandeshSetu.
// 2. Emails the lead to the team (with whether the WhatsApp went out).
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
  const message = clean(body.message, 2000);
  const source = clean(body.source, 100) || "Quick query pop-up";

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

  const rows = [
    ["Name", name],
    ["WhatsApp", `+${whatsappNumber}`],
    ["Organization", organization || "—"],
    ["Source", source],
    ["WhatsApp reply", wa.success ? "Sent via SandeshSetu" : "Not sent, follow up manually"],
  ];

  const html = `
    <h2 style="margin:0 0 12px">New query: ${escapeHtml(name)}</h2>
    <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:4px 12px 4px 0;color:#666"><strong>${escapeHtml(k)}</strong></td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`
        )
        .join("")}
    </table>
    <p style="margin-top:16px"><strong>Query:</strong></p>
    <p style="white-space:pre-wrap;font-family:sans-serif;font-size:14px">${escapeHtml(message)}</p>
  `;

  try {
    const { error } = await resend.emails.send({
      from,
      to: [to],
      subject: `New query — ${source}: ${name}${organization ? ` (${organization})` : ""}`,
      html,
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

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
