import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, CircularProgress } from "@mui/material";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#B83B5E", "#6A0572"];

export default function RidesPerVehicleChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${backendUrl}/ridereport/charts/rides-per-vehicle`)
      .then(res => res.json())
      .then(setData)
      .catch(err => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CircularProgress />;

  return (
    <Card sx={{ minWidth: 800,minHeight: 600, margin: "auto", mt: 5, p: 2 }}>
      <CardContent>
        <Typography variant="h5">Rides Per Vehicle</Typography>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie data={data} dataKey="rideCount" nameKey="_id" cx="50%" cy="50%" outerRadius={150} label>
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
