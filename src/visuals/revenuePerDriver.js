import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, CircularProgress, Box } from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function RevenuePerDriverChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${backendUrl}/ridereport/charts/revenue-per-driver`)
      .then(res => res.json())
      .then(resData => {
        if (Array.isArray(resData)) setData(resData);
        else setData([]);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: 400 }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Card sx={{ minWidth: 800,minHeight: 600, margin: "auto", mt: 5, p: 2 }}>
      <CardContent sx={{ width: "100%", height: "100%" }}>
        <Typography variant="h5" gutterBottom>
          Revenue Per Driver
        </Typography>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart layout="vertical" data={data} >
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis type="number" />
  <YAxis type="category" dataKey="_id" width={150} />
  <Tooltip
    formatter={(value, name) => [`$${value.toLocaleString()}`, name]}
    labelFormatter={(label) => `Driver: ${label}`}
  />
  <Legend />
  <Bar dataKey="cash" fill="#00C49F" stackId="a" />
  <Bar dataKey="bonus" fill="#FFBB28" stackId="a" />
</BarChart>

        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
