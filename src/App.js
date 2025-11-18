import React, { useState } from "react";

export default function App() {
  const [tableData, setTableData] = useState([
    { date: "2022-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-02", views: 150, article: "Article 2" },
    { date: "2023-09-02", views: 120, article: "Article 3" },
    { date: "2020-09-03", views: 200, article: "Article 4" }
  ]);

  const sortByDate = () => {
    const sorted = [...tableData].sort((a, b) => {
      const d1 = new Date(a.date);
      const d2 = new Date(b.date);

      // sort: latest date first
      if (d2 - d1 !== 0) return d2 - d1;

      // if same date → sort by views descending
      return b.views - a.views;
    });

    setTableData(sorted);
  };

  const sortByViews = () => {
    const sorted = [...tableData].sort((a, b) => {
      // sort: highest views first
      if (b.views - a.views !== 0) return b.views - a.views;

      // if same views → latest date first
      return new Date(b.date) - new Date(a.date);
    });

    setTableData(sorted);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Date and Views Table</h1>

      <button onClick={sortByDate}>Sort by Date</button>
      <button onClick={sortByViews} style={{ marginLeft: "10px" }}>
        Sort by Views
      </button>

      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>

        <tbody>
          {tableData.map((row, idx) => (
            <tr key={idx}>
              <td>{row.date}</td>
              <td>{row.views}</td>
              <td>{row.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
