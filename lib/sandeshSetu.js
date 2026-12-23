// SandeshSetu (formerly Wavelo) WhatsApp client — server-only.
// Mirrors the helper in softlesweb/library (src/lib/sendWhatsappMessage.ts):
// a template is sent by executing a SandeshSetu campaign for one recipient.
//
// Env:
//   SANDESHSETU_API_KEY   Bearer key from SandeshSetu (WAVELO_API_KEY also accepted)
//   SANDESHSETU_API_URL   optional, defaults to https://sandesh-setu.tech
//   SANDESHSETU_QUERY_CAMPAIGN_ID  campaign that holds the "thanks for your query" template

const DEFAULT_BASE_URL = "https://sandesh-setu.tech";

/**
 * SandeshSetu expects digits only (no "+"). 10-digit numbers are treated as
 * Indian mobile numbers and get the 91 country code; a leading 0 is dropped.
 */
export function normalizeWhatsAppNumber(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

/** Runs a SandeshSetu campaign (one approved template) for a single number. */
export async function executeCampaign({ campaignId, to, bodyVars = [], headerVars = [] }) {
  const apiKey = (process.env.SANDESHSETU_API_KEY || process.env.WAVELO_API_KEY || "").trim();
  const cleanCampaignId = (campaignId || "").trim();
  const baseUrl = (
    process.env.SANDESHSETU_API_URL ||
    process.env.WAVELO_API_URL ||
    DEFAULT_BASE_URL
  ).replace(/\/+$/, "");

  if (!apiKey || !cleanCampaignId) {
    return { success: false, error: "SandeshSetu API key or campaign ID is not configured." };
  }

  try {
    const response = await fetch(`${baseUrl}/api/whatsapp/campaigns/execute`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ campaignId: cleanCampaignId, to, bodyVars, headerVars }),
      cache: "no-store",
    });

    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    if (!response.ok || (typeof data === "object" && data && !data.success)) {
      return { success: false, status: response.status, error: data };
    }
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : String(error) };
  }
}

/**
 * WhatsApp rejects template variables that contain newlines, tabs or runs of
 * spaces, so flatten the text to one line and cap its length (cut at a word).
 */
export function toTemplateVar(text, max = 120) {
  let value = String(text || "").replace(/\s+/g, " ").trim();
  if (value.length > max) {
    const cut = value.slice(0, max);
    value = `${cut.slice(0, cut.lastIndexOf(" ") > max * 0.6 ? cut.lastIndexOf(" ") : max).trim()}…`;
  }
  return value;
}

/**
 * Sends the "we got your query" template to the person who submitted it.
 * Template (gurjar_mahotsav_query_ack):
 *   {{1}} = their name
 *   {{2}} = their query, in "We've noted your interest in {{2}}."
 */
export async function sendQueryAcknowledgement({ phone, name, query }) {
  const to = normalizeWhatsAppNumber(phone);
  if (!to) return { success: false, error: "Invalid WhatsApp number" };
  // The template adds its own full stop after {{2}}, so drop trailing punctuation.
  const interest = toTemplateVar(query).replace(/[\s.!?,;:]+$/, "") || "our services";
  return executeCampaign({
    campaignId: process.env.SANDESHSETU_QUERY_CAMPAIGN_ID,
    to,
    bodyVars: [toTemplateVar(name, 60), interest],
  });
}
