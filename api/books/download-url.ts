import type { VercelRequest, VercelResponse } from "@vercel/node";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { requireUser, r2Client, sendError } from "../../server/backend.js";

export default async function handler(request: VercelRequest, response: VercelResponse) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "GET") return response.status(405).json({ error: "Method not allowed" });
  try {
    const user = await requireUser(request);
    const key = typeof request.query.key === "string" ? request.query.key : "";
    if (!key.startsWith(`users/${user.uid}/books/`) || !key.endsWith(".pdf")) {
      return response.status(403).json({ error: "You can only read your own private uploads" });
    }
    const command = new GetObjectCommand({ Bucket: process.env.R2_BUCKET_NAME, Key: key });
    const downloadUrl = await getSignedUrl(r2Client(), command, { expiresIn: 120 });
    return response.status(200).json({ downloadUrl, expiresIn: 120 });
  } catch (error) { return sendError(response, error); }
}
