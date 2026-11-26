"use client";

import type { Metadata } from "next";
import { useState } from "react";

// Note: metadata export doesn't work in "use client" files.
// SEO is handled via robots noindex below.

const PROMPT_TEMPLATE = `Write an SEO product description for a fashion item sold by Elite Style Co., an online clothing store based in Nairobi, Kenya.

Product details:
- Name: [PRODUCT NAME]
- Category: [e.g. Women's dress / Men's jacket / Children's outfit / Bag / Accessory]
- Material: [e.g. 100% cotton / polyester blend / leather]
- Key features: [e.g. flared sleeves, zip closure, adjustable strap]
- Occasion: [e.g. casual, office, party, everyday]
- Available sizes: [e.g. S, M, L, XL / One Size / UK 6-16]

Write the description in this format:
1. First sentence: mention the product name and what makes it stand out
2. Middle: describe the material, fit, and occasions it suits
3. End with: "Available for delivery across Kenya. Order now and receive it within 24 hours in Nairobi."

Rules:
- 120 to 180 words
- Do not use em dashes
- Do not use words like "elevate", "effortless", "timeless", "versatile" — these are overused
- Write naturally, the way a knowledgeable friend would describe it
- Include words people in Kenya would search for (e.g. "Nairobi fashion", "Kenya online shopping", the specific product type)
- Do not start with "Introducing" or "Discover"`;

