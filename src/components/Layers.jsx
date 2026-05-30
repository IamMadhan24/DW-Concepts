import React from 'react';

function Layers({ setActiveSection }) {
  return (
    <div id="layers" className="section active">
      <h2>🏗️ Data Layers — Raw → Bronze → Silver → Gold</h2>

  <div className="justify">
    <strong>Why multiple layers?</strong> Real data pipelines use layers (also called Medallion Architecture) so that:
    <ul style={{marginTop: "8px", paddingLeft: "20px", color: "var(--text2)"}}>
      <li>You can always go back to raw data if something goes wrong</li>
      <li>Each layer has one clear job — separation of concerns</li>
      <li>Teams can trust and use each layer for different purposes</li>
      <li>Debugging is easy — you know exactly where a problem was introduced</li>
    </ul>
  </div>

  {/* BRONZE */}
  <div className="card">
    <div className="card-title" style={{color: "var(--bronze)"}}>🟤 Bronze Layer — Raw Ingestion (No Changes)</div>
    <div className="warn-box">
      <strong>Rule:</strong> Bronze is a raw copy of source data. Never transform, never clean. If source has nulls, Bronze has nulls. If source has duplicates, Bronze has duplicates. This is your safety net.
    </div>
    <div className="grid2">
      <div>
        <h3>What happens in Bronze?</h3>
        <ul style={{paddingLeft: "20px", color: "var(--text2)", fontSize: "0.9rem"}}>
          <li>Full load or incremental load from OLTP</li>
          <li>Add <code>ingested_at</code> timestamp (metadata)</li>
          <li>Add <code>source_system</code> column</li>
          <li>Add <code>batch_id</code> or <code>load_id</code></li>
          <li>Store in Parquet / Delta format in Data Lake</li>
          <li>No data type changes, no filtering</li>
        </ul>
      </div>
      <div>
        <pre>{`-- Bronze: customers table
SELECT
  customer_id,
  first_name,
  last_name,
  email,
  phone,
  city, state, country,
  -- Metadata columns added
  CURRENT_TIMESTAMP AS ingested_at,
  'retail_oltp_db' AS source_system,
  'BATCH_2024_001' AS batch_id
FROM source.customers;`}</pre>
      </div>
    </div>
    <div className="tbl-wrap" style={{marginTop: "16px"}}>
      <table>
        <thead><tr><th>Column Added</th><th>Purpose</th><th>Example Value</th></tr></thead>
        <tbody>
          <tr><td>ingested_at</td><td>When was this record loaded into the data lake</td><td>2024-07-15 03:00:00</td></tr>
          <tr><td>source_system</td><td>Which source system did this come from (useful for multi-source)</td><td>retail_oltp_db</td></tr>
          <tr><td>batch_id</td><td>Which pipeline run loaded this record</td><td>BATCH_2024_001</td></tr>
          <tr><td>_is_deleted</td><td>Soft delete flag for CDC (Change Data Capture)</td><td>false</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  {/* SILVER */}
  <div className="card">
    <div className="card-title" style={{color: "var(--silver)"}}>⚪ Silver Layer — Cleaned, Typed, Validated</div>
    <div className="justify">
      <strong>Silver is where data becomes trustworthy.</strong> Analysts can query Silver directly for operational reports. All business rules are applied here.
    </div>
    <div className="grid2">
      <div>
        <h3>What happens in Silver?</h3>
        <ul style={{paddingLeft: "20px", color: "var(--text2)", fontSize: "0.9rem"}}>
          <li>Remove exact duplicates</li>
          <li>Cast data types (string → date, string → decimal)</li>
          <li>Handle NULLs — fill defaults or flag</li>
          <li>Standardise formats (phone, email, dates)</li>
          <li>Apply business validation rules</li>
          <li>Trim whitespace, fix casing</li>
          <li>Flag invalid records (don't delete)</li>
          <li>Resolve deduplication by latest timestamp</li>
        </ul>
      </div>
      <div>
        <pre>{`-- Silver: customers cleaning
SELECT
  customer_id,
  TRIM(UPPER(first_name)) AS first_name,
  TRIM(UPPER(last_name)) AS last_name,
  LOWER(TRIM(email)) AS email,
  REGEXP_REPLACE(phone,'[^0-9]','') AS phone,
  TRIM(city) AS city,
  CAST(registered_date AS DATE) AS registered_date,
  COALESCE(loyalty_points, 0) AS loyalty_points,
  CASE WHEN email LIKE '%@%.%' THEN true
       ELSE false END AS is_valid_email,
  ingested_at,
  CURRENT_TIMESTAMP AS transformed_at
FROM bronze.customers
WHERE customer_id IS NOT NULL  -- remove invalid rows
QUALIFY ROW_NUMBER() OVER (
  PARTITION BY customer_id
  ORDER BY ingested_at DESC
) = 1  -- deduplicate`}</pre>
      </div>
    </div>
  </div>

  {/* GOLD */}
  <div className="card">
    <div className="card-title" style={{color: "var(--gold-layer)"}}>🟡 Gold Layer — Star Schema (OLAP Ready)</div>
    <div className="justify">
      <strong>Gold is the final, analytics-ready layer.</strong> Dimensions and Facts are built here from Silver. This is what Power BI, Tableau, and Looker connect to. Surrogate keys are added. Relationships are established.
    </div>
    <div className="grid2">
      <div>
        <h3>What happens in Gold?</h3>
        <ul style={{paddingLeft: "20px", color: "var(--text2)", fontSize: "0.9rem"}}>
          <li>Build Dimension tables with Surrogate Keys</li>
          <li>Build Fact tables joining Silver tables</li>
          <li>Replace natural keys with surrogate keys in Facts</li>
          <li>Generate Dim_Date (calendar dimension)</li>
          <li>Add derived/calculated columns</li>
          <li>Apply SCD logic (Type 1 or Type 2)</li>
          <li>Aggregate if needed (summary facts)</li>
        </ul>
      </div>
      <div>
        <pre>{`-- Gold: Dim_Customer with SK
SELECT
  ROW_NUMBER() OVER (ORDER BY customer_id) AS customer_sk,
  customer_id AS customer_nk,  -- natural key
  first_name, last_name,
  email, city, state, country,
  segment, gender,
  DATEDIFF('year', dob, CURRENT_DATE) AS age,  -- derived
  registered_date,
  -- SCD Type 2 columns
  CURRENT_DATE AS effective_start_date,
  NULL AS effective_end_date,
  TRUE AS is_current
FROM silver.customers;`}</pre>
      </div>
    </div>
  </div>

  <div className="card">
    <div className="card-title"><span className="icon">📊</span> Layer Comparison Summary</div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Attribute</th><th style={{color: "var(--oltp)"}}>OLTP Source</th><th style={{color: "var(--bronze)"}}>Bronze</th><th style={{color: "var(--silver)"}}>Silver</th><th style={{color: "var(--gold-layer)"}}>Gold</th></tr></thead>
        <tbody>
          <tr><td>Data Quality</td><td>Raw, as-is</td><td>Raw, as-is</td><td>Cleaned & validated</td><td>Business-ready</td></tr>
          <tr><td>Transformations</td><td>None</td><td>Metadata only</td><td>Cleaning, typing</td><td>Modelling, SKs</td></tr>
          <tr><td>Schema Type</td><td>3NF Normalized</td><td>Same as source</td><td>Same as source</td><td>Star Schema</td></tr>
          <tr><td>Who Uses It</td><td>Application dev</td><td>Data engineers</td><td>Analysts, engineers</td><td>BI tools, analysts</td></tr>
          <tr><td>Duplicates</td><td>Possible</td><td>Kept as-is</td><td>Removed</td><td>None</td></tr>
          <tr><td>Nulls</td><td>Possible</td><td>Kept as-is</td><td>Handled</td><td>Handled</td></tr>
          <tr><td>History</td><td>Current only</td><td>Full load history</td><td>Deduplicated</td><td>SCD tracked</td></tr>
          <tr><td>Format</td><td>DB tables</td><td>Parquet/Delta</td><td>Parquet/Delta</td><td>Delta / DW tables</td></tr>
        </tbody>
      </table>
    </div>
  </div>
    </div>
  );
}

export default Layers;
