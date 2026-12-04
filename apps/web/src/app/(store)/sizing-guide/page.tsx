import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_WHATSAPP_LINK, SUPPORT_EMAIL } from "@/lib/supportConfig";
import { ADULT_SIZES, KIDS_SIZES, ADULT_FOOTWEAR, KIDS_FOOTWEAR } from "@/lib/sizeGuide";

export const metadata: Metadata = {
  title: "Sizing Guide — Women's, Men's & Children's Clothes | Nairobi",
  description: "Elite Style Co. sizing guide: women's, men's and children's size charts for clothing and footwear. Includes UK, EU and US conversions. Find your perfect fit before you buy.",
  alternates: { canonical: "/sizing-guide" },
};

const TH: React.CSSProperties = {
  background: "#f8f7f5",
  padding: "10px 16px",
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: ".28em",
  textTransform: "uppercase" as const,
  color: "#555",
  textAlign: "left" as const,
  borderBottom: "1px solid #e5e4df",
};

const TD: React.CSSProperties = {
  padding: "12px 16px",
  borderBottom: "1px solid #f0efe9",
  fontSize: 14,
  color: "#444",
};

function SizeTable({ rows }: { rows: typeof ADULT_SIZES }) {
  return (
    <div style={{ overflowX: "auto", borderRadius: 8, border: "1px solid #e5e4df", marginBottom: 40 }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={TH}>Size</th>
            <th style={TH}>Chest (cm)</th>
            <th style={TH}>Waist (cm)</th>
            <th style={TH}>Hips (cm)</th>
            <th style={TH}>Height fits (cm)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.size} style={{ transition: "background 0.1s" }}>
              <td style={{ ...TD, fontWeight: 700, color: "#171717", letterSpacing: ".06em" }}>{row.size}</td>
              <td style={TD}>{row.chest}</td>
              <td style={TD}>{row.waist}</td>
              <td style={TD}>{row.hips}</td>
              <td style={TD}>{row.height}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FootwearTable({ rows }: { rows: typeof ADULT_FOOTWEAR }) {
  return (
    <div style={{ overflowX: "auto", borderRadius: 8, border: "1px solid #e5e4df", marginBottom: 40 }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={TH}>EU</th>
            <th style={TH}>UK</th>
            <th style={TH}>Foot length (cm)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.eu} style={{ transition: "background 0.1s" }}>
              <td style={{ ...TD, fontWeight: 700, color: "#171717", letterSpacing: ".06em" }}>{row.eu}</td>
              <td style={TD}>{row.uk}</td>
              <td style={TD}>{row.cm}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SizingGuidePage() {
  return (
    <div className="min-h-screen bg-es-white">
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "80px 24px 100px" }}>
        <p style={{ fontFamily: "var(--font-inter)", fontSize: 11, letterSpacing: ".45em", textTransform: "uppercase", color: "var(--es-gold)", marginBottom: 16 }}>
          ELITE STYLE CO.
        </p>
        <h1 style={{ fontFamily: "var(--font-bodoni)", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, lineHeight: 1.1, color: "var(--es-ink)", marginBottom: 16 }}>
          Sizing Guide
        </h1>
        <p style={{ fontFamily: "var(--font-inter)", fontSize: 15, lineHeight: 1.7, color: "var(--es-mute)", marginBottom: 48, maxWidth: 560 }}>
          All measurements are body measurements in centimetres, not garment measurements. For the best fit, size up if you are between sizes.
        </p>

        {/* Adult sizes */}
        <h2 style={{ fontFamily: "var(--font-bodoni)", fontSize: 26, fontWeight: 700, color: "var(--es-ink)", marginBottom: 20 }}>
          Adults
        </h2>
        <SizeTable rows={ADULT_SIZES} />

        {/* Kids sizes */}
        <h2 style={{ fontFamily: "var(--font-bodoni)", fontSize: 26, fontWeight: 700, color: "var(--es-ink)", marginBottom: 20 }}>
          Children
        </h2>
        <SizeTable rows={KIDS_SIZES} />

        {/* Footwear */}
        <h2 style={{ fontFamily: "var(--font-bodoni)", fontSize: 26, fontWeight: 700, color: "var(--es-ink)", marginBottom: 8 }}>
          Footwear
        </h2>
        <p style={{ fontFamily: "var(--font-inter)", fontSize: 14, color: "var(--es-mute)", marginBottom: 20 }}>
          Measure your foot from heel to longest toe on a flat surface. Size up if between sizes.
        </p>
        <h3 style={{ fontFamily: "var(--font-inter)", fontSize: 11, letterSpacing: ".38em", textTransform: "uppercase", color: "var(--es-ink)", marginBottom: 16 }}>Adults</h3>
        <FootwearTable rows={ADULT_FOOTWEAR} />
        <h3 style={{ fontFamily: "var(--font-inter)", fontSize: 11, letterSpacing: ".38em", textTransform: "uppercase", color: "var(--es-ink)", marginBottom: 16 }}>Children</h3>
        <FootwearTable rows={KIDS_FOOTWEAR} />

        {/* Measuring tips */}
        <div style={{ background: "var(--es-paper)", padding: "28px 32px", marginBottom: 40 }}>
          <h3 style={{ fontFamily: "var(--font-inter)", fontSize: 11, letterSpacing: ".38em", textTransform: "uppercase", color: "var(--es-ink)", marginBottom: 20 }}>
            HOW TO MEASURE
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { label: "Chest", desc: "Measure around the fullest part of your chest, keeping the tape parallel to the floor." },
              { label: "Waist", desc: "Measure around your natural waist, the narrowest part of your torso, usually just above the belly button." },
              { label: "Hips", desc: "Measure around the fullest part of your hips and bottom, keeping the tape level." },
              { label: "Height", desc: "Stand against a wall without shoes. Measure from the floor to the top of your head." },
            ].map(({ label, desc }) => (
              <li key={label} style={{ display: "flex", gap: 16 }}>
                <span style={{ fontFamily: "var(--font-inter)", fontSize: 11, letterSpacing: ".22em", textTransform: "uppercase", color: "var(--es-ink)", fontWeight: 600, minWidth: 60, paddingTop: 2 }}>{label}</span>
                <span style={{ fontFamily: "var(--font-inter)", fontSize: 14, lineHeight: 1.6, color: "var(--es-mute)" }}>{desc}</span>
              </li>
            ))}
          </ul>
        </div>

        <p style={{ fontFamily: "var(--font-inter)", fontSize: 13, color: "var(--es-mute)", lineHeight: 1.65, marginBottom: 32 }}>
          Not sure? Our team is happy to help you find the right size. Reach us on{" "}
          <a href={SUPPORT_WHATSAPP_LINK} style={{ color: "var(--es-ink)" }}>WhatsApp</a> or at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: "var(--es-ink)" }}>{SUPPORT_EMAIL}</a>.
        </p>

        {/* UK / EU / US conversion */}
        <h2 style={{ fontFamily: "var(--font-bodoni)", fontSize: 26, fontWeight: 700, color: "var(--es-ink)", marginBottom: 12, marginTop: 16 }}>
          UK, EU & US Size Conversions
        </h2>
        <p style={{ fontFamily: "var(--font-inter)", fontSize: 14, color: "var(--es-mute)", marginBottom: 20, lineHeight: 1.65 }}>
          Our clothing is labelled in UK/EU sizes. Use this table to convert from your US size or international label.
        </p>
        <div style={{ overflowX: "auto", borderRadius: 8, border: "1px solid #e5e4df", marginBottom: 48 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["UK / Label", "EU", "US", "XS–3XL"].map((h) => (
                  <th key={h} style={TH}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["6",  "34", "2",  "XS"],
                ["8",  "36", "4",  "S"],
                ["10", "38", "6",  "S–M"],
                ["12", "40", "8",  "M"],
                ["14", "42", "10", "L"],
                ["16", "44", "12", "XL"],
                ["18", "46", "14", "2XL"],
                ["20", "48", "16", "3XL"],
              ].map(([uk, eu, us, label]) => (
                <tr key={uk}>
                  <td style={{ ...TD, fontWeight: 700, color: "#171717" }}>{uk}</td>
                  <td style={TD}>{eu}</td>
                  <td style={TD}>{us}</td>
                  <td style={TD}>{label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* FAQ */}
        <h2 style={{ fontFamily: "var(--font-bodoni)", fontSize: 26, fontWeight: 700, color: "var(--es-ink)", marginBottom: 24 }}>
          Common Size Questions
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 48 }}>
          {[
            {
              q: "What size should I buy if I am between sizes?",
              a: "Size up. Our garments are tailored close to body measurements, so the larger size will give you a more comfortable fit without looking baggy.",
            },
            {
              q: "Do Elite Style Co. sizes run small or large?",
              a: "Our sizes follow standard UK sizing. If you are usually a UK 12, order a UK 12. For structured blazers and tailored cuts, we recommend sizing up one if you have broader shoulders.",
            },
            {
              q: "What size is M in Kenya / in cm?",
              a: "A Medium (M) in our range corresponds to UK size 10–12, with a chest of 88–92 cm, waist of 70–74 cm and hips of 94–98 cm.",
            },
            {
              q: "Can I exchange if the size is wrong?",
              a: "Yes — free size exchanges within 14 days. Drop the item at our Stanbank House store in Nairobi CBD or start a return request online.",
            },
            {
              q: "Do you stock plus sizes?",
              a: "Yes. Our plus-size range goes up to 3XL (UK 20). Browse the plus-size thrift collection or filter by size on the main shop.",
            },
          ].map(({ q, a }) => (
            <div key={q}>
              <h3 style={{ fontFamily: "var(--font-inter)", fontSize: 15, fontWeight: 700, color: "var(--es-ink)", marginBottom: 8 }}>{q}</h3>
              <p style={{ fontFamily: "var(--font-inter)", fontSize: 14, color: "var(--es-mute)", lineHeight: 1.7 }}>{a}</p>
            </div>
          ))}
        </div>

        <Link href="/products" style={{ fontFamily: "var(--font-inter)", fontSize: 11, letterSpacing: ".34em", textTransform: "uppercase", color: "var(--es-ink)", borderBottom: "1px solid var(--es-ink)", paddingBottom: 2, textDecoration: "none" }}>
          Shop the Collection →
        </Link>
      </div>
    </div>
  );
}
