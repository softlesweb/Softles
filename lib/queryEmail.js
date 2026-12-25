// The team's email for a new enquiry from the /book form. Table layout and
// inline styles so it renders the same in Gmail, Outlook and Apple Mail.

const BRAND = "#FF4D57";
const INK = "#111827";
const MUTE = "#6B7280";
const LINE = "#E5E7EB";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

/**
 * @param {object} lead
 * @param {string} lead.name
 * @param {string} lead.whatsappNumber  digits only, with country code
 * @param {string} lead.organization
 * @param {string} lead.message         the one-line query
 * @param {string} lead.notes           team-only detail, never sent on WhatsApp
 * @param {string} lead.source          where the enquiry came from
 * @param {boolean} lead.whatsappSent   whether the WhatsApp acknowledgement went out
 * @returns {{ subject: string, html: string, text: string }}
 */
export function queryEmail({ name, whatsappNumber, organization, message, notes, source, whatsappSent }) {
  const phone = `+${whatsappNumber}`;
  const waLink = `https://wa.me/${whatsappNumber}`;
  const telLink = `tel:${phone}`;
  const firstName = name.split(" ")[0];

  const subject = `New query: ${name}${organization ? ` (${organization})` : ""}, ${message}`;

  const status = whatsappSent
    ? { bg: "#ECFDF5", fg: "#065F46", text: "WhatsApp acknowledgement sent" }
    : { bg: "#FEF2F2", fg: "#991B1B", text: "WhatsApp acknowledgement not sent: follow up manually" };

  const detail = (label, value) => `
          <tr>
            <td style="padding:10px 0;border-top:1px solid ${LINE};width:120px;color:${MUTE};font-size:13px;vertical-align:top">${esc(label)}</td>
            <td style="padding:10px 0;border-top:1px solid ${LINE};color:${INK};font-size:14px;vertical-align:top">${value}</td>
          </tr>`;

  const button = (href, label, primary) =>
    `<a href="${esc(href)}" style="display:inline-block;padding:11px 20px;border-radius:999px;font-size:14px;font-weight:600;text-decoration:none;${
      primary ? `background:${BRAND};color:#ffffff` : `background:#ffffff;color:${INK};border:1px solid ${LINE}`
    }">${esc(label)}</a>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#F3F4F6">
  <div style="display:none;max-height:0;overflow:hidden">${esc(message)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F3F4F6">
    <tr><td align="center" style="padding:32px 16px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;font-family:${FONT}">
        <tr><td style="height:4px;background:${BRAND};font-size:0;line-height:0">&nbsp;</td></tr>
        <tr><td style="padding:28px 32px 0">
          <p style="margin:0;font-size:12px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:${BRAND}">New query</p>
          <h1 style="margin:8px 0 0;font-size:24px;line-height:1.3;color:${INK}">${esc(name)}${
            organization ? `<span style="color:${MUTE};font-weight:400"> · ${esc(organization)}</span>` : ""
          }</h1>
        </td></tr>
        <tr><td style="padding:20px 32px 0">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F9FAFB;border-left:3px solid ${BRAND};border-radius:8px">
            <tr><td style="padding:16px 18px">
              <p style="margin:0 0 6px;font-size:12px;color:${MUTE}">Query</p>
              <p style="margin:0;font-size:16px;line-height:1.5;color:${INK}">${esc(message)}</p>
            </td></tr>
          </table>
        </td></tr>
        ${
          notes
            ? `<tr><td style="padding:16px 32px 0">
          <p style="margin:0 0 6px;font-size:12px;color:${MUTE}">Notes <span style="color:#9CA3AF">(not sent on WhatsApp)</span></p>
          <p style="margin:0;font-size:14px;line-height:1.6;color:${INK};white-space:pre-wrap">${esc(notes)}</p>
        </td></tr>`
            : ""
        }
        <tr><td style="padding:24px 32px 0">
          ${button(waLink, `Reply to ${firstName} on WhatsApp`, true)}
          <span style="display:inline-block;width:8px"></span>
          ${button(telLink, "Call", false)}
        </td></tr>
        <tr><td style="padding:24px 32px 0">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${detail("WhatsApp", `<a href="${esc(waLink)}" style="color:${INK};text-decoration:none">${esc(phone)}</a>`)}
            ${detail("Organization", organization ? esc(organization) : `<span style="color:#9CA3AF">Not given</span>`)}
            ${detail("Source", esc(source))}
          </table>
        </td></tr>
        <tr><td style="padding:16px 32px 28px">
          <p style="margin:0;padding:10px 14px;border-radius:8px;background:${status.bg};color:${status.fg};font-size:13px">${esc(status.text)}</p>
        </td></tr>
      </table>
      <p style="margin:16px 0 0;font-family:${FONT};font-size:12px;color:#9CA3AF">Sent from the enquiry form on softles.in</p>
    </td></tr>
  </table>
</body>
</html>`;

  const text = [
    `New query: ${name}${organization ? ` (${organization})` : ""}`,
    "",
    `Query: ${message}`,
    ...(notes ? ["", "Notes (not sent on WhatsApp):", notes] : []),
    "",
    `WhatsApp: ${phone} (${waLink})`,
    `Organization: ${organization || "Not given"}`,
    `Source: ${source}`,
    "",
    status.text,
  ].join("\n");

  return { subject, html, text };
}

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
