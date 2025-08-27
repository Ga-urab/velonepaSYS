import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, CircularProgress, Box } from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from "recharts";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function RidesPerDriverChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${backendUrl}/ridereport/charts/rides-per-driver`)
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
          Rides Per Driver
        </Typography>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            // margin={{ top: 20, right: 30, left: 150, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis type="category" dataKey="_id" width={150} />
            <Tooltip formatter={(value) => [value, "Rides"]} labelFormatter={(label) => `Driver: ${label}`} />
            <Legend />
            <Bar dataKey="rideCount" fill="#0088FE" barSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
