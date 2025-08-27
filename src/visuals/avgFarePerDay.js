import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, CircularProgress } from "@mui/material";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function AverageFarePerDayChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${backendUrl}/ridereport/charts/average-fare-per-day`)
      .then(res => res.json())
      .then(setData)
      .catch(err => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CircularProgress />;

  return (
    <Card sx={{ minWidth: 800,minHeight: 600, margin: "auto", mt: 5, p: 2 }}>
      <CardContent>
        <Typography variant="h5">Average Fare Per Day</Typography>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="_id" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="averageFare" stroke="#FF8042" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
