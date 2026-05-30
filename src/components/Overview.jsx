import React from 'react';

function Overview({ setActiveSection }) {
  return (
    <div id="overview" className="section active">
      <h2>📖 Overview — What Are We Building?</h2>

  <div className="justify">
    <strong>Why OLAP vs OLTP?</strong><br />
    OLTP (Online Transaction Processing) databases are built for <em>speed of writing</em> — every order, every payment, every shipment is written fast. But they are terrible for <em>analysis</em> — asking "which product sold the most in Q3 across all regions?" would require joining 8 tables and scanning millions of rows slowly.<br /><br />
    OLAP (Online Analytical Processing) databases are built for <em>speed of reading</em>. We pre-join, pre-aggregate, and organise data so analysts get answers in milliseconds. This is why we build a separate OLAP model.
  </div>

  <div className="layer-flow">
    <div className="layer layer-oltp">
      <h3>🟠 OLTP</h3>
      <p>Raw transactional source data. Normalized, fast writes.</p>
    </div>
    <div className="layer layer-bronze">
      <h3>🟤 Bronze</h3>
      <p>Raw copy, no changes. Ingested as-is. Audit trail.</p>
    </div>
    <div className="layer layer-silver">
      <h3>⚪ Silver</h3>
      <p>Cleaned, typed, deduped. Business rules applied.</p>
    </div>
    <div className="layer layer-gold">
      <h3>🟡 Gold</h3>
      <p>Star schema. Dims + Facts. Ready for BI tools.</p>
    </div>
  </div>

  <div className="grid2">
    <div className="card">
      <div className="card-title"><span className="icon">🏪</span> Business Domain — Retail E-Commerce</div>
      <p>We chose <strong>Retail E-Commerce</strong> because it has all types of tables:</p>
      <div className="pill-row">
        <span className="pill pill-orange">Master Tables</span>
        <span className="pill pill-blue">Transaction Tables</span>
        <span className="pill pill-purple">Reference/Lookup Tables</span>
      </div>
      <p style={{marginTop: "10px"}}>This gives us customers, products, orders, payments, shipments, categories, suppliers, employees, regions — a realistic and complete business model.</p>
    </div>
    <div className="card">
      <div className="card-title"><span className="icon">📦</span> 10 Source Tables</div>
      <div className="pill-row">
        <span className="pill pill-orange">customers</span>
        <span className="pill pill-orange">products</span>
        <span className="pill pill-orange">employees</span>
        <span className="pill pill-orange">suppliers</span>
        <span className="pill pill-blue">orders</span>
        <span className="pill pill-blue">order_items</span>
        <span className="pill pill-blue">payments</span>
        <span className="pill pill-blue">shipments</span>
        <span className="pill pill-purple">categories</span>
        <span className="pill pill-purple">regions</span>
      </div>
    </div>
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">⭐</span> Why Star Schema?</div>
    <div className="justify">
      <strong>Star Schema Justification:</strong> We chose Star Schema over Snowflake Schema because:
      <ul style={{marginTop: "8px", paddingLeft: "20px", color: "var(--text2)"}}>
        <li>Fewer joins at query time → faster BI dashboard queries</li>
        <li>Simpler for analysts and beginners to understand</li>
        <li>Works best with tools like Power BI, Tableau, Looker</li>
        <li>Slight denormalization is acceptable in OLAP — storage is cheap, query speed matters most</li>
        <li>Snowflake schema is used only when dimension tables are very large (100M+ rows) — not our case</li>
      </ul>
    </div>
  </div>

  <div className="grid3">
    <div className="card">
      <div className="card-title" style={{color: "var(--accent2)"}}>📐 7 Dimension Tables</div>
      <p>Dim_Customer, Dim_Product, Dim_Employee, Dim_Supplier, Dim_Date, Dim_Geography, Dim_Category</p>
    </div>
    <div className="card">
      <div className="card-title" style={{color: "var(--gold)"}}>📊 3 Fact Tables</div>
      <p>Fact_Sales, Fact_Payments, Fact_Shipments</p>
    </div>
    <div className="card">
      <div className="card-title" style={{color: "var(--green)"}}>🔑 Surrogate Keys</div>
      <p>Every dim gets a SK (integer auto-increment). Facts use SK not natural keys.</p>
    </div>
  </div>
    </div>
  );
}

export default Overview;
