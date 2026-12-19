import type { VercelRequest, VercelResponse } from "@vercel/node";
import { randomUUID } from "node:crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { requireUser, r2Client, sendError } from "../../server/backend.js";

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default async function handler(request: VercelRequest, response: VercelResponse) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") return response.status(405).json({ error: "Method not allowed" });
  try {
    const user = await requireUser(request);
    if (!user.email_verified) return response.status(403).json({ error: "Verify your email before uploading" });
    const { fileName, contentType, size } = request.body ?? {};
    if (contentType !== "application/pdf") return response.status(415).json({ error: "Only PDF uploads are enabled for now" });
    if (!Number.isSafeInteger(size) || size < 1 || size > MAX_FILE_SIZE) return response.status(413).json({ error: "PDF must be 1 byte to 50 MB" });
    const safeName = typeof fileName === "string" ? fileName.replace(/[\\/\0]/g, "_").slice(0, 120) : "book.pdf";
    const key = `users/${user.uid}/books/${randomUUID()}.pdf`;
    const command = new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: key,
      ContentType: "application/pdf",
      Metadata: { originalname: encodeURIComponent(safeName) },
    });
    const uploadUrl = await getSignedUrl(r2Client(), command, { expiresIn: 60 });
    return response.status(200).json({ uploadUrl, objectKey: key, expiresIn: 60, maxBytes: MAX_FILE_SIZE });
  } catch (error) { return sendError(response, error); }
}
