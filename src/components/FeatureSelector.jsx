

import React from "react";

export default function FeatureSelector({ allFeatures, selectedFeatureCodes, onToggle }) {
  if (!allFeatures.length) return null;

  return (
    <div
      style={{
        marginTop: 16,
        marginBottom: 16,
        padding: 12,
        borderRadius: 12,
        background: "#020617",
        border: "1px solid #1f2937",
      }}
    >
      <h2 style={{ fontSize: 18, marginBottom: 8 }}>Select MODEL features</h2>
      <p style={{ fontSize: 13, color: "#9ca3af", marginBottom: 8 }}>
        Selected features’ options become <strong>models</strong> and are excluded from remaining{" "}
        <strong>options</strong>.
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
        {allFeatures.map((feature) => {
          const checked = selectedFeatureCodes.includes(feature.code);
          return (
            <label
              key={feature.code}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 10px",
                borderRadius: 999,
                border: "1px solid #374151",
                fontSize: 13,
                cursor: "pointer",
                background: checked ? "#1d4ed8" : "transparent",
              }}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(feature.code)}
                style={{ cursor: "pointer" }}
              />
              {feature.name}
            </label>
          );
        })}
      </div>
    </div>
  );
}
