import { useEffect, useState } from "react";
import { getMedicines, getUsers } from "../services/api";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const [medicineCount, setMedicineCount] = useState(0);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const meds = await getMedicines();
    const users = await getUsers();
    setMedicineCount(meds.length);
    setUserCount(users.length);
  };

  const chartData = [
    { name: "Medicines", value: medicineCount },
    { name: "Users", value: userCount },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1>Dashboard</h1>

      <div className="grid">
        <div className="card">
          <h3>Total Medicines</h3>
          <p>{medicineCount}</p>
        </div>

        <div className="card">
          <h3>Total Users</h3>
          <p>{userCount}</p>
        </div>
      </div>

      <div className="card">
        <h3>System Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Bar dataKey="value" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

export default Dashboard;