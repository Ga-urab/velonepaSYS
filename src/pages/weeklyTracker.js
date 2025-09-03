import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Typography, Box, TextField, Button, Skeleton
} from '@mui/material';
import { SysNavigation } from '../components/sysNavigation';

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function WeeklyTracker() {
  const [taxiName, setTaxiName] = useState('');
  const [taxiDate, setTaxiDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [churnData, setChurnData] = useState(null);
  const [activeData, setActiveData] = useState(null);
  const [brandedData, setBrandedData] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [churnRes, activeRes, brandedRes] = await Promise.all([
        fetch(`${backendUrl}/ridereport/completed-trips/converted`),
        fetch(`${backendUrl}/ridereport/active-contractors/trips`),
        fetch(`${backendUrl}/taxi-riders/last-tuesday`),
      ]);

      if (!churnRes.ok) throw new Error(`Churn API error ${churnRes.status}`);
      if (!activeRes.ok) throw new Error(`Active API error ${activeRes.status}`);
      if (!brandedRes.ok) throw new Error(`Branded API error ${brandedRes.status}`);

      setChurnData(await churnRes.json());
      setActiveData(await activeRes.json());
      setBrandedData(await brandedRes.json());
    } catch (err) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleTaxiSubmit = async () => {
    if (!taxiName || !taxiDate) return;

    try {
      const res = await fetch(`${backendUrl}/taxi-riders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: taxiName, entryDate: taxiDate }),
      });

      if (!res.ok) throw new Error(`Add Taxi API error ${res.status}`);

      setTaxiName('');
      setTaxiDate('');
      fetchData(); // refresh data after adding
    } catch (err) {
      setError(err.message || 'Unknown error');
    }
  };

  return (
    <>
      <SysNavigation />
      <Box sx={{ maxWidth: '95%', margin: 'auto', mt: 12, mb: 2 }}>
        <Typography variant="h4">Weekly Performance Tracker</Typography>
      </Box>

      {/* Mini Form for Taxi Rider */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6" mb={2}>Add Branded Taxi Rider</Typography>
        <Box display="flex" gap={2}>
          <TextField
            label="Rider Name"
            value={taxiName}
            onChange={e => setTaxiName(e.target.value)}
          />
          <TextField
            label="Entry Date"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={taxiDate}
            onChange={e => setTaxiDate(e.target.value)}
          />
          <Button variant="contained" onClick={handleTaxiSubmit}>Add</Button>
        </Box>
      </Paper>

      {error && (
        <Typography color="error" sx={{ textAlign: 'center', mb: 2 }}>
          {error}
        </Typography>
      )}

      {/* Converted Riders Table */}
      <TableSection
        title="Converted Riders"
        data={churnData?.riders}
        total={`Total Riders: ${churnData?.totalConvertedRiders || 0} | Total Trips: ${churnData?.totalCompletedTrips || 0}`}
        loading={loading}
        columns={['Name', 'Completed Trips']}
        renderRow={(r) => [r.name || '-', r.completedTrips || 0]}
      />

      {/* Active Contractors Table */}
      <TableSection
        title="Active Contractors"
        data={activeData?.riders}
        total={`Total Riders: ${activeData?.riders?.length || 0} | Total Trips: ${activeData?.riders?.reduce((sum,r)=>sum+(r.completedTrips||0),0)}`}
        loading={loading}
        columns={['Name', 'Completed Trips']}
        renderRow={(r) => [r.name || '-', r.completedTrips || 0]}
      />

      {/* Branded Taxi Riders Table */}
      <TableSection
        title="Branded Taxi Riders"
        data={brandedData?.riders}
        total={`Total Riders: ${brandedData?.total || 0}`}
        loading={loading}
        columns={['Name', 'Entry Date']}
        renderRow={(r) => [r.name || '-', r.entryDate ? new Date(r.entryDate).toLocaleDateString() : '-']}
      />
    </>
  );
}

// Reusable Table Section
const TableSection = ({ title, data, total, loading, columns, renderRow }) => {
  // helper to display empty/null values safely
  const displayValue = (val) => (val === null || val === undefined || val === '' ? '-' : val);

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      <Typography variant="h6">{title}</Typography>
      <Typography>{total}</Typography>
      <TableContainer sx={{ mt: 1 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              {columns.map((c, i) => <TableCell key={i}>{c}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading
              ? Array.from(new Array(5)).map((_, idx) => (
                  <TableRow key={idx}>
                    {columns.map((__, i) => (
                      <TableCell key={i}><Skeleton variant="text" /></TableCell>
                    ))}
                  </TableRow>
                ))
              : (!data || data.length === 0)
                ? (
                  <TableRow>
                    <TableCell colSpan={columns.length} align="center">No data found.</TableCell>
                  </TableRow>
                )
                : (data || []).map((r, idx) => (
                    <TableRow key={r.contractorId || idx}>
                      {renderRow(r).map((val, i) => <TableCell key={i}>{displayValue(val)}</TableCell>)}
                    </TableRow>
                  ))
            }
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};
