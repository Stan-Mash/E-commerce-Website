import type { MetadataRoute } from "next";
import { createPublicSupabaseClient } from "@/lib/supabase/server";
import { SITE_URL as BASE } from "@/lib/site";

const STATIC_PATHS = [
  "", "/products", "/woman", "/man", "/children",
  "/journal", "/atelier", "/sizing-guide", "/returns",
  "/legal", "/contact",
  "/thrifted", "/thrifted/plus-size", "/thrifted/standard",
  "/style-finder",
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((p) => ({
    url: `${BASE}${p}`,
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.6,
  }));

  let productEntries: MetadataRoute.Sitemap = [];
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    try {
      const supabase = createPublicSupabaseClient();
      const { data } = await supabase
        .from("products")
        .select("slug, updated_at")
        .in("status", ["active", "coming_soon"]);
      productEntries = (data ?? []).map((p: { slug: string; updated_at: string | null }) => ({
        url: `${BASE}/products/${p.slug}`,
        lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      }));
    } catch {
      // Supabase unavailable at build — ship the static sitemap.
    }
  }

  return [...staticEntries, ...productEntries];
}
