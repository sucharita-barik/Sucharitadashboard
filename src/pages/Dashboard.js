import React from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import "./pages.css";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  // Sample data for charts
  const salesData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [1200, 1900, 1400, 1700, 2100, 2500],
        backgroundColor: "rgba(255, 206, 86, 0.6)",
      },
    ],
  };

  const revenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue ($)",
        data: [5000, 7000, 6000, 8000, 9000, 11000],
        borderColor: "#ffd700",
        backgroundColor: "rgba(255, 215, 0, 0.2)",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="page dashboard-page">
      <h1>Dashboard Overview</h1>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="card">
          <h3>📊 Sales</h3>
          <p>$25,000</p>
        </div>
        <div className="card">
          <h3>👥 Users</h3>
          <p>1,230</p>
        </div>
        <div className="card">
          <h3>💰 Revenue</h3>
          <p>$48,500</p>
        </div>
        <div className="card">
          <h3>📦 Orders</h3>
          <p>320</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts">
        <div className="chart">
          <h3>Monthly Sales</h3>
          <Bar data={salesData} />
        </div>
        <div className="chart">
          <h3>Revenue Growth</h3>
          <Line data={revenueData} />
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="recent-activity">
        <h3>Recent Orders</h3>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#1001</td>
              <td>John Doe</td>
              <td>$250</td>
              <td>Delivered</td>
            </tr>
            <tr>
              <td>#1002</td>
              <td>Jane Smith</td>
              <td>$450</td>
              <td>Pending</td>
            </tr>
            <tr>
              <td>#1003</td>
              <td>Bob Johnson</td>
              <td>$130</td>
              <td>Cancelled</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
