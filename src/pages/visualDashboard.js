import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, CircularProgress } from "@mui/material";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import StagePieChartPage from "../visuals/contractorPie";
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
import RemarksSummaryPage from "../visuals/remarksBar";
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#B83B5E", "#6A0572"];

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${backendUrl}/contractors/stage-distribution`)
      .then(res => res.json())
      .then(resData => {
        // Make sure we store the actual array
        if (Array.isArray(resData.data)) {
          setData(resData.data);
        } else {
          console.error("Unexpected API response:", resData);
          setData([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <>
    <StagePieChartPage />
    <RemarksSummaryPage />
    <Card sx={{ maxWidth: 800, margin: "auto", mt: 5, p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Contractor Stage Distribution
        </Typography>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="stage"
              cx="50%"
              cy="50%"
              outerRadius={150}
              fill="#8884d8"
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
    </>
  );
}
