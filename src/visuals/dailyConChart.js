import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Box,
  Button,
  Stack,
} from "@mui/material";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function ContractorsRegistrationLineChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1); // Pagination page for 5-day chunks

  useEffect(() => {
    setLoading(true);
    fetch(`${backendUrl}/contractors/registrations?page=${page}`)
      .then((res) => res.json())
      .then((resData) => {
        if (Array.isArray(resData)) {
          setData(resData);
        } else if (Array.isArray(resData.data)) {
          setData(resData.data);
        } else {
          console.error("Unexpected API response:", resData);
          setData([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching registration data:", err);
        setLoading(false);
      });
  }, [page]);

  const chartData = {
    labels: data.map((d) => d._id), // dates like '2025-08-10'
    datasets: [
      {
        label: "Contractors Registered",
        data: data.map((d) => d.count),
        borderColor: "#3f51b5",
        backgroundColor: "rgba(63, 81, 181, 0.5)",
        fill: true,
        tension: 0.3,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "Contractors Registered Over Time",
        font: { size: 18 },
      },
    },
    scales: {
      x: {
        title: { display: true, text: "Date" },
        ticks: { maxRotation: 90, minRotation: 45, autoSkip: true, maxTicksLimit: 15 },
      },
      y: {
        title: { display: true, text: "Count" },
        beginAtZero: true,
        precision: 0,
      },
    },
  };

  return (
    <Card sx={{ minWidth: 800,minHeight: 600, margin: 'auto', mt: 5, p: 2 }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h5" gutterBottom>
          Contractors Registered By Date
        </Typography>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Line options={options} data={chartData} />
        )}
      </CardContent>

      <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 2 }}>
        <Button
          variant="contained"
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
        >
          Next 5 Days
        </Button>
        <Typography variant="body1" sx={{ alignSelf: "center" }}>
          Page {page}
        </Typography>
        <Button
          variant="contained"
          onClick={() => setPage((p) => p + 1)}
        >
          Previous 5 Days
        </Button>
      </Stack>
    </Card>
  );
}