export default function SEODescriptionsGuidePage() {
  const [copied, setCopied] = useState(false);

  function copyPrompt() {
    navigator.clipboard.writeText(PROMPT_TEMPLATE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch(() => {
      // fallback: select the textarea
      const el = document.getElementById("prompt-text") as HTMLTextAreaElement | null;
      if (el) { el.select(); document.execCommand("copy"); setCopied(true); setTimeout(() => setCopied(false), 2500); }
    });
  }

  return (
    <div style={{ background: "#FAFAF8", minHeight: "100vh", paddingTop: 48, paddingBottom: 80 }}>
      <style>{`
        .sg-wrap { max-width: 700px; margin: 0 auto; padding: 0 20px; display: flex; flex-direction: column; gap: 32px; }
        .sg-card { background: #fff; border: 1px solid #E8E4DD; border-radius: 10px; padding: 24px; }
        .sg-eyebrow { font-family: var(--font-inter), system-ui, sans-serif; font-size: 11px; letter-spacing: 0.35em; text-transform: uppercase; color: #B8912A; margin-bottom: 10px; text-align: center; }
        .sg-title { font-family: var(--font-bodoni), Georgia, serif; font-size: clamp(26px, 5vw, 38px); font-weight: 400; color: #1A1612; text-align: center; margin-bottom: 12px; line-height: 1.2; }
        .sg-sub { font-family: var(--font-inter), system-ui, sans-serif; color: #7A7268; font-size: 15px; text-align: center; max-width: 500px; margin: 0 auto; }
        .sg-step-header { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 20px; }
        .sg-num { width: 32px; height: 32px; min-width: 32px; border-radius: 50%; background: #5C2D5E; color: #fff; font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: center; margin-top: 2px; font-family: var(--font-inter), system-ui, sans-serif; }
        .sg-step-title { font-family: var(--font-inter), system-ui, sans-serif; font-size: 17px; font-weight: 600; color: #1A1612; }
        .sg-step-desc { font-family: var(--font-inter), system-ui, sans-serif; color: #7A7268; font-size: 14px; margin-top: 4px; }
        .sg-label { font-family: var(--font-inter), system-ui, sans-serif; font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; color: #7A7268; margin-bottom: 10px; font-weight: 600; }
        .sg-prompt-box { background: #F5F2EE; border: 1px solid #DDD9D1; border-radius: 8px; padding: 18px 20px; font-family: var(--font-inter), system-ui, sans-serif; font-size: 13.5px; line-height: 1.75; color: #2A2420; white-space: pre-wrap; word-break: break-word; }
        .sg-prompt-box mark { background: #FFF0C0; color: #1A1612; border-radius: 2px; padding: 0 2px; font-weight: 500; }
        .sg-copy-btn { display: flex; align-items: center; gap: 8px; margin-top: 14px; padding: 10px 20px; background: #5C2D5E; color: #fff; border: none; border-radius: 5px; font-family: var(--font-inter), system-ui, sans-serif; font-size: 13px; font-weight: 600; letter-spacing: 0.05em; cursor: pointer; transition: background 0.15s; }
        .sg-copy-btn:hover { background: #7A3D7D; }
        .sg-copy-btn.done { background: #2D6B4A; }
        .sg-hint { font-family: var(--font-inter), system-ui, sans-serif; font-size: 12px; color: #7A7268; margin-top: 8px; }
        .sg-checklist { display: flex; flex-direction: column; gap: 10px; }
        .sg-check { display: flex; align-items: flex-start; gap: 12px; padding: 13px 16px; border-radius: 7px; font-size: 14px; font-family: var(--font-inter), system-ui, sans-serif; color: #1A1612; background: #F5F2EE; border: 1px solid #E8E4DD; line-height: 1.5; }
        .sg-check-icon { font-size: 15px; min-width: 20px; margin-top: 1px; }
        .sg-check strong { font-weight: 600; display: block; margin-bottom: 2px; color: #1A1612; }
        .sg-check em { color: #7A7268; font-style: normal; font-size: 13px; }
        .sg-compare { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        @media (max-width: 540px) { .sg-compare { grid-template-columns: 1fr; } }
        .sg-ex { border-radius: 8px; padding: 16px 18px; font-family: var(--font-inter), system-ui, sans-serif; font-size: 13.5px; line-height: 1.65; }
        .sg-ex.bad { background: #FDEAEA; border: 1px solid #E8B4B4; color: #3A1A1A; }
        .sg-ex.good { background: #EAF4EE; border: 1px solid #A8D4B8; color: #0E2B1A; }
        .sg-ex-label { font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; font-weight: 700; margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }
        .sg-ex.bad .sg-ex-label { color: #9B2626; }
        .sg-ex.good .sg-ex-label { color: #2D6B4A; }
        .sg-word-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
        .sg-word { font-family: var(--font-inter), system-ui, sans-serif; font-size: 12px; padding: 4px 10px; border-radius: 20px; font-weight: 500; }
        .sg-word.avoid { background: #FDEAEA; color: #9B2626; }
        .sg-word.use { background: #EAF4EE; color: #2D6B4A; }
        .sg-warn { background: #FFF4DC; border: 1px solid #B8912A; border-radius: 8px; padding: 16px 20px; font-size: 14px; color: #7A5000; font-family: var(--font-inter), system-ui, sans-serif; line-height: 1.6; }
        .sg-warn strong { font-weight: 600; display: block; margin-bottom: 4px; }
        .sg-textarea { position: absolute; left: -9999px; opacity: 0; }
      `}</style>

      <textarea id="prompt-text" className="sg-textarea" readOnly value={PROMPT_TEMPLATE} />

      <div className="sg-wrap">

        {/* Header */}
        <header>
          <p className="sg-eyebrow">Elite Style Co. — Admin Guide</p>
          <h1 className="sg-title">Writing SEO Product Descriptions with Gemini</h1>
          <p className="sg-sub">How to get descriptions from Gemini that actually help customers find your products on Google.</p>
        </header>

        {/* Why it matters */}
        <div className="sg-card">
          <div className="sg-step-header">
            <div className="sg-num" style={{ background: "#B8912A" }}>!</div>
            <div>
              <div className="sg-step-title">Why the description matters for Google</div>
              <div className="sg-step-desc">When someone searches "women&apos;s dresses Nairobi" or "leather bag Kenya online", Google reads your product descriptions to decide whether your products should appear. A generic description written for any store anywhere gets ignored. A specific description written for Kenya shoppers gets found.</div>
            </div>
          </div>
        </div>

        {/* The prompt */}
        <div className="sg-card">
          <div className="sg-step-header">
            <div className="sg-num">1</div>
            <div>
              <div className="sg-step-title">Use this prompt in Gemini — every time</div>
              <div className="sg-step-desc">Copy this prompt, fill in the highlighted parts for your product, then paste it into Gemini.</div>
            </div>
          </div>

          <div className="sg-label">Gemini Prompt — copy and fill in the brackets</div>
          <div className="sg-prompt-box">
            {`Write an SEO product description for a fashion item sold by Elite Style Co., an online clothing store based in Nairobi, Kenya.\n\nProduct details:\n- Name: `}<mark>[PRODUCT NAME]</mark>{`\n- Category: `}<mark>[e.g. Women's dress / Men's jacket / Children's outfit / Bag]</mark>{`\n- Material: `}<mark>[e.g. 100% cotton / polyester blend / genuine leather]</mark>{`\n- Key features: `}<mark>[e.g. flared sleeves, zip closure, adjustable strap]</mark>{`\n- Occasion: `}<mark>[e.g. casual, office, party, everyday]</mark>{`\n- Available sizes: `}<mark>[e.g. S, M, L, XL / One Size / UK 6-16]</mark>{`\n\nWrite the description in this format:\n1. First sentence: mention the product name and what makes it stand out\n2. Middle: describe the material, fit, and occasions it suits\n3. End with: "Available for delivery across Kenya. Order now and receive it within 24 hours in Nairobi."\n\nRules:\n- 120 to 180 words\n- Do not use em dashes\n- Do not use words like "elevate", "effortless", "timeless", "versatile"\n- Write naturally, the way a knowledgeable friend would describe it\n- Include words people in Kenya would search for\n- Do not start with "Introducing" or "Discover"`}
          </div>

          <button
            className={`sg-copy-btn${copied ? " done" : ""}`}
            onClick={copyPrompt}
          >
            {copied ? "✓ Copied" : "Copy Prompt"}
          </button>
          <div className="sg-hint">After copying, open Gemini, paste this prompt, fill in your product details, and press Enter.</div>
        </div>

        {/* Checklist */}
        <div className="sg-card">
          <div className="sg-step-header">
            <div className="sg-num">2</div>
            <div>
              <div className="sg-step-title">Check these 5 things before pasting into the admin panel</div>
              <div className="sg-step-desc">Read the description Gemini gives you and confirm each item below before saving.</div>
            </div>
          </div>
          <div className="sg-checklist">
            <div className="sg-check">
              <span className="sg-check-icon">📍</span>
              <div>
                <strong>Kenya or Nairobi is mentioned</strong>
                <em>Google matches local searches to local descriptions. If the word Kenya or Nairobi does not appear, add it yourself.</em>
              </div>
            </div>
            <div className="sg-check">
              <span className="sg-check-icon">👗</span>
              <div>
                <strong>The product name appears in the first sentence</strong>
                <em>Google gives extra weight to words that appear early. The product name must be in the first line, not buried at the end.</em>
              </div>
            </div>
            <div className="sg-check">
              <span className="sg-check-icon">📏</span>
              <div>
                <strong>Between 120 and 200 words</strong>
                <em>Too short means not enough keywords. Too long and customers stop reading. Count the words if you are not sure.</em>
              </div>
            </div>
            <div className="sg-check">
              <span className="sg-check-icon">🚫</span>
              <div>
                <strong>No overused AI words</strong>
                <em>Search for these words and delete them if they appear: elevate, effortless, timeless, versatile, impeccable, chic, curated, crafted for.</em>
              </div>
            </div>
            <div className="sg-check">
              <span className="sg-check-icon">🚚</span>
              <div>
                <strong>Ends with the delivery line</strong>
                <em>"Available for delivery across Kenya. Order now and receive it within 24 hours in Nairobi." — this line alone adds two strong local keywords.</em>
              </div>
            </div>
          </div>
        </div>

        {/* Good vs bad example */}
        <div className="sg-card">
          <div className="sg-step-header">
            <div className="sg-num">3</div>
            <div>
              <div className="sg-step-title">What a bad description looks like vs a good one</div>
              <div className="sg-step-desc">Both written by AI. Only one will help the product get found on Google.</div>
            </div>
          </div>

          <div className="sg-compare">
            <div className="sg-ex bad">
              <div className="sg-ex-label">✗ Bad — generic AI output</div>
              Elevate your wardrobe with this timeless piece. Crafted with impeccable attention to detail, this versatile bag effortlessly transitions from day to night. Its chic design and premium materials make it a must-have for any fashion-forward woman. Add it to your collection today and experience the difference.
              <div style={{ marginTop: 12, fontSize: 12, color: "#9B2626", fontWeight: 500 }}>Problems: no product name, no Kenya, no material, no size, full of banned words, no delivery mention.</div>
            </div>
            <div className="sg-ex good">
              <div className="sg-ex-label">✓ Good — SEO-ready</div>
              The Classic Quilted Chain Crossbody Bag is a compact, structured bag made from soft vegan leather with a quilted finish. The gold-tone chain strap sits comfortably on the shoulder or can be tucked away to carry as a clutch. It fits your phone, cards, and essentials — perfect for evenings out, work meetings, or weekend errands in Nairobi. One Size fits all. Available for delivery across Kenya. Order now and receive it within 24 hours in Nairobi.
              <div style={{ marginTop: 12, fontSize: 12, color: "#2D6B4A", fontWeight: 500 }}>What works: product name first, material named, occasion named, Kenya twice, delivery line included.</div>
            </div>
          </div>
        </div>

        {/* Word list */}
        <div className="sg-card">
          <div className="sg-label">Words to avoid — delete these if Gemini uses them</div>
          <div className="sg-word-list">
            {["elevate","effortless","timeless","versatile","impeccable","chic","curated","crafted for","step into","embrace","discover","introducing","game-changer","wardrobe staple","must-have"].map(w => (
              <span key={w} className="sg-word avoid">{w}</span>
            ))}
          </div>

          <div className="sg-label" style={{ marginTop: 20 }}>Words to include — Gemini should use these</div>
          <div className="sg-word-list">
            {["Nairobi","Kenya","online shopping Kenya","delivery Kenya","24-hour delivery","M-Pesa","fashion Kenya","Nairobi fashion","women's clothing Kenya","men's fashion Nairobi"].map(w => (
              <span key={w} className="sg-word use">{w}</span>
            ))}
          </div>
        </div>

        {/* Warning */}
        <div className="sg-warn">
          <strong>Do not paste Gemini&apos;s response directly without reading it first.</strong>
          Gemini sometimes adds an em-dash, uses a banned word, or forgets the Kenya delivery line. Reading it takes 30 seconds and makes a real difference to how often your products appear in Google search results.
        </div>

      </div>
    </div>
  );
}
