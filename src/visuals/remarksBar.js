import React, { useEffect, useState } from 'react';
import { Box, Typography, ToggleButton, ToggleButtonGroup, CircularProgress } from '@mui/material';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function RemarksSummaryPage() {
  const [data, setData] = useState([]);
  const [groupBy, setGroupBy] = useState('remarker');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`${backendUrl}/contractors/remarks-summary?groupBy=${groupBy}`)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [groupBy]);

  const chartData = {
    labels: data.map(item => item._id || 'Unknown'),
    datasets: [
      {
        label: `Remarks by ${groupBy}`,
        data: data.map(item => item.count),
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
    ],
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Contractor Remarks Summary
      </Typography>

      <ToggleButtonGroup
        value={groupBy}
        exclusive
        onChange={(e, value) => value && setGroupBy(value)}
        sx={{ mb: 3 }}
      >
        <ToggleButton value="remarker">By Remarker</ToggleButton>
        <ToggleButton value="date">By Date</ToggleButton>
      </ToggleButtonGroup>

      {loading ? (
        <CircularProgress />
      ) : (
        <Bar data={chartData} />
      )}
    </Box>
  );
}
