import React from 'react';

function Joins({ setActiveSection }) {
  return (
    <div id="joins" className="section active">
      <h2>🤝 Join Conditions — How Tables Are Related</h2>

  <div className="justify">
    <strong>Why do we join?</strong> In OLAP, Facts hold only surrogate keys (integers). To get meaningful data (customer name, product name, date details), we JOIN the fact to its dimensions using the surrogate key. Every relationship is always: <code>Fact.xxx_sk = Dim_xxx.xxx_sk</code> — always LEFT JOIN so we don't lose fact rows even if a dim record is missing.
  </div>

  <div className="join-card">
    <h4>🔗 OLTP Joins (Silver Layer) — Building Fact_Sales</h4>
    <p style={{fontSize: "0.88rem"}}>Before creating the fact, we join OLTP source tables in Silver:</p>
    <pre>{`-- Building Silver base for Fact_Sales
SELECT
  oi.item_id,
  oi.order_id,
  o.order_date,
  o.customer_id,
  o.employee_id,
  oi.product_id,
  oi.qty,
  oi.unit_price,
  oi.discount_amt,
  oi.line_total,
  o.channel,
  o.discount_pct,
  c.city, c.state, c.country,        -- from customers
  p.cost_price                        -- from products
FROM silver.order_items oi
INNER JOIN silver.orders o
  ON oi.order_id = o.order_id         -- Line items belong to orders
INNER JOIN silver.customers c
  ON o.customer_id = c.customer_id    -- Orders placed by customers
INNER JOIN silver.products p
  ON oi.product_id = p.product_id     -- Line items reference products
LEFT JOIN silver.employees e
  ON o.employee_id = e.employee_id;   -- Orders handled by employees (optional)`}</pre>
    <div className="justify" style={{marginTop: "8px"}}>
      <strong>Why INNER vs LEFT JOIN?</strong><br />
      • INNER JOIN with orders: every item_id MUST have an order_id (referential integrity guaranteed in OLTP)<br />
      • LEFT JOIN with employees: an order can be placed online with no employee — LEFT ensures we don't lose those rows
    </div>
  </div>

  <div className="join-card">
    <h4>🔗 OLAP Joins (Gold Layer) — Fact → Dimensions</h4>
    <pre>{`-- Typical BI query joining Fact_Sales to all Dimensions
SELECT
  d.year,
  d.month_name,
  d.quarter,
  dc.segment AS customer_segment,
  dc.city AS customer_city,
  dp.category_name,
  dp.brand,
  de.full_name AS sales_rep,
  dg.region_name,
  SUM(fs.qty) AS total_units,
  SUM(fs.line_total) AS total_revenue,
  SUM(fs.gross_profit) AS total_profit,
  AVG(fs.discount_pct) AS avg_discount
FROM gold.fact_sales fs
LEFT JOIN gold.dim_date d
  ON fs.date_sk = d.date_sk           -- WHEN the sale happened
LEFT JOIN gold.dim_customer dc
  ON fs.customer_sk = dc.customer_sk  -- WHO bought (only current version)
  AND dc.is_current = TRUE            -- SCD2 filter - get latest
LEFT JOIN gold.dim_product dp
  ON fs.product_sk = dp.product_sk    -- WHAT was sold
  AND dp.is_current = TRUE
LEFT JOIN gold.dim_employee de
  ON fs.employee_sk = de.employee_sk  -- WHO handled the sale
LEFT JOIN gold.dim_geography dg
  ON fs.geo_sk = dg.geo_sk            -- WHERE (customer location)
GROUP BY 1,2,3,4,5,6,7,8,9
ORDER BY d.year, d.month_num;`}</pre>
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">📊</span> All Join Relationships Explained</div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>From (Fact)</th><th>Join Key (Fact)</th><th>To (Dimension)</th><th>Join Key (Dim)</th><th>Join Type</th><th>Why / What it resolves</th></tr></thead>
        <tbody>
          <tr><td>Fact_Sales</td><td>date_sk</td><td>Dim_Date</td><td>date_sk</td><td>LEFT JOIN</td><td>Converts date integer to month/quarter/year labels</td></tr>
          <tr><td>Fact_Sales</td><td>customer_sk</td><td>Dim_Customer</td><td>customer_sk</td><td>LEFT JOIN + is_current=TRUE</td><td>Gets customer name, city, segment for the sale</td></tr>
          <tr><td>Fact_Sales</td><td>product_sk</td><td>Dim_Product</td><td>product_sk</td><td>LEFT JOIN + is_current=TRUE</td><td>Gets product name, category, brand, margin</td></tr>
          <tr><td>Fact_Sales</td><td>employee_sk</td><td>Dim_Employee</td><td>employee_sk</td><td>LEFT JOIN</td><td>Gets sales rep name, department</td></tr>
          <tr><td>Fact_Sales</td><td>geo_sk</td><td>Dim_Geography</td><td>geo_sk</td><td>LEFT JOIN</td><td>Gets region, zone for geographic analysis</td></tr>
          <tr><td>Fact_Payments</td><td>date_sk</td><td>Dim_Date</td><td>date_sk</td><td>LEFT JOIN</td><td>Payment date → calendar attributes</td></tr>
          <tr><td>Fact_Payments</td><td>customer_sk</td><td>Dim_Customer</td><td>customer_sk</td><td>LEFT JOIN</td><td>Which customer paid</td></tr>
          <tr><td>Fact_Shipments</td><td>ship_date_sk</td><td>Dim_Date</td><td>date_sk</td><td>LEFT JOIN</td><td>Shipping date → calendar (role-playing)</td></tr>
          <tr><td>Fact_Shipments</td><td>delivery_date_sk</td><td>Dim_Date</td><td>date_sk</td><td>LEFT JOIN</td><td>Delivery date → calendar (same dim, different role)</td></tr>
          <tr><td>Fact_Shipments</td><td>customer_sk</td><td>Dim_Customer</td><td>customer_sk</td><td>LEFT JOIN</td><td>Which customer's shipment</td></tr>
          <tr><td>Fact_Shipments</td><td>geo_sk</td><td>Dim_Geography</td><td>geo_sk</td><td>LEFT JOIN</td><td>Ship-to location geographic analysis</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">⚠️</span> Why always LEFT JOIN in OLAP?</div>
    <div className="warn-box">
      <strong>INNER JOIN risk:</strong> If a fact row has a surrogate key that doesn't match any dimension row (due to data quality issues, late-arriving data, or -1 Unknown key), an INNER JOIN would silently DROP that fact row. You'd lose revenue from your reports without knowing it.<br /><br />
      <strong>LEFT JOIN is safe:</strong> Even if a dimension row is missing, the fact row is preserved. The dimension columns come as NULL, which you can handle. In BI tools, you'd see a blank label but the numbers (revenue, qty) are still counted.
    </div>
    <div className="success-box">
      <strong>Best Practice:</strong> Create an <em>Unknown</em> or <em>N/A</em> record in every dimension with SK = -1. When an FK in a fact is NULL or unresolvable, point it to -1. This way you never have NULL foreign keys in your fact table.
    </div>
  </div>
    </div>
  );
}

export default Joins;
