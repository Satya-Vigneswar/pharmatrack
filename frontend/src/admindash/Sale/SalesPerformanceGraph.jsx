import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function SalesPerformanceGraph() {
  const [salesData, setSalesData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/sales/last30days/");
        const data = await res.json();
        // Format dates for graph display
        const formatted = data.map((item) => ({
          ...item,
          created_at: new Date(item.created_at).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
          }),
        }));
        setSalesData(formatted);
      } catch (error) {
        console.error("Error fetching sales data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="card p-3 shadow-sm mt-3">
      <h5 className="mb-3 text-center fw-bold text-success">
        Sales Performance (Last 30 Days)
      </h5>
      <div style={{ width: "100%", height: 350 }}>
        <ResponsiveContainer>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="created_at" tick={{ fontSize: 11 }} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="total_sales"
              stroke="#0d6efd"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
