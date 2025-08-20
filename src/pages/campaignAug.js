// pages/campaignLeaderboard.js
import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography, Box, Skeleton
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';

export default function CampaignLeaderboardPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [data, setData] = useState({ champions: [], igniters: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${backendUrl}/ridereport/campaign-leaderboard`);
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const renderTable = (title, drivers) => (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h6" sx={{ mb: 1 }}>{title}</Typography>
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Driver ID</TableCell>
              {!isMobile && <TableCell>Driver Name</TableCell>}
              <TableCell align="right">Completed</TableCell>
              <TableCell align="right">Acceptance %</TableCell>
              <TableCell align="right">Score</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading
              ? Array.from(new Array(10)).map((_, idx) => (
                  <TableRow key={idx}>
                    {Array.from(new Array(5)).map((__, i) => (
                      <TableCell key={i}><Skeleton variant="text" /></TableCell>
                    ))}
                  </TableRow>
                ))
              : drivers.length === 0
              ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No drivers found.
                  </TableCell>
                </TableRow>
              )
              : drivers.map((d, idx) => (
                  <TableRow key={d.driver || idx}>
                    <TableCell>{d.driver}</TableCell>
                    {!isMobile && <TableCell>{d.driver2}</TableCell>}
                    <TableCell align="right">{d.completed}</TableCell>
                    <TableCell align="right">{d.acceptanceRate.toFixed(2)}</TableCell>
                    <TableCell align="right">{d.score.toFixed(2)}</TableCell>
                  </TableRow>
                ))
            }
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );

  if (error) return <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>;

  return (
    <Box sx={{ maxWidth: '95%', margin: 'auto', mt: 6 }}>
      {renderTable('Champions', data.champions)}
      {renderTable('Igniters', data.igniters)}
    </Box>
  );
}
