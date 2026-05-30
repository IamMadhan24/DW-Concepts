import React from 'react';

function Etl({ setActiveSection }) {
  return (
    <div id="etl" className="section active">
      <h2>⚙️ ETL / ELT Pipeline — End to End Flow</h2>

  <div className="justify">
    <strong>ETL vs ELT:</strong> ETL (Extract-Transform-Load) transforms data before loading. ELT (Extract-Load-Transform) loads raw first, then transforms inside the warehouse using SQL. Modern cloud warehouses (Snowflake, BigQuery, Databricks) prefer <strong>ELT</strong> because SQL-based transforms are fast, scalable, and auditable. We'll show both.
  </div>

  <div className="layer-flow" style={{flexDirection: "column", gap: "16px"}}>
    {/* Step 1 */}
    <div className="card" style={{margin: "0", borderLeft: "4px solid var(--oltp)"}}>
      <div className="etl-step">
        <div className="etl-num">1</div>
        <div className="etl-content">
          <h4 style={{color: "var(--oltp)"}}>EXTRACT — Pull from OLTP Source</h4>
          <p>Connect to source MySQL/PostgreSQL database. Extract all 10 tables using Full Load (first time) or Incremental Load (daily, using updated_at or CDC).</p>
        </div>
      </div>
      <pre>{`-- Full Load (first run)
SELECT * FROM customers;
SELECT * FROM products;
SELECT * FROM orders WHERE order_date >= '2020-01-01';
-- ... all 10 tables

-- Incremental Load (daily)
SELECT * FROM orders
WHERE updated_at > '{{ last_run_timestamp }}'
OR created_at > '{{ last_run_timestamp }}';`}</pre>
      <div className="grid2" style={{marginTop: "12px"}}>
        <div className="success-box">
          <strong>Tools used:</strong> Apache Airflow (orchestration), Apache Spark (large data), dbt (SQL transforms), Fivetran/Stitch (managed connectors)
        </div>
        <div className="warn-box">
          <strong>Schedule:</strong> Full load: once (historical). Incremental: nightly at 2AM. Payments/Shipments: every hour (near real-time).
        </div>
      </div>
    </div>

    {/* Step 2 */}
    <div className="card" style={{margin: "0", borderLeft: "4px solid var(--bronze)"}}>
      <div className="etl-step">
        <div className="etl-num">2</div>
        <div className="etl-content">
          <h4 style={{color: "var(--bronze)"}}>LOAD → Bronze (Raw Layer)</h4>
          <p>Write extracted data as-is to Data Lake. Add metadata columns. Store in Parquet/Delta format. No transformations.</p>
        </div>
      </div>
      <pre>{`-- Bronze load (PySpark example)
df = spark.read.jdbc(url=jdbc_url, table="customers", properties=props)

df = df.withColumn("ingested_at", current_timestamp()) \
       .withColumn("source_system", lit("retail_oltp")) \
       .withColumn("batch_id", lit(batch_id)) \
       .withColumn("_is_deleted", lit(False))

df.write.format("delta") \
  .mode("append") \
  .partitionBy("ingested_at") \
  .save("s3://datalake/bronze/customers/")`}</pre>
    </div>

    {/* Step 3 */}
    <div className="card" style={{margin: "0", borderLeft: "4px solid var(--silver)"}}>
      <div className="etl-step">
        <div className="etl-num">3</div>
        <div className="etl-content">
          <h4 style={{color: "var(--silver)"}}>TRANSFORM → Silver (Cleaned Layer)</h4>
          <p>Read from Bronze. Apply cleaning, typing, deduplication, validation. Write to Silver. This is the heaviest transformation step.</p>
        </div>
      </div>
      <pre>{`-- Silver: customers cleaning (dbt model)
WITH ranked AS (
  SELECT *,
    ROW_NUMBER() OVER (
      PARTITION BY customer_id
      ORDER BY ingested_at DESC
    ) AS rn
  FROM {{ source('bronze', 'customers') }}
  WHERE customer_id IS NOT NULL
),
cleaned AS (
  SELECT
    customer_id,
    TRIM(UPPER(first_name))             AS first_name,
    TRIM(UPPER(last_name))              AS last_name,
    LOWER(TRIM(email))                  AS email,
    REGEXP_REPLACE(phone,'[^0-9+]','') AS phone,
    TRIM(city)                          AS city,
    TRIM(state)                         AS state,
    TRIM(country)                       AS country,
    CAST(registered_date AS DATE)       AS registered_date,
    COALESCE(loyalty_points, 0)         AS loyalty_points,
    gender,
    CAST(dob AS DATE)                   AS dob,
    CASE WHEN email LIKE '%@%.%'
         THEN TRUE ELSE FALSE END       AS is_valid_email,
    ingested_at,
    CURRENT_TIMESTAMP                   AS transformed_at
  FROM ranked
  WHERE rn = 1  -- keep latest version only
)
SELECT * FROM cleaned;`}</pre>
      <div className="warn-box" style={{marginTop: "10px"}}>
        <strong>Silver Quality Checks:</strong> Null checks on PKs, Email format validation, Date range checks (no future DOBs), Price &gt; 0 validation, Referential integrity check (every order has valid customer_id)
      </div>
    </div>

    {/* Step 4 */}
    <div className="card" style={{margin: "0", borderLeft: "4px solid var(--gold-layer)"}}>
      <div className="etl-step">
        <div className="etl-num">4</div>
        <div className="etl-content">
          <h4 style={{color: "var(--gold-layer)"}}>BUILD → Gold (OLAP Layer)</h4>
          <p>Build Dim_Date first (no source dependency). Then build dimensions from Silver. Finally build Facts (which depend on dims for SK lookup).</p>
        </div>
      </div>
      <pre>{`-- Step 4a: Build Dim_Date (generated, no source)
INSERT INTO gold.dim_date
SELECT
  CAST(FORMAT(d, 'YYYYMMDD') AS INT) AS date_sk,
  d AS full_date,
  DAYNAME(d)    AS day_of_week,
  DAY(d)        AS day_num,
  WEEKOFYEAR(d) AS week_num,
  MONTH(d)      AS month_num,
  MONTHNAME(d)  AS month_name,
  CONCAT('Q', QUARTER(d)) AS quarter,
  YEAR(d)       AS year,
  CASE WHEN DAYOFWEEK(d) IN (1,7) THEN TRUE ELSE FALSE END AS is_weekend,
  CASE WHEN MONTH(d) IN (4,5,6) THEN 'Summer'
       WHEN MONTH(d) IN (7,8,9) THEN 'Monsoon'
       WHEN MONTH(d) IN (10,11) THEN 'Autumn'
       ELSE 'Winter' END AS season
FROM (SELECT EXPLODE(SEQUENCE(DATE('2020-01-01'), DATE('2030-12-31'), INTERVAL 1 DAY)) d);`}</pre>
      <pre>{`-- Step 4b: Build Dim_Customer (SCD Type 2)
MERGE INTO gold.dim_customer AS tgt
USING (
  SELECT
    customer_id, first_name, last_name,
    CONCAT(first_name,' ',last_name) AS full_name,
    email, city, state, country, segment, gender,
    DATEDIFF('year', dob, CURRENT_DATE) AS age,
    CASE WHEN DATEDIFF('year', dob, CURRENT_DATE) < 26 THEN '18-25'
         WHEN DATEDIFF('year', dob, CURRENT_DATE) < 36 THEN '26-35'
         WHEN DATEDIFF('year', dob, CURRENT_DATE) < 46 THEN '36-45'
         ELSE '46+' END AS age_band,
    loyalty_points,
    CASE WHEN loyalty_points >= 5000 THEN 'Gold'
         WHEN loyalty_points >= 1000 THEN 'Silver'
         ELSE 'Bronze' END AS loyalty_tier,
    registered_date
  FROM silver.customers
) AS src
ON tgt.customer_nk = src.customer_id AND tgt.is_current = TRUE
WHEN MATCHED AND (tgt.city != src.city OR tgt.segment != src.segment) THEN
  UPDATE SET effective_end_date = CURRENT_DATE - 1, is_current = FALSE
WHEN NOT MATCHED THEN
  INSERT (customer_nk, first_name, last_name, full_name, email, city, state, country,
          segment, gender, age, age_band, loyalty_points, loyalty_tier, registered_date,
          effective_start_date, effective_end_date, is_current)
  VALUES (src.customer_id, src.first_name, src.last_name, src.full_name, src.email,
          src.city, src.state, src.country, src.segment, src.gender, src.age,
          src.age_band, src.loyalty_points, src.loyalty_tier, src.registered_date,
          CURRENT_DATE, NULL, TRUE);`}</pre>
      <pre>{`-- Step 4c: Build Fact_Sales
INSERT INTO gold.fact_sales
SELECT
  CAST(FORMAT(o.order_date,'YYYYMMDD') AS INT) AS date_sk,
  dc.customer_sk,
  dp.product_sk,
  de.employee_sk,
  dg.geo_sk,
  oi.order_id,
  oi.item_id,
  o.channel,
  oi.qty,
  oi.unit_price,
  oi.discount_amt,
  oi.line_total,
  oi.qty * p.cost_price          AS cost_total,
  oi.line_total - (oi.qty * p.cost_price) AS gross_profit,
  o.discount_pct
FROM silver.order_items oi
JOIN silver.orders o ON oi.order_id = o.order_id
JOIN gold.dim_customer dc ON o.customer_id = dc.customer_nk AND dc.is_current = TRUE
JOIN gold.dim_product dp ON oi.product_id = dp.product_nk AND dp.is_current = TRUE
LEFT JOIN gold.dim_employee de ON o.employee_id = de.employee_nk
LEFT JOIN gold.dim_geography dg ON o.customer_city = dg.city
  AND o.customer_state = dg.state
JOIN silver.products p ON oi.product_id = p.product_id
WHERE oi.order_date > '{{ last_load_date }}';`}</pre>
    </div>
  </div>

  {/* ETL ORDER */}
  <div className="card">
    <div className="card-title"><span className="icon">📋</span> ETL Execution Order (Dependency Order)</div>
    <div className="justify">
      <strong>Why does order matter?</strong> Facts depend on Dims for surrogate key lookups. If you build Fact_Sales before Dim_Customer exists, the customer_sk lookup fails. Always: Dims first → Facts second.
    </div>
    <div className="tbl-wrap">
      <table>
        <thead><tr><th>Step</th><th>Task</th><th>Depends On</th><th>Layer</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>Extract all 10 OLTP tables</td><td>Source DB connection</td><td>Extract</td></tr>
          <tr><td>2</td><td>Load raw to Bronze</td><td>Step 1</td><td>Bronze</td></tr>
          <tr><td>3</td><td>Clean Silver: customers, products, employees, suppliers</td><td>Step 2</td><td>Silver</td></tr>
          <tr><td>4</td><td>Clean Silver: categories, regions</td><td>Step 2</td><td>Silver</td></tr>
          <tr><td>5</td><td>Clean Silver: orders, order_items, payments, shipments</td><td>Step 2</td><td>Silver</td></tr>
          <tr><td>6</td><td>Build Dim_Date (generated)</td><td>None</td><td>Gold</td></tr>
          <tr><td>7</td><td>Build Dim_Category, Dim_Geography</td><td>Step 4</td><td>Gold</td></tr>
          <tr><td>8</td><td>Build Dim_Supplier</td><td>Step 3</td><td>Gold</td></tr>
          <tr><td>9</td><td>Build Dim_Employee</td><td>Step 3, Step 7</td><td>Gold</td></tr>
          <tr><td>10</td><td>Build Dim_Product (needs category, supplier)</td><td>Step 3, 7, 8</td><td>Gold</td></tr>
          <tr><td>11</td><td>Build Dim_Customer (needs geography)</td><td>Step 3, 7</td><td>Gold</td></tr>
          <tr><td>12</td><td>Build Fact_Sales</td><td>Steps 6-11 ALL complete</td><td>Gold ⭐</td></tr>
          <tr><td>13</td><td>Build Fact_Payments</td><td>Steps 6, 11</td><td>Gold ⭐</td></tr>
          <tr><td>14</td><td>Build Fact_Shipments</td><td>Steps 6, 7, 11</td><td>Gold ⭐</td></tr>
          <tr><td>15</td><td>Data Quality checks on all Gold tables</td><td>Steps 12-14</td><td>QA</td></tr>
          <tr><td>16</td><td>Refresh BI dashboards / Notify teams</td><td>Step 15 passes</td><td>Publish</td></tr>
        </tbody>
      </table>
    </div>
  </div>
    </div>
  );
}

export default Etl;
