import React from 'react';

function Design({ setActiveSection }) {
  return (
    <div id="design" className="section active">
      <h2>🎯 OLAP Design Decisions — What Goes Where & Why</h2>

  <div className="justify">
    <strong>Core Rule of OLAP Design:</strong> Ask yourself — "Is this column something I <em>filter/slice by</em> or something I <em>measure/aggregate</em>?"
    <ul style={{marginTop: "8px", paddingLeft: "20px", color: "var(--text2)"}}>
      <li>If you <strong>filter, group, or describe</strong> → it goes in a <strong>Dimension</strong></li>
      <li>If you <strong>sum, count, average, or calculate</strong> → it goes in a <strong>Fact</strong></li>
    </ul>
  </div>

  <div className="grid2">
    <div className="card">
      <div className="card-title" style={{color: "var(--accent2)"}}>📐 What is a DIMENSION table?</div>
      <p>A dimension describes the <em>who, what, where, when, why</em> of a business event.</p>
      <div className="success-box">
        <strong>Examples:</strong> Who bought? → Dim_Customer | What was bought? → Dim_Product | When? → Dim_Date | Where shipped? → Dim_Geography
      </div>
      <p>Dimensions have <strong>descriptive attributes</strong> (text, codes, names). They are <strong>relatively stable</strong>. They are <strong>denormalized</strong> in star schema (we flatten lookups into them).</p>
    </div>
    <div className="card">
      <div className="card-title" style={{color: "var(--gold)"}}>📊 What is a FACT table?</div>
      <p>A fact table records a <em>business event</em> with measurable numbers and links to all dimensions.</p>
      <div className="warn-box">
        <strong>Examples:</strong> A sale happened → Fact_Sales | A payment made → Fact_Payments | A shipment sent → Fact_Shipments
      </div>
      <p>Facts have <strong>numeric measures</strong> (amounts, quantities, costs) and <strong>foreign keys</strong> to every dimension. They are the <em>center</em> of the star.</p>
    </div>
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">🗺️</span> Source → OLAP Mapping Decisions</div>
    <div className="tbl-wrap">
      <table>
        <thead><tr>
          <th>Source Table</th><th>Table Type</th><th>Goes To (OLAP)</th><th>Why</th>
        </tr></thead>
        <tbody>
          <tr><td className="pk">customers</td><td>Master</td><td><span className="tag tag-dim">Dim_Customer</span></td><td>Describes WHO bought. Slice orders by customer segment, city, gender.</td></tr>
          <tr><td className="pk">products</td><td>Master</td><td><span className="tag tag-dim">Dim_Product</span></td><td>Describes WHAT was sold. Category, brand, price tier all come here.</td></tr>
          <tr><td className="pk">employees</td><td>Master</td><td><span className="tag tag-dim">Dim_Employee</span></td><td>Describes WHO handled the order. Useful for sales rep performance reports.</td></tr>
          <tr><td className="pk">suppliers</td><td>Master</td><td><span className="tag tag-dim">Dim_Supplier</span></td><td>Describes WHO supplied the product. Useful for procurement analysis.</td></tr>
          <tr><td className="pk">categories</td><td>Lookup</td><td><span className="tag tag-dim">Dim_Category</span> + flattened into Dim_Product</td><td>Category hierarchy (parent/child) is a dimension. Also denormalized into Dim_Product for direct slicing.</td></tr>
          <tr><td className="pk">regions</td><td>Lookup</td><td><span className="tag tag-dim">Dim_Geography</span></td><td>Geographic hierarchy. Merged with customer city/state data to give full geo drill-down.</td></tr>
          <tr><td className="pk">orders</td><td>Transaction</td><td><span className="tag tag-fact">Fact_Sales</span> (partial) + <span className="tag tag-fact">Fact_Payments</span> (partial)</td><td>Order header provides date, channel, discount — measures. Not a dimension itself.</td></tr>
          <tr><td className="pk">order_items</td><td>Transaction</td><td><span className="tag tag-fact">Fact_Sales</span> (primary source)</td><td>Line-level grain. qty, unit_price, discount, line_total are the core measures of sales fact.</td></tr>
          <tr><td className="pk">payments</td><td>Transaction</td><td><span className="tag tag-fact">Fact_Payments</span></td><td>Payment events have their own grain (one payment per order). Amount, method, status are measures.</td></tr>
          <tr><td className="pk">shipments</td><td>Transaction</td><td><span className="tag tag-fact">Fact_Shipments</span></td><td>Shipment events. ship_cost is the measure. Delivery days derived. Linked to geo and date dims.</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">🔑</span> Surrogate Key — What, Why, How</div>
    <div className="justify">
      <strong>What is a Surrogate Key (SK)?</strong> A surrogate key is a system-generated integer (1, 2, 3...) that uniquely identifies a row in a dimension table. It has <em>no business meaning</em> — it's purely technical.
    </div>
    <div className="warn-box">
      <strong>Why not use the natural key from OLTP (like customer_id)?</strong><br />
      1. Natural keys can change (e.g., a customer merges accounts — same person, new ID)<br />
      2. Natural keys from multiple source systems can clash (two systems both have customer_id = 101)<br />
      3. SK enables SCD Type 2 — when a customer moves cities, we add a NEW row with a new SK for the same customer_id, preserving history<br />
      4. Integer SKs are faster to JOIN than string natural keys
    </div>
    <div className="success-box">
      <strong>How it is generated:</strong> In SQL: <code>ROW_NUMBER() OVER (ORDER BY customer_id)</code> or <code>IDENTITY(1,1)</code>. In Python/Spark: monotonically_increasing_id(). Always starts from 1, no gaps ideally.
    </div>
    <pre>{`-- Example: Adding Surrogate Key
SELECT
  ROW_NUMBER() OVER (ORDER BY customer_id) AS customer_sk,  -- surrogate key
  customer_id,   -- natural key (kept for traceability)
  first_name,
  last_name,
  ...
FROM silver.customers`}</pre>
  </div>
    </div>
  );
}

export default Design;
