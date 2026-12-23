import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "n0zxn110",
  dataset: "production",
  apiVersion: "2026-06-22",
  useCdn: true,
});