import React, { useEffect, useState } from "react";
import axios from "axios";

interface Summary {
  card: number;
  total_spent: number;
  txn_count: number;
}

const SummaryTable: React.FC = () => {
  const [summary, setSummary] = useState<Summary[]>([]);

  useEffect(() => {
    axios.get<Summary[]>("http://localhost:8000/transactions/summary")
      .then(res => setSummary(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Top Cards by Spending</h2>
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Card</th><th>Total Spent</th><th>Transactions</th>
          </tr>
        </thead>
        <tbody>
          {summary.map((row, idx) => (
            <tr key={idx}>
              <td>{row.card}</td>
              <td>{row.total_spent.toFixed(2)}</td>
              <td>{row.txn_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SummaryTable;
