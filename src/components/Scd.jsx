import React from 'react';

function Scd({ setActiveSection }) {
  return (
    <div id="scd" className="section active">
      <h2>🕐 Slowly Changing Dimensions (SCD)</h2>

  <div className="justify">
    <strong>What is SCD?</strong> Master data changes over time — a customer moves cities, a product changes price, an employee gets promoted. SCD defines <em>how we handle these changes</em> in our dimension tables. The question is: do we keep history or just overwrite?
  </div>

  <div className="grid3">
    <div className="card">
      <div className="card-title"><span className="scd0">SCD Type 0</span> — Fixed / Ignore</div>
      <p>Dimension attributes that <strong>never change</strong>. Once loaded, never updated.</p>
      <div className="success-box" style={{marginTop: "10px"}}>
        <strong>Examples:</strong> Date dimension (a date never changes), Category ID, original registration date
      </div>
      <p>No extra columns needed. Simple insert once.</p>
    </div>
    <div className="card">
      <div className="card-title"><span className="scd1">SCD Type 1</span> — Overwrite</div>
      <p>When attribute changes, just <strong>update the existing row</strong>. No history kept.</p>
      <div className="warn-box" style={{marginTop: "10px"}}>
        <strong>Examples:</strong> Customer phone number correction, Employee email update, Supplier contact name
      </div>
      <p>Simple UPDATE statement. Old value is lost forever.</p>
    </div>
    <div className="card">
      <div className="card-title"><span className="scd2">SCD Type 2</span> — Track History</div>
      <p>When attribute changes, <strong>insert a new row</strong>. Old row kept with expiry date. Both rows exist.</p>
      <div className="justify" style={{marginTop: "10px", fontSize: "0.82rem"}}>
        <strong>Examples:</strong> Customer moves city (need to know city at time of purchase), Product price change (what was the price when this order was placed?)
      </div>
    </div>
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">📋</span> SCD Assignment for Each Dimension</div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Dimension</th><th>SCD Type</th><th>Why</th><th>Changing Attributes</th></tr></thead>
        <tbody>
          <tr><td>Dim_Customer</td><td><span className="scd2">Type 2</span></td><td>Customers move cities, change segments. To correctly attribute past sales to the city/segment at time of purchase, we track history. "John lived in Mumbai when he bought in Jan 2023, moved to Delhi in June 2023. Jan sale → Mumbai, Dec sale → Delhi."</td><td>city, state, segment, loyalty_tier</td></tr>
          <tr><td>Dim_Product</td><td><span className="scd2">Type 2</span></td><td>Product prices change. If a product was ₹1000 in Jan and ₹1200 in Dec, we need to know what price was active when an order was placed.</td><td>unit_price, cost_price, status</td></tr>
          <tr><td>Dim_Employee</td><td><span className="scd1">Type 1</span></td><td>Employee role/department changes are corrections — we only care about current assignment. Historical role analysis is not a business requirement.</td><td>role, department, salary</td></tr>
          <tr><td>Dim_Supplier</td><td><span className="scd1">Type 1</span></td><td>Supplier contact/phone changes are corrections. No need to track old contact names.</td><td>contact_name, phone, rating</td></tr>
          <tr><td>Dim_Geography</td><td><span className="scd1">Type 1</span></td><td>Region boundaries rarely change. If they do, a simple update is enough — no historical analysis needed at geo level.</td><td>zone, currency</td></tr>
          <tr><td>Dim_Category</td><td><span className="scd0">Type 0</span></td><td>Categories are reference data — rarely added, never renamed. Historical tracking not needed.</td><td>None</td></tr>
          <tr><td>Dim_Date</td><td><span className="scd0">Type 0</span></td><td>Dates never change. 2024-07-15 is always Monday, always Q3, always July. No updates ever.</td><td>None</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">🔄</span> SCD Type 2 — Full Example with Data</div>
    <p>Scenario: Customer 101 (John) lived in Mumbai. In June 2024, moved to Delhi.</p>
    <div className="tbl-wrap" style={{marginTop: "10px"}}>
      <table>
        <thead><tr><th>customer_sk</th><th>customer_nk</th><th>full_name</th><th>city</th><th>effective_start</th><th>effective_end</th><th>is_current</th></tr></thead>
        <tbody>
          <tr>
            <td className="sk">1001</td><td>101</td><td>John Kumar</td><td style={{color: "var(--orange)"}}>Mumbai</td>
            <td>2022-01-15</td><td style={{color: "var(--red)"}}>2024-06-01</td><td>❌ false</td>
          </tr>
          <tr style={{background: "rgba(16,185,129,0.05)"}}>
            <td className="sk">2847</td><td>101</td><td>John Kumar</td><td style={{color: "var(--green)"}}>Delhi</td>
            <td>2024-06-02</td><td style={{color: "var(--green)"}}>NULL</td><td>✅ true</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div className="justify" style={{marginTop: "10px"}}>
      <strong>Now in Fact_Sales:</strong> Orders placed before June 2024 → customer_sk = 1001 (Mumbai). Orders after June 2024 → customer_sk = 2847 (Delhi). The fact table preserves the correct historical city even though John's "current" city is Delhi.
    </div>
    <pre style={{marginTop: "10px"}}>-- SCD Type 2 ETL Logic
-- Step 1: Check if customer record changed
-- Step 2: If changed → UPDATE old row (set effective_end = today - 1, is_current = false)
-- Step 3: INSERT new row (new SK, new values, effective_start = today, is_current = true)

-- Detect changes:
SELECT c.customer_id
FROM silver.customers c
JOIN gold.dim_customer d ON c.customer_id = d.customer_nk AND d.is_current = TRUE
WHERE c.city != d.city OR c.segment != d.segment;  -- attribute change detected!</pre>
  </div>
    </div>
  );
}

export default Scd;
