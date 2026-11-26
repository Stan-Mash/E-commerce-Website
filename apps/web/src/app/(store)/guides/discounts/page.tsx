import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Apply Discounts | Elite Style Co.",
  robots: { index: false },
};

export default function DiscountGuidePage() {
  return (
    <div style={{ background: "#FAFAF8", minHeight: "100vh", paddingTop: 48, paddingBottom: 80 }}>
      <style>{`
        .dg-wrap { max-width: 680px; margin: 0 auto; padding: 0 20px; display: flex; flex-direction: column; gap: 32px; }
        .dg-card { background: #fff; border: 1px solid #E8E4DD; border-radius: 10px; padding: 24px; }
        .dg-eyebrow { font-family: var(--font-inter), system-ui, sans-serif; font-size: 11px; letter-spacing: 0.35em; text-transform: uppercase; color: #B8912A; margin-bottom: 10px; text-align: center; }
        .dg-title { font-family: var(--font-bodoni), Georgia, serif; font-size: clamp(28px, 5vw, 40px); font-weight: 400; color: #1A1612; text-align: center; margin-bottom: 12px; }
        .dg-sub { font-family: var(--font-inter), system-ui, sans-serif; color: #7A7268; font-size: 15px; text-align: center; max-width: 480px; margin: 0 auto; }
        .dg-step-header { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 20px; }
        .dg-num { width: 32px; height: 32px; min-width: 32px; border-radius: 50%; background: #5C2D5E; color: #fff; font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: center; margin-top: 2px; font-family: var(--font-inter), system-ui, sans-serif; }
        .dg-step-title { font-family: var(--font-inter), system-ui, sans-serif; font-size: 17px; font-weight: 600; color: #1A1612; }
        .dg-step-desc { font-family: var(--font-inter), system-ui, sans-serif; color: #7A7268; font-size: 14px; margin-top: 4px; }
        .dg-nav { font-family: var(--font-inter), system-ui, sans-serif; text-align: center; font-size: 13px; color: #7A7268; padding: 10px 16px; background: #FAFAF8; border: 1px solid #E8E4DD; border-radius: 7px; }
        .dg-nav code { background: #fff; border: 1px solid #E8E4DD; border-radius: 3px; padding: 1px 6px; font-size: 12px; color: #5C2D5E; }
        .dg-mockup { background: #FAFAF8; border: 1px solid #E8E4DD; border-radius: 8px; padding: 16px 20px; margin-top: 16px; }
        .dg-field-label { font-family: var(--font-inter), system-ui, sans-serif; font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; color: #7A7268; margin-bottom: 8px; }
        .dg-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 480px) { .dg-field-row { grid-template-columns: 1fr; } }
        .dg-field-box { border: 1.5px solid #E8E4DD; border-radius: 5px; padding: 10px 12px; font-size: 15px; background: #fff; color: #1A1612; font-family: var(--font-inter), system-ui, sans-serif; }
        .dg-field-box.hl { border-color: #5C2D5E; }
        .dg-hint { font-family: var(--font-inter), system-ui, sans-serif; font-size: 12px; color: #7A7268; margin-top: 6px; }
        .dg-hint.plum { color: #5C2D5E; }
        .dg-preview { background: #FAFAF8; border: 1px solid #E8E4DD; border-radius: 8px; padding: 20px; margin-top: 16px; display: flex; align-items: center; gap: 20px; }
        .dg-img-box { width: 72px; min-width: 72px; height: 90px; background: #E8E4DD; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-family: var(--font-inter), system-ui, sans-serif; color: #7A7268; font-size: 11px; text-align: center; }
        .dg-pname { font-family: var(--font-inter), system-ui, sans-serif; font-size: 14px; font-weight: 500; color: #1A1612; margin-bottom: 6px; }
        .dg-price-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .dg-sale { font-family: var(--font-inter), system-ui, sans-serif; font-size: 15px; font-weight: 600; color: #1A1612; }
        .dg-orig { font-family: var(--font-inter), system-ui, sans-serif; font-size: 13px; color: #7A7268; text-decoration: line-through; }
        .dg-badge { font-family: var(--font-inter), system-ui, sans-serif; font-size: 11px; font-weight: 600; background: #5C2D5E; color: #fff; padding: 2px 7px; border-radius: 3px; }
        .dg-example { background: #EAF4EE; border: 1px solid #2D6B4A; border-radius: 8px; padding: 18px 20px; margin-top: 16px; }
        .dg-ex-label { font-family: var(--font-inter), system-ui, sans-serif; font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; color: #2D6B4A; margin-bottom: 8px; font-weight: 600; }
        .dg-ex-row { display: grid; grid-template-columns: auto 1fr; gap: 6px 14px; font-size: 14px; color: #1A1612; align-items: baseline; font-family: var(--font-inter), system-ui, sans-serif; }
        .dg-ex-key { color: #7A7268; font-size: 13px; }
        .dg-scenario-list { display: flex; flex-direction: column; gap: 10px; margin-top: 4px; }
        .dg-scenario { display: flex; align-items: flex-start; gap: 12px; padding: 14px 16px; border-radius: 7px; font-size: 14px; line-height: 1.5; font-family: var(--font-inter), system-ui, sans-serif; }
        .dg-scenario.yes { background: #EAF4EE; color: #2D6B4A; }
        .dg-scenario.no  { background: #FDEAEA; color: #9B2626; }
        .dg-s-icon { font-size: 16px; margin-top: 1px; min-width: 20px; }
        .dg-s-strong { display: block; font-weight: 600; margin-bottom: 2px; }
        .dg-table { width: 100%; border-collapse: collapse; font-size: 14px; font-family: var(--font-inter), system-ui, sans-serif; }
        .dg-table th { font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; color: #7A7268; padding: 8px 12px; text-align: left; border-bottom: 1px solid #E8E4DD; font-weight: 600; }
        .dg-table td { padding: 12px; border-bottom: 1px solid #E8E4DD; color: #1A1612; vertical-align: top; }
        .dg-table tr:last-child td { border-bottom: none; }
        .dg-tag { display: inline-block; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 3px; }
        .dg-tag.yes { background: #EAF4EE; color: #2D6B4A; }
        .dg-tag.no  { background: #FDEAEA; color: #9B2626; }
        .dg-warn { background: #FFF4DC; border: 1px solid #B8912A; border-radius: 8px; padding: 16px 20px; font-size: 14px; color: #7A5000; font-family: var(--font-inter), system-ui, sans-serif; }
        .dg-section-label { font-family: var(--font-inter), system-ui, sans-serif; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; color: #7A7268; margin-bottom: 12px; }
      `}</style>

      <div className="dg-wrap">

        {/* Header */}
        <header>
          <p className="dg-eyebrow">Elite Style Co. — Admin Guide</p>
          <h1 className="dg-title">How to Sell at a Discount</h1>
          <p className="dg-sub">When to use it, how to set it up, and what customers see on the website.</p>
        </header>

        {/* Step 1 */}
        <div className="dg-card">
          <div className="dg-step-header">
            <div className="dg-num">1</div>
            <div>
              <div className="dg-step-title">Open the product and find the Pricing section</div>
              <div className="dg-step-desc">Go to Admin panel, then Products, then click Edit on the product you want to discount.</div>
            </div>
          </div>
          <div className="dg-nav">
            <code>Admin</code> → <code>Products</code> → <code>Edit</code> → scroll to <strong>Pricing</strong> on the right side
          </div>
          <div className="dg-mockup">
            <div className="dg-field-label">Pricing</div>
            <div className="dg-field-row">
              <div>
                <div className="dg-hint" style={{ marginBottom: 6 }}>Selling Price (KES)</div>
                <div className="dg-field-box">1000</div>
                <div className="dg-hint">What the customer actually pays.</div>
              </div>
              <div>
                <div className="dg-hint" style={{ marginBottom: 6 }}>Original Price &nbsp;<span style={{ opacity: 0.6 }}>(optional)</span></div>
                <div className="dg-field-box hl">1200</div>
                <div className="dg-hint plum">This shows as a strikethrough. Only fill it in if you are offering a discount.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="dg-card">
          <div className="dg-step-header">
            <div className="dg-num">2</div>
            <div>
              <div className="dg-step-title">What the customer sees on the website</div>
              <div className="dg-step-desc">As soon as you save, the product card updates automatically.</div>
            </div>
          </div>
          <div className="dg-preview">
            <div className="dg-img-box">bag<br />photo</div>
            <div>
              <div className="dg-pname">Classic Croc-Embossed Chain Shoulder Bag</div>
              <div className="dg-price-row">
                <span className="dg-sale">Ksh 1,000</span>
                <span className="dg-orig">Ksh 1,200</span>
                <span className="dg-badge">17% off</span>
              </div>
              <div className="dg-hint" style={{ marginTop: 8 }}>The percentage is calculated automatically. You only enter the two prices.</div>
            </div>
          </div>
          <div className="dg-example">
            <div className="dg-ex-label">Real example — the shoulder bag</div>
            <div className="dg-ex-row">
              <span className="dg-ex-key">Original Price field:</span>
              <span>1200 &nbsp;<span style={{ opacity: 0.6 }}>(what it was worth)</span></span>
              <span className="dg-ex-key">Selling Price field:</span>
              <span>1000 &nbsp;<span style={{ opacity: 0.6 }}>(reduced because it arrived spoiled)</span></span>
              <span className="dg-ex-key">Customer sees:</span>
              <span><span style={{ textDecoration: "line-through", color: "#7A7268" }}>Ksh 1,200</span> &nbsp;<strong>Ksh 1,000</strong> &nbsp;17% off</span>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="dg-card">
          <div className="dg-step-header">
            <div className="dg-num">3</div>
            <div>
              <div className="dg-step-title">When to use the Original Price field</div>
              <div className="dg-step-desc">Use it when the item is worth more than you are charging. Leave it empty otherwise.</div>
            </div>
          </div>
          <div className="dg-scenario-list">
            <div className="dg-scenario yes">
              <span className="dg-s-icon">✓</span>
              <div>
                <span className="dg-s-strong">Item arrived damaged or spoiled</span>
                Charge less, but show the original price so the customer understands the value. Add a note in the description: &ldquo;Minor imperfection — price reduced.&rdquo;
              </div>
            </div>
            <div className="dg-scenario yes">
              <span className="dg-s-icon">✓</span>
              <div>
                <span className="dg-s-strong">Clearance — selling old stock</span>
                Put the original price in the Original Price field, and the reduced price in Selling Price. This tells the customer it was more expensive before.
              </div>
            </div>
            <div className="dg-scenario yes">
              <span className="dg-s-icon">✓</span>
              <div>
                <span className="dg-s-strong">Seasonal promotion (Black Friday, end of season)</span>
                Set Original Price to the normal price, lower the Selling Price for the duration. When the sale ends, clear the Original Price field.
              </div>
            </div>
            <div className="dg-scenario no">
              <span className="dg-s-icon">✗</span>
              <div>
                <span className="dg-s-strong">One customer asked for a lower price</span>
                Never change the product price for one person. That changes it for everyone on the website. Handle private deals offline via M-Pesa and settle directly.
              </div>
            </div>
            <div className="dg-scenario no">
              <span className="dg-s-icon">✗</span>
              <div>
                <span className="dg-s-strong">Original Price same as or lower than Selling Price</span>
                If Original Price is lower, nothing shows. The strikethrough only appears when the original is higher. Leave it empty if there is no discount.
              </div>
            </div>
          </div>
        </div>

        {/* Summary table */}
        <div className="dg-card">
          <p className="dg-section-label">Quick reference</p>
          <div style={{ overflowX: "auto" }}>
            <table className="dg-table">
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Selling Price</th>
                  <th>Original Price</th>
                  <th>Shows discount?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Normal sale, no discount</td>
                  <td>1200</td>
                  <td><em style={{ color: "#7A7268" }}>Leave empty</em></td>
                  <td><span className="dg-tag no">No</span></td>
                </tr>
                <tr>
                  <td>Damaged / spoiled item</td>
                  <td>1000</td>
                  <td>1200</td>
                  <td><span className="dg-tag yes">Yes — 17% off</span></td>
                </tr>
                <tr>
                  <td>Clearance sale</td>
                  <td>800</td>
                  <td>1500</td>
                  <td><span className="dg-tag yes">Yes — 47% off</span></td>
                </tr>
                <tr>
                  <td>Promo — sale ends Friday</td>
                  <td>900</td>
                  <td>1200</td>
                  <td><span className="dg-tag yes">Yes — 25% off</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Warning */}
        <div className="dg-warn">
          <strong>Remember to remove the discount when the sale ends.</strong> When a promotion is over, go back to the product, clear the Original Price field, and save. The strikethrough disappears and the price goes back to normal. If you forget, customers will keep seeing a discount that no longer applies.
        </div>

      </div>
    </div>
  );
}
