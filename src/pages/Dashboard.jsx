import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import {
  Users,
  UserCheck,
  UserX,
  Clock
} from "lucide-react";

import StatCard from "../components/StatCard";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

const selectDashboardData = createSelector(
  [
    (state) => state.students.records,
    (state) => state.attendance.records,
    (state) => state.filters.date
  ],
  (students, records, date) => {
    const today = records.filter((r) => r.date === date);

    return {
      totalStudents: students.length,
      present: today.filter((r) => r.status === "P").length,
      absent: today.filter((r) => r.status === "A").length,
      other: today.filter((r) =>
        ["PL", "E"].includes(r.status)
      ).length,
      records: today
    };
  }
);

const Dashboard = () => {
  const data = useSelector(selectDashboardData);

  const pieData = [
    { name: "Present", value: data.present },
    { name: "Absent", value: data.absent },
    { name: "Other", value: data.other }
  ];

  const COLORS = ["#16a34a", "#ef4444", "#f59e0b"];

  const trendData = [
    { day: "Mon", attendance: 85 },
    { day: "Tue", attendance: 90 },
    { day: "Wed", attendance: 78 },
    { day: "Thu", attendance: 92 },
    { day: "Fri", attendance: 88 },
    { day: "Sat", attendance: 95 }
  ];

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your attendance overview.</p>
        </div>

        <span className="today-label">
          {new Date().toLocaleDateString("en-IN")}
        </span>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Students"
          value={data.totalStudents}
          icon={Users}
          color="blue"
          subtitle="Registered students"
        />

        <StatCard
          title="Present"
          value={data.present}
          icon={UserCheck}
          color="green"
          subtitle="Today's attendance"
        />

        <StatCard
          title="Absent"
          value={data.absent}
          icon={UserX}
          color="red"
          subtitle="Today's attendance"
        />

        <StatCard
          title="Other Status"
          value={data.other}
          icon={Clock}
          color="orange"
          subtitle="PL and E records"
        />
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Attendance Distribution</h3>
          <p>Today's attendance summary</p>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={105}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <h3>Weekly Attendance Trend</h3>
          <p>Illustrative weekly trend</p>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="attendance"
                  stroke="#4f46e5"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="table-card">
        <h3>Today's Attendance Records</h3>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {data.records.length > 0 ? (
                data.records.slice(0, 8).map((record, index) => (
                  <tr key={record.id || index}>
                    <td>{record.studentId}</td>
                    <td>{record.subject}</td>
                    <td>{record.date}</td>
                    <td>
                      <span className={`status ${record.status}`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="empty-message">
                    No attendance records for today.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;