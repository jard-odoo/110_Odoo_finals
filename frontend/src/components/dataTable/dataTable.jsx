import React from "react";

const DataTables = ({ data }) => {
  if (!data) return null;

  // Helper to render a table for a given dataset
  const renderTable = (title, rows) => {
    if (!rows || rows.length === 0) return null;

    return (
      <div style={{ marginBottom: "2rem" }}>
        <h2>{title}</h2>
        <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Category</th>
              <th>Name</th>
              <th>Ordered</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx}>
                <td>{row.category || "-"}</td>
                <td>{row.name || "-"}</td>
                <td>{row.ordered || "0"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div>
      {renderTable("Top Product Categories", data.topProductcategories)}
      {renderTable("Top Products", data.topProducts)}
      {renderTable("Top Customers", data.topCustomers)}
    </div>
  );
};

export default DataTables;
