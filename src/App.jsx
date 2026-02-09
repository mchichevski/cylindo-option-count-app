

import React, { useState } from "react";
import logo from "./assets/logo.png";
import CustomerIdForm from "./components/CustomerIdForm.jsx";
import FeatureSelector from "./components/FeatureSelector.jsx";
import ResultsTable from "./components/ResultsTable.jsx";
import ErrorBanner from "./components/ErrorBanner.jsx";

import useCustomerCatalog from "./hooks/useCustomerCatalog.js";

export default function App() {
  const [customerId, setCustomerId] = useState("");

  const {
    allFeatures,
    selectedFeatureCodes,
    results,
    loading,
    error,
    loadCustomer,
    toggleFeature,
    reset,
  } = useCustomerCatalog();

  const handleNext = () => loadCustomer(customerId);

  const handleReset = () => {
  reset();
  setCustomerId("");
};


  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0f172a",
        color: "#e5e7eb",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, " + "'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1000,
          padding: 24,
          borderRadius: 16,
          background: "#020617",
          boxShadow: "0 25px 50px -12px rgba(15,23,42,0.75)",
        }}
      >
<div
  style={{
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 24,
    marginBottom: 24,
    flexWrap: "wrap",
  }}
>
  <div style={{ flex: "1 1 600px" }}>
    <h1 style={{ fontSize: 28, marginBottom: 16 }}>
      Product Models & Options
    </h1>

    <CustomerIdForm
      customerId={customerId}
      setCustomerId={setCustomerId}
      onNext={handleNext}
      onReset={handleReset}
      loading={loading}
    />
  </div>

  <div
    style={{
      flex: "0 0 auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <img
      src={logo}
      alt="Company logo"
      style={{
        maxHeight: 160,     
        maxWidth: 160,    
        objectFit: "contain",
        opacity: 0.95,
      }}
    />
  </div>
</div>


        <ErrorBanner error={error} />

        <FeatureSelector
          allFeatures={allFeatures}
          selectedFeatureCodes={selectedFeatureCodes}
          onToggle={toggleFeature}
        />

        <ResultsTable results={results} />

        {!loading && !error && results.length === 0 && (
          <p style={{ marginTop: 16, fontSize: 14, color: "#6b7280" }}>
            Enter a customer ID and click <strong>Next</strong> to load products.
          </p>
        )}
      </div>
    </div>
  );
}
