import { NextResponse } from "next/server";
import { createPublicSupabaseClient } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/site";

const INDEXING_API = "https://indexing.googleapis.com/v3/urlNotifications:publish";

// Minimal JWT signing for Google service account auth — avoids a heavy dependency.
async function getAccessToken(credentials: GoogleServiceAccount): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const payload = {
    iss: credentials.client_email,
    scope: "https://www.googleapis.com/auth/indexing",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  };

  const encode = (obj: object) =>
    Buffer.from(JSON.stringify(obj)).toString("base64url");

  const signingInput = `${encode(header)}.${encode(payload)}`;

  // Import the RSA private key
  const pemBody = credentials.private_key
    .replace(/-----BEGIN PRIVATE KEY-----/, "")
    .replace(/-----END PRIVATE KEY-----/, "")
    .replace(/\s/g, "");
  const keyDer = Buffer.from(pemBody, "base64");

  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    keyDer,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    Buffer.from(signingInput)
  );

  const jwt = `${signingInput}.${Buffer.from(signature).toString("base64url")}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  if (!tokenRes.ok) {
    const err = await tokenRes.text();
    throw new Error(`OAuth token error: ${err}`);
  }

  const { access_token } = await tokenRes.json() as { access_token: string };
  return access_token;
}

interface GoogleServiceAccount {
  client_email: string;
  private_key: string;
}

export async function POST(req: Request) {
  // Simple bearer-token guard — set INDEXING_SECRET to any random string in Vercel
  const secret = process.env.INDEXING_SECRET;
  if (secret) {
    const auth = req.headers.get("authorization");
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const rawCreds = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!rawCreds) {
    return NextResponse.json({ error: "GOOGLE_SERVICE_ACCOUNT_JSON not set" }, { status: 500 });
  }

  let credentials: GoogleServiceAccount;
  try {
    credentials = JSON.parse(rawCreds) as GoogleServiceAccount;
  } catch {
    return NextResponse.json({ error: "Invalid service account JSON" }, { status: 500 });
  }

  // Fetch all product slugs
  const supabase = createPublicSupabaseClient();
  const { data, error } = await supabase
    .from("products")
    .select("slug")
    .in("status", ["active", "coming_soon"]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const urls = (data ?? []).map(
    (p: { slug: string }) => `${SITE_URL}/products/${p.slug}`
  );

  if (urls.length === 0) {
    return NextResponse.json({ message: "No products found", submitted: 0 });
  }

  // Get OAuth token once
  let token: string;
  try {
    token = await getAccessToken(credentials);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }

  // Submit each URL — Google Indexing API allows ~200 req/day per project
  const results: { url: string; status: number }[] = [];
  for (const url of urls) {
    const res = await fetch(INDEXING_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ url, type: "URL_UPDATED" }),
    });
    results.push({ url, status: res.status });
  }

  const ok = results.filter((r) => r.status === 200).length;
  const failed = results.filter((r) => r.status !== 200);

  return NextResponse.json({
    submitted: ok,
    failed: failed.length,
    failedUrls: failed,
    total: urls.length,
  });
}
