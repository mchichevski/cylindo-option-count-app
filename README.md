# Product Models & Options

A lightweight React UI for inspecting customer products, counting configuration options, and defining which features and options constitute a **MODEL**.

---

## Quick Start – UI Overview

### 1. Enter Customer ID
- Enter a **4-digit Customer ID** in the input field at the top of the app.
- Click **Next** to load all production products for that customer.
- The app will fetch product configurations and display:
  - Each product
  - Its total number of available options

---

### 2. Select MODEL Features
- In the **Select MODEL features** section, toggle one or more features.
- Selected features represent **MODEL-defining features**.
- Options belonging to selected features are:
  - Counted as **Models**
  - Excluded from the **Remaining Options** count
- The per-product breakdown updates instantly as features are toggled.

---

### 3. Review Per-Product Breakdown
For each product, the table shows:
- **Total Options** – all options across all features
- **Models** – options belonging to selected MODEL features
- **Remaining Options** – total options minus model options

All calculations are performed client-side using already-fetched data (no additional API calls).

---

### 4. Reset
- Click **RESET** at any time to:
  - Clear the customer ID
  - Remove all loaded products
  - Clear selected MODEL features
  - Return the app to its initial state

---

## Notes
- Only products with `productType === "Production"` are included.
- API calls are made once per product; all filtering and calculations are handled in-memory for performance.
- The UI is responsive and centered, with branding support via a header logo.

---

## Tech Stack
- React (functional components + hooks)
- Custom hooks for data loading and state management
- Plain JavaScript (no TypeScript)
- Flexbox-based layout

---

## Intended Use
This tool is designed to help teams:
- Analyze product configuration complexity
- Understand how feature selection impacts model counts
- Quickly reset and evaluate multiple customers

---