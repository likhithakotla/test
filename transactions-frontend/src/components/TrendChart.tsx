import React, { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface Trend {
  day: string;
  daily_spent: number;
}

const TrendChart: React.FC = () => {
  const [trend, setTrend] = useState<Trend[]>([]);

  useEffect(() => {
    axios.get<Trend[]>("http://localhost:8000/transactions/trend")
      .then(res => setTrend(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Daily Spending Trend</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={trend}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="daily_spent" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;
