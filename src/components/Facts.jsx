import React from 'react';

function Facts({ setActiveSection }) {
  return (
    <div id="facts" className="section active">
      <h2>📊 Fact Tables — Gold Layer</h2>

  <div className="justify">
    <strong>Fact Table Design Principle:</strong> Facts are long (many millions of rows) and narrow (only keys + measures). Every foreign key in a fact is a surrogate key pointing to a dimension. Facts record events that happened — they do not store descriptive information.
  </div>

  {/* FACT_SALES */}
  <div className="card">
    <div className="card-title"><span className="icon">💰</span> Fact_Sales <span className="tag tag-fact">FACT TABLE</span></div>
    <div className="pill-row">
      <span className="pill pill-orange">Source: order_items + orders + customers + products + employees</span>
      <span className="pill pill-gold">Grain: 1 row per order line item</span>
    </div>
    <div className="justify" style={{margin: "10px 0"}}>
      <strong>Why this grain?</strong> The grain (most atomic level) of Fact_Sales is <em>one order line item</em> — meaning each product in each order = one row. This is the most detailed level possible. Why? Because you might need to analyze at product level ("how many units of Product X sold in July?"). If we chose order-level grain, we'd lose product-level detail.
    </div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Column</th><th>Type</th><th>Source</th><th>FK/Measure</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td className="sk">sales_sk</td><td>INT (PK)</td><td>Generated</td><td>Surrogate PK</td><td>Row identifier</td></tr>
          <tr><td className="fk">date_sk</td><td>INT (FK)</td><td>orders.order_date → Dim_Date</td><td>FK→Dim_Date</td><td>Links to when order was placed</td></tr>
          <tr><td className="fk">customer_sk</td><td>INT (FK)</td><td>orders.customer_id → Dim_Customer</td><td>FK→Dim_Customer</td><td>Who bought</td></tr>
          <tr><td className="fk">product_sk</td><td>INT (FK)</td><td>order_items.product_id → Dim_Product</td><td>FK→Dim_Product</td><td>What was bought</td></tr>
          <tr><td className="fk">employee_sk</td><td>INT (FK)</td><td>orders.employee_id → Dim_Employee</td><td>FK→Dim_Employee</td><td>Who handled the sale</td></tr>
          <tr><td className="fk">geo_sk</td><td>INT (FK)</td><td>customers.city/state → Dim_Geography</td><td>FK→Dim_Geography</td><td>Customer location</td></tr>
          <tr><td>order_id</td><td>INT</td><td>orders.order_id</td><td>Degenerate Dim</td><td>No dim table but kept as reference</td></tr>
          <tr><td>item_id</td><td>INT</td><td>order_items.item_id</td><td>Degenerate Dim</td><td>Line item reference</td></tr>
          <tr><td>channel</td><td>VARCHAR</td><td>orders.channel</td><td>Degenerate Dim</td><td>Online/Store/App — small, not worth a dim</td></tr>
          <tr><td><strong>qty</strong></td><td>INT</td><td>order_items.qty</td><td>📊 MEASURE</td><td>Units sold</td></tr>
          <tr><td><strong>unit_price</strong></td><td>DECIMAL</td><td>order_items.unit_price</td><td>📊 MEASURE</td><td>Price at time of sale</td></tr>
          <tr><td><strong>discount_amt</strong></td><td>DECIMAL</td><td>order_items.discount_amt</td><td>📊 MEASURE</td><td>Discount given</td></tr>
          <tr><td><strong>line_total</strong></td><td>DECIMAL</td><td>order_items.line_total</td><td>📊 MEASURE</td><td>qty × unit_price − discount</td></tr>
          <tr><td><strong>cost_total</strong></td><td>DECIMAL</td><td className="derived">DERIVED</td><td>📊 MEASURE</td><td>qty × product.cost_price</td></tr>
          <tr><td><strong>gross_profit</strong></td><td>DECIMAL</td><td className="derived">DERIVED</td><td>📊 MEASURE</td><td>line_total − cost_total</td></tr>
          <tr><td><strong>discount_pct</strong></td><td>DECIMAL</td><td>orders.discount_pct</td><td>📊 MEASURE</td><td>% discount applied</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  {/* FACT_PAYMENTS */}
  <div className="card">
    <div className="card-title"><span className="icon">💳</span> Fact_Payments <span className="tag tag-fact">FACT TABLE</span></div>
    <div className="pill-row">
      <span className="pill pill-orange">Source: payments + orders</span>
      <span className="pill pill-gold">Grain: 1 row per payment transaction</span>
    </div>
    <div className="justify" style={{margin: "10px 0"}}>
      <strong>Why a separate Fact_Payments?</strong> Payment is a different <em>business process</em> than sales. A sale happens when an order is placed. A payment happens when money moves. These can differ — an order might have partial payment, delayed payment, refunds. Keeping them separate respects business process boundaries.
    </div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Column</th><th>Type</th><th>Source</th><th>FK/Measure</th></tr></thead>
        <tbody>
          <tr><td className="sk">payment_fact_sk</td><td>INT (PK)</td><td>Generated</td><td>Surrogate PK</td></tr>
          <tr><td className="fk">date_sk</td><td>INT (FK)</td><td>payments.payment_date → Dim_Date</td><td>FK→Dim_Date</td></tr>
          <tr><td className="fk">customer_sk</td><td>INT (FK)</td><td>orders.customer_id → Dim_Customer</td><td>FK→Dim_Customer</td></tr>
          <tr><td className="fk">geo_sk</td><td>INT (FK)</td><td>customer location → Dim_Geography</td><td>FK→Dim_Geography</td></tr>
          <tr><td>order_id</td><td>INT</td><td>payments.order_id</td><td>Degenerate Dim</td></tr>
          <tr><td>payment_id</td><td>INT</td><td>payments.payment_id</td><td>Degenerate Dim</td></tr>
          <tr><td>payment_method</td><td>VARCHAR</td><td>payments.payment_method</td><td>Degenerate Dim</td></tr>
          <tr><td>currency</td><td>VARCHAR</td><td>payments.currency</td><td>Degenerate Dim</td></tr>
          <tr><td><strong>amount</strong></td><td>DECIMAL</td><td>payments.amount</td><td>📊 MEASURE</td></tr>
          <tr><td>payment_status</td><td>VARCHAR</td><td>payments.status</td><td>Degenerate Dim</td></tr>
          <tr><td><strong>is_successful</strong></td><td>INT</td><td className="derived">DERIVED</td><td>📊 MEASURE (0/1 flag)</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  {/* FACT_SHIPMENTS */}
  <div className="card">
    <div className="card-title"><span className="icon">🚚</span> Fact_Shipments <span className="tag tag-fact">FACT TABLE</span></div>
    <div className="pill-row">
      <span className="pill pill-orange">Source: shipments + orders</span>
      <span className="pill pill-gold">Grain: 1 row per shipment</span>
    </div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Column</th><th>Type</th><th>Source</th><th>FK/Measure</th></tr></thead>
        <tbody>
          <tr><td className="sk">shipment_fact_sk</td><td>INT (PK)</td><td>Generated</td><td>Surrogate PK</td></tr>
          <tr><td className="fk">ship_date_sk</td><td>INT (FK)</td><td>shipments.ship_date → Dim_Date</td><td>FK→Dim_Date</td></tr>
          <tr><td className="fk">delivery_date_sk</td><td>INT (FK)</td><td>shipments.delivery_date → Dim_Date</td><td>FK→Dim_Date (role-playing)</td></tr>
          <tr><td className="fk">customer_sk</td><td>INT (FK)</td><td>orders.customer_id → Dim_Customer</td><td>FK→Dim_Customer</td></tr>
          <tr><td className="fk">geo_sk</td><td>INT (FK)</td><td>ship_city/state → Dim_Geography</td><td>FK→Dim_Geography (ship address)</td></tr>
          <tr><td>order_id</td><td>INT</td><td>shipments.order_id</td><td>Degenerate Dim</td></tr>
          <tr><td>shipment_id</td><td>INT</td><td>shipments.shipment_id</td><td>Degenerate Dim</td></tr>
          <tr><td>carrier</td><td>VARCHAR</td><td>shipments.carrier</td><td>Degenerate Dim</td></tr>
          <tr><td>tracking_no</td><td>VARCHAR</td><td>shipments.tracking_no</td><td>Degenerate Dim</td></tr>
          <tr><td><strong>ship_cost</strong></td><td>DECIMAL</td><td>shipments.ship_cost</td><td>📊 MEASURE</td></tr>
          <tr><td><strong>delivery_days</strong></td><td>INT</td><td className="derived">DERIVED</td><td>📊 MEASURE — DATEDIFF(delivery_date, ship_date)</td></tr>
          <tr><td><strong>is_on_time</strong></td><td>INT</td><td className="derived">DERIVED</td><td>📊 MEASURE — 1 if delivery_days ≤ 5, else 0</td></tr>
          <tr><td>ship_status</td><td>VARCHAR</td><td>shipments.status</td><td>Degenerate Dim</td></tr>
        </tbody>
      </table>
    </div>
    <div className="warn-box" style={{marginTop: "12px"}}>
      <strong>Role-Playing Dimension:</strong> Fact_Shipments uses Dim_Date TWICE — once for ship_date_sk (when it was shipped) and once for delivery_date_sk (when delivered). The same dimension table used for different purposes is called a <em>role-playing dimension</em>. This is a common pattern!
    </div>
  </div>
    </div>
  );
}

export default Facts;
