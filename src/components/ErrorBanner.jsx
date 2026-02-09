
import React from "react";

export default function ErrorBanner({ error }) {
  if (!error) return null;

  return (
    <div
      style={{
        marginBottom: 16,
        padding: 12,
        borderRadius: 8,
        background: "#7f1d1d",
        color: "#fecaca",
        fontSize: 14,
      }}
    >
      {error}
    </div>
  );
}
