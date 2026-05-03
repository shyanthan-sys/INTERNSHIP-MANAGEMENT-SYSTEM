import React, { useState, useEffect } from 'react';
import { getAnalytics } from '../api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const analyticsData = await getAnalytics();
        setData(analyticsData);
      } catch (err) {
        console.error('Failed to fetch analytics', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return <div className="loading-state card">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="empty-state card text-danger">{error}</div>;
  }

  if (!data) return null;

  return (
    <div className="dashboard-container">
      <div className="dashboard-cards">
        <div className="dashboard-card card">
          <h3>Total Students</h3>
          <p className="card-value text-primary">{data.totalStudents}</p>
        </div>
        <div className="dashboard-card card">
          <h3>Total Companies</h3>
          <p className="card-value text-success">{data.totalCompanies}</p>
        </div>
        <div className="dashboard-card card">
          <h3>Average Stipend</h3>
          <p className="card-value text-warning">₹{data.avgStipend.toLocaleString()}</p>
        </div>
      </div>

      <div className="dashboard-charts">
        <div className="chart-container card">
          <h3>Internships per Department</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data.departmentStats}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip cursor={{ fill: 'rgba(79, 70, 229, 0.1)' }} />
                <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-container card">
          <h3>Stipend Distribution</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.stipendRanges}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                  nameKey="range"
                >
                  {data.stipendRanges.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
