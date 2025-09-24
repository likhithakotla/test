import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import TransactionsTable from "./components/TransactionsTable";
import SummaryTable from "./components/SummaryTable";
import TrendChart from "./components/TrendChart";

const App: React.FC = () => {
  return (
    <Router>
      <div style={{ margin: "20px" }}>
        <h1>📊 Transactions Dashboard</h1>

        {/* ✅ Navigation Menu */}
        <nav>
          <Link to="/transactions" style={{ marginRight: "15px" }}>Transactions</Link>
          <Link to="/transactions/summary" style={{ marginRight: "15px" }}>Summary</Link>
          <Link to="/transactions/trend">Trend</Link>
        </nav>

        <hr />

        {/* ✅ Define Routes */}
        <Routes>
          <Route path="/transactions" element={<TransactionsTable />} />
          <Route path="/transactions/summary" element={<SummaryTable />} />
          <Route path="/transactions/trend" element={<TrendChart />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;

