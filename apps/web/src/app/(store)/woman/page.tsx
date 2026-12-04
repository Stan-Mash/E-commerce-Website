import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ElitePlate } from "@/components/es/ElitePlate";
import { Breadcrumb } from "@/components/product/ProductBreadcrumb";
import { formatKES } from "@/lib/utils";
import { createPublicSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Women's Fashion Nairobi | Dresses, Blazers & Co-ords | Elite Style Co.",
  description:
    "Shop women's fashion online in Nairobi — tailored dresses, blazers, co-ords, skirts & sets. KES pricing, M-Pesa checkout, 24-hour delivery across Kenya.",
  alternates: { canonical: "/woman" },
};

interface ProductRow {
  id: string;
  name: string;
  slug: string;
  base_price: number;
  compare_price: number | null;
  category: string;
  product_images: { url: string; alt: string | null; sort_order: number }[];
  skus: { size: string; stock_quantity: number }[];
}

const GRADIENTS = [
  "from-[#eeece8] to-[#c9b3a030]",
  "from-[#e6e0d8] to-[#d4b88030]",
  "from-[#dce8e0] to-[#8fbfaa30]",
  "from-[#e8e0d0] to-[#c9a96120]",
  "from-[#dde0e8] to-[#7a8fbf30]",
  "from-[#e8ddd8] to-[#bf9a8f30]",
];

async function getWomenProducts(): Promise<ProductRow[]> {
  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from("products")
      .select(
        `id, name, slug, base_price, compare_price, category,
         product_images(url, alt, sort_order),
         skus(size, stock_quantity)`
      )
      .eq("status", "active")
      .in("category", ["women", "Woman", "WOMAN"])
      .order("created_at", { ascending: true });

    if (error || !data) return [];
    return data as unknown as ProductRow[];
  } catch {
    return [];
  }
}

export const revalidate = 60;

export default async function WomanPage() {
  const products = await getWomenProducts();

  return (
    <div className="min-h-screen bg-es-paper">
      {/* Editorial hero */}
      <div className="relative w-full" style={{ height: "60vh" }}>
        <ElitePlate kind="woman" tone="smoke" className="absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p
            className="mb-4 text-[11px] tracking-[.48em] uppercase"
            style={{ color: "#c9a961" }}
          >
            ELITE STYLE CO.
          </p>
          <h1
            className="mb-8 text-5xl sm:text-7xl font-bold leading-none text-white"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            The Woman
          </h1>
          <Link
            href="/products?category=Woman"
            className="es-btn-plum px-8 py-3 text-[11px] tracking-[.38em] uppercase"
          >
            Shop the Edit
          </Link>
        </div>
      </div>

      {/* Product section */}
      <div className="mx-auto w-full max-w-[1200px] px-6 py-10 sm:px-16 sm:py-20">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Woman" }]} />
        <header className="mt-6 mb-10">
          <p className="mb-3 text-[11px] tracking-[.48em] uppercase text-es-gold">
            WOMENSWEAR
          </p>
          <h2
            className="text-4xl sm:text-5xl font-bold leading-none tracking-tight text-es-ink"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            THE WOMAN&apos;S EDIT
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-es-mute" style={{ fontFamily: "var(--font-cormorant)", fontSize: 18 }}>
            Women&apos;s fashion for Nairobi — tailored dresses, blazers, co-ords, skirts and sets designed to move with you. New arrivals every week. KES pricing, M-Pesa checkout, 24-hour delivery across Kenya.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Dresses", "Blazers", "Co-ords", "Skirts", "Sets", "Tops", "Bags", "Shoes"].map((cat) => (
              <span
                key={cat}
                className="text-[10px] tracking-[.3em] uppercase border border-es-ink/20 px-3 py-1.5 text-es-mute"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {cat}
              </span>
            ))}
          </div>
        </header>

        {products.length === 0 ? (
          <p className="text-es-mute text-sm tracking-[.25em] uppercase">
            New arrivals coming soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {products.map((product, index) => {
              const sortedImages = [...(product.product_images ?? [])].sort(
                (a, b) => a.sort_order - b.sort_order
              );
              const primaryImage = sortedImages[0];
              const sizeCount = [...new Set(product.skus.map((s) => s.size))].length;
              const hasCompare =
                product.compare_price && product.compare_price > product.base_price;
              const gradient = GRADIENTS[index % GRADIENTS.length];
              const stock = product.skus.reduce((sum, s) => sum + (s.stock_quantity ?? 0), 0);
              const soldOut = stock <= 0;
              const lowStock = stock > 0 && stock <= 5;

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group block"
                  aria-label={`View ${product.name}`}
                >
                  <div className="relative w-full overflow-hidden bg-es-bone mb-3">
                    <div style={{ paddingBottom: "125%" }} />
                    {(soldOut || lowStock) && (
                      <span
                        className="absolute top-2.5 left-2.5 z-10 text-white text-[9px] font-extrabold uppercase tracking-wide px-2 py-1"
                        style={{ background: soldOut ? "#555" : "#c0392b" }}
                      >
                        {soldOut ? "Sold out" : `Only ${stock} left`}
                      </span>
                    )}
                    {primaryImage ? (
                      <Image
                        src={primaryImage.url}
                        alt={primaryImage.alt ?? product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${gradient} transition-transform duration-500 group-hover:scale-[1.03]`}
                      />
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <p className="text-[10px] tracking-[.4em] uppercase text-es-mute">
                      Woman
                    </p>
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className="text-xl font-bold leading-tight text-es-ink"
                        style={{ fontFamily: "var(--font-bodoni)" }}
                      >
                        {product.name}
                      </p>
                      {sizeCount > 0 && (
                        <span className="mt-1 shrink-0 text-[10px] tracking-[.34em] uppercase text-es-mute whitespace-nowrap">
                          {sizeCount} {sizeCount === 1 ? "SIZE" : "SIZES"}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-sm tracking-[.28em] text-es-ink">
                        {formatKES(product.base_price)}
                      </span>
                      {hasCompare && (
                        <span className="text-sm tracking-[.28em] text-es-mute line-through">
                          {formatKES(product.compare_price!)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
        {/* SEO content block */}
        <div className="mt-20 pt-10 border-t border-es-bone">
          <h3
            className="text-2xl font-bold text-es-ink mb-4"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            Women&apos;s Fashion Online in Nairobi
          </h3>
          <div className="grid sm:grid-cols-2 gap-8 text-sm leading-relaxed text-es-mute" style={{ fontFamily: "var(--font-inter)" }}>
            <div>
              <p className="mb-3">
                Elite Style Co. stocks women&apos;s clothing across every occasion — from tailored blazers and co-ord sets for the office, to casual dresses and statement bags for the weekend. All pieces are priced in KES with M-Pesa checkout.
              </p>
              <p>
                Based at Shop 35, Stanbank House, Moi Avenue in Nairobi CBD, we offer same-day pickup and 24-hour delivery across Nairobi and nationwide shipping throughout Kenya.
              </p>
            </div>
            <div>
              <p className="mb-3">
                Our womenswear collection includes sizes XS–3XL. Not sure of your size? Our{" "}
                <a href="/sizing-guide" className="text-es-ink underline underline-offset-2">sizing guide</a>{" "}
                has detailed charts for clothing and footwear.
              </p>
              <p>
                New women&apos;s styles arrive weekly. Browse the full collection or shop by category — dresses, blazers, skirts, tops, bags and shoes — all with free returns within 14 days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
