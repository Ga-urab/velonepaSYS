import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, CircularProgress, Box, Button } from "@mui/material";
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

export default function DriverRevenueChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const limit = 5;

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/transactions/charts/driver-revenue?page=${page}&limit=${limit}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("Error fetching driver revenue:", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: 400 }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Card sx={{ minWidth: 800,minHeight: 600, margin: 'auto', mt: 5, p: 2 }}>
      <CardContent sx={{ width: "100%", height: "100%" }}>
        <Typography variant="h5" gutterBottom>
          Top Drivers Revenue
        </Typography>

        <ResponsiveContainer width="100%" height="80%">
          <BarChart
            layout="vertical"
            data={data}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis type="category" dataKey="_id" width={150} />
            <Tooltip
              formatter={(value, name) => [`Rs ${value.toLocaleString()}`, name]}
              labelFormatter={(label) => `Driver: ${label}`}
            />
            <Legend />
            <Bar dataKey="cash" stackId="a" fill="#00C49F" />
            <Bar dataKey="bonus" stackId="a" fill="#FFBB28" />
            <Bar dataKey="partnerFee" stackId="a" fill="#0088FE" />
          </BarChart>
        </ResponsiveContainer>

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
          <Button
            variant="contained"
            onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
            disabled={page === 0}
          >
            Previous
          </Button>
          <Button
            variant="contained"
            onClick={() => setPage((prev) => prev + 1)}
            disabled={data.length < limit} // if less than limit, probably last page
          >
            Next
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
