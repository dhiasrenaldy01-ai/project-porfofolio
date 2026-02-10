export interface Project {
  slug: string
  title: string
  problemStatement: string
  category: string
  techStack: string[]
  githubUrl: string
  dashboardUrl?: string
  datasetUrl?: string
  caseStudy: {
    problemContext: {
      problem: string
      whyNeeded: string
      constraints: string
    }
    approach: {
      dataSources: string
      dataCleaning: string
      edaTechniques: string
      statisticalMethods: string
      toolsUsed: string
    }
    keyFindings: string[]
    outputDeliverables: string[]
    businessImplications: {
      recommendations: string[]
      limitations: string[]
      improvements: string[]
    }
  }
}

export const projects: Project[] = [
  {
    slug: "ecommerce-churn-analysis",
    title: "E-Commerce Customer Churn Analysis",
    problemStatement:
      "Identified behavioral patterns driving 23% quarterly churn in a mid-size e-commerce platform.",
    category: "EDA",
    techStack: ["Python", "Pandas", "Seaborn", "Scikit-learn", "SQL"],
    githubUrl: "https://github.com",
    caseStudy: {
      problemContext: {
        problem:
          "A mid-size e-commerce company observed a steady increase in customer churn over three consecutive quarters, rising from 18% to 23%. The retention team lacked visibility into which customer segments were most at risk and what behavioral signals preceded churn.",
        whyNeeded:
          "Without understanding the drivers of churn, the company was spending marketing budget uniformly across all customer segments rather than targeting at-risk users. The cost of acquiring new customers was 5x higher than retaining existing ones.",
        constraints:
          "Historical data was limited to 18 months. Some behavioral signals (e.g., customer support interactions) were stored in a separate system with inconsistent timestamps. The analysis needed to be completed within two weeks to inform the next quarter's retention strategy.",
      },
      approach: {
        dataSources:
          "Transactional data from the PostgreSQL database (orders, returns, page views), customer demographic data from the CRM, and support ticket logs exported as CSV.",
        dataCleaning:
          "Standardized date formats across three data sources, handled 12% missing values in support data using median imputation for numerical fields and mode for categorical, removed duplicate transactions from a known ETL bug.",
        edaTechniques:
          "Cohort analysis by signup month, RFM (Recency, Frequency, Monetary) segmentation, correlation analysis between behavioral features and churn, distribution analysis of purchase intervals.",
        statisticalMethods:
          "Logistic regression for feature importance ranking, chi-squared tests for categorical variable significance, survival analysis (Kaplan-Meier) to model time-to-churn across segments.",
        toolsUsed:
          "Python (Pandas, NumPy, Seaborn, Matplotlib, Scikit-learn), SQL for data extraction, Jupyter Notebooks for analysis documentation.",
      },
      keyFindings: [
        "Customers who did not make a second purchase within 14 days of their first had a 68% probability of churning within 90 days.",
        "The highest churn segment was customers aged 25-34 who used mobile exclusively -- their churn rate was 31% vs. 19% for multi-device users.",
        "Customers who contacted support more than twice in their first month churned at 2.4x the average rate, suggesting onboarding friction.",
        "RFM analysis revealed that 'hibernating' customers (low recency, low frequency) made up 34% of the churn pool but only 15% of the total base.",
      ],
      outputDeliverables: [
        "Jupyter Notebook with full EDA and statistical tests",
        "Churn risk scoring model (logistic regression, AUC 0.79)",
        "Interactive cohort analysis dashboard (Tableau)",
        "Executive summary presentation with segment-level recommendations",
      ],
      businessImplications: {
        recommendations: [
          "Implement a targeted re-engagement email sequence for customers who haven't purchased within 10 days of their first order.",
          "Prioritize mobile UX improvements, particularly checkout flow, to reduce friction for the highest-churn segment.",
          "Create an early warning system that flags customers with 2+ support tickets in their first 30 days for proactive outreach.",
        ],
        limitations: [
          "The model does not account for external factors (e.g., competitor promotions, seasonal effects) that may influence churn.",
          "Support ticket data had inconsistent categorization, which limited the ability to distinguish between product issues and shipping complaints.",
        ],
        improvements: [
          "With access to clickstream data, the model could incorporate browsing behavior as a leading indicator of disengagement.",
          "A/B testing the recommended interventions would provide causal evidence for their effectiveness.",
        ],
      },
    },
  },
  {
    slug: "supply-chain-demand-forecast",
    title: "Supply Chain Demand Forecasting",
    problemStatement:
      "Built a time-series forecasting pipeline that reduced inventory overstock costs by 18%.",
    category: "Statistics",
    techStack: ["Python", "SQL", "Prophet", "Pandas", "Airflow"],
    githubUrl: "https://github.com",
    caseStudy: {
      problemContext: {
        problem:
          "A regional distributor was experiencing frequent stockouts on high-demand SKUs while simultaneously holding excess inventory on slow-moving items. The existing forecasting method relied on simple 3-month rolling averages, ignoring seasonality and trend.",
        whyNeeded:
          "Overstock tied up approximately $2.1M in working capital annually, while stockouts resulted in an estimated $800K in lost sales. The operations team needed a more accurate, automated forecasting approach.",
        constraints:
          "Only 3 years of historical sales data were available. Some product categories had been restructured mid-period, requiring careful mapping. The forecast needed to run weekly and be interpretable by non-technical warehouse managers.",
      },
      approach: {
        dataSources:
          "Point-of-sale data from the ERP system (SAP), external calendar data for holidays and promotional periods, weather data from NOAA API for temperature-sensitive products.",
        dataCleaning:
          "Mapped legacy SKU codes to the current catalog, interpolated gaps during a 2-week system migration, removed promotional spikes using z-score outlier detection (threshold > 3).",
        edaTechniques:
          "Seasonal decomposition (STL) for each product category, autocorrelation analysis (ACF/PACF) to identify lag structure, cross-correlation between weather variables and demand for outdoor products.",
        statisticalMethods:
          "Facebook Prophet for baseline forecasting with custom seasonality regressors, ARIMA as a benchmark comparison, Mean Absolute Percentage Error (MAPE) for model evaluation across categories.",
        toolsUsed:
          "Python (Prophet, statsmodels, Pandas), SQL for data extraction and aggregation, Apache Airflow for weekly pipeline scheduling, Matplotlib for forecast visualization.",
      },
      keyFindings: [
        "Prophet with holiday and weather regressors achieved a weighted MAPE of 11.2%, compared to 22.7% for the rolling average method.",
        "Temperature was a significant predictor for 3 of 12 product categories, particularly beverages and seasonal goods.",
        "Demand patterns showed a consistent pre-holiday surge starting 8 days before major holidays, not the assumed 14 days, suggesting the reorder point was set too early.",
        "Slow-moving items (bottom 20% by volume) had inherently unpredictable demand -- the model flagged these for safety stock rather than forecast-based ordering.",
      ],
      outputDeliverables: [
        "Automated weekly forecasting pipeline (Airflow DAG)",
        "Category-level forecast reports with confidence intervals",
        "Reorder point calculator integrated with the ERP system",
        "Documentation and methodology guide for the operations team",
      ],
      businessImplications: {
        recommendations: [
          "Adopt Prophet-based forecasts for the top 80% of SKUs by volume and use safety stock rules for the remaining long-tail items.",
          "Shift reorder timing for holiday periods from 14 days to 8 days lead time, reducing pre-holiday overstock.",
          "Incorporate weather data into the forecast for temperature-sensitive categories to reduce seasonal prediction error.",
        ],
        limitations: [
          "The model assumes historical demand patterns will continue -- major market shifts (e.g., new competitors) would require retraining.",
          "Promotional impact was handled via outlier removal rather than explicit modeling, which may undercount promotional lift.",
        ],
        improvements: [
          "Adding point-of-sale data from retail partners would improve demand signal accuracy for B2B channels.",
          "Hierarchical forecasting (forecasting at regional and national levels simultaneously) could improve coherence across the supply chain.",
        ],
      },
    },
  },
  {
    slug: "marketing-ab-testing",
    title: "Marketing Campaign A/B Testing Framework",
    problemStatement:
      "Designed a statistical testing framework that validated a 12% conversion lift from email personalization.",
    category: "Statistics",
    techStack: ["Python", "SQL", "SciPy", "Pandas", "Tableau"],
    githubUrl: "https://github.com",
    dashboardUrl: "https://public.tableau.com",
    caseStudy: {
      problemContext: {
        problem:
          "The marketing team was running A/B tests on email campaigns but lacked a rigorous statistical framework. Tests were being called 'significant' based on raw percentage differences without accounting for sample size, multiple comparisons, or practical significance.",
        whyNeeded:
          "Past decisions based on inconclusive tests had led to the rollout of underperforming campaigns, costing an estimated $150K in wasted ad spend. The team needed a structured approach to experiment design and analysis.",
        constraints:
          "The email platform had limited built-in analytics. Test audiences were capped at 50K per variant due to list size. The framework needed to be usable by marketing analysts with intermediate SQL skills but limited statistics background.",
      },
      approach: {
        dataSources:
          "Email engagement data from the ESP (open rates, click rates, conversions), transaction data from the e-commerce platform, customer segment data from the CRM.",
        dataCleaning:
          "Filtered out bot clicks using a heuristic based on click timing (clicks within 1 second of open), deduplicated conversions that appeared in both email attribution and direct traffic.",
        edaTechniques:
          "Distribution analysis of key metrics (open rate, CTR, conversion rate) across historical campaigns, variance estimation for power analysis, segment-level metric comparison.",
        statisticalMethods:
          "Two-proportion z-tests for conversion rate comparison, Bonferroni correction for campaigns with multiple variants, Bayesian A/B testing as a secondary validation, power analysis for sample size determination.",
        toolsUsed:
          "Python (SciPy, NumPy, Pandas), SQL for data extraction, Tableau for campaign performance dashboards, Jupyter Notebooks for analysis templates.",
      },
      keyFindings: [
        "Personalized subject lines increased open rates by 8.3% (p < 0.01, n = 42K per group), which was both statistically and practically significant.",
        "Dynamic product recommendations in email body drove a 12.1% conversion lift (p < 0.05), with the strongest effect in the 'repeat purchaser' segment.",
        "Three previous 'winning' variants from prior tests were re-analyzed and found to be inconclusive when proper corrections were applied.",
        "The minimum detectable effect for the current list size was approximately 2% for conversion rate, meaning smaller improvements could not be reliably measured.",
      ],
      outputDeliverables: [
        "Reusable A/B testing analysis template (Jupyter Notebook)",
        "Sample size calculator tool for the marketing team",
        "Tableau dashboard for real-time experiment monitoring",
        "Internal documentation on statistical testing best practices",
      ],
      businessImplications: {
        recommendations: [
          "Roll out personalized subject lines and dynamic product recommendations to the full email list based on validated results.",
          "Implement a minimum test duration policy (7 days) and minimum sample size check before declaring results.",
          "Adopt sequential testing for time-sensitive campaigns to allow early stopping with statistical validity.",
        ],
        limitations: [
          "The analysis focused on short-term conversion; long-term effects (e.g., email fatigue from personalization) were not measured.",
          "Bot click filtering was heuristic-based and may not capture all non-human interactions.",
        ],
        improvements: [
          "Integrating with a proper experimentation platform would enable automated significance checks and guardrail metrics.",
          "Tracking downstream metrics (LTV, repeat purchase rate) for winning variants would strengthen the business case.",
        ],
      },
    },
  },
  {
    slug: "sales-kpi-dashboard",
    title: "Sales Performance & KPI Dashboard",
    problemStatement:
      "Consolidated fragmented sales data into a single source of truth, reducing reporting time by 75%.",
    category: "Dashboard",
    techStack: ["SQL", "dbt", "Tableau", "Python", "PostgreSQL"],
    githubUrl: "https://github.com",
    dashboardUrl: "https://public.tableau.com",
    caseStudy: {
      problemContext: {
        problem:
          "The sales leadership team relied on manually compiled spreadsheets from three regional managers, each using different formats and metric definitions. Monthly reporting took 2 weeks and frequently contained discrepancies.",
        whyNeeded:
          "Inconsistent metrics led to conflicting narratives in executive meetings. The VP of Sales needed a unified view of pipeline health, quota attainment, and regional performance to make timely decisions.",
        constraints:
          "Data resided in three systems: Salesforce (CRM), NetSuite (ERP), and regional Excel trackers. Budget was limited, so the solution needed to use existing tools rather than purchasing a new BI platform.",
      },
      approach: {
        dataSources:
          "Salesforce opportunity and account data via API, NetSuite revenue and invoice data via scheduled exports, regional Excel trackers uploaded weekly to a shared drive.",
        dataCleaning:
          "Standardized revenue recognition rules across regions (some reported bookings, others reported billings), created a unified customer ID by matching on company name and domain, resolved 340 duplicate accounts across systems.",
        edaTechniques:
          "Revenue trend analysis by region, quarter, and product line. Pipeline velocity analysis (average days in each stage). Win rate analysis segmented by deal size and source channel.",
        statisticalMethods:
          "Moving averages for trend smoothing, year-over-year growth calculations, pipeline conversion probability estimation based on historical stage-to-close rates.",
        toolsUsed:
          "SQL and dbt for data transformation and modeling, PostgreSQL as the central data warehouse, Tableau for dashboard visualization, Python scripts for automated data ingestion.",
      },
      keyFindings: [
        "The West region had 22% higher win rates but 35% smaller average deal sizes, suggesting a strategy mismatch between volume and enterprise targeting.",
        "Pipeline-to-close conversion dropped from 28% to 19% for deals that spent more than 30 days in the 'negotiation' stage.",
        "Q4 revenue was consistently front-loaded to the first two weeks, indicating end-of-quarter discounting behavior.",
        "Three product lines accounted for 71% of revenue but only 45% of pipeline activity, revealing a potential growth bottleneck.",
      ],
      outputDeliverables: [
        "Unified data model in dbt with 12 staging and 6 mart tables",
        "Executive Tableau dashboard with drill-down by region, product, and time period",
        "Automated weekly data refresh pipeline",
        "Data dictionary and metric definitions document",
      ],
      businessImplications: {
        recommendations: [
          "Align the West region strategy with enterprise targets to increase average deal size without sacrificing win rate.",
          "Implement a 'deal health' alert for opportunities stalled in negotiation beyond 25 days.",
          "Rebalance pipeline generation efforts toward the three high-revenue product lines to prevent future bottlenecks.",
        ],
        limitations: [
          "Historical data quality varies by region -- pre-2023 data from the South region had significant gaps in pipeline stage timestamps.",
          "The dashboard reflects reported data; if CRM hygiene is poor, the metrics will be inaccurate.",
        ],
        improvements: [
          "Integrating marketing attribution data would enable a full-funnel view from lead source to closed revenue.",
          "Adding predictive pipeline scoring using historical close patterns would help prioritize sales effort.",
        ],
      },
    },
  },
  {
    slug: "healthcare-readmission-risk",
    title: "Hospital Readmission Risk Analysis",
    problemStatement:
      "Analyzed 50K+ patient records to identify top factors contributing to 30-day readmissions.",
    category: "EDA",
    techStack: ["Python", "Pandas", "Scikit-learn", "SQL", "Matplotlib"],
    githubUrl: "https://github.com",
    datasetUrl: "https://archive.ics.uci.edu/ml/datasets",
    caseStudy: {
      problemContext: {
        problem:
          "A regional hospital network had a 30-day readmission rate of 16.8%, above the national average of 14.5%. CMS penalties for excess readmissions were costing approximately $1.2M annually.",
        whyNeeded:
          "The clinical leadership needed to understand which patient characteristics and care factors were most associated with readmission to prioritize intervention programs. Previous analyses had been ad-hoc and did not account for confounding variables.",
        constraints:
          "Patient data was de-identified per HIPAA requirements, limiting the ability to link to external social determinants data. The analysis was scoped to medical (non-surgical) admissions only. The model needed to be interpretable for clinical stakeholders.",
      },
      approach: {
        dataSources:
          "Electronic Health Records (EHR) data including diagnosis codes (ICD-10), length of stay, lab results, medication records, and discharge disposition. Patient demographic data (age, insurance type).",
        dataCleaning:
          "Excluded patients who died during the index admission or were transferred to another acute care facility. Handled missing lab values (8% of records) using multiple imputation. Collapsed ICD-10 codes into CCS clinical categories for manageability.",
        edaTechniques:
          "Readmission rate by diagnosis category, age group, and insurance type. Length of stay distribution comparison for readmitted vs. non-readmitted patients. Correlation matrix for lab values and readmission outcome.",
        statisticalMethods:
          "Logistic regression with LASSO regularization for feature selection, odds ratios for interpretability, ROC-AUC for model discrimination, Hosmer-Lemeshow test for calibration.",
        toolsUsed:
          "Python (Pandas, Scikit-learn, Matplotlib, Statsmodels), SQL for data extraction from the clinical data warehouse, Jupyter Notebooks for reproducible analysis.",
      },
      keyFindings: [
        "Patients with 3+ comorbidities had a readmission rate of 24.1%, compared to 11.3% for those with fewer than 2 -- comorbidity count was the strongest predictor (OR: 1.8).",
        "Discharge to home without home health services was associated with 1.6x higher readmission odds compared to discharge with home health.",
        "Elevated HbA1c (> 8%) at admission was independently associated with readmission across multiple diagnosis categories, not just diabetes-related admissions.",
        "Weekend discharges had a 14% higher readmission rate, potentially reflecting reduced access to follow-up care.",
      ],
      outputDeliverables: [
        "Comprehensive EDA notebook with 30+ visualizations",
        "Readmission risk scoring model (LASSO logistic regression, AUC 0.72)",
        "Patient risk stratification tool for care coordinators",
        "Summary report for clinical leadership with evidence-based recommendations",
      ],
      businessImplications: {
        recommendations: [
          "Prioritize home health referrals for patients with 3+ comorbidities being discharged to home.",
          "Implement HbA1c screening as part of readmission risk assessment for all medical admissions, not just diabetic patients.",
          "Review weekend discharge protocols to ensure patients have clear follow-up plans before leaving.",
        ],
        limitations: [
          "The model's AUC of 0.72 indicates moderate discrimination -- it is useful for risk stratification but should not be the sole basis for clinical decisions.",
          "Social determinants of health (housing stability, food access) were not available in the dataset and are known contributors to readmission.",
        ],
        improvements: [
          "Linking to claims data would enable tracking of readmissions to other facilities, which are currently missed.",
          "Incorporating patient-reported outcomes and social risk screening data would likely improve model performance.",
        ],
      },
    },
  },
  {
    slug: "financial-fraud-detection-eda",
    title: "Financial Transaction Fraud Detection EDA",
    problemStatement:
      "Explored 1.2M transactions to surface fraud patterns and reduce false positive rate by 40%.",
    category: "EDA",
    techStack: ["Python", "SQL", "Pandas", "XGBoost", "Plotly"],
    githubUrl: "https://github.com",
    datasetUrl: "https://www.kaggle.com/datasets",
    caseStudy: {
      problemContext: {
        problem:
          "A fintech company's rule-based fraud detection system was flagging 8% of transactions for manual review, but only 0.3% of all transactions were actually fraudulent. The high false positive rate was causing customer friction and overwhelming the review team.",
        whyNeeded:
          "Each false positive required 15 minutes of analyst time for manual review. At the current volume, this consumed approximately 4 FTEs worth of effort. Reducing false positives while maintaining fraud catch rate would directly reduce operational costs.",
        constraints:
          "The dataset was highly imbalanced (0.3% fraud rate). The existing rule set was considered proprietary and could not be fully disclosed. Any new approach needed to maintain the current true positive rate of 92% while reducing false positives.",
      },
      approach: {
        dataSources:
          "Transaction logs from the payment processing system (amount, timestamp, merchant category, device type, location), customer profile data (account age, historical transaction patterns), existing fraud labels from the investigation team.",
        dataCleaning:
          "Removed test transactions and internal transfers, engineered time-based features (transactions per hour, deviation from typical spending pattern), created velocity features (number of transactions in rolling 1-hour and 24-hour windows).",
        edaTechniques:
          "Class distribution analysis, feature importance via mutual information, temporal pattern analysis of fraud vs. legitimate transactions, geographic clustering of fraud hotspots, merchant category analysis.",
        statisticalMethods:
          "SMOTE for handling class imbalance during model training, XGBoost with precision-recall optimization, SHAP values for model interpretability, threshold optimization using the F-beta score (beta=0.5 to weight precision).",
        toolsUsed:
          "Python (Pandas, XGBoost, SHAP, Plotly), SQL for feature engineering queries, Jupyter Notebooks for analysis, Plotly for interactive fraud pattern visualizations.",
      },
      keyFindings: [
        "Fraudulent transactions were 6x more likely to occur between 1 AM and 5 AM local time, and the existing rules did not weight time-of-day as a factor.",
        "Transaction velocity (3+ transactions within 10 minutes) was the strongest single predictor of fraud, with a lift of 14x over the base rate.",
        "The existing rule set was over-flagging international transactions uniformly, but fraud was concentrated in only 4 of 23 merchant categories for cross-border payments.",
        "Feature-engineered 'deviation from typical amount' (how far a transaction deviates from the customer's median) reduced false positives by 40% when added to the model.",
      ],
      outputDeliverables: [
        "Detailed EDA notebook with interactive Plotly visualizations",
        "XGBoost fraud scoring model with SHAP explanations",
        "Optimized decision threshold recommendations",
        "Feature engineering pipeline documentation",
      ],
      businessImplications: {
        recommendations: [
          "Replace blanket international transaction rules with category-specific risk scores to reduce false positives on legitimate cross-border purchases.",
          "Add time-of-day and transaction velocity features to the production scoring pipeline as high-signal, low-cost improvements.",
          "Implement a tiered review system: high-confidence fraud predictions go to auto-block, medium-confidence to manual review, low-confidence to monitoring.",
        ],
        limitations: [
          "The model was trained on historically labeled data -- if the investigation team had systematic blind spots, those patterns would be missed.",
          "SMOTE-generated synthetic samples may not perfectly represent real-world fraud patterns at the boundary.",
        ],
        improvements: [
          "Real-time feature computation (streaming) would allow the model to catch fraud patterns that emerge within a session rather than in batch.",
          "Feedback loops from analyst review decisions would enable continuous model retraining and improvement.",
        ],
      },
    },
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getAllSlugs(): string[] {
  return projects.map((p) => p.slug)
}
