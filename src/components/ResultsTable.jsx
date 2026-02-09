
import React from "react";

export default function ResultsTable({ results }) {
  if (!results.length) return null;

  return (
    <div style={{ marginTop: 16 }}>
      <h2 style={{ fontSize: 20, marginBottom: 8 }}>Per-product breakdown</h2>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead>
          <tr>
            {["Product Code", "Total Options", "Models", "Remaining Options"].map((h) => (
              <th
                key={h}
                style={{ textAlign: "left", padding: "8px 6px", borderBottom: "1px solid #374151" }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {results.map((r) => (
            <tr key={r.productCode}>
              <td
                style={{
                  padding: "8px 6px",
                  borderBottom: "1px solid #111827",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas",
                }}
              >
                {r.productCode}
              </td>
              <td style={{ padding: "8px 6px", borderBottom: "1px solid #111827" }}>
                {r.totalOptions}
              </td>
              <td style={{ padding: "8px 6px", borderBottom: "1px solid #111827" }}>{r.models}</td>
              <td style={{ padding: "8px 6px", borderBottom: "1px solid #111827" }}>{r.options}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
