import React from 'react';

function Dims({ setActiveSection }) {
  return (
    <div id="dims" className="section active">
      <h2>📐 Dimension Tables — Gold Layer</h2>

  <div className="justify">
    <strong>Dimension Design Principle:</strong> Dimensions should be wide (many columns) and short (fewer rows than facts). Every attribute that helps you "describe" or "slice" the data goes here. We denormalize related lookups directly into the dimension to avoid joins at query time.
  </div>

  {/* DIM_CUSTOMER */}
  <div className="card">
    <div className="card-title"><span className="icon">👥</span> Dim_Customer <span className="tag tag-dim">DIMENSION</span></div>
    <div className="pill-row">
      <span className="pill pill-orange">Source: customers</span>
      <span className="pill pill-purple">SCD Type 2</span>
      <span className="pill pill-green">7 derived columns added</span>
    </div>
    <div className="justify" style={{margin: "10px 0"}}>
      <strong>Why Dim_Customer?</strong> All customer attributes (who bought, their demographics, location, segment) go here. Analysts ask "sales by city", "sales by segment", "which gender buys more electronics" — all answered by joining Fact_Sales → Dim_Customer.
    </div>
    <div className="tbl-wrap">
      <table>
        <thead><tr>
          <th>Column</th><th>Source</th><th>Type</th><th>Notes</th>
        </tr></thead>
        <tbody>
          <tr><td className="sk">customer_sk</td><td>—</td><td>INT (PK)</td><td>Surrogate Key — system generated</td></tr>
          <tr><td className="fk">customer_nk</td><td>customers.customer_id</td><td>INT</td><td>Natural Key — kept for traceability</td></tr>
          <tr><td>first_name</td><td>customers.first_name</td><td>VARCHAR</td><td>Cleaned: trimmed, upper-cased</td></tr>
          <tr><td>last_name</td><td>customers.last_name</td><td>VARCHAR</td><td>Cleaned</td></tr>
          <tr><td>full_name</td><td className="derived">DERIVED</td><td>VARCHAR</td><td>first_name || ' ' || last_name</td></tr>
          <tr><td>email</td><td>customers.email</td><td>VARCHAR</td><td>Lowercased</td></tr>
          <tr><td>phone</td><td>customers.phone</td><td>VARCHAR</td><td>Digits only cleaned</td></tr>
          <tr><td>city</td><td>customers.city</td><td>VARCHAR</td><td>—</td></tr>
          <tr><td>state</td><td>customers.state</td><td>VARCHAR</td><td>—</td></tr>
          <tr><td>country</td><td>customers.country</td><td>VARCHAR</td><td>—</td></tr>
          <tr><td>pincode</td><td>customers.pincode</td><td>VARCHAR</td><td>—</td></tr>
          <tr><td>segment</td><td>customers.segment</td><td>VARCHAR</td><td>Premium / Regular / New</td></tr>
          <tr><td>gender</td><td>customers.gender</td><td>VARCHAR</td><td>—</td></tr>
          <tr><td>age</td><td className="derived">DERIVED</td><td>INT</td><td>DATEDIFF(year, dob, today)</td></tr>
          <tr><td>age_band</td><td className="derived">DERIVED</td><td>VARCHAR</td><td>18-25, 26-35, 36-45, 46+ (binned)</td></tr>
          <tr><td>registered_date</td><td>customers.registered_date</td><td>DATE</td><td>—</td></tr>
          <tr><td>loyalty_points</td><td>customers.loyalty_points</td><td>INT</td><td>Current value (SCD1 update)</td></tr>
          <tr><td>loyalty_tier</td><td className="derived">DERIVED</td><td>VARCHAR</td><td>Gold/Silver/Bronze based on points</td></tr>
          <tr><td>effective_start_date</td><td className="derived">DERIVED</td><td>DATE</td><td>SCD2 — when this version became active</td></tr>
          <tr><td>effective_end_date</td><td className="derived">DERIVED</td><td>DATE</td><td>SCD2 — when this version expired (NULL=current)</td></tr>
          <tr><td>is_current</td><td className="derived">DERIVED</td><td>BOOLEAN</td><td>SCD2 — true for latest version</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  {/* DIM_PRODUCT */}
  <div className="card">
    <div className="card-title"><span className="icon">📦</span> Dim_Product <span className="tag tag-dim">DIMENSION</span></div>
    <div className="pill-row">
      <span className="pill pill-orange">Source: products + categories + suppliers</span>
      <span className="pill pill-purple">SCD Type 2</span>
      <span className="pill pill-green">Denormalized</span>
    </div>
    <div className="justify" style={{margin: "10px 0"}}>
      <strong>Why denormalize categories and supplier into Dim_Product?</strong> In Star Schema, we flatten related lookups. Instead of joining Fact→Dim_Product→Dim_Category→Dim_Supplier at query time, we pre-join them. This is the key difference between Star (denormalized) and Snowflake (normalized) schema.
    </div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Column</th><th>Source</th><th>Type</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td className="sk">product_sk</td><td>—</td><td>INT (PK)</td><td>Surrogate Key</td></tr>
          <tr><td className="fk">product_nk</td><td>products.product_id</td><td>INT</td><td>Natural Key</td></tr>
          <tr><td>product_name</td><td>products.product_name</td><td>VARCHAR</td><td>—</td></tr>
          <tr><td>sku</td><td>products.sku</td><td>VARCHAR</td><td>Stock Keeping Unit</td></tr>
          <tr><td>brand</td><td>products.brand</td><td>VARCHAR</td><td>—</td></tr>
          <tr><td>category_name</td><td>categories.category_name</td><td>VARCHAR</td><td>Denormalized from categories</td></tr>
          <tr><td>parent_category</td><td>categories.parent_category</td><td>VARCHAR</td><td>Denormalized from categories</td></tr>
          <tr><td>supplier_name</td><td>suppliers.supplier_name</td><td>VARCHAR</td><td>Denormalized from suppliers</td></tr>
          <tr><td>supplier_country</td><td>suppliers.country</td><td>VARCHAR</td><td>Denormalized from suppliers</td></tr>
          <tr><td>unit_price</td><td>products.unit_price</td><td>DECIMAL</td><td>SCD2 — price changes tracked</td></tr>
          <tr><td>cost_price</td><td>products.cost_price</td><td>DECIMAL</td><td>—</td></tr>
          <tr><td>margin_pct</td><td className="derived">DERIVED</td><td>DECIMAL</td><td>(unit_price - cost_price) / unit_price * 100</td></tr>
          <tr><td>price_band</td><td className="derived">DERIVED</td><td>VARCHAR</td><td>Budget/Mid/Premium (based on price range)</td></tr>
          <tr><td>weight_kg</td><td>products.weight_kg</td><td>DECIMAL</td><td>—</td></tr>
          <tr><td>status</td><td>products.status</td><td>VARCHAR</td><td>active/discontinued</td></tr>
          <tr><td>launch_date</td><td>products.launch_date</td><td>DATE</td><td>—</td></tr>
          <tr><td>effective_start_date</td><td className="derived">DERIVED</td><td>DATE</td><td>SCD2</td></tr>
          <tr><td>effective_end_date</td><td className="derived">DERIVED</td><td>DATE</td><td>SCD2</td></tr>
          <tr><td>is_current</td><td className="derived">DERIVED</td><td>BOOLEAN</td><td>SCD2</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  {/* DIM_DATE */}
  <div className="card">
    <div className="card-title"><span className="icon">📅</span> Dim_Date <span className="tag tag-dim">DIMENSION</span></div>
    <div className="pill-row">
      <span className="pill pill-purple">Source: GENERATED (not from OLTP)</span>
      <span className="pill pill-blue">SCD Type 0 (never changes)</span>
    </div>
    <div className="justify" style={{margin: "10px 0"}}>
      <strong>Why a separate Date dimension?</strong> Dim_Date is generated by the ETL — it's a calendar table with every date for 10+ years. Why? Because dates are the most common dimension for analytics. Pre-calculating fiscal_quarter, is_weekend, week_number, month_name etc. once in Dim_Date means every query gets these for free without re-computing. Every fact table has a date_sk FK pointing here.
    </div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Column</th><th>Example</th><th>Use Case</th></tr></thead>
        <tbody>
          <tr><td className="sk">date_sk</td><td>20240715</td><td>Surrogate Key (YYYYMMDD integer format)</td></tr>
          <tr><td>full_date</td><td>2024-07-15</td><td>Actual date value</td></tr>
          <tr><td>day_of_week</td><td>Monday</td><td>Filter weekday vs weekend</td></tr>
          <tr><td>day_num</td><td>15</td><td>Day number in month</td></tr>
          <tr><td>week_num</td><td>29</td><td>Week number in year</td></tr>
          <tr><td>month_num</td><td>7</td><td>Month number</td></tr>
          <tr><td>month_name</td><td>July</td><td>Display in reports</td></tr>
          <tr><td>quarter</td><td>Q3</td><td>Quarterly reports</td></tr>
          <tr><td>fiscal_quarter</td><td>FQ2</td><td>Financial year may differ from calendar year</td></tr>
          <tr><td>year</td><td>2024</td><td>Annual reports</td></tr>
          <tr><td>fiscal_year</td><td>FY2024-25</td><td>Fiscal year label</td></tr>
          <tr><td>is_weekend</td><td>false</td><td>Weekday vs weekend sales analysis</td></tr>
          <tr><td>is_holiday</td><td>false</td><td>Holiday sales spike analysis</td></tr>
          <tr><td>season</td><td>Summer</td><td>Seasonal sales trends</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  {/* DIM_GEOGRAPHY */}
  <div className="card">
    <div className="card-title"><span className="icon">🌍</span> Dim_Geography <span className="tag tag-dim">DIMENSION</span></div>
    <div className="pill-row">
      <span className="pill pill-orange">Source: regions + customers (city/state/country)</span>
      <span className="pill pill-blue">SCD Type 1</span>
    </div>
    <div className="justify" style={{margin: "10px 0"}}>
      <strong>Why a separate Geography dimension?</strong> Geographic hierarchy (City → State → Country → Region → Zone) is used across multiple facts (where customer lives, where shipment goes). Centralizing it in one dim avoids redundancy and enables geographic drill-down in BI tools.
    </div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Column</th><th>Source</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td className="sk">geo_sk</td><td>—</td><td>Surrogate Key</td></tr>
          <tr><td>city</td><td>customers.city / shipments.ship_city</td><td>Lowest level of geo hierarchy</td></tr>
          <tr><td>state</td><td>customers.state</td><td>—</td></tr>
          <tr><td>country</td><td>customers.country / regions.country</td><td>—</td></tr>
          <tr><td>region_name</td><td>regions.region_name</td><td>Denormalized from regions</td></tr>
          <tr><td>zone</td><td>regions.zone</td><td>North/South/East/West</td></tr>
          <tr><td>currency</td><td>regions.currency</td><td>Currency for that region</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  {/* DIM_EMPLOYEE & SUPPLIER */}
  <div className="grid2">
    <div className="card">
      <div className="card-title"><span className="icon">👔</span> Dim_Employee <span className="tag tag-dim">DIMENSION</span></div>
      <div className="pill-row"><span className="pill pill-orange">Source: employees + regions</span><span className="pill pill-blue">SCD Type 1</span></div>
      <div className="tbl-wrap" style={{marginTop: "10px"}}>
        <table>
          <thead><tr><th>Column</th><th>Source</th></tr></thead>
          <tbody>
            <tr><td className="sk">employee_sk</td><td>Generated</td></tr>
            <tr><td>employee_nk</td><td>employees.employee_id</td></tr>
            <tr><td>full_name</td><td>employees.full_name</td></tr>
            <tr><td>department</td><td>employees.department</td></tr>
            <tr><td>role</td><td>employees.role</td></tr>
            <tr><td>region_name</td><td>regions.region_name (joined)</td></tr>
            <tr><td>hire_date</td><td>employees.hire_date</td></tr>
            <tr><td>years_of_service</td><td className="derived">DERIVED</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <div className="card">
      <div className="card-title"><span className="icon">🏭</span> Dim_Supplier <span className="tag tag-dim">DIMENSION</span></div>
      <div className="pill-row"><span className="pill pill-orange">Source: suppliers</span><span className="pill pill-blue">SCD Type 1</span></div>
      <div className="tbl-wrap" style={{marginTop: "10px"}}>
        <table>
          <thead><tr><th>Column</th><th>Source</th></tr></thead>
          <tbody>
            <tr><td className="sk">supplier_sk</td><td>Generated</td></tr>
            <tr><td>supplier_nk</td><td>suppliers.supplier_id</td></tr>
            <tr><td>supplier_name</td><td>suppliers.supplier_name</td></tr>
            <tr><td>contact_name</td><td>suppliers.contact_name</td></tr>
            <tr><td>country</td><td>suppliers.country</td></tr>
            <tr><td>city</td><td>suppliers.city</td></tr>
            <tr><td>rating</td><td>suppliers.rating</td></tr>
            <tr><td>contract_start</td><td>suppliers.contract_start</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
    </div>
  );
}

export default Dims;
