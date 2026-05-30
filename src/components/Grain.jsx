import React from 'react';

function Grain({ setActiveSection }) {
  return (
    <div id="grain" className="section active">
      <h2>🌾 Grain — The Most Critical Concept in Fact Table Design</h2>

  <div className="justify">
    <strong>What is Grain?</strong> The grain of a fact table defines <em>exactly what one row represents</em>. It is the most important design decision in OLAP modelling. If the grain is wrong, your entire model is wrong. You must define grain before you pick measures or dimensions.
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">🌾</span> What is Grain? — Simple Explanation</div>
    <p>Imagine a fact table as a spreadsheet. Grain answers: <strong>"What does each row represent?"</strong></p>
    <div className="grid2">
      <div className="warn-box">
        <strong>Wrong grain thinking:</strong><br />
        "Let me store one row per order" — but then what if an order has 5 products? You lose product-level detail. You cannot answer "how many units of Product X were sold?"
      </div>
      <div className="success-box">
        <strong>Correct grain thinking:</strong><br />
        "One row per order line item" — each product in each order is one row. If order 101 has 3 products, there are 3 rows. Now you can slice by product AND by order.
      </div>
    </div>
  </div>

  <div className="grain-card">
    <h4>📊 Fact_Sales — Grain: One row per order line item</h4>
    <p><strong>Why this grain?</strong> We chose order line item level because:</p>
    <ul style={{paddingLeft: "20px", color: "var(--text2)", fontSize: "0.88rem", marginTop: "8px"}}>
      <li>Analysts need to ask "which product sold most?" → needs product-level rows</li>
      <li>Analysts need to ask "what was the revenue per order?" → can aggregate line items per order_id</li>
      <li>Order-level grain would hide product details; product-level grain answers both questions</li>
      <li>This is the atomic grain — you cannot go more detailed than one line item per product per order</li>
    </ul>
    <div className="tbl-wrap" style={{marginTop: "12px"}}>
      <table>
        <thead><tr><th>order_id</th><th>item_id</th><th>product</th><th>qty</th><th>line_total</th><th>← 1 row = this grain</th></tr></thead>
        <tbody>
          <tr><td>1001</td><td>1</td><td>iPhone 15</td><td>2</td><td>159,998</td><td style={{color: "var(--green)"}}>✓ Row 1</td></tr>
          <tr><td>1001</td><td>2</td><td>AirPods</td><td>1</td><td>19,999</td><td style={{color: "var(--green)"}}>✓ Row 2 (same order!)</td></tr>
          <tr><td>1001</td><td>3</td><td>Case</td><td>1</td><td>1,499</td><td style={{color: "var(--green)"}}>✓ Row 3 (same order!)</td></tr>
          <tr><td>1002</td><td>4</td><td>Samsung TV</td><td>1</td><td>45,000</td><td style={{color: "var(--green)"}}>✓ Row 4 (different order)</td></tr>
        </tbody>
      </table>
    </div>
    <div className="justify" style={{marginTop: "12px"}}>
      <strong>Use:</strong> SUM(line_total) → total revenue | GROUP BY product_sk → product sales | GROUP BY order_id → order total | GROUP BY date_sk, month_name → monthly trend
    </div>
  </div>

  <div className="grain-card">
    <h4>💳 Fact_Payments — Grain: One row per payment transaction</h4>
    <p><strong>Why this grain?</strong></p>
    <ul style={{paddingLeft: "20px", color: "var(--text2)", fontSize: "0.88rem", marginTop: "8px"}}>
      <li>An order can have split payments (partial, then remaining) — each payment is a separate event</li>
      <li>One order can have one payment → 1 row. But if partial payment is applied, 2 rows for same order.</li>
      <li>Payment amount, method, and status are what we measure — these are per payment event, not per product</li>
    </ul>
  </div>

  <div className="grain-card">
    <h4>🚚 Fact_Shipments — Grain: One row per shipment</h4>
    <p><strong>Why this grain?</strong></p>
    <ul style={{paddingLeft: "20px", color: "var(--text2)", fontSize: "0.88rem", marginTop: "8px"}}>
      <li>Each order typically has one shipment. But some orders are split-shipped → multiple shipments per order</li>
      <li>Measures are at shipment level: ship_cost, delivery_days, is_on_time</li>
      <li>We link to ship_date and delivery_date (two date_sks — role-playing dimension)</li>
    </ul>
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">📏</span> Grain Selection Guide</div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Question</th><th>Answer → Grain</th></tr></thead>
        <tbody>
          <tr><td>What is the most atomic business event?</td><td>Order line item for sales; payment transaction for payments</td></tr>
          <tr><td>Can two events have the same grain?</td><td>No — if yes, your grain is too high. Go lower.</td></tr>
          <tr><td>Does every row have the same set of dimensions?</td><td>Yes — if not, your grain is inconsistent</td></tr>
          <tr><td>Can all measures be recorded at this grain?</td><td>Yes — qty, price, discount all apply to line items</td></tr>
          <tr><td>Does the business need to analyze at a lower level?</td><td>No — if yes, wrong grain. Go lower.</td></tr>
        </tbody>
      </table>
    </div>
  </div>
    </div>
  );
}

export default Grain;
