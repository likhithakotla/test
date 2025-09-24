import React, { useEffect, useState } from "react";
import axios from "axios";

interface Transaction {
  id: number;
  date: string;
  amount: number;
  card: number;
  id_merchant: number;
}

const TransactionsTable: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    axios.get<Transaction[]>("http://localhost:8000/transactions")
      .then(res => setTransactions(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Recent Transactions</h2>
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>ID</th><th>Date</th><th>Amount</th><th>Card</th><th>Merchant</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(txn => (
            <tr key={txn.id}>
              <td>{txn.id}</td>
              <td>{new Date(txn.date).toLocaleString()}</td>
              <td>{txn.amount.toFixed(2)}</td>
              <td>{txn.card}</td>
              <td>{txn.id_merchant}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionsTable;
