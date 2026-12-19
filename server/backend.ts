import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { S3Client } from "@aws-sdk/client-s3";

export function firebaseAdmin() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_JSON");
  const serviceAccount = JSON.parse(raw);
  const app = getApps()[0] ?? initializeApp({
    credential: cert(serviceAccount),
    projectId: serviceAccount.project_id,
  });
  return getAuth(app);
}

export async function requireUser(request: { headers: Record<string, string | string[] | undefined> }) {
  const authorization = request.headers.authorization;
  const match = typeof authorization === "string" ? authorization.match(/^Bearer\s+(.+)$/i) : null;
  if (!match) throw Object.assign(new Error("Sign in required"), { status: 401 });
  try { return await firebaseAdmin().verifyIdToken(match[1]); }
  catch { throw Object.assign(new Error("Invalid or expired session"), { status: 401 }); }
}

export function r2Client() {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) {
    throw new Error("R2 server environment variables are not configured");
  }
  return new S3Client({
    region: "auto",
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
  });
}

export function sendError(response: { status(code: number): any; json(body: unknown): any }, error: unknown) {
  const status = typeof error === "object" && error && "status" in error ? Number(error.status) : 500;
  if (status >= 500) console.error("API request failed", error);
  return response.status(status).json({ error: status >= 500 ? "Server configuration error" : (error as Error).message });
}
