// External object storage for canonical card art
// (Cloudflare R2 or any S3-compatible store), host-side
// only: this module is imported by the privileged handlers
// and the standalone server, never by action code, and the
// credentials come only from server-side environment
// variables — never committed to GitHub, never sent to the
// client. Unset = returns null and the caller keeps using
// the built-in blob storage, so nothing breaks.
//
// Env (R2 spellings, S3_* accepted as aliases):
//   R2_ACCOUNT_ID          (endpoint derived from it)
//   R2_ENDPOINT            (explicit endpoint, wins)
//   R2_ACCESS_KEY_ID
//   R2_SECRET_ACCESS_KEY
//   R2_BUCKET
//   R2_PUBLIC_BASE_URL     (public URL prefix for objects)

import { createHash, createHmac } from "node:crypto";

function env(...names: string[]): string {
  for (const name of names) {
    const v = process.env[name]?.trim();
    if (v) return v;
  }
  return "";
}

export function objectStorageConfigured(): boolean {
  return !!(
    (env("R2_ENDPOINT", "S3_ENDPOINT") || env("R2_ACCOUNT_ID")) &&
    env("R2_ACCESS_KEY_ID", "S3_ACCESS_KEY_ID") &&
    env("R2_SECRET_ACCESS_KEY", "S3_SECRET_ACCESS_KEY") &&
    env("R2_BUCKET", "S3_BUCKET") &&
    env("R2_PUBLIC_BASE_URL", "S3_PUBLIC_BASE_URL")
  );
}

function hmac(key: Buffer | string, data: string): Buffer {
  return createHmac("sha256", key).update(data).digest();
}

/**
 * PUTs one object with AWS SigV4 signing. Returns the
 * public URL, or null when storage is not configured or
 * the upload fails (caller falls back to blob storage).
 */
export async function putObjectStorage(
  key: string,
  bytes: Uint8Array,
  contentType: string,
): Promise<string | null> {
  if (!objectStorageConfigured()) return null;
  const endpoint =
    env("R2_ENDPOINT", "S3_ENDPOINT") ||
    `https://${env("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`;
  const accessKey = env("R2_ACCESS_KEY_ID", "S3_ACCESS_KEY_ID");
  const secretKey = env("R2_SECRET_ACCESS_KEY", "S3_SECRET_ACCESS_KEY");
  const bucket = env("R2_BUCKET", "S3_BUCKET");
  const publicBase = env("R2_PUBLIC_BASE_URL", "S3_PUBLIC_BASE_URL").replace(/\/+$/, "");
  const region = env("R2_REGION", "S3_REGION") || "auto";
  const host = new URL(endpoint).host;
  const path = `/${bucket}/${key.split("/").map(encodeURIComponent).join("/")}`;
  const now = new Date();
  const amzDate = now.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = createHash("sha256").update(bytes).digest("hex");
  const canonicalHeaders =
    `content-type:${contentType}\nhost:${host}\n` +
    `x-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`;
  const signedHeaders = "content-type;host;x-amz-content-sha256;x-amz-date";
  const canonicalRequest = [
    "PUT",
    path,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");
  const scope = `${dateStamp}/${region}/s3/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    scope,
    createHash("sha256").update(canonicalRequest).digest("hex"),
  ].join("\n");
  const kDate = hmac(`AWS4${secretKey}`, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, "s3");
  const kSigning = hmac(kService, "aws4_request");
  const signature = createHmac("sha256", kSigning).update(stringToSign).digest("hex");
  try {
    const res = await fetch(`${endpoint.replace(/\/+$/, "")}${path}`, {
      method: "PUT",
      headers: {
        authorization:
          `AWS4-HMAC-SHA256 Credential=${accessKey}/${scope}, ` +
          `SignedHeaders=${signedHeaders}, Signature=${signature}`,
        "content-type": contentType,
        "x-amz-content-sha256": payloadHash,
        "x-amz-date": amzDate,
      },
      body: bytes as unknown as string,
    });
    if (!res.ok) return null;
    return `${publicBase}/${key}`;
  } catch {
    return null;
  }
}
