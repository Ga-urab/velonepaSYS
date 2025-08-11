import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, CircularProgress, ToggleButton, ToggleButtonGroup, Skeleton } from '@mui/material';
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

// Generate random colors for bars
const getRandomColors = (count) => {
  return Array.from({ length: count }, () =>
    `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`
  );
};

export default function RemarksSummaryPage() {
  const [data, setData] = useState([]);
  const [groupBy, setGroupBy] = useState('remarker');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`${backendUrl}/contractors/remarks-summary?groupBy=${groupBy}`)
      .then(res => res.json())
      .then(resData => {
        if (Array.isArray(resData)) {
          setData(resData);
        } else {
          console.error('Unexpected API response:', resData);
          setData([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
        setLoading(false);
      });
  }, [groupBy]);

  const colors = getRandomColors(data.length);

  const chartData = {
    labels: data.map(item => item._id || 'Unknown'),
    datasets: [
      {
        label: `Remarks by ${groupBy}`,
        data: data.map(item => item.count),
        backgroundColor: colors,
      },
    ],
  };

  return (
    <Card sx={{ minWidth: 800,minHeight: 600, margin: 'auto', mt: 5, p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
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
          // Skeleton placeholder with fixed height (e.g. 400px)
          <Skeleton variant="rectangular" height={390} />
        ) : (
          <Bar data={chartData} />
        )}
      </CardContent>
    </Card>
  );
}
