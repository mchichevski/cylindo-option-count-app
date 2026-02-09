

import React from "react";

export default function CustomerIdForm({ customerId, setCustomerId, onNext, onReset, loading }) {
  const isValid = customerId.length === 4 && /^\d+$/.test(customerId);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        marginBottom: 24,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <label
          style={{
            marginBottom: 6,
            fontSize: 14,
            color: "#9ca3af",
          }}
        >
          Customer ID (4 digits)
        </label>

        <input
          type="text"
          maxLength={4}
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          style={{
            width: 220,
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #374151",
            background: "#020617",
            color: "#e5e7eb",
            outline: "none",
          }}
        />
      </div>

      {/* Buttons */}
<div style={{ display: "flex", alignItems: "center", marginLeft: 16 }}>
  <button
    onClick={onNext}
    disabled={!isValid || loading}
    style={{
      padding: "10px 24px",
      height: 42,
      borderRadius: 999,
      border: "none",
      fontWeight: 600,
      cursor: !isValid || loading ? "not-allowed" : "pointer",
      opacity: !isValid || loading ? 0.5 : 1,
      whiteSpace: "nowrap",
    }}
  >
    {loading ? "Loading..." : "Next"}
  </button>

  {onReset && (
    <button
      onClick={onReset}
      style={{
        marginLeft: 12,
        padding: "10px 18px",
        height: 42,
        borderRadius: 999,
        border: "1px solid #374151",
        background: "transparent",
        color: "#9ca3af",
        fontWeight: 500,
        cursor: "pointer",
      }}
    >
      Reset
    </button>
  )}
</div>
    </div>
  );
}
